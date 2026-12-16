// A paste into an editor's field without the browser's clipboard. The editors read pasted text from the
// paste event, and the masked editors (mask, date) also work out where it went from the caret after the
// browser put it into the field. A real paste goes through the clipboard, which the spec files that run
// at the same time share, and a text box to copy from turns a Windows line break into a Linux one. This
// fires the paste event with the text on it, as text copied from another program (a spreadsheet cell)
// has it, and does what the browser does after it. Use it only where the exact text on the clipboard is
// what a test is about; real paste is `copyText` of the harness and `paste` in ../editors.js.
import { delay } from '#harness';

/**
 * Fires a paste event with `text` on its clipboard data at the field, which must have focus, then puts
 * the text into the field over its selection, as the browser does for a single-line field: without line
 * breaks, with the caret after it. Resolves once the editor has handled it: it reads the field 10 ms
 * after the paste event, on a timer.
 */
export async function firePaste(editor, text) {
    const field = editor.field()[0];
    const data = new DataTransfer();
    data.setData('text/plain', text);
    const event = new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true });

    field.dispatchEvent(event);
    if (!event.defaultPrevented) {
        const inserted = text.replace(/[\r\n]/g, '');
        const { selectionStart: start, selectionEnd: end, value } = field;
        field.value = value.slice(0, start) + inserted + value.slice(end);
        field.setSelectionRange(start + inserted.length, start + inserted.length);
    }
    // The editor's own timer for the paste started before this one, so it has run when this ends.
    await delay(10);
}
