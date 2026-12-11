// igMaskEditor: text dragged from the page and dropped into its field. While text is dragged over
// it, the editor shows the edit text, so the drop can land on a position of the mask; dropped text
// fills the positions like pasted text, and the editor selects it.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors, outside } from '../editors.js';
import { dragOnto, dropText, movePointer, releaseMouse, textSource } from './mask-editor.js';

await loadEditors();

const mask = '00-0L/>aa(test)';

describe('igMaskEditor drag and drop', () => {
    it('shows the edit text while text is dragged over it, and the display text again when it leaves', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: mask });
        expect(editor.text()).toBe('');

        await dragOnto(textSource('57'), editor.field());
        try {
            expect(editor.text()).toBe('__-__/__(test)');

            await movePointer(outside());

            expect(editor.text()).toBe('');
        } finally {
            await releaseMouse();
        }
        expect(editor.value()).toBe('');
        expect(editor.focused()).toBe(false);
    });

    // Firefox fires dragleave as the drag moves over the field's own text (Mozilla bug 812807), with
    // the field as relatedTarget, so in Firefox the editor stays in edit mode for such a dragleave.
    // The test browser is Chromium: the test makes the product take it for Firefox, and sends the
    // dragleave Firefox would.
    it('stays in edit mode in Firefox when the drag leaves only for the field\'s own text', async () => {
        const util = window.jQuery.ig.util;
        const editor = createEditor('igMaskEditor', { inputMask: mask });
        const field = editor.field()[0];
        const isFF = util.isFF;

        await dragOnto(textSource('57'), field);
        try {
            util.isFF = true;
            field.dispatchEvent(new DragEvent('dragleave', { bubbles: true, relatedTarget: field }));

            expect(editor.text()).toBe('__-__/__(test)');
        } finally {
            util.isFF = isFF;
            await movePointer(outside());
            await releaseMouse();
        }
        expect(editor.text()).toBe('');
    });

    it.each([
        // value, dropped, in front of, edit text while dragged over, text, selection after the drop
        ['', '57', 0, '__-__/__(test)', '57-__/__(test)', [0, 2]],
        ['57', '2ab', 2, '57-__/__(test)', '57-2a/B_(test)', [2, 7]],
        ['572ab', 'cc', 7, '57-2a/B_(test)', '57-2a/BC(test)', [7, 14]],
    ])('with the value %j, takes %j dropped in front of character %i', async (value, dropped, index, shown, text, [start, end]) => {
        const editor = createEditor('igMaskEditor', { inputMask: mask, value });

        await dropText(editor, dropped, index, shown);

        expect(editor.text()).toBe(text);
        // The dropped text is selected, with the literals it was put around.
        expect(editor.selection()).toEqual({ start, end });
        // The drop gives the editor the focus.
        expect(editor.focused()).toBe(true);
    });

    // #2375: until it was fixed, dropped text, like pasted text, turned every position it left empty
    // into a typed "_", which went into the value.
    it('takes the dropped text as its value, without the positions it leaves empty', async () => {
        const editor = createEditor('igMaskEditor', {});

        await dropText(editor, 'ab', 0, '__________');
        expect(editor.text()).toBe('ab________');
        await editor.blur();

        expect(editor.value()).toBe('ab');
    });
});
