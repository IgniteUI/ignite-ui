// igTimePicker: timeInputFormat, the format of the text while it has focus, and timeDisplayFormat,
// the format without focus: set at creation, and the display format changed at runtime.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { today } from './time-picker.js';

await loadEditors();

describe('igTimePicker timeInputFormat and timeDisplayFormat', () => {
    it.each([
        ['HH:mm', '23:30'],
        ['hh:mm', '11:30'],
        ['HH:mm tt', '23:30 PM'],
        ['hh:mm tt', '11:30 PM'],
        ['HH:mm t', '23:30 P'],
        ['hh:mm t', '11:30 P'],
        ['tt HH:mm', 'PM 23:30'],
        ['tt hh:mm', 'PM 11:30'],
    ])('shows its value in the format %s with and without focus', async (format, text) => {
        // A day with no daylight saving change, so the time is the same in every time zone.
        const editor = createEditor('igTimePicker', {
            value: new Date(2018, 7, 2, 23, 30, 15),
            buttonType: 'spin, clear',
            timeInputFormat: format,
            timeDisplayFormat: format,
        }, { tag: 'div' });

        expect(editor.text()).toBe(text);
        expect(editor.displayValue()).toBe(text);

        await editor.focus();

        expect(editor.text()).toBe(text);
    });

    // The input format stays the default, the regional time pattern "h:mm tt", whose edit text has
    // two digits for the hour; a typed time without AM or PM is AM.
    it.each([
        ['HH:mm', '23:30', '1212', '00:12', '00:12'],
        ['hh:mm', '11:30', '1212', '00:12', '12:12'],
        ['HH:mm tt', '23:30 PM', '1230a', '00:30', '00:30 AM'],
        ['hh:mm tt', '11:30 PM', '0923p', '21:23', '09:23 PM'],
        ['HH:mm t', '23:30 P', '0700p', '19:00', '19:00 P'],
        ['hh:mm t', '11:30 P', '1022p', '22:22', '10:22 P'],
        ['tt HH:mm', 'PM 23:30', '0833', '08:33', 'AM 08:33'],
        ['tt hh:mm', 'PM 11:30', '1200p', '12:00', 'PM 12:00'],
    ])('shows its value, and then a typed time, in the timeDisplayFormat %s set at runtime', async (format, shown, keys, typed, typedShown) => {
        const editor = createEditor('igTimePicker', { buttonType: 'clear' }, { tag: 'div' });
        editor.option('value', '23:30');
        expect(editor.text()).toBe('11:30 PM');

        editor.option('timeDisplayFormat', format);

        expect(editor.displayValue()).toBe(shown);
        expect(editor.text()).toBe(shown);

        await editor.focus();
        expect(editor.text()).toBe('11:30 PM');
        await editor.type(keys);
        await editor.blur();

        expect(editor.value()).toEqual(today(typed));
        expect(editor.text()).toBe(typedShown);
        expect(editor.displayValue()).toBe(typedShown);
    });
});
