// A page object for igGridSummaries: the summary rows in the grid's footer, the button in each
// column's first summary cell that opens the column's drop-down, the drop-down with a checkbox per
// summary and OK and Cancel, and the button in each header that hides and shows the summary rows.
//
// Every element's id starts with the grid's id: `<id>_summaries_footer_row_<summary>` for a summary
// row, `<id>_summaries_methods_dialog_<key>` for a drop-down and so on.
import { clickExactly, waitForEvent } from '#harness';

const jq = () => window.jQuery;

/** The id of a summaries element of the grid: `summariesId($grid, 'methods_dialog', 'Name')`. */
function summariesId($grid, ...parts) {
    return [$grid.attr('id'), 'summaries', ...parts].join('_');
}

/**
 * The summary rows (`<tr data-role="summaryrow">`) of the grid's unfixed part, from the top down. With
 * fixed footers they are in a table of their own below the rows, without them in the grid's `<tfoot>`.
 */
export function summaryRows($grid) {
    return $grid.igGrid('footersTable').children('tfoot').children('tr[data-role="summaryrow"]');
}

/** The summary each row was made for (`count`, `min`, …), from the top down: the end of its id. */
export function summaryRowTypes($grid) {
    return summaryRows($grid).map((_, row) => row.id.slice(row.id.lastIndexOf('_') + 1)).get();
}

/** The column's summary cells, from the top summary row down. */
export function summaryCells($grid, key) {
    return summaryRows($grid).children(`td[data-key="${key}"]`);
}

/** The texts of the column's summary cells, from the top summary row down (`''` for an empty cell). */
export function summaryTexts($grid, key) {
    return summaryCells($grid, key).map((_, td) => td.textContent.trim()).get();
}

/** The texts of the summary cells of every column: `{ ProductID: ['Count = 5', …], … }`. */
export function summaryTextsByColumn($grid, keys) {
    return Object.fromEntries(keys.map((key) => [key, summaryTexts($grid, key)]));
}

/**
 * The buttons that open a drop-down, in any summary cell of the grid (also the fixed part). Every
 * button has the same empty title and no text: click one with `clickExactly`.
 */
export function dropDownButtons($grid) {
    return $grid.igGrid('container').find(`a[id^="${summariesId($grid, 'footer_row_button_dd')}_"]`);
}

/** The button in the column's summary cell that opens the column's drop-down. */
export function dropDownButton($grid, key) {
    return dropDownButtons($grid).filter((_, button) => jq()(button).closest('td').attr('data-key') === key);
}

/** The column's drop-down: a list of checkboxes, one per summary, and OK and Cancel. */
export function dropDown($grid, key) {
    return jq()(`#${summariesId($grid, 'methods_dialog', key)}`);
}

/** The checkbox for a summary (`count`, `min`, …) in the column's drop-down. */
export function checkbox($grid, key, summary) {
    return jq()(`#${summariesId($grid, 'footer_checkbox', summary, key)}`);
}

/** The summaries the column's drop-down lists, in order, and whether each is checked: `{ count: true, … }`. */
export function dropDownChoices($grid, key) {
    return Object.fromEntries(dropDown($grid, key).find('[data-role="checkbox"]').map((_, box) => [[
        jq()(box).data('methodName'), box.getAttribute('data-chk') === 'on',
    ]]).get());
}

/** The OK button of the column's drop-down. */
export function okButton($grid, key) {
    return jq()(`#${summariesId($grid, 'dialog_button_ok', key)}`);
}

/** The Cancel button of the column's drop-down. */
export function cancelButton($grid, key) {
    return jq()(`#${summariesId($grid, 'dialog_button_cancel', key)}`);
}

/** The button in the column's header that hides and shows the summary rows. */
export function headerButton($grid, key) {
    return jq()(`#${summariesId($grid, 'header_column_icon', key)}`);
}

/** Opens the column's drop-down with the button in its first summary cell and resolves once it is open. */
export async function openDropDown($grid, key) {
    const opened = waitForEvent($grid, 'iggridsummariesdropdownopened');
    await clickExactly(dropDownButton($grid, key));
    await opened;
}

/**
 * Checks or unchecks the summaries `choice` names (`{ min: false, max: true }`) in the column's open
 * drop-down where they are not in that state yet.
 */
export async function checkSummaries($grid, key, choice) {
    for (const [summary, checked] of Object.entries(choice)) {
        const $checkbox = checkbox($grid, key, summary);
        if (($checkbox.attr('data-chk') === 'on') !== checked) {
            // Each summary has a checkbox in every column's drop-down: only a test id finds this one.
            await clickExactly($checkbox);
        }
    }
}

/**
 * Opens the column's drop-down, checks or unchecks the summaries `choice` names, clicks OK (or
 * Cancel with `{ cancel: true }`) and resolves once the drop-down has closed.
 */
export async function chooseSummaries($grid, key, choice, { cancel = false } = {}) {
    await openDropDown($grid, key);
    await checkSummaries($grid, key, choice);
    const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
    await clickExactly(cancel ? cancelButton($grid, key) : okButton($grid, key));
    await closed;
}
