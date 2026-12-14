// igDatePicker in dataMode "editModeText" and "displayModeText", where its value is text: the edit text
// typed into the field, and the display text of a day picked in the calendar.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { formatDate, TODAY } from '../date-editor/date-editor.js';
import { currentDay, loadDatePickers, openCalendar, pickDay, todayDay } from './date-picker.js';

await loadDatePickers({ today: TODAY });

describe('igDatePicker dataMode editModeText and displayModeText', () => {
    // Bug 215046 (the first old test of that title): in dataMode "editModeText", the edit text was not taken
    // as the value when the picker lost focus.
    it('in dataMode editModeText, takes the edit text with a time typed into it as its value when it loses focus', async () => {
        const editor = createEditor('igDatePicker', {
            width: 280,
            dateInputFormat: 'dateTime',
            regional: 'en-US',
            placeHolder: 'Pick Date',
            datepickerOptions: { showWeek: true },
            value: new Date(2016, 1, 1),
            dataMode: 'editModeText',
        }, { tag: 'div' });
        await editor.focus();
        expect(editor.text()).toBe('02/01/2016 12:00 AM');

        // The hours.
        editor.setCaret(11);
        await editor.type('0212');
        await editor.blur();

        expect(editor.value()).toBe('02/01/2016 02:12 AM');
        expect(editor.text()).toBe('2/1/2016 2:12 AM');
    });

    // #1733: picking a day in dataMode "displayModeText" threw an error.
    it('in dataMode displayModeText, takes the text of a picked day as its value, again for the day it has, and for another one', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'yyyy-MM-dd', dataMode: 'displayModeText' });
        const todayText = formatDate(TODAY, 'yyyy-MM-dd');
        await editor.focus();
        await openCalendar(editor);
        expect(todayDay()).toBe(TODAY.getDate());

        await pickDay(todayDay());
        expect(editor.text()).toBe(todayText);
        expect(editor.value()).toBe(todayText);

        await openCalendar(editor);
        expect(currentDay()).toBe(TODAY.getDate());
        await pickDay(TODAY.getDate());
        expect(editor.text()).toBe(todayText);
        expect(editor.value()).toBe(todayText);

        const other = new Date(TODAY.getFullYear(), TODAY.getMonth(), 15);
        await openCalendar(editor);
        await pickDay(other.getDate());
        expect(editor.text()).toBe(formatDate(other, 'yyyy-MM-dd'));
        expect(editor.value()).toBe(formatDate(other, 'yyyy-MM-dd'));
    });
});
