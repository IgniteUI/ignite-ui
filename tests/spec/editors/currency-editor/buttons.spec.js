// igCurrencyEditor: its spin and clear buttons, with the value they leave shown with the symbol. The
// spin buttons are disabled at minValue and maxValue; the clear button shows while there is a value and
// clears it to null, 0 or the limit next to 0.
//
// A spin button repeats while it stays down for more than 300 ms (see numeric-editor/spin.spec.js), so
// the tests click it only where a repeat cannot change the result: at a limit.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, MESSAGES } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igCurrencyEditor spin buttons', () => {
    it('disables spin up when the value reaches maxValue, by the value method and by spinning', async () => {
        const editor = createEditor('igCurrencyEditor', { maxValue: 8, spinDelta: 1, buttonType: 'spin' });
        expect(editor.spinUpButton().is(':visible')).toBe(true);
        expect(disabled(editor.spinUpButton())).toBe(false);

        editor.value(8);
        await editor.blur();
        expect(disabled(editor.spinUpButton())).toBe(true);

        editor.value(7);
        expect(disabled(editor.spinUpButton())).toBe(false);
        await editor.spinUp();
        expect(editor.value()).toBe(8);
        expect(editor.text()).toBe('$8.00');
        expect(editor.message()).toBe(MESSAGES.maxReached(8));
        expect(disabled(editor.spinUpButton())).toBe(true);
    });

    it('disables spin down when the value reaches minValue, by the value method and by spinning', async () => {
        const editor = createEditor('igCurrencyEditor', { minValue: 2, spinDelta: 1, buttonType: 'spin', value: 4 });
        expect(editor.spinDownButton().is(':visible')).toBe(true);
        expect(disabled(editor.spinDownButton())).toBe(false);

        editor.value(2);
        await editor.blur();
        expect(disabled(editor.spinDownButton())).toBe(true);

        editor.value(3);
        expect(disabled(editor.spinDownButton())).toBe(false);
        await editor.spinDown();
        expect(editor.value()).toBe(2);
        expect(editor.text()).toBe('$2.00');
        expect(editor.message()).toBe(MESSAGES.minReached(2));
        expect(disabled(editor.spinDownButton())).toBe(true);
    });

    it('disables spin down when the clear button clears the value to a minValue above 0', async () => {
        const editor = createEditor('igCurrencyEditor', { maxValue: 8, minValue: 5, spinDelta: 1, buttonType: 'spin, clear' });
        expect(editor.spinDownButton().is(':visible')).toBe(true);
        editor.value(6);
        await editor.blur();
        expect(disabled(editor.spinDownButton())).toBe(false);

        await editor.clear();

        expect(editor.value()).toBe(5);
        expect(editor.text()).toBe('$5.00');
        expect(disabled(editor.spinDownButton())).toBe(true);
    });
});

describe('igCurrencyEditor clear button', () => {
    it('shows only while there is a value', () => {
        const editor = createEditor('igCurrencyEditor', { buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        editor.value(45);

        expect(editor.clearButton().is(':visible')).toBe(true);
    });

    it.each([
        ['to 0, shown with the symbol', {}, 0, '$0.00'],
        ['to null, shown as nothing, with allowNullValue', { allowNullValue: true }, null, ''],
    ])('clears the value %s', async (_, options, value, text) => {
        const editor = createEditor('igCurrencyEditor', { buttonType: 'clear', value: 12, ...options });

        await editor.clear();

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
        expect(editor.focused()).toBe(false);
    });
});
