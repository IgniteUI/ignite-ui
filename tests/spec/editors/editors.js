// The igEditors as the editors specs use them: loading them, creating one on a fresh element, reading
// what it shows and holds, and driving it the way a user does. Shared by the specs of every editor
// (text, numeric, currency, percent, mask, date, date picker, time picker, checkbox) and of their
// Knockout bindings.
//
// What an editor renders depends on the element it is created on:
// - on an <input> (or a <textarea> with `textMode: "multiline"`), that element is the field the user
//   types into, wrapped in two <div>s, the outer one the editor's container;
// - on a <div>, the div is the container and the editor adds the field in it;
// - on a <span>, the editor adds the field in the span and wraps the span in the container.
// Next to the field is a hidden input with the value that a form submits (`inputName` names it).
// `field()` and `container()` find the parts whichever it was.
//
// While the field has focus the editor is in edit mode and the field shows the edit text (no
// formatting, the mask with prompts, …); otherwise it shows the display text. `text()` reads whichever
// the field shows now, `displayValue()` is the display text and `value()` the value.
import { expect } from 'vitest';
import { click, delay, fixture, hover, loadIgnite, paste as pasteCopied, press, track, uniqueId } from '#harness';

/**
 * Loads the editors (all of them are in one module) with what they use: igValidator, igNotifier and
 * igPopover. `request` is what `loadIgnite` takes; its `modules` are loaded too.
 */
export function loadEditors(request = {}) {
    return loadIgnite({ ...request, modules: ['igTextEditor', ...(request.modules ?? [])] });
}

/**
 * Creates the editor `widget` (`'igNumericEditor'`) with `options` on a new element in the fixture
 * and returns its page object (see `editorOf`). The editor is destroyed after the test.
 *
 * - `tag`: the element to create it on, `input` by default (`div`, `span`, `textarea`).
 * - `attributes`: attributes the element has before the editor is created, which the editor reads
 *   (`{ name: 'n', value: 'v', readonly: 'readonly' }`).
 * - `id`: the element's id, unique by default. The editor derives the ids of its parts from it; without
 *   one it uses a timestamp, and real input cannot find parts whose ids start with a digit.
 *
 * Editors are inline blocks, so several in one test sit side by side, and the message popover of one
 * (a warning on blur) can cover the next one, which real input then cannot click.
 *
 * To check that an editor cannot be created, create it on an element of your own in the fixture: the
 * harness destroys what `createEditor` created, half-created editors too, and that is not always clean
 * (igBaseEditor's destroy on an <input> unwraps it from wrappers it never added: the fixture).
 */
