// A grid with igGridColumnFixing renders in two parts: the fixed columns in tables of their own
// (inside `<grid id>_mainFixedContainer`) and the other columns in the grid's own tables, which
// scroll horizontally. Each part has a header, a body and a footer table, and the rows of the two
// parts are kept the same height so that they line up.
//
// This file knows that markup. It fixes and unfixes columns the way a user does, and checks both
// parts against the column options and the data view, so the column fixing specs (one per feature
// combined with column fixing) read as behaviour.
import { expect } from 'vitest';
import { click } from '#harness';

/** How far apart (px) the matching rows and tables of the two parts may be. */
const TOLERANCE = 1;

/** The header, body and footer tables of the fixed part (empty jQuery objects when nothing is fixed). */
export function fixedPart($grid) {
    return {
        header: $grid.igGrid('fixedHeadersTable'),
        body: $grid.igGrid('fixedBodyContainer').children('table'),
        footer: $grid.igGrid('fixedFootersTable'),
    };
}

/** The header, body and footer tables of the unfixed part. Without fixed headers the header is the body table. */
export function unfixedPart($grid) {
    return {
        header: $grid.igGrid('headersTable'),
        body: $grid,
        footer: $grid.igGrid('footersTable'),
    };
}

/** Fixes the column the way a user does: see `toggleFixing`. */
export function fixColumn($grid, key) {
    return toggleFixing($grid, key, true);
}

/** Unfixes the column the way a user does: see `toggleFixing`. */
export function unfixColumn($grid, key) {
    return toggleFixing($grid, key, false);
}

/**
 * Clicks "Fix column" or "Unfix column" in the column's feature chooser (the gear in its header),
 * which is where the command is when another feature (Filtering, Hiding, …) puts a feature chooser
 * there, or else the pin button in the header.
 */
async function toggleFixing($grid, key, fix) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    if (isFixed($grid, key) === fix) {
        throw new Error(`Column ${key} is ${fix ? 'already' : 'not'} fixed.`);
    }
    const $gear = $(`#${id}_featureChooser_headerButton_${key}`);
    if ($gear.length) {
        await click($gear);
        await click($(`#${id}_featurechooser_dd_li_${key}_ColumnFixing`));
        // The drop-down closes with an animation. Clicking a gear while one is still closing
        // toggles that one instead of opening the next.
        await expect.poll(() => $(`#${id}_featureChooser_dd_${key}_popover`).is(':visible'), { timeout: 3000 }).toBe(false);
    } else {
        await click($(`#${id}_header_cell_fixing_${key}`));
    }
    expect(isFixed($grid, key), `${key} ${fix ? 'fixed' : 'unfixed'}`).toBe(fix);
}

function isFixed($grid, key) {
    return !!$grid.igGrid('option', 'columns').find((column) => column.key === key).fixed;
}

/**
 * Checks that the grid is split as `fixed` and `unfixed` say (column keys, in the order of the
 * column options; hidden columns included) and that both parts show what they should:
 *
 * - the column options list the fixed columns first, flagged `fixed`, then the unfixed ones, and
 *   `hasFixedColumns` agrees; with nothing fixed, the fixed part is not rendered at all;
 * - each part's header shows its visible columns: `headerRows` rows (the header row, plus the filter
 *   row of igGridFiltering, …) with a cell for each of its columns and the header texts;
 * - the `<col>` widths of each part's header, body and footer tables are the column widths, and the
 *   tables are as wide as their columns;
 * - each part's body shows the records of the data view, with the values of its columns;
 * - the two parts line up (see `expectPartsAligned`).
 */
export function expectSplitLayout($grid, { fixed, unfixed, headerRows = 1 }) {
    const grid = $grid.data('igGrid');
    const columns = grid.options.columns;
    expect(columns.map(({ key, fixed: isFixedColumn }) => (isFixedColumn ? `${key} (fixed)` : key)), 'column options')
        .toEqual([...fixed.map((key) => `${key} (fixed)`), ...unfixed]);
    expect(grid.hasFixedColumns(), 'hasFixedColumns').toBe(fixed.length > 0);

    const records = grid.dataSource.dataView();
    const shown = (keys) => keys.map((key) => columns.find((column) => column.key === key)).filter((column) => !column.hidden);
    expect(describePart(unfixedPart($grid)), 'unfixed part').toEqual(expectedPart(shown(unfixed), records, headerRows));
    if (fixed.length) {
        expect(describePart(fixedPart($grid)), 'fixed part').toEqual(expectedPart(shown(fixed), records, headerRows));
        expectPartsAligned($grid);
    } else {
        const part = fixedPart($grid);
        expect(grid.fixedContainer().length + part.header.length + part.body.length + part.footer.length, 'fixed part rendered').toBe(0);
    }
}

