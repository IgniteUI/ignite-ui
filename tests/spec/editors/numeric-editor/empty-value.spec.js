// igNumericEditor: what an emptied or too small typed number becomes when Enter takes it, by
// allowNullValue and minValue, and null set through the value option without allowNullValue.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor empty text on Enter', () => {
    // Bug 223245: with allowNullValue the editor did not keep an empty value, and without it an empty
    // or too small number did not become minValue.
    it.each([
        // options, typed ('' deletes the text), value on Enter
        [{ dataMode: 'int', value: 60, allowNullValue: true, nullValue: '' }, '', ''],
        [{ dataMode: 'int', value: 10, allowNullValue: false, minValue: 5 }, '', 5],
        [{ dataMode: 'int', value: 70, allowNullValue: true, minValue: 5 }, '3', 5],
    ])('with %j, takes %j as %j on Enter', async (options, typed, value) => {
        const editor = createEditor('igNumericEditor', options);
        await editor.focus();

        await retype(editor, typed);
        await press('{Enter}');

        expect(editor.value()).toBe(value);
    });
});

describe('igNumericEditor null through the value option', () => {
    // Bug 646: null set through the value option without allowNullValue replaced the value.
    it('keeps its value for null set through the value option without allowNullValue', () => {
        const editor = createEditor('igNumericEditor', { allowNullValue: false, value: 20 });
        expect(editor.value()).toBe(20);

        editor.option('value', null);

        expect(editor.value()).toBe(20);
        expect(editor.text()).toBe('20');
    });
});
