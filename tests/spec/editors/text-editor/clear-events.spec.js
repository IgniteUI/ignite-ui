// igTextEditor: the events of the clear button. In edit mode it empties the field and fires textChanged;
// the value changes when the focus leaves. Without focus it empties the value at once and fires both.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

/** Records textChanged and valueChanged of the editor and returns their names, in order. */
function changes(editor) {
    const prefix = editor.widget.toLowerCase();
    const fired = recordEvents(editor.element, [`${prefix}textchanged`, `${prefix}valuechanged`]);
    return () => fired.map((event) => event.type.replace(prefix, ''));
}

describe('igTextEditor clear button events', () => {
    // Bug 446: the editor fired no valueChanged for a value the clear button emptied.
    it('fires textChanged in edit mode and valueChanged when the focus leaves, and both without focus', async () => {
        const editor = createEditor('igTextEditor', { buttonType: 'clear', value: 'has value' });
        const fired = changes(editor);
        await editor.focus();

        await editor.clear();
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('has value');
        expect(fired()).toEqual(['textchanged']);

        await editor.blur();
        expect(editor.value()).toBe('');
        expect(fired()).toEqual(['textchanged', 'valuechanged']);

        editor.value('text');
        await editor.clear();
        expect(editor.focused()).toBe(false);
        expect(editor.value()).toBe('');
        expect(fired()).toEqual(['textchanged', 'valuechanged', 'textchanged', 'valuechanged']);
    });

    // Bug 1666: with allowNullValue, the clear button fired no textChanged.
    it.each([
        ['igTextEditor', 'some text'],
        ['igNumericEditor', 357],
    ])('%s with allowNullValue fires textChanged and valueChanged when it clears to null', async (widget, value) => {
        const editor = createEditor(widget, { value, buttonType: 'clear', allowNullValue: true });
        const fired = changes(editor);

        await editor.clear();

        expect(fired()).toEqual(['textchanged', 'valuechanged']);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});
