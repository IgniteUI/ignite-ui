// igDateEditor: dates typed field by field, and how the editor reads each field when the focus leaves:
// zeros, 12 AM and 12 PM, milliseconds, a field with one digit, a year of three digits, and a day that
// the typed month does not have in the date it had before. The edit text when the focus comes back,
// and what it submits in dataMode "editModeText".
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors } from './date-editor.js';

await loadDateEditors();

/** Focuses the editor (a click selects all its text), empties it with Backspace and types `text`. */
async function typeOver(editor, text) {
    await editor.focus();
    await press('{Backspace}');
    if (text) {
        await editor.type(text);
    }
}

describe('igDateEditor typed fields', () => {
    // Bug 208808: zeros typed over a date gave a wrong date. A year 0 is 2000 (centuryThreshold); a day
    // or month 0 does not exist, and the editor keeps the one it had.
    it('takes a typed year 0000 as 2000, and keeps its month and day for typed zeros', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'yyyy/MM/dd' }, { attributes: { value: '2015/05/01' } });
        expect(editor.value()).toEqual(new Date(2015, 4, 1));

        await editor.focus();
        await editor.type('00000000');
        await editor.blur();

        expect(editor.text()).toBe('2000/05/01');
        expect(editor.value()).toEqual(new Date(2000, 4, 1));
    });

    // Bug 209696: 12 AM was taken as noon, and 12 PM as midnight of the next day.
    it.each([
        ['AM', new Date(2015, 10, 13, 0, 34)],
        ['PM', new Date(2015, 10, 13, 12, 34)],
    ])('takes the hour 12 with %s, typed in a 12-hour format, as the hour after midnight or noon', async (meridiem, value) => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'dd,MM,yyyy hh:m tt' }, { tag: 'div' });

        await typeOver(editor, `13,11,2015 12:34 ${meridiem}`);
        await editor.blur();

        expect(editor.text()).toBe(`13,11,2015 12:34 ${meridiem}`);
        expect(editor.value()).toEqual(value);
    });

    // Bug 208887: milliseconds typed as ff and fff were shown wrong without focus, and in the edit text when
    // the focus came back; a missing digit of fff is 0.
    it.each([
        // ms, typed, AM or PM typed at its own position, edit text, text after the focus left
        ['ff', '30,10,2016 10:25:56 12 AM', null, '30,10,2016 10:25:56 12 AM', '30,10,2016 10:25:56 12 AM'],
        ['fff', '30,10,2016 10:25:56 12', 'A', '30,10,2016 10:25:56 12_ AM', '30,10,2016 10:25:56 120 AM'],
    ])('shows milliseconds typed as %s the same without focus and when the focus comes back', async (ms, typed, meridiem, editText, text) => {
        const editor = createEditor('igDateEditor', { dateInputFormat: `dd,MM,yyyy hh:m:ss ${ms} tt`, width: 400 });

        await typeOver(editor, typed);
        if (meridiem) {
            editor.setCaret(editText.length - 2);
            await editor.type(meridiem);
        }
        expect(editor.text()).toBe(editText);

        await editor.blur();
        expect(editor.text()).toBe(text);
        expect(editor.value()).toEqual(new Date(2016, 9, 30, 10, 25, 56, 120));

        await editor.focus();
        expect(editor.text()).toBe(text);
    });

    // Bug 216017: zeros typed into every field gave an invalid date. The day and month it had stay, the
    // year 0 is 2000, and the hour 0 of a 12-hour format is 12 AM.
    it('keeps its day and month for zeros typed into every field, and takes the rest as zeros', async () => {
        const editor = createEditor('igDateEditor', {
            dateInputFormat: 'dd,MM,yyyy hh:m:ss ff tt',
            width: 400,
            value: new Date(2016, 9, 30, 10, 25, 56, 120),
        });

        await typeOver(editor, '00,00,0000 00:00:00 00 AM');
        await editor.blur();

        expect(editor.text()).toBe('30,10,2000 12:0:00 00 AM');
        expect(editor.value()).toEqual(new Date(2000, 9, 30));
    });

    // Bug 208264: a field of one digit in the edit text was not shown with two in a display format with
    // two letters for it.
    it('shows seconds typed as one digit, into their second position, with two digits in the display format ss', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'H:m:s', dateDisplayFormat: 'H:m:ss' });

        await typeOver(editor, '1010');
        editor.setCaret(7);
        await editor.type('9');
        expect(editor.text()).toBe('10:10:_9');

        await editor.blur();
        expect(editor.text()).toBe('10:10:09');

        await editor.focus();
        expect(editor.text()).toBe('10:10:09');
    });

    // Bug 208274: a time typed into a time format with spin buttons was not kept.
    it('keeps a time typed into a time format with spin buttons', async () => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'HH:mm:ss' });

        await typeOver(editor, '200105');
        await editor.blur();
        expect(editor.text()).toBe('20:01:05');

        await editor.focus();
        expect(editor.text()).toBe('20:01:05');
        expect(editor.value().getHours()).toBe(20);
        expect(editor.value().getMinutes()).toBe(1);
        expect(editor.value().getSeconds()).toBe(5);
    });

    // Bug 212642: a year of three digits, with the first position of yyyy empty, was not taken. Without
    // focus it shows with three digits, in the edit text with four.
    it('takes a year of three digits, and shows it with four in the edit text', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'yyyy/MM/dd' }, { attributes: { value: '2015/05/01' } });

        await typeOver(editor, '');
        editor.setCaret(1);
        await editor.type('1111010');
        expect(editor.text()).toBe('_111/10/10');
        await editor.blur();

        expect(editor.text()).toBe('111/10/10');
        expect(editor.value().getFullYear()).toBe(111);
        await editor.focus();
        expect(editor.text()).toBe('0111/10/10');
    });

    // Bug 218752: a typed February 10 over January 30 became March: the month was set first, on day 30.
    it('takes a typed month that does not have the day of the date it had', async () => {
        const editor = createEditor('igDateEditor', { width: 120, dateInputFormat: 'yyyy/MM/dd', value: '2016/01/30' });

        await editor.focus();
        await editor.type('20160210');
        await editor.blur();

        expect(editor.text()).toBe('2016/02/10');
        expect(editor.value()).toEqual(new Date(2016, 1, 10));
    });
});

describe('igDateEditor dataMode "editModeText"', () => {
    // Bug 211575: the editor submitted the old text after a date was typed into it.
    it('submits a typed date as its edit text', async () => {
        const editor = createEditor('igDateEditor', { dataMode: 'editModeText', dateDisplayFormat: 'yyyy/MM/dd', dateInputFormat: 'yyyy/MM/dd' });

        await editor.focus();
        await editor.type('20151010');
        await editor.blur();

        expect(editor.hiddenInput().val()).toBe('2015/10/10');
        expect(editor.value()).toBe('2015/10/10');
    });
});
