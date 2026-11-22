// A grid with igGridColumnFixing renders in two parts: the fixed columns in tables of their own
// (inside `<grid id>_mainFixedContainer`) and the other columns in the grid's own tables, which
// scroll horizontally. Each part has a header, a body and a footer table, and the rows of the two
// parts are kept the same height so that they line up.
//
// This file knows that markup. It fixes, unfixes, hides and shows columns the way a user does, and
// checks both parts against the column options and the data view, so the column fixing specs (one
// per feature combined with column fixing) read as behaviour. Fixing, unfixing and the checks work
// for an igTreeGrid with igTreeGridColumnFixing as well (see `gridOf`).
import { expect, vi } from 'vitest';
import { click, clickExactly, waitForEvent } from '#harness';

/** How far apart (px) the matching rows and tables of the two parts may be. */
const TOLERANCE = 1;

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/** The header, body and footer tables of the fixed part (empty jQuery objects when nothing is fixed). */
export function fixedPart($grid) {
    return {
        header: gridOf($grid).fixedHeadersTable(),
        body: gridOf($grid).fixedBodyContainer().children('table'),
        footer: gridOf($grid).fixedFootersTable(),
    };
}

/** The header, body and footer tables of the unfixed part. Without fixed headers the header is the body table. */
export function unfixedPart($grid) {
    return {
        header: gridOf($grid).headersTable(),
        body: $grid,
        footer: gridOf($grid).footersTable(),
    };
}

/** The body rows of each part: the fixed part's (empty when nothing is fixed) and the unfixed part's. */
export function bodyRows($grid) {
    return {
        fixed: fixedPart($grid).body.children('tbody').children('tr'),
        unfixed: $grid.children('tbody').children('tr'),
    };
}

/** The cell of a column in a body row, in whichever part the column is. */
export function cellOf($grid, index, key) {
    const { fixed, unfixed } = bodyRows($grid);
    return fixed.eq(index).add(unfixed.eq(index)).children(`td[aria-describedby='${$grid.attr('id')}_${key}']`);
}

/** `left` (the fixed part is left of the unfixed part, the default) or `right`. */
export function fixingDirection($grid) {
    return $grid.data('igGridColumnFixing').options.fixingDirection;
}

/**
 * The width (px) of a vertical scrollbar in the test browser, 0 when scrollbars take no room. The
 * grid makes room for its scrollbars by this much (it pads or narrows the last column, and fits
 * the horizontal scrollbar beside the vertical one), so geometry checks take it from here.
 */
export function scrollbarWidth() {
    return window.jQuery.ig.util.getScrollWidth();
}

/**
 * The horizontal scrollbar under the unfixed part: `container` is the bar the user sees, `inner` the
 * element inside it whose width is the width the bar scrolls through. With continuous row
 * virtualization the bar is a scroll container of its own (`<grid id>_horizontalScrollContainer`).
 */
export function horizontalScrollbar($grid) {
    const $virtual = gridOf($grid).container().find(`#${$grid.attr('id')}_horizontalScrollContainer`);
    if ($virtual.length) {
        return { container: $virtual, inner: $virtual.children('div') };
    }
    return {
        container: gridOf($grid).container().find(`#${$grid.attr('id')}_hscroller_container`),
        inner: gridOf($grid).container().find(`#${$grid.attr('id')}_hscroller_inner`),
    };
}

/** The `style.width` of each `<col>` of a table, as numbers (px). */
export function colWidths($table) {
    return $table.children('colgroup').children('col').map((_, col) => parseFloat(col.style.width)).get();
}

/**
 * Checks that the fixed part is as tall as the unfixed part beside it and starts at the same height.
 * The unfixed part is everything the grid shows beside the fixed part: its header, its rows, the
 * horizontal scrollbar and its footer, whichever the grid has.
 */
export function expectPartsSameHeight($grid) {
    const $fixed = gridOf($grid).fixedContainer();
    const $unfixed = gridOf($grid).container().children(':visible').not($fixed).not(`#${$grid.attr('id')}_caption`);
    const box = ($elements) => {
        const rects = $elements.map((_, element) => element.getBoundingClientRect()).get();
        return {
            top: Math.round(Math.min(...rects.map(({ top }) => top))),
            bottom: Math.round(Math.max(...rects.map(({ bottom }) => bottom))),
        };
    };
    expect($fixed.length, 'fixed part rendered').toBe(1);
    const unfixed = box($unfixed);
    expect(withinTolerance(box($fixed), unfixed), 'top and bottom of the fixed part').toEqual(unfixed);
}

/**
 * Fixes the column the way a user does: see `toggleFixing`. `key` can also be the key (or generated
 * identifier) of a top-level multi-column header, which is fixed with all its columns.
 */
