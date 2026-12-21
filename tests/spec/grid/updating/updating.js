// igGridUpdating as the specs see it: starting and ending an edit with real clicks and keys, the
// editors, the Done and Cancel buttons, the row edit dialog, the "Add new row" row, the delete button,
// validation messages and the feature's events. Used by the igGridUpdating specs and by the specs of
// other features that edit records (group by).
//
// What igGridUpdating renders for a grid `<id>`:
// - While a row (or a cell, in cell mode) is edited, its editable cells get `ui-iggrid-editingcell`
//   and an editor: an igEditor container (`.ui-igedit.ui-iggrid-editor`) prepended to the cell, with
//   the editor's `input.ui-igedit-input`. `editorForKey` returns the element the editor was created
//   on (a `<span>` inside the container, or the `<input>` in the dialog). The editors are kept for the
//   next edit and taken out of the cells when the edit ends.
// - In row mode, the Done and Cancel buttons `<id>_updating_done` and `<id>_updating_cancel`, in a
//   container that stays in the grid, hidden, once the edit ends. A disabled button has
//   `ui-state-disabled`.
// - The delete button `<id>_updating_deletehover` over the hovered record.
// - The "Add new row" row (`thead > tr[data-add-row]`) and, while a record is added, the row of
//   editors (`thead > tr[data-new-row]`), both in the headers table. With a multi-row layout (columns
//   with `rowIndex`, `columnIndex`, `rowSpan`, `colSpan`), the "Add new row" cell spans every column of
//   the layout, and a record and the row of editors take a `<tr>` for each row of the layout (all of
//   a record's with its `data-id`).
// - An igCombo editor (`editorType: 'combo'`) is created on a `span.ui-igcombo-wrapper` in the cell
//   (in the row edit dialog, on the input inside that wrapper), with its drop-down button
//   `.ui-igcombo-button` in the wrapper; the drop-down list is appended to `<body>`.
// - In dialog mode, the row edit dialog `<id>_updating_dialog_container` (an igGridModalDialog, or the
//   widget `dialogWidget` names), created on first use in the grid's container. Its content
//   `<id>_updating_dialog_container_content` holds a table with a row per column and editors on
//   inputs marked `data-editor-for-<key>`; the footer has the buttons `…_container_footer_buttonok`
//   and `…_container_footer_buttoncancel`, the caption the close button `<id>_updating_dialog_closeButton`.
//   It fades in and out (`rowEditDialogOptions.animationDuration`, 200ms).
// - The messages of the editors: igNotifier popovers (`div.ui-ignotify`) in the grid's container.
//
// `cell`, `editingCells`, `startEdit`, `editorOf`, `editorInput`, `editorValue`, `addRowButton`,
// `newRowCell`, `newRowEditor` and `newRows` work for an igTreeGrid with igTreeGridUpdating as well
// (see `gridOf` and `updatingWidget`).
import { clickExactly, dblClickExactly, delay, fixture, hoverExactly, press, waitForEvent } from '#harness';

const jq = () => window.jQuery;

const TIMEOUT = 5000;

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/**
 * The updating widget of the grid: igTreeGridUpdating on an igTreeGrid, igGridUpdating otherwise.
 * The `$grid.igGridUpdating(...)` bridge does not find the widget of an igTreeGrid.
 */
function updatingWidget($grid) {
    return $grid.data('igTreeGridUpdating') ? 'igTreeGridUpdating' : 'igGridUpdating';
}

/** The type of an igGridUpdating event as jQuery triggers it: `updatingEvent('editRowEnded')`. */
export function updatingEvent(name) {
    return `iggridupdating${name.toLowerCase()}`;
}

/** The `<td>` of record `id` in column `key`. */
export function cell($grid, id, key) {
    return jq()(gridOf($grid).cellById(id, key));
}

/** The column key of a grid cell, from its `aria-describedby` (`<grid id>_<key>`). */
export function keyOf($grid, td) {
    return jq()(td).attr('aria-describedby').split(' ')[0].slice($grid.attr('id').length + 1);
}

/** The cells that are being edited, in the body and in the add-new-row row. */
export function editingCells($grid) {
    return gridOf($grid).container().find('td.ui-iggrid-editingcell');
}

