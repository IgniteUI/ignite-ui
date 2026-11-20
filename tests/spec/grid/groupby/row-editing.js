// igGridUpdating's user interface as the igGridGroupBy specs use it: editing a cell, adding a record
// through the add-new-row row, and deleting a record with the button that shows over a hovered record.
import { clickExactly, hoverExactly, press, waitForEvent } from '#harness';
import { cellOf } from './group-rows.js';

/** The delete button igGridUpdating shows over the hovered record; hidden while none is hovered. */
export function deleteButton($grid) {
    return window.jQuery(`#${$grid.attr('id')}_updating_deletehover`);
}

/** The "Add new row" button: the labelled cell of the add-new-row row above the records. */
export function addRowButton($grid) {
    return $grid.igGrid('headersTable').find("thead > tr[data-add-row='true'] > td.ui-iggrid-addrow");
}

/** The input of a column's editor in the row igGridUpdating shows while a record is being added. */
export function newRowEditor($grid, key) {
    return $grid.igGrid('headersTable').find("thead > tr[data-new-row='true']")
        .children(`td[aria-describedby='${$grid.attr('id')}_${key}']`).find('input.ui-igedit-input');
}

/**
 * Clicks a cell of record `id`, replaces its text with `text` and presses Enter, the way a user edits
 * a cell. Resolves with the arguments of `editRowEnded`.
 */
export async function editCell($grid, id, key, text) {
    await clickExactly(cellOf($grid.igGrid('rowById', id), key));
    await press('{Control>}a{/Control}');
    await press(text);
    const ended = waitForEvent($grid, 'iggridupdatingeditrowended');
    await press('{Enter}');
    return (await ended).ui;
}

/**
 * Adds a record the way a user does: clicks "Add new row", types `values` (texts by column key) into
 * the editors in place of what they show and presses Enter. Resolves with the arguments of
 * `rowAdded`; `ui.values` is the new record. The editor of the primary key starts with the value
 * igGridUpdating generates, which the record keeps when `values` has no primary key.
 */
export async function addRow($grid, values) {
    await clickExactly(addRowButton($grid));
    for (const [key, text] of Object.entries(values)) {
        await clickExactly(newRowEditor($grid, key));
        await press('{Control>}a{/Control}');
        await press(text);
    }
    const added = waitForEvent($grid, 'iggridupdatingrowadded');
    await press('{Enter}');
    return (await added).ui;
}

/** Hovers record `id` and clicks the delete button that shows over it; resolves once `rowDeleted` fired. */
export async function deleteRow($grid, id) {
    await hoverExactly($grid.igGrid('rowById', id).children('td:not([data-skip])').first());
    const deleted = waitForEvent($grid, 'iggridupdatingrowdeleted');
    await clickExactly(deleteButton($grid));
    await deleted;
}
