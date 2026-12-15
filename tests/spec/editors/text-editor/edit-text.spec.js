// igTextEditor: the text being edited stays in the field, and out of the value, until the focus leaves
// the editor or Enter takes it: through more focus events and when the drop-down list opens.
import { describe, expect, it } from 'vitest';
import { trigger } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTextEditor text being edited', () => {
    // Bug 226: a focus event while the editor was in edit mode put its value back into the field. A
    // focused field gets more focus events when a script triggers focus with jQuery, as jQuery UI's
    // widgets and the editors themselves do: jQuery then runs the focus handlers without the browser.
    it('keeps the typed text and its value through more focus events', async () => {
        const editor = createEditor('igTextEditor');
        await editor.focus();
        await editor.type('some text');

        trigger(editor.field(), 'focus');
        trigger(editor.field(), 'focus');

        expect(editor.focused()).toBe(true);
        expect(editor.text()).toBe('some text');
        expect(editor.value()).toBe('');
    });

    // Bug 220712: opening the drop-down list put the value back into the field over the typed text.
    it('keeps the typed text when the drop-down list opens', async () => {
        const editor = createEditor('igTextEditor', { listItems: [1, 2, 3, 4] });
        await editor.focus();
        await editor.type('text');

        await editor.openDropDown();

        expect(editor.text()).toBe('text');
        expect(editor.value()).toBe('');
    });
});
