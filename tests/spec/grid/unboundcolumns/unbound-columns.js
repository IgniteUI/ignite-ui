// The grids the unbound column specs start from, and what they render. igGrid marks each data cell
// with the header it belongs to (`aria-describedby="<grid id>_<column key>"`), so cells are found
// by column key, also in an igHierarchicalGrid, whose rows start with an expander cell.
import { createGrid, dataRows } from '#harness';
import { productColumns, products } from './data.js';

/** The product name without its color and size: "HL Road Frame - Black, 58" → "HL Road Frame". */
function simpleName({ Name, Color, Size }) {
    return Name.replace(Color, '').replace(`, ${Size}`, '').replace(' - ', '').trim();
}

/** A dataBound handler that writes each record's name without color and size into SimpleName. */
export function setSimpleNames(event, ui) {
    for (const record of ui.owner.dataSource.data()) {
        record.SimpleName = simpleName(record);
    }
}

/**
 * The old page's first grid: `products()` with `productColumns()`, checkboxes for bool columns and
 * the names without color and size written by a dataBound handler, without a primary key (row ids
 * are indexes). The Total column names its formula, CalculateTotal: the grid looks it up on
 * `window`, so it is defined there (each spec file has a window of its own).
 */
export function productsGrid(options) {
    window.CalculateTotal = (record) => record.ListPrice * record.ReorderPoint;
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: 400,
        renderCheckboxes: true,
        tabIndex: 1,
        localSchemaTransform: false,
        dataBound: setSimpleNames,
        ...options,
    });
}

/** The cell of the column `key` in a data row. */
export function cellOf(row, key) {
    const $row = window.jQuery(row);
    return $row.children(`td[aria-describedby='${$row.closest('table').attr('id')}_${key}']`);
}

/** The cells of the column `key` in every data row, in order. */
export function columnCells($grid, key) {
    return dataRows($grid).children(`td[aria-describedby='${$grid.attr('id')}_${key}']`);
}

/** The text of the column `key` in every data row, trimmed (an empty cell holds `&nbsp;`). */
export function textsOf($grid, key) {
    return columnCells($grid, key).map((_, cell) => cell.textContent.trim()).get();
}

/** The keys of the columns of a data row's cells, in order (an expander cell has none). */
export function cellKeys(row) {
    const $row = window.jQuery(row);
    const prefix = `${$row.closest('table').attr('id')}_`;
    return $row.children('td[aria-describedby]').map((_, cell) => cell.getAttribute('aria-describedby').slice(prefix.length)).get();
}

/**
 * What the checkbox in a cell shows: `checked` or `unchecked`. igGrid renders both with the check
 * icon and covers it with `ui-igcheckbox-small-off` when unchecked; `aria-checked` says the same.
 * Anything else (no checkbox, or the two disagreeing) is returned as it is, to fail the comparison.
 */
export function checkboxState(cell) {
    const $box = window.jQuery(cell).find('span.ui-igcheckbox-container');
    const ariaChecked = $box.attr('aria-checked');
    const off = $box.find('span.ui-igcheckbox-small-off').length > 0;
    const on = $box.find('span.ui-icon-check').length > 0;
    if ($box.length === 1 && on && ariaChecked === 'true' && !off) {
        return 'checked';
    }
    if ($box.length === 1 && on && ariaChecked === 'false' && off) {
        return 'unchecked';
    }
    return `boxes: ${$box.length}, aria-checked: ${ariaChecked}, check icon: ${on}, off: ${off}`;
}

/** `checkboxState` of the column `key` in every data row. */
export function checkboxStates($grid, key) {
    return columnCells($grid, key).map((_, cell) => checkboxState(cell)).get();
}
