// igPercentEditor: spinning. spinDelta (0.01 by default), minValue and maxValue are in the units of the
// value, so with the display factor 100 a spin moves the number shown by 1, and with the factor 1 by
// 0.01. While the editor has focus a spin changes the text; without focus it changes the value.
//
// The editor spins on mousedown and repeats while the button stays down after 300 ms, so the tests
// spin with the arrow keys or the methods where they count steps (see the igNumericEditor spin specs).
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, retype } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igPercentEditor spin', () => {
    // #207435: an empty editor did not spin.
    it.each([
        [100, '1.00%'],
        [1, '0.01%'],
    ])('spins an empty editor up to spinDelta 0.01, with the factor %i shown as %j', (displayFactor, text) => {
        const editor = createEditor('igPercentEditor', { displayFactor });
        expect(editor.option('spinDelta')).toBe(0.01);

        editor.call('spinUp');

        expect(editor.value()).toBe(0.01);
        expect(editor.text()).toBe(text);
    });

    it.each([
        // case, options, edit text, key, edit text after it, value
        ['by 1 with the factor 100 and spinDelta 0.01', { value: 0.57, minValue: 0.2, maxValue: 0.6, maxDecimals: 5 }, '57', 'ArrowDown', '56', 0.56],
        ['by 0.01 with the factor 1', { displayFactor: 1, value: 2.57 }, '2.57', 'ArrowUp', '2.58', 2.58],
        ['by spinDelta 2 with the factor 1 in the double data mode', { displayFactor: 1, value: 2.5, spinDelta: 2, dataMode: 'double' }, '2.5', 'ArrowUp', '4.5', 4.5],
    ])('steps the text %s while it has focus', async (_, options, editText, key, spunText, value) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', ...options });
        await editor.focus();
        expect(editor.text()).toBe(editText);

        await press(`{${key}}`);
        expect(editor.text()).toBe(spunText);

        await editor.blur();
        expect(editor.value()).toBe(value);
    });

    it('steps the text with the spin methods while it has focus, and the value without focus', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', maxDecimals: 5, minValue: 0.2, maxValue: 0.6, value: 0.57 });
        await editor.focus();

        editor.call('spinDown');
        expect(editor.text()).toBe('56');
        expect(editor.value()).toBe(0.57);
        await editor.blur();
        expect(editor.value()).toBe(0.56);

        editor.value(0.57);
        editor.call('spinDown');
        expect(editor.value()).toBe(0.56);
        expect(editor.text()).toBe('56.00%');
    });

    it.each([
        // display factor, maxValue, delta
        [1, 3, 3],
        [100, 0.03, 0.03],
    ])('with the factor %i, spins by the delta it is given and wraps around maxValue %d with spinWrapAround', (displayFactor, maxValue, delta) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', spinWrapAround: true, minValue: 0, maxValue, displayFactor, value: maxValue });

        editor.call('spinUp', delta);
        expect(editor.text()).toBe('0.00%');
        editor.call('spinUp', delta);
        expect(editor.text()).toBe('3.00%');
        editor.call('spinDown', delta);
        expect(editor.text()).toBe('0.00%');
        editor.call('spinDown', delta);
        expect(editor.text()).toBe('3.00%');
        expect(editor.value()).toBe(maxValue);

        // Without spinWrapAround the value stays at the limits.
        editor.option('spinWrapAround', false);
        editor.call('spinUp', delta);
        expect(editor.value()).toBe(maxValue);
        editor.value(0);
        editor.call('spinDown', delta);
        expect(editor.value()).toBe(0);
    });

    // #894: the spin up button stayed enabled when the value became maxValue as the focus left.
    it.each([
        // display factor, maxValue, minValue, value, spinDelta
        [1, 8, 2, 5, 1],
        [100, 0.08, 0.02, 0.05, 0.01],
    ])('with the factor %i, disables spin up at maxValue %d and spin down at minValue %d, typed and left', async (displayFactor, maxValue, minValue, value, spinDelta) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', spinDelta, displayFactor, maxValue, minValue, value });
        expect(editor.spinUpButton().is(':visible')).toBe(true);
        expect(editor.spinDownButton().is(':visible')).toBe(true);

        await editor.focus();
        await retype(editor, '8');
        await editor.blur();
        expect(editor.value()).toBe(maxValue);
        expect(disabled(editor.spinUpButton())).toBe(true);
        expect(disabled(editor.spinDownButton())).toBe(false);

        await editor.focus();
        await retype(editor, '2');
        await editor.blur();
        expect(editor.value()).toBe(minValue);
        expect(disabled(editor.spinDownButton())).toBe(true);
        expect(disabled(editor.spinUpButton())).toBe(false);
    });
});
