// igBaseEditor: a value the value method sets while the editor has focus goes into the field as edit
// text at once: the plain number, the mask with the value in it, the date in its input format.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igBaseEditor value method in edit mode', () => {
    // Bug 212596: the field kept the old text in edit mode.
    it.each([
        // widget, options, value set, edit text, display text
        ['igNumericEditor', {}, '1234', '1234', '1,234'],
        ['igMaskEditor', { inputMask: 'CC//CC' }, 'abcd', 'ab//cd', 'ab//cd'],
        ['igDateEditor', { value: new Date(2017, 3, 12) }, '2002/10/10', '10/10/2002', '10/10/2002'],
    ])('%s shows a value set while it has focus as its edit text at once, and as its display text when the focus leaves', async (widget, options, value, editText, displayText) => {
        const editor = createEditor(widget, options);
        await editor.focus();

        editor.value(value);
        expect(editor.text()).toBe(editText);

        await editor.blur();
        expect(editor.text()).toBe(displayText);
    });
});