/**
 * Resolves once igGridUpdating has focused the editor a second time. As an edit starts, and as Tab,
 * Shift+Tab or Enter moves editing to another cell, igGridUpdating focuses the editor, and focuses it
 * again 5 ms later (`_activateEditor`). The second time the editor enters edit mode afresh and applies
 * `selectionOnFocus` again (by default it selects all its text), and the focus goes back to that
 * editor from any other. A key or click that comes before it can be undone: the caret End put at the
 * end of the text, or the move of a Shift+Tab to another editor. Typed text can be lost too: the editor
 * takes it as its value on keyup, and a second focus between the input and the keyup puts the old value
 * back into the field. Wait for it before the next input.
 * The timer of this wait starts after igGridUpdating's, so it runs after it.
 */
export const refocused = () => delay(20);

/**
 * Starts editing the cell of record `id` in column `key` the way a user does, with one of the
 * `startEditTriggers`: `'click'` (the default), `'dblclick'`, or a key (`'F2'`, `'Enter'`) pressed
 * after a click has focused the cell. In row mode this edits the whole row, in dialog mode it opens
 * the row edit dialog (see `openRowEditDialog` to wait for it). With igGridSelection, a click on a
 * cell that is not selected only selects it, so a second click starts editing. Resolves once
 * igGridUpdating has focused the editor a second time (see `refocused`).
 */
export async function startEdit($grid, id, key, { trigger = 'click' } = {}) {
    if (trigger === 'dblclick') {
        await dblClickExactly(cell($grid, id, key));
    } else {
        await clickExactly(cell($grid, id, key));
        if (trigger === 'click' && $grid.data('igGridSelection') && !$grid[updatingWidget($grid)]('isEditing')) {
            await clickExactly(cell($grid, id, key));
        }
        if (trigger !== 'click') {
            await press(`{${trigger}}`);
        }
    }
    await refocused();
}

/** The element igGridUpdating created the editor of column `key` on, or null before it exists. */
export function editorOf($grid, key) {
    return $grid[updatingWidget($grid)]('editorForKey', key);
}

/** The input of the editor of column `key`, where the user types. */
export function editorInput($grid, key) {
    const $editor = editorOf($grid, key);
    return $editor.is('input') ? $editor : $editor.find('input.ui-igedit-input');
}

// The editor widgets igGridUpdating creates, derived ones before the ones they derive from.
const EDITORS = [
    'igCheckboxEditor', 'igDatePicker', 'igDateEditor', 'igCurrencyEditor', 'igPercentEditor', 'igNumericEditor', 'igMaskEditor',
    'igTextEditor', 'igCombo',
];

/** The value of the editor of column `key`, read through the editor widget's `value` method. */
export function editorValue($grid, key) {
    const $editor = editorOf($grid, key);
    const widget = EDITORS.find((name) => $editor.data(name));
    return $editor[widget]('value');
}

/**
 * Replaces the text of the editor of column `key` with `text` (`''` clears it), key by key: clicks
 * its input (unless it has focus already), selects all, deletes and types.
 */
export async function replaceText($grid, key, text) {
    const $input = editorInput($grid, key);
    if (document.activeElement !== $input[0]) {
        await clickExactly($input);
    }
    await press('{Control>}a{/Control}{Backspace}');
    if (text) {
        await press(text);
    }
}

/** The items (`li.ui-igcombo-listitem`) of the drop-down of the igCombo editor of column `key`. */
export function comboItems($grid, key) {
    return editorOf($grid, key).igCombo('dropDown').find('li.ui-igcombo-listitem');
}

/**
 * Chooses items in the igCombo editor of column `key` the way a user does: clicks its drop-down
 * button, clicks the items with the given texts and resolves once the drop-down has closed. With
 * single selection the click on an item closes the drop-down; with multiple selection each click
 * adds an item, and a second click on the button closes it. Works in the cells and in the row edit
 * dialog.
 */
export async function chooseInCombo($grid, key, texts) {
    const $combo = editorOf($grid, key);
    const $button = $combo.closest('.ui-igcombo-wrapper').find('.ui-igcombo-button');
    const opened = waitForEvent($combo, 'igcombodropdownopened');
    await clickExactly($button);
    await opened;
    const closed = waitForEvent($combo, 'igcombodropdownclosed');
    for (const text of texts) {
        await clickExactly(comboItems($grid, key).filter((_, li) => li.textContent.trim() === text));
    }
    if (!$combo.igCombo('option', 'closeDropDownOnSelect')) {
        await clickExactly($button);
    }
    await closed;
}

/** The Done button of row edit mode. */
export function doneButton($grid) {
    return jq()(`#${$grid.attr('id')}_updating_done`);
}

/** The Cancel button of row edit mode. */
export function cancelButton($grid) {
    return jq()(`#${$grid.attr('id')}_updating_cancel`);
}

