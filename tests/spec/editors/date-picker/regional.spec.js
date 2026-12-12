// igDatePicker: the language of its drop-down button and the regional settings of its calendar, set at
// runtime and taken from the page; the names in datepickerOptions win over the regional ones. The
// formats the field shows in each regional setting are igDateEditor's (../date-editor/regional.spec.js).
import { afterEach, describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { calendarHidden, calendarShown, currentDay, loadDatePickers, openCalendar, title } from './date-picker.js';

const $ = await loadDatePickers({ modules: ['modules/i18n/infragistics.ui.editors-ja'], regional: ['ja', 'de'] });

/** The texts of the calendar's column headers, the days of the week. */
const weekdays = () => $('#ui-datepicker-div .ui-datepicker-calendar thead th').toArray().map((cell) => cell.textContent);

/** Opens the calendar with the method and returns its title, then closes it again. */
async function calendarTitle(editor) {
    editor.call('showDropDown');
    await expect.poll(calendarShown).toBe(true);
    const shown = title();
    editor.call('hideDropDown');
    await expect.poll(calendarHidden).toBe(true);
    return shown;
}

afterEach(() => {
    $.ig.util.changeGlobalRegional('en-US');
});

describe('igDatePicker language and regional', () => {
    it('titles its drop-down button in the language, and shows the calendar in the regional settings, set at runtime', async () => {
        const editor = createEditor('igDatePicker', { dateInputFormat: 'dateTime', value: new Date(2017, 7, 18, 18, 6) });
        expect(editor.dropDownButton().attr('title')).toBe('Show calendar');
        expect(await calendarTitle(editor)).toBe('August 2017');

        editor.option('language', 'ja');
        expect(editor.dropDownButton().attr('title')).toBe('カレンダーの表示');

        editor.option('regional', 'ja');
        expect(editor.displayValue()).toBe('2017/08/18 18:06');
        expect(await calendarTitle(editor)).toBe('2017年 8月');

        editor.value(new Date(2017, 9, 18, 18, 6));
        editor.option('regional', 'de');
        await openCalendar(editor);
        expect(title()).toBe('Oktober 2017');
        expect(weekdays()).toEqual(['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']);
        expect(currentDay()).toBe(18);
    });

    it('keeps the month names of datepickerOptions over those of the regional settings', async () => {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'S', 'Oct(custom)', 'Nov', 'Dec'];
        const editor = createEditor('igDatePicker', { value: new Date(2017, 9, 18), regional: 'de' });
        expect(await calendarTitle(editor)).toBe('Oktober 2017');

        editor.option('datepickerOptions', { monthNames });
        editor.option('regional', 'en-US');

        expect(await calendarTitle(editor)).toBe('Oct(custom) 2017');
        expect(editor.displayValue()).toBe('10/18/2017');
    });

    it('shows the calendar in the regional settings of the page when it has none of its own', async () => {
        $.ig.util.changeGlobalRegional('ja');
        const editor = createEditor('igDatePicker', { value: new Date(2018, 2, 4) });

        await openCalendar(editor);

        expect(title()).toBe('2018年 3月');
        expect(weekdays()[0]).toBe('日');
    });

    it('follows a change of the regional settings of the page in its calendar', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2018, 2, 4) });
        expect(await calendarTitle(editor)).toBe('March 2018');

        $.ig.util.changeGlobalRegional('de');

        expect(await calendarTitle(editor)).toBe('März 2018');
        expect(editor.displayValue()).toBe('04.03.2018');
    });
});
