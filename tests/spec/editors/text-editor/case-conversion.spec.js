// igTextEditor: toUpper and toLower, for a value the value method sets and for text dropped into the
// field. Typing and pasting are in keyboard.spec.js and paste.spec.js.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { dropText } from '../date-editor/date-editor.js';

await loadEditors();

describe('igTextEditor toUpper and toLower', () => {
    // Bug 209067: the value method set the text in the case it was given.
    it.each([
        ['toUpper', 'nwsfsd', 'NWSFSD'],
        ['toLower', 'NWSFSD', 'nwsfsd'],
    ])('with %s, changes the case of a value the value method sets, %s to %s', (option, value, expected) => {
        const editor = createEditor('igTextEditor', { [option]: true });

        editor.value(value);

        expect(editor.value()).toBe(expected);
        expect(editor.text()).toBe(expected);
    });

    // Bug 209012: text that came into the field without key presses kept its case. A drop goes the way a
    // paste goes (the editor reads the field after it), without the clipboard, which the spec files that
    // run at the same time share.
    it.each([
        ['toUpper', 'NewVal1', 'NEWVAL1'],
        ['toLower', 'NewVal1', 'newval1'],
    ])('with %s, changes the case of dropped %s to %s, in the field and in its value', async (option, dropped, expected) => {
        const editor = createEditor('igTextEditor', { [option]: true });

        await dropText(editor, dropped);
        expect(editor.text()).toBe(expected);

        await editor.blur();
        expect(editor.text()).toBe(expected);
        expect(editor.value()).toBe(expected);
    });
});
