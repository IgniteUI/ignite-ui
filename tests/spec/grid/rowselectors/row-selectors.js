// The parts of igGridRowSelectors the specs look at, found the way the widget renders them: a
// `<th class="ui-iggrid-rowselector-class">` at the start of every data row (after the expander
// cell in a hierarchical grid, in the fixed table when columns are fixed on the left) with the row
// number (`span.ui-iggrid-rowselector-row-number`) and the checkbox (`span[name='chk']`), the header
// cell `th.ui-iggrid-rowselector-header` with the header checkbox (`span[name='hchk']`, only with
// multiple selection), and a `<col data-role="rs">` in each colgroup. Written for the grid specs; the
// tree grid's row selectors render the same markup, and the helpers work on an igTreeGrid created on
// a `<table>` too (see `gridOf`).
//
// A checkbox is `<span name="chk" data-chk="on|off" data-role="checkbox"><span class="ui-icon
// ui-icon-check ui-igcheckbox-normal-on|off"></span></span>`: the icon has `ui-icon-check` whether
// it is checked or not.
import { clickExactly } from '#harness';

const jq = () => window.jQuery;

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/** The header tables of a grid: the one with the column headers and, with fixed columns, the fixed one. */
function headerTables($grid) {
    return gridOf($grid).headersTable().add(gridOf($grid).fixedHeadersTable());
}

/** The tables with the data rows: the grid's own and, with fixed columns, the fixed one. */
function bodyTables($grid) {
    return $grid.add(gridOf($grid).fixedTable());
}

/** The row selectors' header cell (`th.ui-iggrid-rowselector-header`) of the header row. */
export function headerCell($grid) {
    return headerTables($grid).children('thead').find('th.ui-iggrid-rowselector-header');
}

/** The header checkbox (`span[name='hchk']`), which checks every row; empty without one. */
export function headerCheckbox($grid) {
    return headerCell($grid).children("span[name='hchk']");
}

/** The row selector cells of the grid's data rows (not those of child grids), in order. */
export function rowSelectorCells($grid) {
    return bodyTables($grid).children('tbody').children('tr').children('th.ui-iggrid-rowselector-class');
}

/** The row selector cell of a row. */
export function rowSelectorOf(row) {
    return jq()(row).children('th.ui-iggrid-rowselector-class');
}

/** The checkbox of a row's row selector. */
export function checkboxOf(row) {
    return rowSelectorOf(row).children("span[name='chk']");
}

/** The number a row selector cell shows, as text (`''` without row numbering). */
export function numberOf(cell) {
    return jq()(cell).children('span.ui-iggrid-rowselector-row-number').text();
}

/** The numbers of all row selector cells of the grid, as numbers. */
export function rowNumbers($grid) {
    return rowSelectorCells($grid).map((_, cell) => Number(numberOf(cell))).get();
}

/** The width of the row selector column, from its `<col data-role="rs">` in `table`. */
export function columnWidth(table) {
    return jq()(table).children('colgroup').children("col[data-role='rs']")[0]?.style.width;
}

/**
 * `'on'` or `'off'` when the `data-chk` of a checkbox (a row's or the header's) and its icon
 * agree, else a description of both.
 */
export function checkState(checkbox) {
    const $checkbox = jq()(checkbox);
    if ($checkbox.length !== 1) {
        return `${$checkbox.length} checkboxes`;
    }
    const state = $checkbox.attr('data-chk');
    const $icon = $checkbox.children('span');
    const on = $icon.hasClass('ui-igcheckbox-normal-on');
    const icon = on === $icon.hasClass('ui-igcheckbox-normal-off') ? 'unclear' : on ? 'on' : 'off';
    return state === icon ? state : `data-chk=${state} icon=${icon}`;
}

/** The check state (see `checkState`) of the checkbox of every row of the grid. */
export function checkStates($grid) {
    return rowSelectorCells($grid).map((_, cell) => checkState(jq()(cell).children("span[name='chk']"))).get();
}

/**
 * Whether a data row shows as selected, with all that shows it: `aria-selected`, the selected class
 * on each of its data cells and on its row selector cell, and its checkbox when it has one. Pass the
 * row of the fixed table too when columns are fixed. Returns `'selected'`, `'not selected'`, or a
 * description of the mismatch.
 */
export function selectionState(...rows) {
    const $rows = jq()(rows.flatMap((row) => jq()(row).get()));
    const aria = $rows.first().attr('aria-selected') === 'true';
    const $cells = $rows.children('td').not('[data-skip], [data-parent], .ui-iggrid-expandcolumn');
    const cells = $cells.filter('.ui-iggrid-selectedcell').length;
    const $selector = $rows.children('th.ui-iggrid-rowselector-class');
    const selector = $selector.hasClass('ui-iggrid-selectedcell');
    const $checkbox = $selector.children("span[name='chk']");
    const check = $checkbox.length ? checkState($checkbox) : null;
    if (aria && cells === $cells.length && selector && (check === null || check === 'on')) {
        return 'selected';
    }
    if (!aria && cells === 0 && !selector && (check === null || check === 'off')) {
        return 'not selected';
    }
    return `aria-selected=${aria} selected cells=${cells}/${$cells.length} row selector selected=${selector} checkbox=${check}`;
}

/** Clicks a row's checkbox. */
export function clickCheckbox(row) {
    // The checkboxes have no text: a locator built from role and text would match all of them.
    return clickExactly(checkboxOf(row));
}

/** Clicks the header checkbox. */
export function clickHeaderCheckbox($grid) {
    return clickExactly(headerCheckbox($grid));
}

/**
 * Clicks a row selector cell away from its checkbox and number: at its left edge, where only the
 * (hidden) row indicator icon is.
 */
export function clickRowSelector(row, options = {}) {
    return clickExactly(rowSelectorOf(row), { position: { x: 3, y: 3 }, ...options });
}

/** The overlay that offers to select (`'select'`) or deselect (`'deselect'`) the records of every page. */
export function pagingOverlay($grid, kind) {
    return gridOf($grid).container().find(`#${$grid.attr('id')}_${kind}_all_overlay`);
}
