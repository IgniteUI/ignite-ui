// igTextEditor: where the caret goes when it gets the focus (selectionOnFocus), and setFocus.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTextEditor selectionOnFocus', () => {
    it.each([
        ['selectAll', { start: 0, end: 3 }],
        ['atStart', { start: 0, end: 0 }],
        ['atEnd', { start: 3, end: 3 }],
    ])('with %s, puts the selection at %o when focus moves in with the keyboard', async (selectionOnFocus, selection) => {
        const editor = createEditor('igTextEditor', { selectionOnFocus, value: 'abc' });

        await editor.focusWithKeyboard();

        expect(editor.selection()).toEqual(selection);
    });

    it('with selectAll, selects all the text when it is clicked', async () => {
        const editor = createEditor('igTextEditor', { selectionOnFocus: 'selectAll', value: 'abc' });

        await editor.focus();

        expect(editor.selection()).toEqual({ start: 0, end: 3 });
    });

    // #2076: with browserDefault the editor selected all its text when the browser window got the
    // focus back. Focus that comes back to a field, as it does with the window, keeps the field's
    // caret and selection; the editor's setFocus moves it the same way.
    it.each([
        [0, 0],
        [0, 1],
        [1, 2],
    ])('with browserDefault, keeps the caret or selection %i to %i when the focus comes back', async (start, end) => {
        const editor = createEditor('igTextEditor', { selectionOnFocus: 'browserDefault', value: 'abc' });
        await editor.focusWithKeyboard();
        editor.setCaret(start, end);
        await editor.blur();
        expect(editor.focused()).toBe(false);

        editor.call('setFocus');

        expect(editor.focused()).toBe(true);
        expect(editor.selection()).toEqual({ start, end });
    });
});

describe('igTextEditor setFocus', () => {
    it('moves the focus into the field, which hasFocus tells', async () => {
        const editor = createEditor('igTextEditor', { selectionOnFocus: 'browserDefault', value: 'abc' });
        expect(editor.call('hasFocus')).toBe(false);

        editor.call('setFocus');

        expect(editor.focused()).toBe(true);
        expect(editor.call('hasFocus')).toBe(true);

        await editor.blur();
        expect(editor.call('hasFocus')).toBe(false);
    });
});
