// igTextEditor with textMode "multiline": the id of its textarea, and Enter, which starts a new line
// at the caret and takes the text as the value.
import { describe, expect, it } from 'vitest';
import { press, uniqueId } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTextEditor multiline', () => {
    // Bug 221494: the editor gave the textarea an id of its own.
    it('keeps the id of the textarea it is created on', () => {
        const id = uniqueId('notes');
        const editor = createEditor('igTextEditor', { textMode: 'multiline' }, { tag: 'textarea', id });

        expect(editor.field().attr('id')).toBe(id);
        expect(editor.field().is('textarea')).toBe(true);
    });

    // Bug 221300: Enter in the middle of a word that the narrow editor wraps did not carry the rest of the
    // word over to the new line.
    it('starts a new line at the caret with Enter, in the middle of a wrapped word, and leaves the caret after it', async () => {
        const editor = createEditor('igTextEditor', {
            width: '145px',
            height: '54px',
            value: 'John Smith, with long test',
            textMode: 'multiline',
        }, { tag: 'textarea' });

        await editor.focus();
        editor.setCaret(6);
        await press('{Enter}');
        await editor.blur();
        expect(editor.value()).toBe('John S\nmith, with long test');
        expect(editor.call('getSelectionStart')).toBe(7);

        await editor.focus();
        editor.setCaret(10);
        await press('{Enter}');
        await editor.blur();
        expect(editor.value()).toBe('John S\nmit\nh, with long test');
        expect(editor.call('getSelectionStart')).toBe(11);
    });

    // Bug 1090: Enter in a multiline editor put the value back into the field and selected it.
    it('keeps the typed text after Enter, with the caret after the new line and nothing selected', async () => {
        const editor = createEditor('igTextEditor', { textMode: 'multiline', height: '100px' }, { tag: 'textarea' });
        await editor.focus();
        await editor.type('add some text');

        await press('{Enter}');

        expect(editor.text()).toBe('add some text\n');
        expect(editor.value()).toBe('add some text');
        expect(editor.call('getSelectionStart')).toBe(14);
        expect(editor.call('getSelectionEnd')).toBe(14);
        expect(editor.call('getSelectedText')).toBe('');
    });
});
