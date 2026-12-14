// igDatePicker with minDate and maxDate in datepickerOptions: a day picked in the calendar closes it, with
// minDate given when the picker is created or set later; a minDate set later replaces the one it was created
// with; and a picked day keeps its leading zeros when the calendar opens again, without a warning.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { addDays, dayOf, TODAY } from '../date-editor/date-editor.js';
import {
    closeCalendar, currentDay, loadDatePickers, openCalendar, pickDay, selectableDays, title,
} from './date-picker.js';

await loadDatePickers({ today: TODAY });

/** The numbers from `from` to `to`, both included. */
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

const today = dayOf(TODAY);

describe('igDatePicker minDate and maxDate of datepickerOptions', () => {
    // Bug 221414: setting datepickerOptions with minDate threw "Cannot read property 'dpDiv' of undefined".
    it.each([
        ['given when it is created', true],
        ['set at runtime', false],
    ])('with minDate of datepickerOptions %s, takes the last day of the month and closes the calendar when it is picked', async (_, atCreation) => {
        const minDate = addDays(today, -7);
        const editor = createEditor('igDatePicker', atCreation ? { datepickerOptions: { minDate } } : {});
        if (!atCreation) {
            editor.option('datepickerOptions', { minDate });
        }
        await openCalendar(editor);
        const days = selectableDays();
        expect(days[0]).toBe(minDate.getDate());

        await pickDay(days.at(-1));

        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.value()).toEqual(new Date(today.getFullYear(), today.getMonth(), days.at(-1)));
    });

    // #84: minDate of datepickerOptions given when the picker was created could not be changed at runtime.
    it('opens and closes the calendar with its button, and takes minDate of datepickerOptions set at runtime over the one it was created with', async () => {
        const later = addDays(today, 3);
        const earlier = addDays(today, -7);
        const editor = createEditor('igDatePicker', { datepickerOptions: { minDate: later } });
        await openCalendar(editor);
        expect(selectableDays()[0]).toBe(later.getDate());
        await closeCalendar(editor);
        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.value()).toBe('');

        editor.option('datepickerOptions', { minDate: earlier });

        expect(editor.option('minValue')).toEqual(earlier);
        await openCalendar(editor);
        expect(selectableDays()[0]).toBe(earlier.getDate());
        await pickDay(earlier.getDate());
        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.value()).toEqual(earlier);
    });

    // #89: the calendar of a picker without focus opened with the display text in the field, without the
    // leading zero of a one-digit month.
    it('shows a picked day with leading zeros when the calendar opens again without focus, and takes another day without a warning', async () => {
        const editor = createEditor('igDatePicker', {
            datepickerOptions: { minDate: new Date(2016, 6, 12), maxDate: new Date(2016, 6, 31) },
        });
        // maxDate is before today: the calendar opens at its month.
        await openCalendar(editor);
        expect(title()).toBe('July 2016');
        expect(selectableDays()).toEqual(range(12, 31));
        await pickDay(26);
        expect(editor.call('dropDownVisible')).toBe(false);
        await editor.blur();
        expect(editor.text()).toBe('7/26/2016');

        await openCalendar(editor);
        expect(editor.text()).toBe('07/26/2016');
        expect(currentDay()).toBe(26);
        await pickDay(25);

        expect(editor.call('dropDownVisible')).toBe(false);
        expect(editor.notifier()).toBeNull();
        expect(editor.value()).toEqual(new Date(2016, 6, 25));
        expect(editor.text()).toBe('07/25/2016');
    });
});