export function fixColumn($grid, key) {
    return toggleFixing($grid, key, true);
}

/** Unfixes the column (or top-level multi-column header) the way a user does: see `toggleFixing`. */
export function unfixColumn($grid, key) {
    return toggleFixing($grid, key, false);
}

/**
 * Clicks "Fix column" or "Unfix column" in the column's feature chooser (the gear in its header),
 * which is where the command is when another feature (Filtering, Hiding, …) puts a feature chooser
 * there, or else the pin button in the header (a multi-column header has only the pin button).
 */
async function toggleFixing($grid, key, fix) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    if (isFixed($grid, key) === fix) {
        throw new Error(`Column ${key} is ${fix ? 'already' : 'not'} fixed.`);
    }
    if ($(`#${id}_featureChooser_headerButton_${key}`).length) {
        await clickFeatureChooserItem($grid, key, 'ColumnFixing');
    } else {
        await click($(`#${id}_header_cell_fixing_${key}`));
    }
    expect(isFixed($grid, key), `${key} ${fix ? 'fixed' : 'unfixed'}`).toBe(fix);
}

/** Whether the column, or the top-level multi-column header with this key or identifier, is fixed. */
function isFixed($grid, key) {
    const column = gridOf($grid).options.columns.find((col) => col.key === key)
        ?? $grid.igGridMultiColumnHeaders('getMultiColumnHeaders').find(({ identifier }) => identifier === key);
    return !!column.fixed;
}

/**
 * Opens the column's feature chooser (the gear in its header), clicks the item of `feature`
 * (`'ColumnFixing'`, `'Hiding'`, …) and waits until the feature chooser has closed.
 */
export async function clickFeatureChooserItem($grid, key, feature) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    await click($(`#${id}_featureChooser_headerButton_${key}`));
    await click($(`#${id}_featurechooser_dd_li_${key}_${feature}`));
    // The drop-down closes with an animation. Clicking a gear while one is still closing
    // toggles that one instead of opening the next.
    await expect.poll(() => $(`#${id}_featureChooser_dd_${key}_popover`).is(':visible'), { timeout: 3000 }).toBe(false);
}

/**
 * Hides the column the way a user does, with "Hide" in its feature chooser (igGridHiding), or with
 * the hide button in its header where it has no feature chooser (a column under a multi-column
 * header), and resolves once it is hidden: igGridHiding hides it on a timer.
 */
export async function hideColumn($grid, key) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const hidden = waitForEvent($grid, 'iggridhidingcolumnhidden');
    if ($(`#${id}_featureChooser_headerButton_${key}`).length) {
        await clickFeatureChooserItem($grid, key, 'Hiding');
    } else {
        // Every hide button has the same title and text, so only a test id finds this one.
        await clickExactly(gridOf($grid).container().find(`th[id='${id}_${key}'] a[data-hiding-indicator]`));
    }
    await hidden;
    expect(gridOf($grid).options.columns.find((column) => column.key === key).hidden, `${key} hidden`).toBe(true);
}

/** The header cell of a column, in either part. */
export function headerCell($grid, key) {
    return gridOf($grid).container().find(`th[id='${$grid.attr('id')}_${key}']`);
}

/**
 * Shows a hidden column the way a user does (igGridHiding): clicks the hidden-column indicator on
 * the `side` (`left`, `right`) of the header of column `key`, then the hidden column `headerText` in
 * the drop-down that opens, and resolves once that column is shown.
 */
export async function showFromIndicator($grid, key, side, headerText) {
    const $ = window.jQuery;
    const openDropDown = () => $(`div[data-hiding-inddropdown='${$grid.attr('id')}']`).filter(':visible');
    const th = headerCell($grid, key)[0];
    const strip = th.querySelector(`div[data-hiddencolindicator=${side}] > span`);
    const thBox = th.getBoundingClientRect();
    const stripBox = strip.getBoundingClientRect();
    // The indicator is a strip much taller than the header, which clips it, so the click goes to
    // the middle of the part inside the header. Every strip has the same title and no text, so
    // only a test id finds this one.
    await clickExactly(strip, { position: { x: stripBox.width / 2, y: thBox.top + thBox.height / 2 - stripBox.top } });
    await vi.waitFor(() => {
        const $dropDown = openDropDown();
        if ($dropDown.length !== 1 || $dropDown.data('isAnimating')) {
            throw new Error(`The hidden-column drop-down of ${key} did not open.`);
        }
    }, { timeout: 3000 });
    const shown = waitForEvent($grid, 'iggridhidingcolumnshown');
    await click(openDropDown().find('li.ui-iggrid-hiding-dropdown-ddlistitemicons')
        .filter((_, li) => li.textContent === headerText));
    await shown;
}

