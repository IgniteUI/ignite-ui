// igDateEditor and igDatePicker with enableUTCDates: the date and time the user types are local, as the
// editor shows them; only what the editor submits is in UTC.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { loadDateEditors } from './date-editor.js';

await loadDateEditors();

describe('igDateEditor and igDatePicker enableUTCDates', () => {
    // Bug 208350: with enableUTCDates the editors moved a typed date and time by the time zone's offset.
    it.each(['igDateEditor', 'igDatePicker'])('%s keeps a typed date and time as they are typed, and submits them in UTC', async (widget) => {
        const editor = createEditor(widget, { dateInputFormat: 'dd/MM/yyyy HH:mm:ss', enableUTCDates: true });
        const typed = new Date(2016, 9, 15, 10, 25, 56);

        await editor.focus();
        await editor.type('15/10/2016 10:25:56');
        expect(editor.text()).toBe('15/10/2016 10:25:56');

        await editor.blur();
        expect(editor.text()).toBe('15/10/2016 10:25:56');
        expect(editor.value()).toEqual(typed);
        expect(editor.hiddenInput().val()).toBe(typed.toISOString());

        await editor.focus();
        expect(editor.text()).toBe('15/10/2016 10:25:56');
        expect(editor.value()).toEqual(typed);
    });
});
