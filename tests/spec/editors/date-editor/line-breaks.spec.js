// igDateEditor: text from a spreadsheet cell, which ends with a line break, pasted into its mask. The
// test fires the paste event itself, with the line break on the clipboard data (see
// ../mask-editor/paste-event.js).
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { firePaste } from '../mask-editor/paste-event.js';
import { loadDateEditors } from './date-editor.js';

await loadDateEditors();

describe('igDateEditor text with a line break at the end', () => {
    // Bug 264559: the line break at the end of text copied from Excel was taken for part of the pasted
    // text, so the editor put the text in the wrong place. The format of the old test, with mm (minutes)
    // between the year and the day, is kept.
    it('takes pasted text with a Windows line break at the end over the selected text', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'yyyy/mm/dd' });
        // A click selects the whole text with the default selectionOnFocus "selectAll".
        await editor.focus();
        expect(editor.selection()).toEqual({ start: 0, end: 10 });

        await firePaste(editor, '20190606\r\n');

        expect(editor.text()).toBe('2019/06/06');
        await editor.blur();
        expect(editor.text()).toBe('2019/06/06');
        expect(editor.value().getFullYear()).toBe(2019);
        expect(editor.value().getMinutes()).toBe(6);
        expect(editor.value().getDate()).toBe(6);
    });
});