/** Whether a button of igGridUpdating (Done, Cancel, or a button of the row edit dialog) is disabled. */
export function isDisabled($button) {
    return $button.hasClass('ui-state-disabled');
}

/**
 * Presses `keys` in the edited row and resolves with the arguments of `editRowEnded` (in cell mode,
 * of `editCellEnded`). Enter accepts the changes and moves editing to the record below, Escape
 * reverts the editor's text and a second Escape cancels the edit, Tab from the last editor accepts the
 * changes and moves to the next row (when the Done and Cancel buttons are not shown).
 */
export async function endEditWith($grid, keys) {
    const ended = waitForEvent($grid, updatingEvent($grid.igGridUpdating('option', 'editMode') === 'cell' ? 'editCellEnded' : 'editRowEnded'));
    await press(keys);
    return (await ended).ui;
}

/**
 * Clicks a cell of record `id`, replaces its text with `text` and presses Enter, the way a user edits
 * a cell. Resolves with the arguments of `editRowEnded`.
 */
export async function editCell($grid, id, key, text) {
    await clickExactly(cell($grid, id, key));
    await refocused();
    await press('{Control>}a{/Control}');
    await press(text);
    return endEditWith($grid, '{Enter}');
}

/** The delete button igGridUpdating shows over the hovered record; hidden while none is hovered. */
export function deleteButton($grid) {
    return jq()(`#${$grid.attr('id')}_updating_deletehover`);
}

/** Hovers record `id` and clicks the delete button that shows over it; resolves once `rowDeleted` fired. */
export async function deleteRow($grid, id) {
    await hoverExactly($grid.igGrid('rowById', id).children('td:not([data-skip])').first());
    const deleted = waitForEvent($grid, updatingEvent('rowDeleted'));
    await clickExactly(deleteButton($grid));
    await deleted;
}

/** The "Add new row" button: the labelled cell of the add-new-row row above the records. */
export function addRowButton($grid) {
    return gridOf($grid).headersTable().find("thead > tr[data-add-row='true'] > td.ui-iggrid-addrow");
}

/**
 * The cell of column `key` in the row igGridUpdating shows while a record is being added. Its
 * `aria-readonly` follows the column's `readOnly` setting; a read-only cell gets no editor.
 */
export function newRowCell($grid, key) {
    return gridOf($grid).headersTable().find("thead > tr[data-new-row='true']")
        .children(`td[aria-describedby='${$grid.attr('id')}_${key}']`);
}

/** The input of a column's editor in the row igGridUpdating shows while a record is being added. */
export function newRowEditor($grid, key) {
    return newRowCell($grid, key).find('input.ui-igedit-input');
}

/**
 * The `<tr>`s of the row igGridUpdating shows while a record is being added (hidden while none is):
 * one for each row of a multi-row layout.
 */
export function newRows($grid) {
    return gridOf($grid).headersTable().find("thead > tr[data-new-row='true']");
}

/**
 * What each `<tr>` of `$rows` holds (the `<tr>`s of a record or of the row for adding records in a
 * multi-row layout): for each `<tr>`, its cells in order, each as its column key followed by
 * `colspan=<n>` and `rowspan=<n>` when they are more than 1, and `read-only` when its `aria-readonly`
 * is "true" (any other value than "true" and "false" is listed as `aria-readonly=<value>`):
 * `[['ProductID read-only', 'UnitPrice', 'InStock rowspan=2'], ['UnitsInStock colspan=2']]`.
 */
export function layoutOf($grid, $rows) {
    return $rows.toArray().map((tr) => [...tr.children].map((td) => {
        const readOnly = td.getAttribute('aria-readonly');
        return [
            keyOf($grid, td),
            td.colSpan > 1 && `colspan=${td.colSpan}`,
            td.rowSpan > 1 && `rowspan=${td.rowSpan}`,
            readOnly === 'true' ? 'read-only' : readOnly !== 'false' && `aria-readonly=${readOnly}`,
        ].filter(Boolean).join(' ');
    }));
}

/**
 * What the cells of `$rows` (all `<tr>`s of a record in a multi-row layout) show, by column key: the
 * text, trimmed (`''` for an empty cell), or for a checkbox the grid rendered (`renderCheckboxes`)
 * `'[x]'` when it is checked and `'[ ]'` when it is not.
 */
export function shownValues($grid, $rows) {
    const values = {};
    $rows.children('td').each((_, td) => {
        const $checkbox = jq()(td).children('span.ui-igcheckbox-container').find('span.ui-icon-check');
        values[keyOf($grid, td)] = $checkbox.length ? ($checkbox.hasClass('ui-igcheckbox-small-off') ? '[ ]' : '[x]') : td.textContent.trim();
    });
    return values;
}

