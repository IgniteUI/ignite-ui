// igDateEditor: text pasted into it. The paste event goes to the editor's paste handler, which reads the
// text from the event's clipboardData and, on a 10 ms timer, puts it into the mask from where the paste
// began (drop-and-insert.spec.js covers the same code from a drop).
//
// The paste is dispatched, not a real Ctrl+V: the spec files that run at the same time share the
// browser's clipboard, and with a real paste here numeric-editor/paste.spec.js and
// text-editor/paste.spec.js failed (those two also spoil each other's pastes when they run together;
// each passes alone). The dispatched event carries its own clipboardData and, as the
// browser does after a paste nobody cancels, the text is put in over the selection with the caret after
// it. (The old QUnit page did the same with its `util.paste`: a dispatched paste event, then the text
// put into the field.) Checked once against real Ctrl+V pastes run alone: each case below left the same
// edit text, caret, value, display text and submitted value.
import { describe, expect, it } from 'vitest';
import { delay } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors, TODAY } from './date-editor.js';

await loadDateEditors({ today: TODAY });

/**
 * Pastes `text` into the field, which has the focus, at its selection: a paste event with the text in
 * its clipboardData, and, unless a handler cancels it, the text in place of the selection with the
 * caret after it and the input event, as the browser does. Resolves once the editor has read the field:
 * its timer started before this one.
 */
async function paste(editor, text) {
    const field = editor.field()[0];
    const clipboardData = new DataTransfer();
    clipboardData.setData('text/plain', text);
    const event = new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true });
    field.dispatchEvent(event);
    if (!event.defaultPrevented) {
        field.setRangeText(text, field.selectionStart, field.selectionEnd, 'end');
        field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste', data: text }));
    }
    await delay(10);
}

describe('igDateEditor paste', () => {
    // Pasted from the start of the field, the text replaces the field's text: what it leaves out becomes
    // prompts (the AM or PM of the second row), which leave those fields as they were. The day and the
    // hour are put right when the focus leaves.
    it.each([
        // what, options, pasted, selection, edit text after the paste, value after, display text after
        ['a whole date, a day past the end of its month as its last day', { value: new Date(2015, 3, 24), dateInputFormat: 'dd/MM/yyyy' },
            '32/04/2015', [0, 0], '32/04/2015', new Date(2015, 3, 30), '30/04/2015'],
        // Bug 207713: a format with milliseconds (ff, tenths of a second) did not take the time.
        ['milliseconds as ff, and an hour past 12 without AM or PM as it is', { value: new Date(2016, 9, 30, 22, 25, 56, 120), dateInputFormat: 'dd,MM,yyyy hh:m:ss ff tt' },
            '30,10,2016 13:25:56 12', [0, 0], '30,10,2016 13:25:56 12 __', new Date(2016, 9, 30, 13, 25, 56, 120), '30,10,2016 01:25:56 12 PM'],
        // Bug 208887: the display text of milliseconds as fff was wrong.
        ['milliseconds as fff', { value: new Date(2016, 9, 30, 10, 25, 56, 120), dateInputFormat: 'dd,MM,yyyy hh:m:ss fff tt' },
            '30,10,2016 10:25:56 112 PM', [0, 0], '30,10,2016 10:25:56 112 PM', new Date(2016, 9, 30, 22, 25, 56, 112), '30,10,2016 10:25:56 112 PM'],
        // A time typed into an empty editor is today's (TODAY is 12 April 2017).
        ['the fields of a partial date that are not prompts', { dateInputFormat: 'yyyy/MM/dd HH:mm:ss' },
            '____/06/__ 06:__:__', [0, 0], '____/06/__ 06:__:__', new Date(2017, 5, 12, 6), '2017/06/12 06:00:00'],
        // The literals the text leaves out are skipped.
        ['the digits of a date over the whole text of an empty editor', { dateInputFormat: 'dd/MM/yyyy HH:mm:ss' },
            '30102009102556', [0, 19], '30/10/2009 10:25:56', new Date(2009, 9, 30, 10, 25, 56), '30/10/2009 10:25:56'],
        ['a month pasted in front of the month', { value: new Date(2015, 2, 1), dateInputFormat: 'dd/MM/yyyy' },
            '07', [3, 3], '01/07/2015', new Date(2015, 6, 1), '01/07/2015'],
    ])('takes %s', async (_, options, pasted, [start, end], edited, value, text) => {
        const editor = createEditor('igDateEditor', options);
        await editor.focus();
        editor.setCaret(start, end);

        await paste(editor, pasted);
        expect(editor.text()).toBe(edited);
        // The caret is after the pasted text.
        expect(editor.selection()).toEqual({ start: start + pasted.length, end: start + pasted.length });
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(text);
    });
});
