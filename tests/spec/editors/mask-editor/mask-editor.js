// What the igMaskEditor specs need beyond the editors' page object (../editors.js): dragging text
// onto the field, and the masks' vocabulary.
//
// A mask (`inputMask`) is a string of filter flags and literals. While the editor has focus the field
// shows the edit text: the mask with a prompt (`unfilledCharsPrompt`, "_") in every position the user
// can fill, and the literals as they are. Typing fills the position at the caret and moves the caret
// past the next literals. Without focus the field shows the display text, where an empty required
// position shows `padChar` and an empty optional one is left out. The value depends on `dataMode`.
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
