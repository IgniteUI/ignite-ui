// igMaskEditor: text from a spreadsheet cell, which ends with a line break, pasted into the mask. The
// test fires the paste event itself, with the line break on the clipboard data (see ./paste-event.js).
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { firePaste } from './paste-event.js';

await loadEditors();

describe('igMaskEditor text with a line break at the end', () => {
    // Bug 264559: the line break at the end of text copied from Excel was taken for part of the pasted
    // text, so the editor put the text in the wrong place, where it did not fit the mask.
    it.each([
        ['a Windows', '201906\r\n', '2019-06'],
        ['a Linux', '201511\n', '2015-11'],
    ])('takes pasted text with %s line break at the end over the selected text', async (_, pasted, text) => {
        const editor = createEditor('igMaskEditor', { inputMask: '0000-00' });
        // A click selects the whole text with the default selectionOnFocus "selectAll".
        await editor.focus();
        expect(editor.selection()).toEqual({ start: 0, end: 7 });

        await firePaste(editor, pasted);

        expect(editor.text()).toBe(text);
        await editor.blur();
        expect(editor.value()).toBe(text);
    });
});
