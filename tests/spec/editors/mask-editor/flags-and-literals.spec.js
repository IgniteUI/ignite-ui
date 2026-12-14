// igMaskEditor: masks with case flags (> and <), an escaped flag and literals after the last required
// position take an entry that fills every required position, and show it without the empty optional
// positions when the focus leaves.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor case flags, escaped flags and literals', () => {
    // Bug 264: such an entry was not taken: the editor took the required positions as empty.
    it.each([
        ['00-0L/>aa(test)', '555a', '55-5a/(test)'],
        ['Aaa\\>L/>aa', '123d', '123>d/'],
    ])('with the mask %s, takes typed %s and shows %s when the focus leaves', async (inputMask, typed, text) => {
        const editor = createEditor('igMaskEditor', { inputMask });
        await editor.focus();

        await editor.type(typed);
        await editor.blur();

        expect(editor.text()).toBe(text);
        expect(editor.message()).toBeNull();
    });
});
