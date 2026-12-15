// igDatePicker without a value: the field shows the empty mask while it has focus, also when the calendar
// opens; textChanged fires for the mask when the calendar opens and for a day picked in it; and today picked
// in the format dd/MM/yyyy stays as it is when the picker loses focus.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { dayOf, formatDate, TODAY } from '../date-editor/date-editor.js';
import { currentDay, loadDatePickers, openCalendar, pickDay, todayDay } from './date-picker.js';

await loadDatePickers({ today: TODAY });

const today = dayOf(TODAY);

describe('igDatePicker without a value', () => {
    // Bug 220775: opening the calendar of an empty picker with focus changed the text in the field.
    it('keeps the empty mask in the field when the calendar opens while it has focus', async () => {
        const editor = createEditor('igDatePicker');
        await editor.focus();
        expect(editor.text()).toBe('__/__/____');

        await openCalendar(editor);

        expect(editor.text()).toBe('__/__/____');
        expect(currentDay()).toBeNull();
        expect(editor.value()).toBe('');
    });

    // Bug 211360: textChanged when the calendar opens and when a day is picked in it.
    it('fires textChanged with the empty mask when the calendar opens, and with the text of today when it is picked', async () => {
        const editor = createEditor('igDatePicker', { width: 280, dateInputFormat: 'dd/MM/yyyy' }, { tag: 'div' });
        const fired = recordEvents(editor.element, ['igdatepickertextchanged']);

        await openCalendar(editor);
        expect(fired.map((event) => event.ui.text)).toEqual(['__/__/____']);
        expect(todayDay()).toBe(today.getDate());
        await pickDay(todayDay());

        expect(fired.map((event) => event.ui.text)).toEqual(['__/__/____', formatDate(today, 'dd/MM/yyyy')]);
        expect(editor.text()).toBe(formatDate(today, 'dd/MM/yyyy'));
    });

    // Bug 206040: today picked in the format dd/MM/yyyy changed when the picker lost focus.
    it('shows today picked in the format dd/MM/yyyy, also after it loses focus', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dd/MM/yyyy' }, { tag: 'div' });
        await openCalendar(editor);
        expect(todayDay()).toBe(today.getDate());

        await pickDay(todayDay());
        expect(editor.text()).toBe(formatDate(today, 'dd/MM/yyyy'));
        await editor.blur();

        expect(editor.text()).toBe(formatDate(today, 'dd/MM/yyyy'));
        expect(editor.value()).toEqual(today);
    });
});
