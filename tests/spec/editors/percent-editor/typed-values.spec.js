// igPercentEditor: typed numbers and the value through the focus: a large number, an emptied or too
// small number taken on Enter, and a value with decimal places in the German regional settings.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor } from '../editors.js';
import { enterText, retype } from '../numeric-editor/numeric-editor.js';
import { loadEditorsWithRegionals } from './percent-editor.js';

await loadEditorsWithRegionals();

describe('igPercentEditor typed numbers', () => {
    // Bug 208809: a large typed number was not shown right without focus or with it.
    it('shows a typed number of nine digits with groups and decimal places, and without them while it has focus', async () => {
        const editor = createEditor('igPercentEditor');

        await enterText(editor, '123456789');
        expect(editor.text()).toBe('123,456,789.00%');
        expect(editor.value()).toBe(1234567.89);

        await editor.focus();
        expect(editor.text()).toBe('123456789');
    });

    // Bug 223245: with allowNullValue the editor did not keep an empty value, and a typed number below
    // minValue did not become minValue.
    it.each([
        // options, typed ('' deletes the text), value on Enter
        [{ value: 0.6, allowNullValue: true, nullValue: '' }, '', ''],
        [{ value: 0.1, allowNullValue: false, nullValue: '' }, '', 0],
        [{ value: 0.7, allowNullValue: true, nullValue: '', minValue: 0.3 }, '20', 0.3],
    ])('with %j, takes %j as %j on Enter', async (options, typed, value) => {
        const editor = createEditor('igPercentEditor', options);
        await editor.focus();

        await retype(editor, typed);
        await press('{Enter}');

        expect(editor.value()).toBe(value);
    });
});

describe('igPercentEditor German regional settings', () => {
    // Bug 695: the edit text of a value with decimal places, with the decimal comma, was read back as a
    // number a thousand times larger when the focus left.
    it('keeps a value with decimal places through focus and blur', async () => {
        const editor = createEditor('igPercentEditor', { allowNullValue: true, nullValue: '', regional: 'de', value: 0.029 });

        await editor.focus();
        expect(editor.text()).toBe('2,9');
        await editor.blur();

        expect(editor.text()).toBe('2,90%');
        expect(editor.value()).toBe(0.029);
    });
});
