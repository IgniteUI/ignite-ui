// igPercentEditor: an empty value, by allowNullValue, and the clear button. An empty field is no
// number to divide by the display factor: it becomes null with allowNullValue, or 0 or the limit
// next to 0 in the units of the value.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, enterText } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igPercentEditor allowNullValue', () => {
    it('has an empty value without a value, and takes null as its value only with allowNullValue', () => {
        const editor = createEditor('igPercentEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });

    // #223245: the editor did not keep an empty value with allowNullValue.
    it.each([
        // options, value, text
        [{ allowNullValue: true }, null, ''],
        [{ allowNullValue: false }, 0, '0.00%'],
        [{ allowNullValue: false, minValue: 0.1 }, 0.1, '10.00%'],
    ])('with %j, becomes %j when the user deletes its text', async (options, value, text) => {
        const editor = createEditor('igPercentEditor', { ...options, value: 0.5 });

        await enterText(editor, '');

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });
});

// #2465: until it was fixed, the editor divided its value null by the display factor to set the state
// of its spin buttons, which threw a TypeError: on creation with spin buttons, when options were set at
// runtime and when the field was left empty with isLimitedToListValues. Its value stays null, as
// igNumericEditor's does, and both spin buttons are enabled, as they are for an empty igNumericEditor.
describe('igPercentEditor with the value null and spin buttons', () => {
    /** The value, the text, what the form submits and the state of the spin buttons. */
    const state = (editor) => ({
        value: editor.value(),
        text: editor.text(),
        submitted: editor.hiddenInput().val(),
        spinUp: disabled(editor.spinUpButton()) ? 'disabled' : 'enabled',
        spinDown: disabled(editor.spinDownButton()) ? 'disabled' : 'enabled',
    });
    const EMPTY = { value: null, text: '', submitted: '', spinUp: 'enabled', spinDown: 'enabled' };

    it.each([
        [{}],
        [{ value: null }],
        [{ displayFactor: 1 }],
        // The value null stays below minValue (#1834).
        [{ minValue: 0.1 }],
        [{ listItems: [0.1, 0.5] }],
        [{ listItems: [0.1, 0.5], isLimitedToListValues: true }],
    ])('is created with allowNullValue and %j, as igNumericEditor is', (options) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true, ...options });
        const numeric = createEditor('igNumericEditor', { buttonType: 'spin', allowNullValue: true, ...options });

        expect(state(editor)).toEqual(EMPTY);
        expect(state(numeric)).toEqual(EMPTY);
    });

    it.each([
        // option, value
        ['spinWrapAround', false],
        ['maxValue', 0.8],
        ['minValue', -1],
        ['minDecimals', 1],
        ['maxDecimals', 3],
    ])('keeps the value null when %s is set to %j at runtime', (option, value) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true, value: 0.5, spinWrapAround: true });
        editor.value(null);

        editor.option(option, value);

        expect(state(editor)).toEqual(EMPTY);
    });

    it.each([
        // display factor, spin, value, text
        [100, 'spinUp', 0.01, '1.00%'],
        [100, 'spinDown', -0.01, '-1.00%'],
        [1, 'spinUp', 0.01, '0.01%'],
        [1, 'spinDown', -0.01, '-0.01%'],
    ])('with the display factor %d, goes by spinDelta from null with %s, as igNumericEditor does', (displayFactor, spin, value, text) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true, displayFactor });
        const numeric = createEditor('igNumericEditor', { buttonType: 'spin', allowNullValue: true, spinDelta: 0.01 });

        editor.call(spin);
        numeric.call(spin);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
        expect(editor.hiddenInput().val()).toBe(String(value));
        expect(numeric.value()).toBe(value);
    });

    it('spins up from null with the arrow key while it has focus, and takes spinDelta', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true });
        await editor.focus();

        await press('{ArrowUp}');
        expect(editor.text()).toBe('1');

        await editor.blur();
        expect(editor.value()).toBe(0.01);
        expect(editor.text()).toBe('1.00%');
    });

    it('becomes null and says so when its field is left empty with isLimitedToListValues', async () => {
        const changes = [];
        const editor = createEditor('igPercentEditor', {
            buttonType: 'spin',
            allowNullValue: true,
            listItems: [0.1, 0.5],
            isLimitedToListValues: true,
            value: 0.5,
            valueChanged: (event, ui) => changes.push(ui.newValue),
        });

        await enterText(editor, '');

        expect(state(editor)).toEqual(EMPTY);
        expect(changes).toEqual([null]);
    });
});

describe('igPercentEditor clear button', () => {
    it.each([
        // options, value after the clear button, text
        [{ minValue: 0.1, value: 0.5 }, 0.1, '10.00%'],
        [{ minValue: -1, maxValue: -0.25, value: -0.5 }, -0.25, '-25.00%'],
        [{ allowNullValue: true, value: 0.5 }, null, ''],
    ])('with %j, clears the value to %j', async (options, value, text) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'clear', ...options }, { tag: 'div' });
        expect(editor.clearButton().is(':visible')).toBe(true);

        await editor.clear();

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });
});
