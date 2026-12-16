// igTextEditor: text pasted into it with Ctrl+V. Every spec file that is running shares the browser's
// clipboard: `copyText` takes it for this file until the paste, so nothing comes between a copy and
// its paste.
import { describe, expect, it } from 'vitest';
import { copyText, press } from '#harness';
import { createEditor, loadEditors, paste } from '../editors.js';

await loadEditors();

describe('igTextEditor paste', () => {
    it('pastes at the caret and puts the caret after the pasted text', async () => {
        const editor = createEditor('igTextEditor', { value: 'ade' });
        await copyText('bc');
        await editor.focus();
        editor.setCaret(1);

        await paste();

        expect(editor.text()).toBe('abcde');
        expect(editor.selection()).toEqual({ start: 3, end: 3 });
        expect(editor.call('getSelectionStart')).toBe(3);
    });

    // #209012, #209067: pasted text kept its case.
    it.each([
        ['toUpper', 'newVal1 Ябв', 'NEWVAL1 ЯБВ'],
        ['toLower', 'NewVaL1 ЯБв', 'newval1 ябв'],
    ])('with %s, changes the case of pasted text, letters of other alphabets too', async (option, pasted, expected) => {
        const editor = createEditor('igTextEditor', { [option]: true });
        await copyText(pasted);
        await editor.focus();

        await paste();
        expect(editor.text()).toBe(expected);
        await press('{Enter}');

        expect(editor.value()).toBe(expected);
    });

    it('cuts pasted text to maxLength and says so', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 5 });
        await copyText('abcdefg');
        await editor.focus();

        await paste();

        expect(editor.text()).toBe('abcde');
        expect(editor.message()).toBe('Entry is too long and was trimmed to 5 symbols');
    });

    it('takes back pasted text the list does not have with isLimitedToListValues', async () => {
        const editor = createEditor('igTextEditor', {
            listItems: ['item1', 'item2', 'item3'],
            value: 'item1',
            isLimitedToListValues: true,
            revertIfNotValid: false,
        });
        await copyText('newVal');
        await editor.focus();

        await paste();

        expect(editor.text()).toBe('item1');
        expect(editor.message()).toBe('Pick a value from the drop-down list');
        await editor.blur();
        expect(editor.value()).toBe('item1');
    });
});