/**
 * Adds a record the way a user does: clicks "Add new row", types `values` (texts by column key) into
 * the editors in place of what they show and presses Enter. Resolves with the arguments of
 * `rowAdded`; `ui.values` is the new record. The editor of the primary key starts with the value
 * igGridUpdating generates, which the record keeps when `values` has no primary key.
 */
export async function addRow($grid, values) {
    await clickExactly(addRowButton($grid));
    // The second focus goes to the editor the click focused, and would take the focus from one clicked below.
    await refocused();
    for (const [key, text] of Object.entries(values)) {
        await clickExactly(newRowEditor($grid, key));
        await press('{Control>}a{/Control}');
        await press(text);
    }
    const added = waitForEvent($grid, updatingEvent('rowAdded'));
    await press('{Enter}');
    return (await added).ui;
}

/** The parts of the row edit dialog of `$grid`. Each accessor queries the DOM afresh. */
export function rowEditDialog($grid) {
    const id = `${$grid.attr('id')}_updating_dialog`;
    const byId = (suffix) => jq()(`#${id}${suffix}`);
    return {
        /** The dialog: the element the dialog widget is created on. */
        container: () => byId('_container'),
        /** The scrolling area with the table of column names and editors. */
        content: () => byId('_container_content'),
        okButton: () => byId('_container_footer_buttonok'),
        cancelButton: () => byId('_container_footer_buttoncancel'),
        /** The X button in the caption. */
        closeButton: () => byId('_closeButton'),
        /** The input of the editor of column `key`. */
        editorInput: (key) => byId('_container_content').find(`input[data-editor-for-${key.toLowerCase()}]`),
    };
}

/**
 * Resolves the next time the row edit dialog of `$grid` triggers `name` (`modalDialogOpened`,
 * `modalDialogClosed`, …: the events of igGridModalDialog, prefixed by the dialog widget). Start
 * waiting before acting. The dialog is created on first use, so the event is caught in the grid's
 * container, where it bubbles to.
 */
export function waitForDialog($grid, name, { timeout = TIMEOUT } = {}) {
    const widget = $grid.igGridUpdating('option', 'dialogWidget');
    const type = `${jq().ui[widget].prototype.widgetEventPrefix}${name}`.toLowerCase();
    const id = `${$grid.attr('id')}_updating_dialog_container`;
    const $container = $grid.igGrid('container');
    return new Promise((resolve, reject) => {
        const handler = (event, ui) => {
            if (event.target.id === id) {
                clearTimeout(timer);
                $container.off(type, handler);
                resolve({ event, ui });
            }
        };
        const timer = setTimeout(() => {
            $container.off(type, handler);
            reject(new Error(`The row edit dialog of #${$grid.attr('id')} did not trigger "${type}" within ${timeout} ms.`));
        }, timeout);
        $container.on(type, handler);
    });
}

/**
 * Starts editing record `id` from the cell in column `key` (see `startEdit`) in dialog mode and
 * resolves with the dialog's parts once it has faded in. The editor of `key` gets the focus.
 */
export async function openRowEditDialog($grid, id, key, options) {
    const opened = waitForDialog($grid, 'modalDialogOpened');
    await startEdit($grid, id, key, options);
    await opened;
    return rowEditDialog($grid);
}

/**
 * Closes the row edit dialog with one of its buttons, `'ok'`, `'cancel'` or `'close'` (the X in the
 * caption), and resolves once it has faded out.
 */
export async function closeRowEditDialog($grid, button) {
    const dialog = rowEditDialog($grid);
    const target = { ok: dialog.okButton, cancel: dialog.cancelButton, close: dialog.closeButton }[button];
    const closed = waitForDialog($grid, 'modalDialogClosed');
    await clickExactly(target());
    await closed;
}

/**
 * The messages of the editors that show: igNotifier popovers in the grid's container, errors
 * (`ui-ignotify-error`, a value the validator rejects) and warnings (`ui-ignotify-warn`, a value the
 * editor corrected).
 */
export function visibleMessages($grid) {
    return $grid.igGrid('container').find('div.ui-ignotify:visible');
}

/**
 * Clicks a button outside the grid, which takes the focus from the editor (the editor's validator
 * checks the value on blur) without ending the edit.
 */
export async function clickOutside() {
    const $button = jq()('<button type="button">Outside the grid</button>').appendTo(fixture());
    await clickExactly($button);
}
