// The igCheckboxEditor as its specs see it, on top of the editors' page object (../editors.js). The
// checkbox has no text field, so that object's `text`, `selection`, `type`, `setCaret`, `focus` and
// `focused` do not apply to it; this one has what does.
//
// Whatever element it is created on, the editor shows three parts:
// - the box: a <div> with role "checkbox" and a tab stop, the editor's container. It takes the
//   focus, the clicks and the keys, and shows the states as `ui-state-*` classes (`hover`, `active`,
//   `focus`, `disabled`, and `checkbox-checked` while it is checked);
// - the check mark: a <span> in the box (the editor's `field`), hidden while the box is unchecked;
// - the value input: a hidden <input type="checkbox"> in the box, which a form submits.
// On an <input>, that input becomes the value input (and can have a <label for>); on a <div>, the div
// becomes the box; on a <span>, the span becomes the check mark. The editor adds the other parts.
//
// What a form submits for it, under `inputName`: without a `value` option the value input is always
// checked and holds "true" or "false"; with one it holds that value and is checked only while the box
// is, so the form submits the value only then.
import { expect } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, fixture, hover, press } from '#harness';
import { clickOutside, createEditor, loadEditors, outside } from '../editors.js';

/**
 * Loads the editors with infragistics.ui.shared.css, which pages have in the combined style sheet and
 * the old QUnit page linked: the box's sizes and the hidden check mark of an unchecked box come from
 * it. `loadIgnite` adds a module's structure style sheet, so naming the shared module brings it.
 */
export function loadCheckboxEditor(request = {}) {
    return loadEditors({ ...request, modules: ['infragistics.ui.shared', ...(request.modules ?? [])] });
}

/**
 * Creates an igCheckboxEditor with `options` (see `createEditor` for `tag`, `attributes`, `id` and
 * `parent`; the tag is `input` by default) and returns its page object. With `form: true` it is
 * created in a new <form>, whose data `formData()` reads.
 */
export function createCheckbox(options = {}, { form = false, parent = fixture(), ...placement } = {}) {
    const $ = window.jQuery;
    const host = form ? $('<form></form>').appendTo(parent)[0] : parent;
    return checkboxOf(createEditor('igCheckboxEditor', options, { ...placement, parent: host }));
}

/** The centre of an element in viewport coordinates. */
function centre($element) {
    const box = $element[0].getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** The page object of the igCheckboxEditor whose editors' page object (`editorOf`) is `editor`. */
export function checkboxOf(editor) {
    const box = () => editor.container();
    const checkMark = () => editor.field();
    const markShown = () => Number(getComputedStyle(checkMark()[0]).opacity) > 0;

    const checkbox = {
        element: editor.element,
        widget: editor.widget,
        call: editor.call,
        option: editor.option,
        value: editor.value,

        /** The box: the element that takes the focus, the clicks and the keys. */
        box,
        /** The check mark in the box. */
        checkMark,
        /** The hidden <input type="checkbox"> a form submits. */
        valueInput: () => box().find('input[type="checkbox"]'),
        /** Whether the check mark shows. */
        markShown,
        /**
         * `'checked'` or `'unchecked'` when the `checked` option, the check mark, the box's
         * `aria-checked` and its checked class agree; otherwise what each of them says.
         */
        state() {
            const says = {
                option: editor.option('checked') === true,
                mark: markShown(),
                aria: box().attr('aria-checked') === 'true',
                box: box().hasClass('ui-state-checkbox-checked'),
            };
            const values = Object.values(says);
            if (values.every(Boolean)) {
                return 'checked';
            }
            return values.some(Boolean) ? JSON.stringify(says) : 'unchecked';
        },
        /** The states the box shows, sorted: `['default', 'focus', 'hover']` for its `ui-state-*` classes. */
        states: () => box().attr('class').split(/\s+/)
            .filter((name) => name.startsWith('ui-state-'))
            .map((name) => name.slice('ui-state-'.length))
            .sort(),
        /** The size of the inside of the box, in pixels. */
        size: () => ({ width: box()[0].clientWidth, height: box()[0].clientHeight }),
        /** Whether the check mark sits in the middle of the box, to the pixel. */
        markCentred() {
            const outer = box()[0].getBoundingClientRect();
            const mark = checkMark()[0].getBoundingClientRect();
            return Math.abs((outer.left + outer.right) - (mark.left + mark.right)) < 2 &&
                Math.abs((outer.top + outer.bottom) - (mark.top + mark.bottom)) < 2;
        },
        /** The entries the form it is in submits (`createCheckbox` with `form: true`). */
        formData: () => [...new FormData(box().closest('form')[0])],
        /** Whether the box has the page's focus. */
        focused: () => document.activeElement === box()[0],

        /** Clicks the box. */
        click: () => click(box()),
        /** Presses Space on what has the focus. */
        pressSpace: () => press('[Space]'),
        /**
         * Moves the focus to the box with the keyboard: Shift+Tab from the button outside the editors,
         * which it puts right after the box first. The box gets the keyup of the Tab key.
         */
        async focusWithKeyboard() {
            outside().insertAfter(box());
            await clickOutside();
            await press('{Shift>}{Tab}{/Shift}');
            expect(checkbox.focused(), 'Shift+Tab did not move the focus to the box').toBe(true);
        },
        /** Clicks outside the editors, which moves the focus and the pointer off the box. */
        blur: editor.blur,
        /** Moves the pointer over the box. */
        hover: () => hover(box()),
        /** Moves the pointer off the box, onto the button outside the editors. */
        unhover: editor.unhover,
        /** Presses the left mouse button over the middle of the box, without releasing it. */
        mouseDown: () => userEvent.pointer({ coords: centre(box()), keys: '[MouseLeft>]' }),
        /** Releases the left mouse button over the middle of the box (`mouseup`, then `click`). */
        mouseUp: () => userEvent.pointer({ coords: centre(box()), keys: '[/MouseLeft]' }),
        /** Adds a <label for> the element the editor was created on (an <input>) after the box. */
        addLabel(text) {
            const $ = window.jQuery;
            return $('<label></label>').attr('for', editor.element.attr('id')).text(text).insertAfter(box());
        },
    };
    return checkbox;
}
