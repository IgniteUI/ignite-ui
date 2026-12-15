// igMaskEditor without a value: the field shows the mask with its prompts only while it has focus, and
// stays empty, literals and all, when the focus leaves it with nothing typed.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor without a value', () => {
    // Bug 210990: after the value method set an empty value, the field did not show the mask on focus.
    it('shows the mask with prompts on focus after the value method set an empty value', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '000-000-0000', width: 300 });

        editor.value('');
        expect(editor.text()).toBe('');

        await editor.focus();
        expect(editor.text()).toBe('___-___-____');
        expect(editor.value()).toBe('');
    });

    // Bug 1974: the literals of the mask stayed in the field when the focus left an empty editor.
    it.each([
        ['AaaL/aa', '____/__'],
        ['(000) 000-000', '(___) ___-___'],
    ])('with the mask %s, shows %s with focus and nothing when the focus leaves', async (inputMask, editText) => {
        const editor = createEditor('igMaskEditor', { inputMask });

        await editor.focus();
        expect(editor.text()).toBe(editText);

        await editor.blur();
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');
    });
});