/**
 * Checks that the grid is split as `fixed` and `unfixed` say (column keys, in the order of the
 * column options; hidden columns included) and that both parts show what they should:
 *
 * - the column options list the fixed columns first, flagged `fixed`, then the unfixed ones (the
 *   other way round with `fixingDirection: 'right'`), and `hasFixedColumns` agrees; with nothing
 *   fixed, the fixed part is not rendered at all;
 * - each part's header shows its visible columns: `headerRows` rows (the header row, plus the filter
 *   row of igGridFiltering, …) with a cell for each of its columns and the header texts (unless
 *   `headers` is false: with multi-column headers a column's cell is in the header row of its level,
 *   so check those rows with `multicolumnheaders/headers.js` instead);
 * - the `<col>` widths of each part's header, body and footer tables are the column widths, and the
 *   tables are as wide as their columns (unless `widths` is false: a virtual grid narrows its last
 *   column for the vertical scrollbar);
 * - each part's body shows the records of the data view, with the values of its columns (a grid
 *   with row virtualization renders only the records around the rows in view: its rows are compared
 *   with as many records as it renders from the record at index `firstRecord` of the data view, 0
 *   unless it is given, so check a scrolled grid with the index of the first record it should render;
 *   a tree grid keeps the rows under a collapsed row rendered but hidden, so its shown rows are
 *   compared with its flat data view, which holds the records of the rows it shows);
 * - each row of each part's footer (the summary rows of igGridSummaries) has a cell for each of the
 *   part's visible columns, and a cell in front of them for each non-data column of the part;
 * - the two parts line up (see `expectPartsAligned`);
 * - the grid's non-data columns (the row selectors, …) are in the part `nonData` names (`'fixed'` or
 *   `'unfixed'`; leave it out for a grid without them), in front of its columns: a `<col data-skip>`
 *   in each of its tables, counted in the table's width, and a cell in each of its header rows. The
 *   other part has none, and `hasFixedDataSkippedColumns` agrees. A grid whose non-data columns are
 *   fixed has a fixed part even when no column is fixed.
 */
export function expectSplitLayout($grid, { fixed, unfixed, nonData, headerRows = 1, headers = true, widths = true, firstRecord = 0 }) {
    const grid = $grid.data('igGrid');
    const columns = grid.options.columns;
    const fixedKeys = fixed.map((key) => `${key} (fixed)`);
    expect(columns.map(({ key, fixed: isFixedColumn }) => (isFixedColumn ? `${key} (fixed)` : key)), 'column options')
        .toEqual(fixingDirection($grid) === 'right' ? [...unfixed, ...fixedKeys] : [...fixedKeys, ...unfixed]);
    expect(!!grid.hasFixedColumns(), 'hasFixedColumns').toBe(fixed.length > 0 || nonData === 'fixed');
    expect(!!grid.hasFixedDataSkippedColumns(), 'hasFixedDataSkippedColumns').toBe(nonData === 'fixed');

    const tree = $grid.data('igTreeGrid') !== undefined;
    const dataView = tree ? grid.dataSource.flatDataView() : grid.dataSource.dataView();
    const records = grid.options.rowVirtualization || grid.options.virtualization
        ? dataView.slice(firstRecord, firstRecord + $grid.children('tbody').children('tr').length)
        : dataView;
    const shown = (keys) => keys.map((key) => columns.find((column) => column.key === key)).filter((column) => !column.hidden);
    // The widths of the non-data columns, in whichever part they are.
    const nonDataWidths = fixedPart($grid).body.add($grid).children('colgroup').children('col[data-skip]')
        .map((_, col) => col.style.width).get();
    const expectPart = (side, part, keys) => {
        const actual = describePart(part, tree);
        // How many footer rows a part has is checked by `expectPartsAligned`: as many as the other part.
        const expected = expectedPart(shown(keys), records, headerRows, side === nonData ? nonDataWidths : [], actual.footerRows.length);
        for (const description of [actual, expected]) {
            if (!headers) {
                delete description.headerTexts;
                delete description.headerRows;
            }
            if (!widths) {
                delete description.colWidths;
                delete description.tableWidths;
            }
        }
        expect(actual, `${side} part`).toEqual(expected);
    };
    expectPart('unfixed', unfixedPart($grid), unfixed);
    if (fixed.length || nonData === 'fixed') {
        expectPart('fixed', fixedPart($grid), fixed);
        expectPartsAligned($grid);
    } else {
        const part = fixedPart($grid);
        expect(grid.fixedContainer().length + part.header.length + part.body.length + part.footer.length, 'fixed part rendered').toBe(0);
    }
}

