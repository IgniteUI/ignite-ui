// igDatePicker: picking a date in its calendar with the mouse. A picked day replaces the date of the
// value and keeps its time of day (midnight when the editor was empty); the field has focus after it, and
// the editor reads its edit text back when it loses it (igDateEditor does on every blur). The events and the
// datepickerOptions callbacks of a pick, the months around the value, minValue and maxValue in the
// calendar, and onChangeMonthYear.
import { describe, expect, it } from 'vitest';
import { clickExactly, recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { formatDate, localISOString, MESSAGES, skippedLocalTime, TODAY } from '../date-editor/date-editor.js';
import {
    calendar, calendarShown, currentDay, dayCell, loadDatePickers, nextMonth, openCalendar, pickDay, previousMonth,
    selectable, selectableDays, title,
} from './date-picker.js';

await loadDatePickers({ today: TODAY });

/** The numbers from `from` to `to`, both included. */
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

describe('igDatePicker picking a date', () => {
    it('takes a picked day with the time of its value, with focus in the field, and keeps the date when it loses and gets focus', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30), dateInputFormat: 'dateTime' });
        await openCalendar(editor);

        await pickDay(15);

        const picked = new Date(2015, 11, 15, 10, 30);
        expect(editor.value()).toEqual(picked);
        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.focused()).toBe(true);
        expect(editor.text()).toBe('12/15/2015 10:30 AM');

        await editor.blur();
        expect(editor.value()).toEqual(picked);
        expect(editor.text()).toBe('12/15/2015 10:30 AM');
        expect(editor.hiddenInput().val()).toBe(localISOString(picked));

        await editor.focus();
        await editor.blur();
        expect(editor.value()).toEqual(picked);
    });

    it('takes a picked day at midnight when it is empty', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dateTime' });
        await openCalendar(editor);

        await pickDay(15);
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2017, 3, 15));
        expect(editor.displayValue()).toBe('4/15/2017 12:00 AM');
    });

    it('fires itemSelected with the picked date and day, and calls the onSelect and onClose of datepickerOptions', async () => {
        const calls = [];
        const editor = createEditor('igDatePicker', {
            value: new Date(2015, 11, 12),
            datepickerOptions: {
                onSelect(dateText, inst) {
                    calls.push(['onSelect', dateText, this, inst.selectedDay]);
                },
                onClose(dateText) {
                    calls.push(['onClose', dateText, this]);
                },
            },
        });
        const fired = recordEvents(editor.element, ['igdatepickeritemselected', 'igdatepickerdropdownlistclosed']);
        await openCalendar(editor);
        const link = dayCell(7).find('a')[0];

        await pickDay(7);

        expect(fired.map((event) => event.type)).toEqual(['igdatepickeritemselected', 'igdatepickerdropdownlistclosed']);
        const { ui } = fired[0];
        expect(ui.owner).toBe(editor.element.igDatePicker('instance'));
        expect(ui.dateFromPicker).toEqual(new Date(2015, 11, 7));
        expect(ui.item[0]).toBe(link);
        expect(ui.calendar[0]).toBe(calendar()[0]);
        expect(calls).toEqual([
            ['onSelect', '12/07/2015', editor.field()[0], 7],
            ['onClose', expect.any(String), editor.field()[0]],
        ]);
        expect(editor.value()).toEqual(new Date(2015, 11, 7));
    });

    it('shows the months around its value with the links to the next and previous month, and takes a day picked there', async () => {
        const value = new Date(2017, 11, 31, 8, 15);
        const editor = createEditor('igDatePicker', { value });
        await openCalendar(editor);

        await nextMonth();
        expect(title()).toBe('January 2018');
        expect(currentDay()).toBeNull();
        await nextMonth();
        expect(title()).toBe('February 2018');
        await previousMonth();
        expect(title()).toBe('January 2018');
        expect(calendarShown()).toBe(true);
        expect(editor.focused()).toBe(true);
        expect(editor.value()).toEqual(value);

        await pickDay(31);
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2018, 0, 31, 8, 15));
        expect(editor.displayValue()).toBe('1/31/2018');
    });

    it('keeps the time of day of its value when it picks a day across a daylight saving change of the browser', async () => {
        // From noon the day before the change to the day after it. In a time zone without such a change
        // (UTC, where CI runs) the days are ordinary ones.
        const change = skippedLocalTime(2017);
        const before = new Date(2017, change.month, change.day - 1, 12, 0);
        const after = new Date(2017, change.month, change.day + 1, 12, 0);
        const editor = createEditor('igDatePicker', { value: before, dateInputFormat: 'dateTime' });
        await openCalendar(editor);
        // The day before the change can be the last of the previous month (in Australia/Sydney).
        if (after.getMonth() !== before.getMonth()) {
            await nextMonth();
        }

        await pickDay(after.getDate());
        await editor.blur();

        expect(editor.value()).toEqual(after);
        expect(editor.displayValue()).toBe(formatDate(after, 'M/d/yyyy h:mm tt'));
    });

    // Not planned, #2449: the calendar shows the year of the
    // value without the shift, and the picker takes the shift off the picked day's year again: with
    // yearShift 543 a day picked in 2017 is taken in 1474 (wrong data).
    it.skip('with yearShift, takes a picked day in the year the calendar shows, and shows it with the shift', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 3, 12, 10, 30), yearShift: 543 });
        expect(editor.displayValue()).toBe('4/12/2560');
        await openCalendar(editor);
        expect(title()).toBe('April 2017');
        expect(currentDay()).toBe(12);

        await pickDay(15);
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2017, 3, 15, 10, 30));
        expect(editor.displayValue()).toBe('4/15/2560');
    });

    it('takes the date selectDate and the spin methods give it, and opens the calendar at it', async () => {
        const editor = createEditor('igDatePicker', { value: '12/10/2010' });

        editor.call('selectDate', new Date(2006, 10, 22));
        expect(editor.call('getSelectedDate')).toEqual(new Date(2006, 10, 22));
        editor.call('spinUp');
        editor.call('spinUp');
        editor.call('spinDown');
        editor.call('spinDown');
        editor.call('spinDown');
        expect(editor.call('getSelectedDate')).toEqual(new Date(2006, 10, 21));
        await openCalendar(editor);

        expect(title()).toBe('November 2006');
        expect(currentDay()).toBe(21);
    });

    it('with readOnly and dropDownOnReadOnly, takes a day picked in the calendar', async () => {
        const editor = createEditor('igDatePicker', { readOnly: true, dropDownOnReadOnly: true });
        await openCalendar(editor);
        expect(editor.field().prop('readOnly')).toBe(true);

        await pickDay(12);

        expect(editor.value()).toEqual(new Date(2017, 3, 12));
        expect(editor.displayValue()).toBe('4/12/2017');
        expect(editor.text()).toBe('4/12/2017');
    });
});

