// igNumericEditor: negativeSign, a character of its own for the sign of negative numbers, in the display
// text, the edit text and typed numbers.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor negativeSign', () => {
    // Bug 209641: a negativeSign other than "-" was not shown, and typed numbers with it were not taken
    // as negative.
    it('shows negative numbers with it, with and without focus, and takes typed numbers with it as negative', async () => {
        const editor = createEditor('igNumericEditor', { negativeSign: '$', value: -34 });
        expect(editor.text()).toBe('$34');
        expect(editor.value()).toBe(-34);

        editor.value(-30);
        expect(editor.text()).toBe('$30');
        expect(editor.value()).toBe(-30);

        await editor.focus();
        expect(editor.text()).toBe('$30');

        await retype(editor, '$50');
        await editor.blur();
        expect(editor.text()).toBe('$50');
        expect(editor.value()).toBe(-50);
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(true);
    });
});
