// What the igTextEditor specs need beyond the editors' page object (../editors.js): the state of the
// drop-down list's items, the clipboard, and holding the mouse button down. Nothing here is specific
// to igTextEditor's own code, so the other editors' specs can use it too.
//
// The items of the drop-down list are <span>s in it. The item that matches the value is *selected*
// (`ui-igedit-listitemselected`). While the list is open, one item is *active* (`data-active`): the
// one Enter chooses. Opening the list, spinning and typing make the selected item active; the arrow
// keys move the active item, and only they show it with `ui-igedit-listitemactive`.
import { expect } from 'vitest';
import { userEvent } from 'vitest/browser';
import { delay } from '#harness';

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

/**
 * Puts `text` on the clipboard the way a user does: selects it in a text box of its own and presses
 * Ctrl+C (Cmd+C on macOS). That moves the focus, so copy before you focus the editor to paste into.
 */
export async function copyText(text) {
    const box = document.createElement('textarea');
    box.value = text;
    Object.assign(box.style, { position: 'fixed', left: '0', top: '0' });
    document.body.appendChild(box);
    try {
        box.focus();
        box.select();
        await userEvent.copy();
    } finally {
        box.remove();
    }
}

/**
 * Pastes what is on the clipboard into what has focus with Ctrl+V (Cmd+V on macOS), and resolves
 * once the editor has handled it: an editor reads the field 10 ms after the paste event, on a timer.
 */
export async function paste() {
    let pasted = false;
    const listener = () => {
        pasted = true;
    };
    document.addEventListener('paste', listener, true);
    try {
        await userEvent.paste();
    } finally {
        document.removeEventListener('paste', listener, true);
    }
    expect(pasted, 'Ctrl+V fired no paste event').toBe(true);
    // The editor's own timer for the paste started before this one, so it has run when this ends.
    await delay(10);
}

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