/** What a part shows, in the shape `expectedPart` builds. */
function describePart(part) {
    const $ = window.jQuery;
    const map = ($elements, fn) => $elements.map((_, element) => [fn($(element))]).get();
    return {
        headerTexts: map(part.header.children('thead').children('tr').first().children('th'), ($th) => $th.text().trim()),
        headerRows: map(part.header.children('thead').children('tr'), ($row) => map($row.children('th, td'), cellKey)),
        colWidths: mapValues(part, ($table) => map($table.children('colgroup').children('col'), ($col) => $col[0].style.width)),
        tableWidths: mapValues(part, ($table) => $table[0].style.width),
        rows: map(part.body.children('tbody').children('tr'), ($row) => map($row.children('td'), ($td) => plain($td.text()))),
    };
}

function expectedPart(columns, records, headerRows) {
    const keys = columns.map(({ key }) => key);
    const widths = columns.map(({ width }) => width);
    const total = `${widths.reduce((sum, width) => sum + parseInt(width, 10), 0)}px`;
    return {
        headerTexts: columns.map(({ headerText }) => headerText),
        headerRows: Array.from({ length: headerRows }, () => keys),
        colWidths: { header: widths, body: widths, footer: widths },
        tableWidths: { header: total, body: total, footer: total },
        rows: records.map((record) => keys.map((key) => plain(record[key]))),
    };
}

/** The key of the column a header or filter cell belongs to (`<grid id>_<key>`). */
function cellKey($cell) {
    const ref = $cell.attr('id') || $cell.attr('aria-describedby') || '';
    return ref.slice(ref.indexOf('_') + 1);
}

/** A value as the cell shows it, without line breaks and white space (`beer0<br /> a` → `beer0a`). */
function plain(value) {
    return String(value ?? '').replace(/<br\s*\/?>/gi, '').replace(/\s+/g, '');
}

function mapValues(object, fn) {
    return Object.fromEntries(Object.entries(object).map(([name, value]) => [name, fn(value)]));
}

/**
 * Checks that the fixed and unfixed parts line up: their header, body and footer tables are as
 * high as each other, every fixed row is as high as the unfixed row beside it and at the same
 * height on the page, and both bodies are scrolled to the same position.
 */
export function expectPartsAligned($grid) {
    const fixed = fixedPart($grid);
    const unfixed = unfixedPart($grid);
    const heights = (part) => mapValues(part, ($table) => Math.round($table.outerHeight()));
    expect(withinTolerance(heights(fixed), heights(unfixed)), 'table heights (fixed part)').toEqual(heights(unfixed));

    const boxes = ($table) => $table.children('tbody').children('tr').map((_, row) => {
        const { top, height } = row.getBoundingClientRect();
        return [[Math.round(top), Math.round(height)]];
    }).get();
    const unfixedRows = boxes(unfixed.body);
    expect(withinTolerance(boxes(fixed.body), unfixedRows), 'row tops and heights (fixed part)').toEqual(unfixedRows);

    expect($grid.igGrid('fixedBodyContainer').scrollTop(), 'scrollTop of the fixed rows').toBe($grid.igGrid('scrollContainer').scrollTop());
}

/** `actual`, with every number within TOLERANCE of the matching number in `expected` replaced by that number. */
function withinTolerance(actual, expected) {
    if (typeof actual === 'number' && typeof expected === 'number') {
        return Math.abs(actual - expected) <= TOLERANCE ? expected : actual;
    }
    if (actual && expected && typeof actual === 'object' && typeof expected === 'object') {
        const result = Array.isArray(actual) ? [] : {};
        for (const name of Object.keys(actual)) {
            result[name] = withinTolerance(actual[name], expected[name]);
        }
        return result;
    }
    return actual;
}
