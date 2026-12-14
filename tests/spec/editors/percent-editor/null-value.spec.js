// igPercentEditor: an empty value, by allowNullValue, also with spin buttons, and the clear button. An
// empty field is no number to divide by the display factor: it becomes null with allowNullValue, or 0
// or the limit next to 0 in the units of the value.
import { describe, expect, it } from 'vitest';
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

    // #2465: the editor threw a TypeError as it set the state of its spin buttons for the value null,
    // so it could not be created with spin buttons and allowNullValue.
    it('is created with spin buttons and the value null, with an empty field and both spin buttons enabled', () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true });

        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
        expect(disabled(editor.spinUpButton())).toBe(false);
        expect(disabled(editor.spinDownButton())).toBe(false);
    });

    it('spins up from the value null to spinDelta with its spin button', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', allowNullValue: true });

        await editor.spinUp();

        expect(editor.value()).toBe(0.01);
        expect(editor.text()).toBe('1.00%');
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
