// What igGridSelection shows on a grid, and selecting with the mouse, found the way the feature marks
// the markup:
//
// - a selected cell has the classes `ui-iggrid-selectedcell ui-state-active` and
//   `aria-selected="true"`;
// - a selected row has `aria-selected="true"` and the selected classes on each of its data cells (not
//   on cells with `data-skip`, such as a group row's indent cell, nor on a hierarchical grid's
//   expander cell);
// - the active cell or row, the one the arrow keys move from, has `ui-iggrid-activecell` or
//   `ui-iggrid-activerow` with `ui-state-focus`, and holds the focus.
//
// Rows are named `row <index>`, cells `row <index> › <column key>`. The index counts the rows of the
// grid's own body (not the container rows of child grids), as igGrid's `rowAt` and `cellAt` do, and
// group rows count. With fixed columns a row has a part in the fixed table and one in the grid's own
// table, at the same index, and both are read. Written for the grid specs; the tree grid renders the
// same marks.
import { clickExactly, dragAndDrop, press } from '#harness';

const jq = () => window.jQuery;

const SELECTED = ['ui-iggrid-selectedcell', 'ui-state-active'];

/** The tables with the grid's body rows: the grid's own and, with fixed columns, the fixed one. */
function bodyTables($grid) {
    const $fixed = $grid.data('igGrid').hasFixedColumns() ? $grid.igGrid('fixedTable') : jq()();
    return $grid.add($fixed);
}

/** The rows of a body table, without the container rows of child grids. */
function rowsOf(table) {
    return jq()(table).children('tbody').children('tr').not('[data-container]');
}

/** The rows of the grid's body (in its own table), as a jQuery object. */
export function bodyRows($grid) {
    return rowsOf($grid);
}

/** The parts of the row at `index`: in the fixed table (when columns are fixed) and the grid's own. */
export function rowParts($grid, index) {
    return jq()(bodyTables($grid).get().map((table) => rowsOf(table)[index]).filter(Boolean));
}

/** The data cells of a row: not the cells with `data-skip`, `data-parent` or an expander. */
function dataCells($rows) {
    return $rows.children('td').not("[data-skip='true'], [data-parent], .ui-iggrid-expandcolumn");
}

/** The column key of a body cell, from its `aria-describedby` (`<grid id>_<key>`), else `''`. */
export function columnKeyOf(cell) {
    const $cell = jq()(cell);
    const gridId = $cell.closest('table').attr('id').replace(/_fixed$/, '');
    const describedBy = $cell.attr('aria-describedby') || '';
    return describedBy.startsWith(`${gridId}_`) ? describedBy.slice(gridId.length + 1) : '';
}

/** `row <index>` for a body row, `row <index> › <key>` for a cell (`› cell <n>` without a key). */
export function nameOf(element) {
    const $element = jq()(element);
    const $row = $element.closest('tr');
    const row = `row ${rowsOf($row.closest('table')).index($row)}`;
    if ($element.is('tr')) {
        return row;
    }
    return `${row} › ${columnKeyOf($element) || `cell ${$element.index()}`}`;
}

function hasAll($element, classes) {
    return classes.every((name) => $element.hasClass(name));
}

/** `'selected'` or `'not selected'` when the classes and `aria-selected` of a cell agree, else both. */
export function cellState(cell) {
    const $cell = jq()(cell);
    const aria = $cell.attr('aria-selected') === 'true';
    if (hasAll($cell, SELECTED) && aria) {
        return 'selected';
    }
    if (!$cell.hasClass('ui-iggrid-selectedcell') && !aria) {
        return 'not selected';
    }
    return `class=${$cell.attr('class')} aria-selected=${$cell.attr('aria-selected')}`;
}

/**
 * `'selected'` or `'not selected'` when the `aria-selected` of a row (its parts, with fixed columns)
 * and the selected classes of all its data cells agree, else a description of both.
 */
export function rowState(...rows) {
    const $rows = jq()(rows.flatMap((row) => jq()(row).get()));
    const aria = $rows.get().map((row) => row.getAttribute('aria-selected') === 'true');
    const $cells = dataCells($rows);
    const selected = $cells.filter((_, cell) => hasAll(jq()(cell), SELECTED)).length;
    if (aria.every(Boolean) && selected === $cells.length) {
        return 'selected';
    }
    if (!aria.some(Boolean) && $cells.filter('.ui-iggrid-selectedcell').length === 0) {
        return 'not selected';
    }
    return `aria-selected=${aria.join('/')} selected cells=${selected}/${$cells.length}`;
}

/** Whether the row or cell shows as active: the active class of its kind and `ui-state-focus`. */
export function isActive(element) {
    const $element = jq()(element);
    return $element.hasClass($element.is('tr') ? 'ui-iggrid-activerow' : 'ui-iggrid-activecell') &&
        $element.hasClass('ui-state-focus');
}

/**
 * What the grid's body shows as selected, by name (see the top of the file), in order. In row mode
 * every row that shows any selection: `row 1` when it shows as selected, else `row 1 (<state>)`
 * (see `rowState`). In cell mode every cell that shows any selection: `row 1 › Name`, or
 * `row 1 › Name (<state>)` (see `cellState`) when the marks do not agree.
 */