// The calendar gets minValue and maxValue when they are set at runtime; the ones given when the picker
// is created do not reach it (Noticed, not logged, in the pull request of this port).
describe('igDatePicker minValue and maxValue in the calendar', () => {
    it.each([
        ['dates', new Date(2017, 0, 10), new Date(2017, 0, 30)],
        ['text', '1/10/2017', '1/30/2017'],
    ])('lets only the days from minValue to maxValue set at runtime as %s be picked', async (_, minValue, maxValue) => {
        const value = new Date(2017, 0, 12);
        const editor = createEditor('igDatePicker', { value });
        editor.option('minValue', minValue);
        editor.option('maxValue', maxValue);
        await openCalendar(editor);

        expect(selectableDays()).toEqual(range(10, 30));
        expect(currentDay()).toBe(12);
        await clickExactly(dayCell(9));

        expect(calendarShown()).toBe(true);
        expect(editor.value()).toEqual(value);
    });

    // jQuery UI's calendar writes its own text into the field when its minDate or maxDate moves the
    // date; the picker puts its own text back.
    it.each([
        ['minValue', new Date(2017, 0, 12), '1/12/2017 12:00 AM'],
        ['maxValue', new Date(2017, 0, 10), '1/10/2017 12:00 AM'],
    ])('shows the value a %s set at runtime moved, while it is closed and has no focus', (option, limit, text) => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 0, 11), dateInputFormat: 'dateTime' });

        editor.option(option, limit);

        expect(editor.value()).toEqual(limit);
        expect(editor.text()).toBe(text);
    });

    it('shows limits set at runtime in the open calendar, and moves its value into them', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 0, 12), dateInputFormat: 'dateTime' });
        await openCalendar(editor);
        expect(selectableDays()).toEqual(range(1, 31));

        editor.option('minValue', new Date(2017, 0, 13));
        expect(currentDay()).toBe(13);
        // The field keeps the text being edited.
        expect(editor.text()).toBe('01/12/2017 12:00 AM');
        expect(selectable(12)).toBe(false);
        expect(selectable(13)).toBe(true);

        editor.option('maxValue', '1/30/2017');
        expect(selectable(30)).toBe(true);
        expect(selectable(31)).toBe(false);

        await editor.blur();
        expect(editor.value()).toEqual(new Date(2017, 0, 13));
        expect(editor.message()).toBe(MESSAGES.minExceeded('1/13/2017 12:00 AM'));
    });
});

describe('igDatePicker onChangeMonthYear', () => {
    it('calls onChangeMonthYear of datepickerOptions with the year, the month and the day of each month the calendar shows', async () => {
        const calls = [];
        const editor = createEditor('igDatePicker', {
            value: new Date(2017, 11, 31),
            datepickerOptions: { onChangeMonthYear: (year, month, inst) => calls.push([year, month, inst.currentDay]) },
        });
        expect(calls).toEqual([]);

        await openCalendar(editor);
        expect(calls.splice(0)).toEqual([[2017, 12, 31]]);

        await nextMonth();
        expect(calls.splice(0)).toEqual([[2018, 1, 31]]);
        await previousMonth();
        expect(calls.splice(0)).toEqual([[2017, 12, 31]]);

        await pickDay(30);
        await openCalendar(editor);
        await previousMonth();

        expect(calls.splice(0)).toEqual([[2017, 11, 30]]);
    });
});
