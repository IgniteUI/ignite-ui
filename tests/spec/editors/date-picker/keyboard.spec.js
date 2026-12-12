// igDatePicker and the keyboard. Arrow Up and Arrow Down spin the field at the caret, as in igDateEditor,
// and do not open or close the calendar (in the other drop-down editors they do); Alt with them and
// Escape do. In the open calendar, jQuery UI's keys move a highlighted day (Ctrl and the arrow keys),
// the month (Page Up, Page Down, and Ctrl with them for a year) and to today (Ctrl+Home); Enter picks the
// highlighted day and Tab closes the calendar. What is typed into the field moves the calendar.
//
// The tests where the calendar follows the field use a format jQuery UI's calendar cannot read (its
// dateFormat is "mm/dd/yy"): in "MM/dd/yyyy" its own key handlers would move it too.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, outside } from '../editors.js';
import { TODAY } from '../date-editor/date-editor.js';
import {
    calendarHidden, calendarShown, currentDay, highlightedDay, loadDatePickers, openCalendar, title, todayDay,
} from './date-picker.js';

await loadDatePickers({ today: TODAY });

/** Presses `keys` with Ctrl held down: `withCtrl('{ArrowRight}')`. */
const withCtrl = (keys) => press(`{Control>}${keys}{/Control}`);

/** Presses `keys` with Alt held down. */
const withAlt = (keys) => press(`{Alt>}${keys}{/Alt}`);

describe('igDatePicker keyboard', () => {
    it('spins the field at the caret with Arrow Up and Arrow Down, without opening or closing the calendar, which follows', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30), dateInputFormat: 'dd.MM.yyyy' });
        await editor.focus();

        editor.setCaret(0);
        await press('{ArrowDown}');
        expect(editor.text()).toBe('11.12.2015');
        expect(calendarHidden()).toBe(true);

        await openCalendar(editor);
        editor.setCaret(0);
        await press('{ArrowUp}');
        await press('{ArrowUp}');
        expect(editor.text()).toBe('13.12.2015');
        expect(calendarShown()).toBe(true);
        expect(currentDay()).toBe(13);
        expect(editor.focused()).toBe(true);

        await editor.blur();
        await expect.poll(calendarHidden).toBe(true);
        expect(editor.value()).toEqual(new Date(2015, 11, 13, 10, 30));
    });

    it('opens the calendar with Alt+Arrow Down, and closes it with Alt+Arrow Up and with Escape, keeping its value and focus', async () => {
        const value = new Date(2015, 11, 12, 10, 30);
        const editor = createEditor('igDatePicker', { value });
        await editor.focus();

        await withAlt('{ArrowDown}');
        await expect.poll(calendarShown).toBe(true);
        expect(currentDay()).toBe(12);
        await withAlt('{ArrowUp}');
        await expect.poll(calendarHidden).toBe(true);

        await withAlt('{ArrowDown}');
        await expect.poll(calendarShown).toBe(true);
        await press('{Escape}');
        await expect.poll(calendarHidden).toBe(true);

        expect(editor.focused()).toBe(true);
        expect(editor.text()).toBe('12/12/2015');
        await editor.blur();
        expect(editor.value()).toEqual(value);
    });

    it('moves the highlighted day with Ctrl and the arrow keys, and picks it with Enter', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30) });
        await openCalendar(editor);

        await withCtrl('{ArrowRight}');
        expect(highlightedDay()).toBe(13);
        await withCtrl('{ArrowDown}');
        expect(highlightedDay()).toBe(20);
        await withCtrl('{ArrowLeft}');
        expect(highlightedDay()).toBe(19);
        await withCtrl('{ArrowUp}');
        expect(highlightedDay()).toBe(12);
        await withCtrl('{ArrowDown}');
        // Moving the highlight does not change the value or the field.
        expect(currentDay()).toBe(12);
        expect(editor.text()).toBe('12/12/2015');

        await press('{Enter}');

        await expect.poll(calendarHidden).toBe(true);
        expect(editor.text()).toBe('12/19/2015');
        expect(editor.focused()).toBe(true);
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2015, 11, 19, 10, 30));
    });

    it('shows the previous and the next month with Page Up and Page Down, a year away with Ctrl, and today with Ctrl+Home', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30) });
        await openCalendar(editor);

        await press('{PageDown}');
        expect(title()).toBe('January 2016');
        expect(highlightedDay()).toBe(12);
        await press('{PageUp}');
        await press('{PageUp}');
        expect(title()).toBe('November 2015');
        await withCtrl('{PageDown}');
        expect(title()).toBe('November 2016');
        await withCtrl('{PageUp}');
        await withCtrl('{PageUp}');
        expect(title()).toBe('November 2014');
        expect(editor.text()).toBe('12/12/2015');

        await withCtrl('{Home}');
        expect(title()).toBe('April 2017');
        expect(todayDay()).toBe(12);
        expect(highlightedDay()).toBe(12);
        await press('{Enter}');

        await expect.poll(calendarHidden).toBe(true);
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2017, 3, 12, 10, 30));
    });

    it('closes the calendar with Tab without picking the highlighted day, and moves focus on', async () => {
        const value = new Date(2015, 11, 12, 10, 30);
        const editor = createEditor('igDatePicker', { value });
        outside().insertAfter(editor.container());
        await openCalendar(editor);
        await withCtrl('{ArrowRight}');

        await press('{Tab}');

        await expect.poll(calendarHidden).toBe(true);
        expect(document.activeElement).toBe(outside()[0]);
        expect(editor.value()).toEqual(value);
        expect(editor.text()).toBe('12/12/2015');
    });

    it('shows the date typed into the field in the open calendar, and takes it when it loses focus', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30), dateInputFormat: 'dd.MM.yyyy' });
        await openCalendar(editor);

        editor.setCaret(0);
        await editor.type('20012016');

        expect(title()).toBe('January 2016');
        expect(currentDay()).toBe(20);
        expect(calendarShown()).toBe(true);
        await editor.blur();
        await expect.poll(calendarHidden).toBe(true);
        expect(editor.value()).toEqual(new Date(2016, 0, 20, 10, 30));
    });
});