export function shownSelection($grid) {
    if ($grid.igGridSelection('option', 'mode') === 'row') {
        return rowsOf($grid).get().flatMap((_, index) => {
            const $parts = rowParts($grid, index);
            const state = rowState($parts);
            if (state === 'not selected') {
                return [];
            }
            return [state === 'selected' ? nameOf($parts.last()) : `${nameOf($parts.last())} (${state})`];
        });
    }
    return rowsOf($grid).get().flatMap((_, index) => dataCells(rowParts($grid, index))
        .filter((_, cell) => cellState(cell) !== 'not selected').get()
        .map((cell) => (cellState(cell) === 'selected' ? nameOf(cell) : `${nameOf(cell)} (${cellState(cell)})`)));
}

/**
 * The rows and cells of the grid's body that show as active (see `isActive`), by name; also those
 * with only one of the two classes, as `<name> (class=…)`.
 */
export function shownActive($grid) {
    const marked = bodyTables($grid).children('tbody').find('tr, td')
        .filter('.ui-iggrid-activerow, .ui-iggrid-activecell, .ui-state-focus')
        .filter((_, element) => jq()(element).closest('table').is(bodyTables($grid)));
    const names = marked.get().map((element) => (isActive(element) ? nameOf(element) : `${nameOf(element)} (class=${element.className})`));
    return [...new Set(names)];
}

/**
 * What igGridSelection reports as selected, by name: `row <index>` for each of `selectedRows` in row
 * mode, `row <index> › <key>` for each of `selectedCells` in cell mode (`selectedRow` and
 * `selectedCell` with `multipleSelection: false`, where the plural methods return `null`), in the
 * order of the rows and, within a row, of the columns.
 */
export function reportedSelection($grid) {
    const row = $grid.igGridSelection('option', 'mode') === 'row';
    const items = $grid.igGridSelection('option', 'multipleSelection')
        ? $grid.igGridSelection(row ? 'selectedRows' : 'selectedCells')
        : [$grid.igGridSelection(row ? 'selectedRow' : 'selectedCell')].filter(Boolean);
    return [...items]
        .sort((a, b) => (row ? a.index - b.index : a.rowIndex - b.rowIndex || a.index - b.index))
        .map((item) => (row ? `row ${item.index}` : `row ${item.rowIndex} › ${item.columnKey}`));
}

/** What igGridSelection reports as active, by name: `activeRow` in row mode, `activeCell` in cell mode. */
export function reportedActive($grid) {
    if ($grid.igGridSelection('option', 'mode') === 'row') {
        const active = $grid.igGridSelection('activeRow');
        return active ? `row ${active.index}` : null;
    }
    const active = $grid.igGridSelection('activeCell');
    return active ? `row ${active.rowIndex} › ${active.columnKey}` : null;
}

/** The cell of the row at `index` in the column with `key` (in the fixed part when it is fixed). */
export function cellOf($grid, index, key) {
    return dataCells(rowParts($grid, index)).filter((_, cell) => columnKeyOf(cell) === key);
}

/**
 * Clicks a cell (or a row, at its centre). `{ ctrl: true }` holds Control, `{ shift: true }` Shift.
 */
export function clickCell(cell, { ctrl = false, shift = false, ...options } = {}) {
    const modifiers = [...(ctrl ? ['Control'] : []), ...(shift ? ['Shift'] : [])];
    // Cell texts are not unique ("Product 1" is part of "Product 10"): only a test id finds the cell.
    return clickExactly(cell, modifiers.length ? { modifiers, ...options } : options);
}

/**
 * Selects a range of cells with the mouse: presses the button over the centre of `from`, moves the
 * pointer in steps to the centre of `to` and releases it there.
 */
export function dragSelect(from, to, { steps = 10 } = {}) {
    return dragAndDrop(from, to, { steps });
}

/** The name of the element that has the focus when it is a row or cell of the grid's body, else its tag and id. */
function focusedName($grid) {
    const element = document.activeElement;
    if (element && jq()(element).is('tr, td') && jq()(element).closest('table').is(bodyTables($grid))) {
        return nameOf(element);
    }
    return element ? `<${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}>` : 'nothing';
}

/**
 * The cell the user is on in cell mode with single selection, by name: the one cell that shows as
 * active and as selected, has the focus, and is the one igGridSelection reports as active and as
 * selected. When these disagree, what each of them is.
 */
export function currentCell($grid) {
    const marks = {
        active: shownActive($grid).join(', '),
        selected: shownSelection($grid).join(', '),
        focus: focusedName($grid),
        activeCell: reportedActive($grid),
        selectedCell: reportedSelection($grid).join(', '),
    };
    const names = new Set(Object.values(marks));
    if (names.size === 1 && marks.active && !marks.active.includes(',')) {
        return marks.active;
    }
    return Object.entries(marks).map(([mark, name]) => `${mark}: ${name || 'none'}`).join('; ');
}

/**
 * Clicks `start` and then presses each of `keys` (`'ArrowLeft'`, …) in turn. Resolves with the
 * `currentCell` after the click and after each key.
 */
export async function pressFrom($grid, start, keys) {
    await clickCell(start);
    const cells = [currentCell($grid)];
    for (const key of keys) {
        await press(`{${key}}`);
        cells.push(currentCell($grid));
    }
    return cells;
}