export function createEditor(widget, options = {}, { tag = 'input', attributes = {}, id = uniqueId(tag), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $element = $(`<${tag}></${tag}>`).attr({ id, ...attributes }).appendTo(parent);
    track($element, widget);
    $element[widget](options);
    return editorOf($element, widget);
}

/**
 * A button outside every editor, in the bottom right corner of the page. Clicking it is how a user
 * moves focus out of an editor and the pointer off it. It is fixed, so it changes no layout; the
 * harness removes it after the test.
 */
export function outside() {
    const $ = window.jQuery;
    let $button = $('#editors-outside');
    if (!$button.length) {
        $button = $('<button type="button" id="editors-outside">outside</button>')
            .css({ position: 'fixed', right: 0, bottom: 0, zIndex: 100000 })
            .appendTo(document.body);
    }
    return $button;
}

/** Moves focus out of the focused editor the way a user does, by clicking somewhere else. */
export function clickOutside() {
    return click(outside());
}

/**
 * Types `text` into whatever has focus, character by character (keydown, keypress, input and keyup
 * for each). Unlike `press`, the characters `{` and `[` are typed as they are, not read as key names.
 */
export function typeText(text) {
    return press(text.replace(/[{[]/g, (ch) => ch + ch));
}

/**
 * Pastes the text of the `copyText` before it (`#harness`) into what has focus with Ctrl+V (Cmd+V on
 * macOS), and resolves once the editor has handled it: an editor reads the field 10 ms after the paste
 * event, on a timer.
 */
export async function paste() {
    await pasteCopied();
    // The editor's own timer for the paste started before this one, so it has run when this ends.
    await delay(10);
}

/**
 * The page object of the editor `widget` on `$element`, for an editor a test created (`createEditor`)
 * or one that something else created (a Knockout binding, a grid). Each accessor reads the DOM afresh.
 */
export function editorOf($element, widget) {
    const call = (...args) => $element[widget](...args);
    const field = () => call('field');
    const container = () => call('editorContainer');
    const dropDown = () => call('dropDownContainer');
    const notifier = () => container().data('igNotifier') ?? null;

    const editor = {
        element: $element,
        widget,
        /** Calls a method of the widget: `editor.call('spinUp')`. */
        call,
        option: (...args) => call('option', ...args),
        value: (...args) => call('value', ...args),
        /** The text the editor shows when it does not have focus. */
        displayValue: () => call('displayValue'),
        /** The input the user types into. */
        field,
        /** The editor's outer element. */
        container,
        /** The hidden input (a hidden textarea when multiline) with the value a form submits. */
        hiddenInput: () => container().find('input[type="hidden"], textarea').not(field()),
        /** What the field shows now: the edit text while it has focus, the display text otherwise. */
        text: () => field().val(),
        /** The field's selection (caret when `start === end`), as the browser has it. */
        selection: () => ({ start: field()[0].selectionStart, end: field()[0].selectionEnd }),
        /** Whether the field has the page's focus. */
        focused: () => document.activeElement === field()[0],

        spinUpButton: () => call('spinUpButton'),
        spinDownButton: () => call('spinDownButton'),
        dropDownButton: () => call('dropDownButton'),
        clearButton: () => call('clearButton'),
        /** The drop-down list (null without `listItems`). */
        dropDown,
        /** The items of the drop-down list, in order. */
        listItems: () => dropDown().children('.ui-igedit-listitem'),
        /** Whether the drop-down list is open and has finished opening. */
        dropDownShown: () => dropDown().is(':visible') && !dropDown().is(':animated'),
        /** Whether the drop-down list is closed and has finished closing. */
        dropDownHidden: () => !dropDown().is(':visible') && !dropDown().is(':animated'),

        /** The igNotifier the editor shows its messages with (null until its first message). */
        notifier,
        /** The text of the message the editor shows, or null when it shows none. */
        message: () => (notifier()?.isVisible() ? notifier().container().text() : null),

        /**
         * Clicks into the field, and the editor enters edit mode. It applies `selectionOnFocus` in its
         * focus handler, and the click then puts the caret where it landed, as it does in browsers
         * where the editor applies it at once. Only `selectAll` survives that; to check where the
         * other options put the caret, use `focusWithKeyboard`.
         */
        async focus() {
            await click(field());
            await focusSettled();
        },
        /**
         * Moves focus into the field with the keyboard (Shift+Tab from the button outside, which it
         * puts right after the editor first), and the editor enters edit mode and applies
         * `selectionOnFocus` with nothing to override it. The field gets the keyup of the Tab key.
         */
        async focusWithKeyboard() {
            outside().insertAfter(container());
            await click(outside());
            await press('{Shift>}{Tab}{/Shift}');
            expect(editor.focused(), 'Shift+Tab did not move focus into the editor').toBe(true);
            await focusSettled();
        },
        /** Clicks outside the editor, which moves focus and the pointer out of it. */
        blur: () => clickOutside(),
        /** Moves the pointer over the field. */
        hover: () => hover(field()),
        /** Moves the pointer off the editor, onto the button outside it. */
        unhover: () => hover(outside()),
        /** Types into the field; it must have focus (see `focus`). */
        type: (text) => typeText(text),
        /**
         * Puts the caret (or, with `end`, a selection) into the field, where a click or the arrow keys
         * would put it. Use keys instead when how the editor handles them is part of the test.
         */
        setCaret(start, end = start) {
            field()[0].setSelectionRange(start, end);
        },

        spinUp: () => click(editor.spinUpButton()),
        spinDown: () => click(editor.spinDownButton()),
        clear: () => click(editor.clearButton()),
        /** Clicks the drop-down button and waits until the list has opened. */
        async openDropDown() {
            await click(editor.dropDownButton());
            await expect.poll(editor.dropDownShown, { message: 'the drop-down list did not open' }).toBe(true);
        },
        /** Clicks the drop-down item at `index` (open the list first) and waits until the list has closed. */
        async chooseItem(index) {
            await click(editor.listItems().eq(index));
            await expect.poll(editor.dropDownHidden, { message: 'the drop-down list did not close' }).toBe(true);
        },
    };
    return editor;
}

/**
 * Resolves once the editor that just got focus has applied `selectionOnFocus`. In Chrome and Safari
 * (`$.ig.util.isChrome`, `isSafari`) it does that on a 100 ms timer; the timer of this wait starts
 * later, so it runs after the editor's. Elsewhere, including the headless Chromium the tests run in
 * (it has no `window.chrome`), the editor applies it at once.
 */
export async function focusSettled() {
    const { util } = window.jQuery.ig;
    if (util.isChrome || util.isSafari) {
        await delay(100);
    }
}
