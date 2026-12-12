// igDatePicker and displayTimeOffset: the calendar shows the day of the value at the offset, a picked day
// keeps the time at the offset, and minDate and maxDate of datepickerOptions are taken at the offset. The
// values are built in UTC and the texts are those at the offset, so the tests hold in every time zone
// (CI runs in UTC).
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { TODAY } from '../date-editor/date-editor.js';
import {
    closeCalendar, currentDay, loadDatePickers, openCalendar, pickDay, selectable, title, todayDay,
} from './date-picker.js';

await loadDatePickers({ today: TODAY });

const utc = (...fields) => new Date(Date.UTC(...fields));

describe('igDatePicker with displayTimeOffset', () => {
    it.each([
        // displayTimeOffset, other options, value, its text at the offset, the day shown as current, the next day's text and value
        [240, {}, utc(2009, 8, 7, 21), '9/8/2009', 8, '9/9/2009', utc(2009, 8, 8, 21)],
        // A day that differs at the offset from UTC and from Europe/Sofia, in a format jQuery UI's calendar
        // cannot read (its dateFormat is "mm/dd/yy"): the calendar takes the day at the offset from the picker.
        [-300, { dateInputFormat: 'dd.MM.yyyy' }, utc(2017, 0, 9, 2), '08.01.2017', 8, '09.01.2017', utc(2017, 0, 10, 2)],
        [0, { dateDisplayFormat: 'dateTime', enableUTCDates: true }, utc(2017, 11, 8), '12/8/2017 12:00 AM', 8, '12/9/2017 12:00 AM', utc(2017, 11, 9)],
        [240, { dateDisplayFormat: 'dateTime', enableUTCDates: true }, utc(2017, 11, 8), '12/8/2017 4:00 AM', 8, '12/9/2017 4:00 AM', utc(2017, 11, 9)],
    ])('with displayTimeOffset %i and %j, shows the day at the offset in the calendar, and keeps the time at the offset of a picked day when it loses and gets focus', async (displayTimeOffset, options, value, text, day, nextText, nextValue) => {
        const editor = createEditor('igDatePicker', { ...options, displayTimeOffset, value });
        expect(editor.displayValue()).toBe(text);

        await openCalendar(editor);
        expect(currentDay()).toBe(day);
        await pickDay(day + 1);
        await editor.blur();

        expect(editor.displayValue()).toBe(nextText);
        expect(editor.value()).toEqual(nextValue);
        if (options.enableUTCDates) {
            expect(editor.hiddenInput().val()).toBe(nextValue.toISOString());
        }
        await editor.focus();
        await editor.blur();
        expect(editor.value()).toEqual(nextValue);
        expect(editor.displayValue()).toBe(nextText);
    });

    // TODAY is noon of 12 April 2017 in local time, the same day in UTC in every time zone.
    it('takes a time typed into it while empty as that time of today at displayTimeOffset 0', async () => {
        const editor = createEditor('igDatePicker', {
            buttonType: 'spin', displayTimeOffset: 0, dateDisplayFormat: 'time', dateInputFormat: 'time', dataMode: 'date',
        });
        await editor.focus();

        await editor.type('1212a');
        await editor.blur();

        // Seconds come from the clock, which runs on from TODAY.
        expect(editor.value().toISOString().slice(0, 16)).toBe('2017-04-12T00:12');
        expect(editor.displayValue()).toBe('12:12 AM');
    });

    it('keeps its value when the calendar opens and closes without a pick', async () => {
        const value = utc(2017, 11, 8);
        const editor = createEditor('igDatePicker', { value, dateDisplayFormat: 'dateTime', enableUTCDates: true, displayTimeOffset: 240 });

        await openCalendar(editor);
        await closeCalendar(editor);
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe('12/8/2017 4:00 AM');
    });

    it('takes today picked when it is empty at midnight at the offset', async () => {
        const editor = createEditor('igDatePicker', { displayTimeOffset: -180 });
        expect(editor.displayValue()).toBe('');
        await openCalendar(editor);
        expect(currentDay()).toBeNull();
        expect(todayDay()).toBe(12);

        await pickDay(12);
        await editor.blur();

        expect(editor.displayValue()).toBe('4/12/2017');
        expect(editor.value()).toEqual(utc(2017, 3, 12, 3));
    });

    // #1002: the calendar of a picker with displayTimeOffset in dataMode "editModeText" could not be opened.
    it('in dataMode editModeText, opens the calendar at the day at the offset, and takes the edit text of a picked day', async () => {
        const editor = createEditor('igDatePicker', { displayTimeOffset: 120, dateInputFormat: 'dateTime', value: utc(2015, 8, 10, 23, 5, 10), dataMode: 'editModeText' });
        expect(editor.displayValue()).toBe('9/11/2015 1:05 AM');

        await openCalendar(editor);
        expect(currentDay()).toBe(11);
        await pickDay(12);
        await editor.blur();

        expect(editor.displayValue()).toBe('9/12/2015 1:05 AM');
        expect(editor.value()).toBe('09/12/2015 01:05 AM');
    });

    // Bug 212365: a Date set in UTC with displayTimeOffset 0 in dataMode "editModeText" was taken in local time.
    it('in dataMode editModeText with displayTimeOffset 0, takes a Date that the value method sets at its day in UTC', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dateTime', displayTimeOffset: 0, dataMode: 'editModeText', value: null });

        editor.value(utc(2000, 6, 1));

        expect(editor.value()).toBe('07/01/2000 12:00 AM');
        expect(editor.call('getSelectedDate')).toEqual(utc(2000, 6, 1));
        await openCalendar(editor);
        expect(title()).toBe('July 2000');
        expect(currentDay()).toBe(1);
    });

    it('takes minDate and maxDate of datepickerOptions at the offset in the calendar', async () => {
        const editor = createEditor('igDatePicker', {
            displayTimeOffset: 360,
            dateDisplayFormat: 'dateTime',
            dateInputFormat: 'dateTime',
            value: utc(2009, 8, 7, 20),
            datepickerOptions: { minDate: utc(2009, 8, 7, 20), maxDate: utc(2009, 8, 8, 20) },
        });
        expect(editor.displayValue()).toBe('9/8/2009 2:00 AM');

        await openCalendar(editor);

        expect(currentDay()).toBe(8);
        expect(selectable(7)).toBe(false);
        expect(selectable(8)).toBe(true);
        expect(selectable(9)).toBe(true);
        expect(selectable(10)).toBe(false);
    });
});
