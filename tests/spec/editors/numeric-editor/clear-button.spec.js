// igNumericEditor: the clear button, which empties the value to null, nullValue, 0 or the limit next to
// 0, and shows only while there is something to clear.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igNumericEditor clear button', () => {
    it('puts nullValue into the field in edit mode, which becomes the value when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', {
            value: 1,
            nullValue: 7777,
            buttonType: 'clear',
            listItems: [111, 222, 333],
            dropDownAttachedToBody: true,
            allowNullValue: true,
        }, { tag: 'div' });
        editor.option('value', '-214');
        await editor.focus();

        await editor.clear();
        expect(editor.text()).toBe('7777');
        expect(editor.value()).toBe(-214);

        await editor.blur();
        expect(editor.value()).toBe(7777);
        expect(editor.text()).toBe('7,777');
    });

    it('clears the value to null with allowNullValue, and to 0 without it', async () => {
        const editor = createEditor('igNumericEditor', { value: '001', buttonType: 'clear', allowNullValue: true }, { tag: 'div' });
        expect(editor.value()).toBe(1);

        await editor.clear();
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');

        editor.value(2);
        editor.option('allowNullValue', false);
        editor.value('abc');
        expect(editor.value()).toBe(2);

        await editor.clear();
        expect(editor.value()).toBe(0);
        expect(editor.text()).toBe('0');
    });

    it('clears the value to the limit next to 0 when 0 is outside minValue and maxValue', async () => {
        const editor = createEditor('igNumericEditor', { value: 66, minValue: 55, maxValue: 100, buttonType: 'clear' });
        expect(editor.value()).toBe(66);

        await editor.clear();
        expect(editor.value()).toBe(55);

        editor.option('minValue', -100);
        editor.option('maxValue', -55);
        await editor.clear();
        expect(editor.value()).toBe(-55);
    });

    it('shows only while there is a value', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        editor.value(45);

        expect(editor.clearButton().is(':visible')).toBe(true);
    });

    it('shows when the user types, and stays when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear' }, { tag: 'div' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.focus();
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.type('10');
        expect(editor.clearButton().is(':visible')).toBe(true);

        await editor.blur();
        expect(editor.text()).toBe('10');
        expect(editor.clearButton().is(':visible')).toBe(true);
    });
});
