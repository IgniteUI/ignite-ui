// What the igPercentEditor specs need beyond the editors' page object (../editors.js) and the numeric
// editors' helpers (../numeric-editor/numeric-editor.js): the messages only it has, the regional
// settings its specs load, and dragging text onto its field.
//
// igPercentEditor is an igNumericEditor that shows its value multiplied by `displayFactor` (100 by
// default, or 1), with the percent symbol in the place `positivePattern` or `negativePattern` gives
// it ("n$" and "-n$" in en-US): with the factor 100 the value 0.25 shows as "25.00%" and as "25"
// while the editor has focus. What the user types, pastes or drops is in the units of the text and
// is divided by the factor for the value; `minValue`, `maxValue`, `spinDelta` (0.01 by default) and
// the list items are in the units of the value, and so is what the editor submits. With the factor
// 100 the value keeps two decimal places more than `maxDecimals` (12.35% is 0.1235).
import { userEvent } from 'vitest/browser';
import { delay, dragAndDrop, fixture } from '#harness';
import { loadEditors } from '../editors.js';
import { MESSAGES as NUMERIC_MESSAGES } from '../numeric-editor/numeric-editor.js';

/** The English messages of the numeric editors (see numeric-editor.js), with the percent editor's own. */
export const MESSAGES = {
    ...NUMERIC_MESSAGES,
    // The editor has two locale strings for a wrong display factor, one for a value that is not a
    // number and one for a number other than 1 and 100, with the same text.
    displayFactor: 'displayFactor requires a different value. Its value should be set to 1 or 100 as a number.',
};

/**
 * The warnings about a value that went past a limit and was set to it, with any number for the limit.
 * The percent editor names minValue and maxValue in the units of the value ("…the maximum value of
 * 0.4…" next to the text 40.00%), which the tests leave out (see the pull request).
 */
export const LIMIT_WARNINGS = {
    maxExceededSet: /^Entry exceeded the maximum value of \S+ and was set to the maximum value$/,
    minExceededSet: /^Entry was less than the minimum value of \S+ and was set to the minimum value$/,
};

/**
 * Loads the editors (see `loadEditors`) with the German locale strings and the German and Turkish
 * regional settings: German has its own separators, Turkish also puts the percent symbol in front
 * ("%50,00"). Each regional file makes itself the page's global settings when it loads; this sets
 * en-US back. Returns `$`.
 */
export async function loadEditorsWithRegionals() {
    const $ = await loadEditors({ modules: ['modules/i18n/infragistics.ui.editors-de'], regional: ['de', 'tr'] });
    $.ig.util.changeGlobalRegional('en-US');
    return $;
}

// Dragging text onto the field. The same as in the igMaskEditor specs (pull request #2377, not on
// this branch), apart from `caretPoint`, which also measures text aligned to the right, as the
// numeric editors align it. A drop goes through the same code as a paste, with the text in the drag's
// own data, so the specs use it for text that comes from outside: the clipboard is shared with the
// spec files that run at the same time, and a copy in one spoils a paste in another.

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
 * The point in the field where a drop puts the caret in front of character `index` of `shown`, the
 * text the field shows at that moment, in whole pixels from the field's top left corner (Playwright
 * measures from the outer edge of the border).
 */
function caretPoint(field, shown, index) {
    const style = getComputedStyle(field);
    const context = document.createElement('canvas').getContext('2d');
    context.font = style.font;
    const width = (text) => context.measureText(text).width;
    const right = style.textAlign === 'right' || style.textAlign === 'end';
    // Where the character starts inside the border: after the text before it, or, for text aligned
    // to the right, before the text from it to the end.
    const start = right
        ? field.clientWidth - parseFloat(style.paddingRight) - width(shown.slice(index))
        : parseFloat(style.paddingLeft) + width(shown.slice(0, index));
    // A pixel or two into the character, so the point cannot round to the boundary before it.
    return { x: field.clientLeft + Math.ceil(start) + 1, y: field.clientTop + Math.floor(field.clientHeight / 2) };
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
    await userEvent.pointer({ target: node(source), keys: '[MouseLeft>]' });
    await userEvent.pointer({ target: node(target) });
}

/** Moves the pointer, with whatever it drags, onto `target`. */
export function movePointer(target) {
    return userEvent.pointer({ target: node(target) });
}

/** Releases the left mouse button where the pointer is. */
export function releaseMouse() {
    return userEvent.pointer('[/MouseLeft]');
}

function node(element) {
    return element?.jquery ? element[0] : element;
}
