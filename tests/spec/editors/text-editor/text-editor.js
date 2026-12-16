// What the igTextEditor specs need beyond the editors' page object (../editors.js): the state of the
// drop-down list's items, and holding the mouse button down. Nothing here is specific to igTextEditor's
// own code, so the other editors' specs can use it too.
//
// The items of the drop-down list are <span>s in it. The item that matches the value is *selected*
// (`ui-igedit-listitemselected`). While the list is open, one item is *active* (`data-active`): the
// one Enter chooses. Opening the list, spinning and typing make the selected item active; the arrow
// keys move the active item, and only they show it with `ui-igedit-listitemactive`.
import { userEvent } from 'vitest/browser';

const texts = ($items) => $items.toArray().map((item) => item.textContent);

/** The texts of the drop-down list's items, in order. */
export function itemTexts(editor) {
    return texts(editor.listItems());
}

/** The text of the selected item (the one that matches the value) in a list, `[]` for none. */
export function selectedItems(editor) {
    return texts(editor.listItems().filter('.ui-igedit-listitemselected'));
}

/** The text of the active item (the one Enter chooses) in a list, `[]` for none. */
export function activeItems(editor) {
    return texts(editor.listItems().filter('[data-active="true"]'));
}

/**
 * The text of the item the arrow keys made active and show so (`ui-igedit-listitemactive`), `[]` for
 * none. The editor adds and removes that class with jQuery UI's class animation, which jQuery 3 and 4
 * finish a frame later even with no duration: check it with `expect.poll`.
 */
export function highlightedItems(editor) {
    return texts(editor.listItems().filter('.ui-igedit-listitemactive'));
}

const node = (target) => (target?.jquery ? target[0] : target);

/** Moves the pointer onto `target` and presses the left mouse button there, without releasing it. */
export function pressMouse(target) {
    return userEvent.pointer({ target: node(target), keys: '[MouseLeft>]' });
}

/** Moves the pointer onto `target` (the button stays as it is). */
export function movePointer(target) {
    return userEvent.pointer({ target: node(target) });
}

/** Releases the left mouse button where the pointer is. */
export function releaseMouse() {
    return userEvent.pointer('[/MouseLeft]');
}
