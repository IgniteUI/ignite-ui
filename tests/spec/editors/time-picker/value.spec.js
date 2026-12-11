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
