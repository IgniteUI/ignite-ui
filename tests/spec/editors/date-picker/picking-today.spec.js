// igDatePicker: picking today in the calendar of an empty picker: the value is today at midnight, with
// valueChanged, also with a minValue before it and with today as maxValue.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { dayOf, formatDate, TODAY } from '../date-editor/date-editor.js';
import { loadDatePickers, openCalendar, pickDay, todayDay } from './date-picker.js';

await loadDatePickers({ today: TODAY });

const today = dayOf(TODAY);

/** Opens the calendar and picks the day it shows as today. */
async function pickToday(editor) {
    await openCalendar(editor);
    expect(todayDay()).toBe(TODAY.getDate());
    await pickDay(todayDay());
}

describe('igDatePicker picking today', () => {
    // Bug 208036: picking today did not set the value.
    it('takes today at midnight, with valueChanged, and shows it in its format', async () => {
        const editor = createEditor('igDatePicker', { dataMode: 'date', dateInputFormat: 'dd/MM/yyyy' });
        const fired = recordEvents(editor.element, ['igdatepickervaluechanged']);

        await pickToday(editor);

        expect(fired.map((event) => event.ui.newValue)).toEqual([today]);
        expect(editor.value()).toEqual(today);
        expect(editor.text()).toBe(formatDate(today, 'dd/MM/yyyy'));
    });

    // Bug 211062: with minValue and a format with hours and minutes, picking today did not take it.
    it('takes today at midnight with a minValue before it, in a format with hours and minutes', async () => {
        const editor = createEditor('igDatePicker', {
            width: '200px',
            dataMode: 'date',
            dateInputFormat: 'dd/MM/yyyy HH:mm',
            minValue: new Date(2015, 6, 1),
        });
        const fired = recordEvents(editor.element, ['igdatepickervaluechanged']);

        await pickToday(editor);

        expect(fired.map((event) => event.ui.newValue)).toEqual([today]);
        expect(editor.text()).toBe(formatDate(today, 'dd/MM/yyyy 00:00'));
    });

    // Bug 876: picking maxValue in the calendar showed the warning that the value was past maxValue.
    it('takes today when it is maxValue, without a warning', async () => {
        const editor = createEditor('igDatePicker', { maxValue: today, dateDisplayFormat: 'yy/MM/dd dddd' });

        await pickToday(editor);

        expect(editor.value()).toEqual(today);
        expect(editor.message()).toBeNull();
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(false);

        await editor.blur();
        expect(editor.value()).toEqual(today);
        expect(editor.text()).toBe(formatDate(today, 'yy/MM/dd dddd'));
        expect(editor.message()).toBeNull();
    });
});
