// What the checkbox specs look at: a grid with boolean columns, and the checkboxes igGrid renders for
// them (`renderCheckboxes`) and the checkbox editor igGridUpdating puts over a cell while a row is
// edited. Keeping the markup knowledge here lets the specs read as behaviour.
import { createGrid } from '#harness';

/**
 * Six records. `Units` holds booleans but is a string column with `format: 'checkbox'`; `Bool1` and
 * `Bool2` are bool columns. Some records leave the bool fields out (undefined) or set them to null.
 */
export function records() {
    return [
        { ID: 1, Units: true, Description: 'Laptop', Bool1: false, Bool2: true },
        { ID: 2, Units: true, Description: 'Hamburger' },
        { ID: 3, Units: false, Description: 'Beer', Bool1: true, Bool2: false },
        { ID: 4, Description: null, Bool1: null },
        { ID: 5, Units: null, Description: 'trainers', Bool1: true, Bool2: false },
        { ID: 6, Units: false, Description: 'none', Bool1: false, Bool2: false },
    ];
}

export function columns() {
    return [
        { headerText: 'ID', key: 'ID', width: '80px' },
        { headerText: 'Units', key: 'Units', width: '80px', format: 'checkbox', dataType: 'string' },
        { headerText: 'Description', key: 'Description', width: '150px', dataType: 'string' },
        { headerText: 'Bool1', key: 'Bool1', width: '70px', dataType: 'bool' },
        { headerText: 'Bool2', key: 'Bool2', width: '80px', dataType: 'bool' },
    ];
}

/** The grid of the old QUnit page: `records()` with checkboxes for the bool columns. */
export function checkboxGrid({ features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        columns: columns(),
        dataSource: records(),
        renderCheckboxes: true,
        width: '480px',
        height: '300px',
        features,
        ...options,
    });
}

/** The `<td>` of a record's column. */
export function cell($grid, id, key) {
    return window.jQuery($grid.igGrid('cellById', id, key));
}

/** The checkbox container (`span.ui-igcheckbox-container`) the grid rendered in a cell. */
export function cellCheckbox($cell) {
    return $cell.children('span.ui-igcheckbox-container');
}

/**
 * The checkbox icons the grid rendered in the given cells, or in all cells of the given rows or grid,
 * in the markup `$.ig.formatCheckboxes` writes:
 * `<td><span class="ui-igcheckbox-container"><span class=""><span class="ui-icon ui-icon-check …">`.
 * The checkbox editor igGridUpdating adds while editing is not included.
 */
export function cellCheckboxes($within) {
    const $cells = $within.is('td') ? $within : $within.find('td');
    return cellCheckbox($cells).children('span').children('span.ui-icon.ui-icon-check');
}

/** Whether a checkbox icon the grid rendered shows as checked. */
export function isCellChecked(icon) {
    return !window.jQuery(icon).hasClass('ui-igcheckbox-small-off');
}

/** The checkbox editor (the igCheckboxEditor container) igGridUpdating shows in a cell while editing. */
export function editorCheckbox($cell) {
    return $cell.find('.ui-iggrid-editor .ui-checkbox-container');
}

/** Whether the checkbox editor in a cell shows as checked. */
export function isEditorChecked($cell) {
    return !editorCheckbox($cell).children('.ui-icon-check').hasClass('ui-igcheckbox-normal-off');
}

/** The middle of an element on the page, `{ x, y }`. */
export function middle(element) {
    const rect = window.jQuery(element)[0].getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

/**
 * The middle of the part of a cell that the grid's vertical scrollbar leaves visible, `{ x, y }`. The
 * last column reaches under the scrollbar, and the grid pads that column by the scrollbar's width.
 */
export function visibleMiddle($cell) {
    const rect = $cell[0].getBoundingClientRect();
    const scroll = $cell.closest('.ui-iggrid-scrolldiv')[0];
    const right = Math.min(rect.right, scroll.getBoundingClientRect().left + scroll.clientLeft + scroll.clientWidth);
    return { x: (rect.left + right) / 2, y: rect.top + rect.height / 2 };
}
