// igDatePicker: opening and closing the calendar without picking a day leaves the field and the value as
// they were: a date in a format with the day first, and an empty picker closed with a click outside.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { clickOutside, createEditor } from '../editors.js';
import { TODAY } from '../date-editor/date-editor.js';
import { calendarHidden, closeCalendar, loadDatePickers, openCalendar } from './date-picker.js';

await loadDatePickers({ today: TODAY });

describe('igDatePicker opening and closing the calendar', () => {
    // Bug 208448: in the format dd/MM/yyyy, which jQuery UI's calendar reads as mm/dd/yy, opening and
    // closing the calendar changed the date in the field.
    it('keeps a date in the format dd/MM/yyyy in the field when the calendar opens and closes', async () => {
        const value = new Date(2012, 4, 25);
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dd/MM/yyyy', value });

        await editor.focus();
        expect(editor.text()).toBe('25/05/2012');

        await openCalendar(editor);
        expect(editor.text()).toBe('25/05/2012');

        await closeCalendar(editor);
        expect(editor.text()).toBe('25/05/2012');
        expect(editor.value()).toEqual(value);
    });

    // Bug 207546: a click outside an empty picker with its calendar open set a value.
    it('stays empty, without valueChanged, when a click outside closes the calendar', async () => {
        const editor = createEditor('igDatePicker');
        const fired = recordEvents(editor.element, ['igdatepickervaluechanged']);
        await openCalendar(editor);

        await clickOutside();

        await expect.poll(calendarHidden).toBe(true);
        expect(fired.map((event) => event.ui.newValue)).toEqual([]);
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
    });
});
