// The advanced filtering UI of igGridFiltering: the filter buttons in the column headers and the
// "Advanced Filter" dialog they open. Keeping the markup knowledge here lets the specs read as
// behaviour.
//
// The dialog (`#<grid id>_container_dialog`, an igGridModalDialog) has a drop-down for the logic of
// its filters (ALL or ANY) and a table with a row (`tr[data-af-row]`) per filter. Each row has three
// igTextEditors (or a date editor for the value of a date column): the column (`[data-af-col]`), the
// condition (`[data-af-cond]`) and the value (`[data-af-expr]`).
import { clickExactly, waitForEvent } from '#harness';

const jq = () => window.jQuery;

/** The column's filter button in its header cell; in advanced mode it opens the dialog. */
export function dialogButton($grid, key) {
    return jq()(`#${$grid.attr('id')}_dd_${key}_button`);
}

/** The advanced filter dialog of the grid. */
export function filterDialog($grid) {
    return jq()(`#${$grid.attr('id')}_container_dialog`);
}

/** Whether the dialog is shown. */
export function dialogShown($grid) {
    return filterDialog($grid).is(':visible');
}

/** Clicks the column's filter button and resolves once the dialog has opened. */
export async function openFilterDialog($grid, key) {
    const opened = waitForEvent($grid, 'iggridfilteringfilterdialogopened');
    await clickExactly(dialogButton($grid, key));
    await opened;
}

/** The filter rows of the dialog. */
export function dialogRows($grid) {
    return filterDialog($grid).find('tr[data-af-row]');
}

/** The column editor of a filter row (the first row by default). */
export function columnEditor($grid, row = 0) {
    return dialogRows($grid).eq(row).find('input[data-af-col]');
}

/** The condition editor of a filter row. */
export function conditionEditor($grid, row = 0) {
    return dialogRows($grid).eq(row).find('input[data-af-cond]');
}

/** The value editor of a filter row. */
export function valueEditor($grid, row = 0) {
    return dialogRows($grid).eq(row).find('[data-af-expr]');
}

/** The "ALL" / "ANY" editor that sets how the filters combine. */
export function logicEditor($grid) {
    return filterDialog($grid).find('div.ui-iggrid-filterdialogaddconditionlist input').first();
}

/** The "Search" button, which applies the filters and closes the dialog. */
export function okButton($grid) {
    return jq()(`#${$grid.attr('id')}_container_dialog_footer_buttonok`);
}

export function cancelButton($grid) {
    return jq()(`#${$grid.attr('id')}_container_dialog_footer_buttoncancel`);
}

/** The close ("X") button in the dialog's title bar. */
export function closeButton($grid) {
    return filterDialog($grid).find('a.ui-dialog-titlebar-close');
}

/** Clicks "Search" and resolves once the grid has filtered (after the dialog has closed). */
export async function applyFilterDialog($grid) {
    const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
    await clickExactly(okButton($grid));
    await filtered;
}

/** Clicks the given button of the dialog and resolves once the dialog has closed. */
export async function closeFilterDialogWith($grid, button) {
    const closed = waitForEvent($grid, 'iggridfilteringfilterdialogclosed');
    await clickExactly(button);
    await closed;
}
