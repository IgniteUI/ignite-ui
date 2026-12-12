// What the igMaskEditor specs need beyond the editors' page object (../editors.js): the clipboard,
// dragging text onto the field, and the masks' vocabulary.
//
// A mask (`inputMask`) is a string of filter flags and literals. While the editor has focus the field
// shows the edit text: the mask with a prompt (`unfilledCharsPrompt`, "_") in every position the user
// can fill, and the literals as they are. Typing fills the position at the caret and moves the caret
// past the next literals. Without focus the field shows the display text, where an empty required
// position shows `padChar` and an empty optional one is left out. The value depends on `dataMode`.
//
// `copyText` and `paste` are the same as in the igTextEditor specs (pull request #2351), which are not
// on this branch yet; they can move into ../editors.js once both are in.
import { expect } from 'vitest';
import { userEvent } from 'vitest/browser';
import { delay, dragAndDrop, fixture } from '#harness';

/** The data modes, in the order the option's documentation lists them, `allText` (the default) first. */
export const DATA_MODES = [
    'allText',
    'rawText',
    'rawTextWithRequiredPrompts',
    'rawTextWithAllPrompts',
    'rawTextWithLiterals',
    'rawTextWithRequiredPromptsAndLiterals',
];

/** The locale strings of the warnings a mask editor shows. */
export const MESSAGES = {
    required: 'All required positions should be filled',
    reverted: 'All required positions should be filled, that is why the value was reverted to the last valid one.',
    runtimeOption: (option) => `Runtime changes are not allowed for the following option: ${option}`,
    noSuchMethod: 'The mask editor does not support this method.',
};

/**
 * Puts `text` on the clipboard the way a user does: selects it in a text box of its own and presses
 * Ctrl+C (Cmd+C on macOS). That moves the focus, so copy before you focus the editor to paste into:
 * an editor that loses focus with required positions empty reverts its text.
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

/**
 * A piece of the page the user can drag `text` from: a draggable element in the fixture that puts
 * `text` on the drag's data, as dragging selected text does.
 */
export function textSource(text) {
    const $ = window.jQuery;
    return $('<span draggable="true"></span>')
        .text(`drag "${text}"`)
        .css({ display: 'inline-block', margin: '24px', padding: '4px' })
        .on('dragstart', (event) => event.originalEvent.dataTransfer.setData('text/plain', text))
        .appendTo(fixture());
}

/**
 * The point in the field, from the top left corner inside its border, where a drop puts the caret in
 * front of character `index` of `shown`, the text the field shows at that moment.
 */
function caretPoint(field, shown, index) {
    const style = getComputedStyle(field);
    const context = document.createElement('canvas').getContext('2d');
    context.font = style.font;
    const before = context.measureText(shown.slice(0, index)).width;
    // One pixel into the character, so the point cannot round to the boundary before it.
    return { x: parseFloat(style.paddingLeft) + before + 1, y: Math.floor(field.clientHeight / 2) };
}

/**
 * Drags `text` from a new piece of the page and drops it into the editor's field in front of
 * character `index`. `shown` is the text the field shows while the text is dragged over it (the edit
 * text: an editor without focus enters edit mode when a drag enters it). Resolves once the editor
 * has handled the drop: like a paste, it reads the field on a 10 ms timer.
 */
export async function dropText(editor, text, index, shown) {
    const field = editor.field()[0];
    await dragAndDrop(textSource(text), field, { targetPosition: caretPoint(field, shown, index) });
    await delay(10);
}

/** Presses the mouse on `source` and starts dragging it, onto `target`. Release with `releaseMouse`. */
export async function dragOnto(source, target) {
    const node = (element) => (element?.jquery ? element[0] : element);
    await userEvent.pointer({ target: node(source), keys: '[MouseLeft>]' });
    await userEvent.pointer({ target: node(target) });
}

/** Moves the pointer, with whatever it drags, onto `target`. */
export function movePointer(target) {
    return userEvent.pointer({ target: target?.jquery ? target[0] : target });
}

/** Releases the left mouse button where the pointer is. */
export function releaseMouse() {
    return userEvent.pointer('[/MouseLeft]');
}
