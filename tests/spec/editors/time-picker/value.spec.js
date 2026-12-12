// igTimePicker: the value: a string in its input format, a date in the JSON format, and clearing it.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { formatTime, today } from './time-picker.js';

await loadEditors();

describe('igTimePicker value', () => {
    it.each([
        ['HH:mm', '23:30'],
        ['hh:mm tt', '11:30 PM'],
        ['tt hh:mm', 'PM 11:30'],
    ])('takes a string in timeInputFormat %s as that time of today', (format, value) => {
        const editor = createEditor('igTimePicker', { timeInputFormat: format, value }, { tag: 'div' });

        expect(editor.value()).toEqual(today('23:30'));
        expect(editor.text()).toBe(value);
    });

    it.each([
        ['hh:mm', '11:30'],
        ['hh:mm tt', '11:30 PM'],
        ['hh:mm t', '11:30 P'],
        ['HH:mm tt', '23:30 PM'],
        ['HH:mm t', '23:30 P'],
    ])('takes the 24-hour string "23:30" as that time of today in timeInputFormat %s', async (format, text) => {
        const editor = createEditor('igTimePicker', { timeInputFormat: format, timeDisplayFormat: format, value: '23:30' }, { tag: 'div' });

        expect(editor.value()).toEqual(today('23:30'));
        expect(editor.text()).toBe(text);
        await editor.focus();
        expect(editor.text()).toBe(text);
    });

    it('takes a Date set with the value option at runtime', () => {
        // A day with no daylight saving change, so the time is the same in every time zone.
        const value = new Date(2018, 7, 2, 23, 30, 15);
        const editor = createEditor('igTimePicker', { timeDisplayFormat: 'tt HH:mm', buttonType: 'clear' }, { tag: 'div' });

        editor.option('value', value);

        expect(editor.value()).toEqual(value);
        expect(editor.text()).toBe('PM 23:30');
    });

    // #1701: a value in the JSON date format ("/Date(milliseconds)/") was not shown.
    it('takes a value in the JSON date format and shows its time in the local time zone', () => {
        const milliseconds = Date.UTC(2018, 7, 16, 17, 46, 40);
        const editor = createEditor('igTimePicker', {
            value: `/Date(${milliseconds})/`,
            timeInputFormat: 'HH:mm',
            buttonType: 'spin',
        }, { tag: 'div' });

        expect(editor.value().getTime()).toBe(milliseconds);
        expect(editor.text()).toBe(formatTime(new Date(milliseconds), 'HH:mm'));
    });

    it('clears its text and value with the clear button', async () => {
        const editor = createEditor('igTimePicker', { buttonType: 'clear', value: '11:30 PM' }, { tag: 'div' });
        expect(editor.text()).toBe('11:30 PM');

        await editor.clear();

        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });
});
