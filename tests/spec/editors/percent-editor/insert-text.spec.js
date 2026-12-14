// igPercentEditor: the insert method on an empty editor and over a value, without focus and with it.
// Without focus the text is the number shown, which the editor divides by the display factor for its
// value; with focus it goes into the field and becomes the value when the focus leaves.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igPercentEditor insert', () => {
    // Bug 220479: insert did not work for the percent and currency editors.
    it('takes the text as the number shown in an empty editor without focus', () => {
        const editor = createEditor('igPercentEditor');

        editor.call('insert', '20');

        expect(editor.text()).toBe('20.00%');
        expect(editor.value()).toBe(0.2);
    });

    // Bug 220479 and #287: insert did not work outside edit mode when the editor had a value.
    it('takes the text over its value without focus, and over its selected text with focus', async () => {
        const editor = createEditor('igPercentEditor');
        editor.value('1');

        editor.call('insert', '23');
        expect(editor.text()).toBe('23.00%');
        expect(editor.value()).toBe(0.23);

        // A click selects the whole text with the default selectionOnFocus "selectAll".
        await editor.focus();
        expect(editor.selection()).toEqual({ start: 0, end: 2 });
        editor.call('insert', '20');
        expect(editor.text()).toBe('20');

        await editor.blur();
        expect(editor.text()).toBe('20.00%');
        expect(editor.value()).toBe(0.2);
    });
});
