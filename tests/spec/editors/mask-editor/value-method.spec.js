// igMaskEditor: values the value method sets in edit mode and to null, and the clear button after them.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor value method', () => {
    // Bug 218836: a value set while the editor had focus was not put into the mask with its literals.
    it('puts a value set in edit mode into the mask, and keeps the literals in it in its data mode', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '(000) 000-0000', dataMode: 'rawTextWithRequiredPromptsAndLiterals' });
        await editor.focus();

        editor.value('1111111111');
        expect(editor.text()).toBe('(111) 111-1111');

        await editor.blur();
        expect(editor.text()).toBe('(111) 111-1111');
        expect(editor.value()).toBe('(111) 111-1111');
    });

    // Bug 655: the clear button did not empty the field after the value method had set null and then a
    // value.
    it('clears to null with allowNullValue after the value method set null and then a value', async () => {
        const editor = createEditor('igMaskEditor', { buttonType: 'clear', allowNullValue: true });
        await editor.focus();
        await editor.type('test');
        await editor.blur();
        expect(editor.value()).toBe('test');

        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');

        editor.value('text2');
        expect(editor.text()).toBe('text2');

        await editor.clear();
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});
