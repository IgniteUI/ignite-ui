// igDateEditor: text that comes in whole, dropped into the field (which goes through the same code as a
// paste) or given to insert. Text that starts at the beginning of the field is read as a date: a
// field without its leading zero gets the prompt in front ("1/3" becomes "_1/_3"), a day past the end
// of its month is the month's last day, and a month or an hour past its range carries over into the
// year or the day. The prompts in the text leave those fields as they were.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { addDays, dayOf, dropText, loadDateEditors, TODAY } from './date-editor.js';

await loadDateEditors({ today: TODAY });

/** `day` (a Date) at the time `hours`:`minutes`:`seconds`, local time. */
function at(day, hours, minutes = 0, seconds = 0) {
    return new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes, seconds);
}

describe('igDateEditor dropped text', () => {
    it.each([
        // options, dropped, value after, display text after
        ['a day past the end of its month as its last day', { value: new Date(2015, 3, 24), dateInputFormat: 'dd/MM/yyyy' },
            '32/04/2015', new Date(2015, 3, 30), '30/04/2015'],
        ['a month past December in the next year', { value: new Date(2015, 11, 29), dateDisplayFormat: 'dateTime' },
            '15/29/2016', new Date(2017, 2, 29), '3/29/2017 12:00 AM'],
        ['an hour past 23, and minutes and seconds past 59, on the next day', { dateInputFormat: 'HH:mm:ss' },
            '26:59:89', at(addDays(dayOf(TODAY), 1), 3, 0, 29), '03:00:29'],
        ['seconds without their leading zero', { dateInputFormat: 'H:m:s', dateDisplayFormat: 'H:m:ss' },
            '20:59:9', at(TODAY, 20, 59, 9), '20:59:09'],
        ['a two-digit year in this century', { value: '01/09/15', dateInputFormat: 'dd/MM/yy' },
            '29/11/16', new Date(2016, 10, 29), '29/11/16'],
    ])('takes %s', async (_, options, dropped, value, text) => {
        const editor = createEditor('igDateEditor', options);

        await dropText(editor, dropped);
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(text);
        expect(editor.call('isValid')).toBe(true);
    });

    // A time typed into an empty editor is today's (TODAY is 12 April 2017).
    const value = new Date(2016, 9, 30, 1, 59, 56, 599);
    it.each([
        // format, its value (set: the value above), dropped, value after
        ['yyyy/MM/dd HH:mm:ss', 'empty', '____/06/__ 06:__:__', new Date(2017, 5, 12, 6)],
        ['yyyy/MM/dd HH:mm:ss', 'set', '____/06/__ 06:__:__', new Date(2016, 5, 30, 6, 59, 56, 599)],
        ['yyyy/MM/dd HH:mm', 'empty', '2016/__/__ 06:__', new Date(2016, 3, 12, 6)],
        ['yyyy/MM/dd HH:mm', 'set', '2010/__/__ 06:__', new Date(2010, 9, 30, 6, 59, 56, 599)],
        ['yyyy/MM/dd HH', 'empty', '____/__/__ 06', new Date(2017, 3, 12, 6)],
        ['yyyy/MM/dd HH', 'set', '____/__/__ 06', new Date(2016, 9, 30, 6, 59, 56, 599)],
    ])('in the format %s with its value %s, takes the fields of %s that are not prompts', async (dateInputFormat, initial, dropped, after) => {
        const editor = createEditor('igDateEditor', { dateInputFormat, value: initial === 'set' ? value : null });

        await dropText(editor, dropped);
        await editor.blur();

        expect(editor.value()).toEqual(after);
    });
});

describe('igDateEditor dates without leading zeros', () => {
    const formats = { dateDisplayFormat: 'M/d/yyyy h:m:s:fff', dateInputFormat: 'MM/dd/yyyy hh:mm:ss:fff' };
    it.each([
        // options, inserted, edit text, value after, display text after (left out for a three-digit year:
        // see the pull request)
        [formats, '1/1/215 1:1:1:1', '_1/_1/_215 _1:_1:_1:__1', new Date(215, 0, 1, 1, 1, 1, 100), null],
        [formats, '10/1/2015 1:1:1:111', '10/_1/2015 _1:_1:_1:111', new Date(2015, 9, 1, 1, 1, 1, 111), '10/1/2015 1:1:1:111'],
        [formats, '10/10/2015 11:1:1:111', '10/10/2015 11:_1:_1:111', new Date(2015, 9, 10, 11, 1, 1, 111), '10/10/2015 11:1:1:111'],
        // 12 without AM or PM is midnight in a 12-hour format.
        [formats, '12/12/2015 12:12:12:111', '12/12/2015 12:12:12:111', new Date(2015, 11, 12, 0, 12, 12, 111), '12/12/2015 12:12:12:111'],
        [{ ...formats, unfilledCharsPrompt: 'x' }, '1/1/215 1:1:1:1', 'x1/x1/x215 x1:x1:x1:xx1', new Date(215, 0, 1, 1, 1, 1, 100), null],
        [{ ...formats, unfilledCharsPrompt: 'x' }, '10/1/2015 1:1:1:111', '10/x1/2015 x1:x1:x1:111', new Date(2015, 9, 1, 1, 1, 1, 111), '10/1/2015 1:1:1:111'],
        // + has a meaning in a regular expression.
        [{ dateDisplayFormat: 'M/d/yy', dateInputFormat: 'MM/dd/yy', unfilledCharsPrompt: '+' }, '1/1/5', '+1/+1/+5', new Date(2005, 0, 1), '1/1/05'],
        [{ dateDisplayFormat: 'M/d/yy', dateInputFormat: 'MM/dd/yy', unfilledCharsPrompt: '+' }, '12/1/65', '12/+1/65', new Date(1965, 11, 1), '12/1/65'],
    ])('with %j, puts the prompt in front of the fields of %s inserted over its text', async (options, inserted, text, value, display) => {
        const editor = createEditor('igDateEditor', options);
        await editor.focus();

        editor.call('select', 0, 23);
        editor.call('insert', inserted);
        expect(editor.text()).toBe(text);
        await editor.blur();

        expect(editor.value()).toEqual(value);
        if (display) {
            expect(editor.displayValue()).toBe(display);
        }
    });

    it('puts the prompt in front of the fields of a dropped date without leading zeros', async () => {
        const editor = createEditor('igDateEditor', formats);

        await dropText(editor, '10/1/2015 1:1:1:111');
        expect(editor.text()).toBe('10/_1/2015 _1:_1:_1:111');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2015, 9, 1, 1, 1, 1, 111));
        expect(editor.displayValue()).toBe('10/1/2015 1:1:1:111');
    });

    it('takes the date that insert puts over the selected part of its text', async () => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'dateTime', value: new Date(2015, 2, 1) });
        await editor.focus();

        // The selection starts at the "/" after the month: the inserted digits go into the day.
        editor.call('select', 2, 4);
        editor.call('insert', '05');
        expect(editor.text()).toBe('03/05/2015 12:00 AM');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2015, 2, 5));
    });
});
