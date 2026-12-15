// igDatePicker: opening and closing its calendar, with the drop-down button, the methods, and a click
// outside; the events it fires; where the calendar opens; and the one calendar element of jQuery UI that
// every picker on the page shares.
import { describe, expect, it } from 'vitest';
import { clickExactly, hoverExactly, recordEvents } from '#harness';
import { clickOutside, createEditor } from '../editors.js';
import { TODAY } from '../date-editor/date-editor.js';
import {
    calendar, calendarHidden, calendarShown, closeCalendar, currentDay, dayCell, loadDatePickers, openCalendar, title, todayDay,
} from './date-picker.js';

const $ = await loadDatePickers({ today: TODAY });

const EVENTS = ['igdatepickerdropdownlistopening', 'igdatepickerdropdownlistopened', 'igdatepickerdropdownlistclosed'];

describe('igDatePicker calendar', () => {
    // In a format the calendar of jQuery UI cannot read (its dateFormat is "mm/dd/yy"), the calendar
    // takes the day from the picker, not from the field's text.
    it('opens with the drop-down button at the month of its value, with its day as the current day, and gives the field focus', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12, 10, 30), dateInputFormat: 'dd.MM.yyyy' });
        expect(calendar().is(':visible')).toBe(false);
        expect(editor.call('dropDownVisible')).toBe(false);

        await openCalendar(editor);

        expect(editor.call('getCalendar')[0]).toBe(calendar()[0]);
        expect(editor.call('dropDownVisible')).toBe(true);
        expect(title()).toBe('December 2015');
        expect(currentDay()).toBe(12);
        expect(editor.focused()).toBe(true);
        expect(editor.text()).toBe('12.12.2015');
        // Below the field.
        const field = editor.field()[0].getBoundingClientRect();
        const box = calendar()[0].getBoundingClientRect();
        expect(box.top).toBeGreaterThanOrEqual(Math.floor(field.bottom));
        expect(Math.round(box.left)).toBe(Math.round(field.left));
    });

    it('opens at the month of today when it is empty, with no current day', async () => {
        const editor = createEditor('igDatePicker');

        await openCalendar(editor);

        expect(title()).toBe('April 2017');
        expect(currentDay()).toBeNull();
        expect(todayDay()).toBe(12);
        expect(editor.value()).toBe('');
    });

    it('closes with the drop-down button, keeping its value and focus', async () => {
        const value = new Date(2015, 11, 12, 10, 30);
        const editor = createEditor('igDatePicker', { value });
        await openCalendar(editor);

        await closeCalendar(editor);

        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.focused()).toBe(true);
        expect(editor.value()).toEqual(value);
    });

    it('fires dropDownListOpening and dropDownListOpened when it opens, and dropDownListClosed when it closes', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12) });
        const fired = recordEvents(editor.element, EVENTS);

        await openCalendar(editor);
        await expect.poll(() => fired.length).toBe(2);
        await closeCalendar(editor);

        expect(fired.map((event) => event.type)).toEqual(EVENTS);
        for (const { ui } of fired) {
            expect(ui.owner).toBe(editor.element.igDatePicker('instance'));
            expect(ui.editorInput[0]).toBe(editor.field()[0]);
            expect(ui.calendar[0]).toBe(calendar()[0]);
        }
    });

    it('stays closed when a dropDownListOpening handler cancels it', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12) });
        const fired = recordEvents(editor.element, EVENTS);
        editor.element.on('igdatepickerdropdownlistopening', () => false);

        await clickExactly(editor.dropDownButton());

        expect(fired.map((event) => event.type)).toEqual(['igdatepickerdropdownlistopening']);
        expect(calendar().is(':visible')).toBe(false);
        expect(editor.call('dropDownVisible')).toBe(false);
    });

    it('closes on a click outside, and takes the date it shows when it loses focus', async () => {
        const value = new Date(2015, 11, 12, 10, 30);
        const editor = createEditor('igDatePicker', { value });
        await openCalendar(editor);

        await clickOutside();

        await expect.poll(calendarHidden).toBe(true);
        expect(editor.focused()).toBe(false);
        expect(editor.value()).toEqual(value);
        expect(editor.text()).toBe('12/12/2015');
    });

    it('opens with showDropDown and closes with hideDropDown', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 7, 18) });

        editor.call('showDropDown');
        await expect.poll(calendarShown).toBe(true);
        expect(title()).toBe('August 2017');
        expect(currentDay()).toBe(18);

        editor.call('hideDropDown');
        await expect.poll(calendarHidden).toBe(true);
        expect(editor.call('dropDownVisible')).toBe(false);
    });

    it.each([
        // dropDownOrientation, the direction of the calendar's animation
        ['bottom', 'down'],
        ['top', 'up'],
    ])('with dropDownOrientation %s, opens the calendar in the direction %s', async (dropDownOrientation, direction) => {
        const editor = createEditor('igDatePicker', { dropDownOrientation });

        await openCalendar(editor);

        expect(editor.field().datepicker('option', 'showOptions')).toEqual({ direction });
    });

    it('takes dropDownOrientation set at runtime the next time the calendar opens', async () => {
        const editor = createEditor('igDatePicker');

        editor.option('dropDownOrientation', 'top');
        await openCalendar(editor);

        expect(editor.field().datepicker('option', 'showOptions')).toEqual({ direction: 'up' });
    });

    // jQuery UI keeps its calendar element when the harness removes it from <body> after a test, and
    // puts it back when the next picker is created.
    it('opens the calendar for a picker created after another one was destroyed with its calendar open', async () => {
        const first = createEditor('igDatePicker', { value: new Date(2015, 11, 12) });
        await openCalendar(first);
        const element = calendar()[0];
        first.call('destroy');
        // As the harness removes it: not with jQuery, which would drop jQuery UI's handlers on it.
        $(element).stop(true, true);
        element.remove();
        expect(calendar()).toHaveLength(0);

        const second = createEditor('igDatePicker', { value: new Date(2016, 0, 20) });
        expect(calendar()[0]).toBe(element);
        expect(element.parentNode).toBe(document.body);
        await openCalendar(second);

        expect(title()).toBe('January 2016');
        expect(currentDay()).toBe(20);
        // #1921: hovering the days did not highlight them after a picker was created again.
        await hoverExactly(dayCell(14).find('a'));
        expect(dayCell(14).find('a').hasClass('ui-state-hover')).toBe(true);
    });
});
