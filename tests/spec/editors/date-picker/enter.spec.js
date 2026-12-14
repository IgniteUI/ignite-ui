// igDatePicker and Enter: a date typed into the field while the calendar is open stays when Enter is pressed,
// the calendar shows it once it is complete, Enter picks the day the keyboard moved to in the calendar and
// keeps the day the picker has, and Enter in an empty picker leaves it empty.
import { describe, expect, it } from 'vitest';
import { press, recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { addDays, dayOf, formatDate, TODAY } from '../date-editor/date-editor.js';
import { calendarHidden, currentDay, highlightedDay, loadDatePickers, openCalendar } from './date-picker.js';

await loadDatePickers({ today: TODAY });

describe('igDatePicker Enter', () => {
    // #432: Enter in an empty picker with a maxValue before today showed the maximum value warning.
    it('leaves an empty picker with a maxValue before today empty on Enter, without a warning and with one valueChanging', async () => {
        const editor = createEditor('igDatePicker', {
            maxValue: new Date(2016, 9, 10),
            width: '120px',
            dataMode: 'editModeText',
        });
        const fired = recordEvents(editor.element, ['igdatepickervaluechanging']);
        await editor.focus();

        await press('{Enter}');

        expect(editor.notifier()).toBeNull();
        expect(editor.text()).toBe('__/__/____');
        expect(editor.value()).toBe('');
        expect(fired).toHaveLength(1);
    });

    // #1453: Enter turned a date typed into the field into today's date.
    it('keeps a date typed while the calendar is open on Enter, picks the day Ctrl and an arrow key move to with Enter, and keeps its day on Enter', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dd-MMM-yyyy' });
        const typed = addDays(dayOf(TODAY), 1);
        const keys = formatDate(typed, 'ddMMyyyy');
        await openCalendar(editor);
        expect(currentDay()).toBeNull();

        // The month is two digits in the edit text.
        editor.setCaret(0);
        await editor.type(keys.slice(0, -1));
        expect(currentDay()).toBeNull();
        await editor.type(keys.slice(-1));
        expect(editor.text()).toBe(formatDate(typed, 'dd-MM-yyyy'));
        expect(currentDay()).toBe(typed.getDate());

        await press('{Enter}');
        expect(editor.text()).toBe(formatDate(typed, 'dd-MM-yyyy'));
        expect(editor.value()).toEqual(typed);
        // Enter closes the calendar, which fades out before it can open again.
        await expect.poll(calendarHidden).toBe(true);

        const next = addDays(typed, 1);
        await openCalendar(editor);
        await press('{Control>}{ArrowRight}{/Control}');
        expect(highlightedDay()).toBe(next.getDate());
        await press('{Enter}');
        expect(editor.text()).toBe(formatDate(next, 'dd-MM-yyyy'));
        expect(editor.value()).toEqual(next);
        await expect.poll(calendarHidden).toBe(true);

        await openCalendar(editor);
        expect(currentDay()).toBe(next.getDate());
        await press('{Enter}');
        expect(editor.text()).toBe(formatDate(next, 'dd-MM-yyyy'));
        expect(editor.value()).toEqual(next);

        await editor.blur();
        expect(editor.text()).toBe(formatDate(next, 'dd-MMM-yyyy'));
    });

    // #1453: the same in dataMode "displayModeText".
    it('in dataMode displayModeText, keeps a date typed while the calendar is open on Enter, and takes its text as the value', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dd-MM-yyyy', dataMode: 'displayModeText' });
        const text = formatDate(TODAY, 'dd-MM-yyyy');
        await openCalendar(editor);
        expect(currentDay()).toBeNull();

        editor.setCaret(0);
        await editor.type(text.replace(/-/g, ''));
        expect(editor.text()).toBe(text);
        expect(currentDay()).toBe(TODAY.getDate());

        await press('{Enter}');

        expect(editor.text()).toBe(text);
        expect(editor.value()).toBe(text);
    });
});