/** What a part shows, in the shape `expectedPart` builds; only the rows that are shown with `shownRows`. */
function describePart(part, shownRows) {
    const $ = window.jQuery;
    const map = ($elements, fn) => $elements.map((_, element) => [fn($(element))]).get();
    return {
        headerTexts: map(part.header.children('thead').children('tr').first().children('th').not('[data-skip]'), ($th) => $th.text().trim()),
        headerRows: map(part.header.children('thead').children('tr'), ($row) => map($row.children('th, td'), cellKey)),
        nonDataColumns: mapValues(part, ($table) => $table.children('colgroup').children('col[data-skip]').length),
        colWidths: mapValues(part, ($table) => map($table.children('colgroup').children('col'), ($col) => $col[0].style.width)),
        tableWidths: mapValues(part, ($table) => $table[0].style.width),
        rows: map(part.body.children('tbody').children(shownRows ? 'tr:visible' : 'tr'), ($row) => map($row.children('td'), ($td) => plain($td.text()))),
        footerRows: map(part.footer.children('tfoot').children('tr'), ($row) => map($row.children('th, td'), cellKey)),
    };
}

function expectedPart(columns, records, headerRows, nonDataWidths, footerRows) {
    const keys = columns.map(({ key }) => key);
    const widths = [...nonDataWidths, ...columns.map(({ width }) => width)];
    const total = `${widths.reduce((sum, width) => sum + parseInt(width, 10), 0)}px`;
    const count = nonDataWidths.length;
    return {
        headerTexts: columns.map(({ headerText }) => headerText),
        headerRows: Array.from({ length: headerRows }, () => [...nonDataWidths.map(() => NON_DATA), ...keys]),
        nonDataColumns: { header: count, body: count, footer: count },
        colWidths: { header: widths, body: widths, footer: widths },
        tableWidths: { header: total, body: total, footer: total },
        rows: records.map((record) => keys.map((key) => plain(record[key]))),
        footerRows: Array.from({ length: footerRows }, () => [...nonDataWidths.map(() => NON_DATA), ...keys]),
    };
}

/** What `cellKey` gives for the header or footer cell of a non-data column (`data-skip`). */
const NON_DATA = '(non-data)';

/** The key of the column a header, filter or footer cell belongs to (`<grid id>_<key>`), or `NON_DATA`. */
function cellKey($cell) {
    if ($cell.is('[data-skip]')) {
        return NON_DATA;
    }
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
 * high as each other, every fixed row (data row or footer row, such as a summary row of
 * igGridSummaries) is as high as the unfixed row beside it and at the same height on the page, and
 * both bodies are scrolled to the same position (unless the grid has continuous virtualization).
 */
export function expectPartsAligned($grid) {
    const fixed = fixedPart($grid);
    const unfixed = unfixedPart($grid);
    const heights = (part) => mapValues(part, ($table) => Math.round($table.outerHeight()));
    expect(withinTolerance(heights(fixed), heights(unfixed)), 'table heights (fixed part)').toEqual(heights(unfixed));

    const boxes = ($rows) => $rows.map((_, row) => {
        const { top, height } = row.getBoundingClientRect();
        return [[Math.round(top), Math.round(height)]];
    }).get();
    const unfixedRows = boxes(unfixed.body.children('tbody').children('tr'));
    expect(withinTolerance(boxes(fixed.body.children('tbody').children('tr')), unfixedRows), 'row tops and heights (fixed part)').toEqual(unfixedRows);
    const unfixedFooterRows = boxes(unfixed.footer.children('tfoot').children('tr'));
    expect(withinTolerance(boxes(fixed.footer.children('tfoot').children('tr')), unfixedFooterRows), 'footer row tops and heights (fixed part)')
        .toEqual(unfixedFooterRows);

    // With continuous virtualization the rows do not scroll in a scroll container (the grid renders
    // the rows in view instead), and the row positions above are what has to match.
    const $rows = gridOf($grid).scrollContainer();
    if ($rows.length) {
        expect(gridOf($grid).fixedBodyContainer().scrollTop(), 'scrollTop of the fixed rows').toBe($rows.scrollTop());
    }
}

/** Destroys the grid and checks that it does not throw, the grid's markup is gone and the table is left. */
export function expectDestroyed($grid) {
    const id = $grid.attr('id');
    expect(() => $grid.igGrid('destroy')).not.toThrow();
    expect(document.getElementById(`${id}_container`)).toBeNull();
    expect(document.getElementById(`${id}_mainFixedContainer`)).toBeNull();
    expect($grid.data('igGrid')).toBeUndefined();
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
