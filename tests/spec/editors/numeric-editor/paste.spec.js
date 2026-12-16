// igNumericEditor: numbers pasted into it with Ctrl+V. It parses the pasted text with what is in the
// field, puts the caret after it, keeps the number within maxValue and shows it in its scientific
// format. Every spec file that is running shares the browser's clipboard: `copyText` takes it for
// this file until the paste, so nothing comes between a copy and its paste.
import { describe, expect, it } from 'vitest';
import { copyText } from '#harness';
import { createEditor, loadEditors, paste } from '../editors.js';
import { MESSAGES } from './numeric-editor.js';

await loadEditors();

/**
 * Copies `text`, focuses the editor (which selects all its text) and puts the caret at `start`…`end`
 * (or leaves all selected when `start` is undefined). Copying moves the focus out of the editor, so
 * it takes the text in the field as its value first.
 */
async function prepareToPaste(editor, text, start, end = start) {
    await copyText(text);
    await editor.focus();
    if (start !== undefined) {
        editor.setCaret(start, end);
    }
}

describe('igNumericEditor paste', () => {
    it('inserts at the caret what is a number with the text, and puts the caret after it', async () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', maxValue: 80000 }, { tag: 'div' });

        await prepareToPaste(editor, '33');
        await paste();
        expect(editor.text()).toBe('33');
        expect(editor.selection()).toEqual({ start: 2, end: 2 });

        // The plus sign and the leading zeros go, and the caret moves back with them.
        await prepareToPaste(editor, '+0024', 0);
        await paste();
        expect(editor.text()).toBe('2433');
        expect(editor.selection()).toEqual({ start: 2, end: 2 });

        await prepareToPaste(editor, '5', 2);
        await paste();
        expect(editor.text()).toBe('24533');
        expect(editor.selection()).toEqual({ start: 3, end: 3 });
    });

    it('puts maxValue into the field for a paste that goes above it, and says so', async () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', maxValue: 80000, value: 24533 }, { tag: 'div' });

        await prepareToPaste(editor, '6789', 3);
        await paste();
        expect(editor.text()).toBe('80000');
        expect(editor.message()).toBe(MESSAGES.maxExceededSet(80000));

        await editor.blur();
        expect(editor.value()).toBe(80000);
    });

    it('shows pasted numbers in its scientific format', async () => {
        const editor = createEditor('igNumericEditor', { value: 2, dataMode: 'double', scientificFormat: 'E+' });

        await prepareToPaste(editor, '100');
        await paste();
        expect(editor.text()).toBe('1E2');

        await prepareToPaste(editor, '1e-22');
        await paste();
        expect(editor.text()).toBe('1E-22');

        await copyText('23e+1');
        editor.option('scientificFormat', 'e+');
        await editor.focus();
        await paste();
        expect(editor.text()).toBe('2.3e2');

        await editor.blur();
        expect(editor.text()).toBe('2.3e+2');
        expect(editor.value()).toBe(230);
    });

    it('takes a pasted list item as its value with isLimitedToListValues', async () => {
        const editor = createEditor('igNumericEditor', {
            buttonType: 'dropdown,spin,clear',
            listItems: [1, 2, 3],
            revertIfNotValid: false,
            isLimitedToListValues: true,
        }, { tag: 'div' });

        await prepareToPaste(editor, '2');
        await paste();
        expect(editor.text()).toBe('2');

        await editor.blur();
        expect(editor.value()).toBe(2);
    });
});
