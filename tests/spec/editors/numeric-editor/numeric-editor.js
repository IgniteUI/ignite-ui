// What the igNumericEditor specs need beyond the editors' page object (../editors.js). igCurrencyEditor
// and igPercentEditor build on igNumericEditor, so their specs can use all of it too: the messages the
// three share, the state of the spin buttons and of the drop-down list's items, entering a number the
// way a user does, the clipboard, and what to load for the German locale and regional settings.
//
// A numeric editor shows its value formatted while it does not have focus (group separators,
// `minDecimals` zeros, the negative pattern) and the plain number while it has (the edit text: the
// decimal separator but no group separators). It takes the edit text as its value when the focus
// leaves it or Enter is pressed, rounded or cut to `maxDecimals` and kept within `minValue` and
// `maxValue`. The spin buttons, the arrow keys and the spinUp and spinDown methods add or take
// `spinDelta`; with `isLimitedToListValues` they step through the list items instead.
import { expect } from 'vitest';
import { userEvent } from 'vitest/browser';
import { delay, press } from '#harness';
import { loadEditors } from '../editors.js';

/**
 * Loads the editors (see `loadEditors`) with the German locale strings and regional settings as well,
 * for editors set to `language: 'de'` or `regional: 'de'`. The German regional settings make
 * themselves the page's global ones when they load; this sets en-US back. Returns `$`.
 */
export async function loadEditorsWithGerman() {
    const $ = await loadEditors({ modules: ['modules/i18n/infragistics.ui.editors-de'], regional: ['de'] });
    $.ig.util.changeGlobalRegional('en-US');
    return $;
}

/** The English locale strings of the numeric editors' warnings and errors, with their arguments. */
export const MESSAGES = {
    // Warnings, shown with the editor's igNotifier.
    maxReached: (max) => `Entry reached the maximum value of ${max} for this field`,
    minReached: (min) => `Entry reached the minimum value of ${min} for this field`,
    maxExceededSet: (max) => `Entry exceeded the maximum value of ${max} and was set to the maximum value`,
    minExceededSet: (min) => `Entry was less than the minimum value of ${min} and was set to the minimum value`,
    maxExceededWrapped: (max) => `Entry exceeded the maximum value of ${max} and was set to the minimum allowed one`,
    minExceededWrapped: (min) => `Entry was less than the minimum value of ${min} and was set to the maximum allowed one`,
    // Errors, thrown for options it cannot take.
    spinDeltaNotNumber: 'A different type of spinDelta is required. A positive number should be entered.',
    spinDeltaNegative: 'The spinDelta option cannot be negative. A positive number should be entered.',
    spinDeltaFraction: 'A floating point spinDelta requires a different configuration. Set the dataMode of the editor to either "double" or "float" or set spinDelta to integer.',
    spinDeltaDecimals: (max) => `Maximum allowed fractions for spinDelta are set to ${max}. Either change MaxDecimals or try to shrink your value.`,
    decimals: (dataMode, option, max) => `When dataMode is '${dataMode}', the ${option} option can accept numeric values between 0 and ${max}.`,
    decimalSeparator: 'The decimalSeparator option requires a different value. Its value should be a single character.',
    sameSeparators: 'The groupSeparator and the decimalSeparator options can not have equal values.',
    scientificFormat: 'A different scientificFormat is required. Choose a value between "E", "e", "E+" and "e+".',
    noSuchOption: 'The numeric editor does not support this option.',
    runtimeOption: (option) => `Runtime changes are not allowed for the following option: ${option}`,
};

/** Whether a spin (or other) button is disabled, as the editor shows it: the class and the attribute. */
export function disabled($button) {
    const byClass = $button.hasClass('ui-state-disabled');
    expect($button.attr('disabled') === 'disabled', 'the disabled class and attribute disagree').toBe(byClass);
    return byClass;
}

/**
 * Replaces the text of the field, which must have focus: selects all of it and types `text`, or
 * deletes it with Backspace when `text` is empty. The editor checks each typed key.
 */
export async function retype(editor, text) {
    editor.setCaret(0, editor.text().length);
    await (text === '' ? press('{Backspace}') : editor.type(text));
}

/** Enters `text` the way a user does: clicks into the field, replaces its text and clicks outside. */
export async function enterText(editor, text) {
    await editor.focus();
    await retype(editor, text);
    await editor.blur();
}

// The drop-down list's items are <span>s in it. The item that matches the value is *selected*
// (`ui-igedit-listitemselected`). While the list is open, one item is *active* (`data-active`): the
// one Enter chooses. Opening the list, spinning and typing make the selected item active; the arrow
// keys move the active item, and only they show it with `ui-igedit-listitemactive`. (The same as in
// the igTextEditor specs, pull request #2351, which are not on this branch.)
const texts = ($items) => $items.toArray().map((item) => item.textContent);

/** The texts of the drop-down list's items, in order. */
export function itemTexts(editor) {
    return texts(editor.listItems());
}

/** The text of the selected item (the one that matches the value), `[]` for none. */
export function selectedItems(editor) {
    return texts(editor.listItems().filter('.ui-igedit-listitemselected'));
}

/** The text of the active item (the one Enter chooses), `[]` for none. */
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

// The clipboard: the same as in the igTextEditor and igMaskEditor specs (pull requests #2351 and the
// mask editor's), which are not on this branch; they can move into ../editors.js once all are in.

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
