// igDateEditor: dateInputFormat, the format of the edit text, and dateDisplayFormat, the format of the
// display text: patterns with every date flag, the regional patterns, milliseconds, changing the display
// format at runtime, and yearShift.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { dropText, loadDateEditors } from './date-editor.js';

await loadDateEditors();

describe('igDateEditor dateDisplayFormat at runtime', () => {
    // #1162: a regional pattern name set at runtime was shown as it was, not as the pattern.
    it('shows a regional pattern set at runtime, and a format set while it has focus once it loses focus', async () => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 7, 30, 15, 45, 55) });

        editor.option('dateDisplayFormat', 'dateTime');
        expect(editor.text()).toBe('8/30/2017 3:45 PM');

        await editor.focus();
        expect(editor.text()).toBe('08/30/2017');
        await editor.blur();
        expect(editor.text()).toBe('8/30/2017 3:45 PM');

        await editor.focus();
        editor.option('dateDisplayFormat', 'dateLong');
        expect(editor.text()).toBe('08/30/2017');

        await editor.blur();
        expect(editor.text()).toBe('Wednesday, August 30, 2017');
    });

    it('swaps a regional display pattern for a pattern of its own and back', async () => {
        const editor = createEditor('igDateEditor', {
            dateInputFormat: 'timeLong',
            dateDisplayFormat: 'time',
            value: new Date(2017, 3, 13, 10, 12, 43),
        });
        expect(editor.text()).toBe('10:12 AM');

        editor.option('dateDisplayFormat', 'dd MMM yy h:mm:ss tt');
        expect(editor.text()).toBe('13 Apr 17 10:12:43 AM');

        await editor.focus();
        expect(editor.text()).toBe('10:12:43 AM');

        editor.option('dateDisplayFormat', 'time');
        expect(editor.text()).toBe('10:12:43 AM');

        await editor.blur();
        expect(editor.text()).toBe('10:12 AM');
    });
});

describe('igDateEditor formats', () => {
    // displayTimeOffset 0 shows the time in UTC, so the texts are the same in every time zone.
    it.each([
        ['MMMM/dd/yyyy hh:mm:s:f t ddd(dddd)', Date.UTC(2017, 0, 10, 15, 18, 56, 1), 'January/10/2017 03:18:56:0 P Tue(Tuesday)'],
        ['MMM/d/yy h:m:ss:ff t ddd(dddd)', Date.UTC(2017, 0, 10, 2, 18, 56, 1), 'Jan/10/17 2:18:56:00 A Tue(Tuesday)'],
        [
            'M/M/MMM/MMM/d/d/ddd/ddd/yy/yy HH:HH:H:H:m:m:s:s:f:f:ff:ff:fff:fff tt tt MM/MM/dd/dd/yyyy/yyyy '
                + 'hh:hh:mm:mm:ss:ss:ff:ff t t tt tt ddd ddd(dddd dddd)',
            Date.UTC(2017, 9, 10, 5, 18, 56, 1),
            '10/10/Oct/Oct/10/10/Tue/Tue/17/17 05:05:5:5:18:18:56:56:0:0:00:00:001:001 AM AM 10/10/10/10/2017/2017 '
                + '05:05:18:18:56:56:00:00 A A AM AM Tue Tue(Tuesday Tuesday)',
        ],
        // 9 and 0 are mask flags, not date flags: a pattern of them is all literals.
        ['99/00/99', Date.UTC(2017, 9, 10, 15, 18, 56, 1), '99/00/99'],
    ])('shows a date in the format %s', (dateInputFormat, time, text) => {
        const editor = createEditor('igDateEditor', { value: new Date(time), dateInputFormat, displayTimeOffset: 0 });

        expect(editor.displayValue()).toBe(text);
        expect(editor.text()).toBe(text);
    });

    it('can be created with an empty dateInputFormat', () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: '', displayTimeOffset: 0 });

        expect(editor.displayValue()).toBe('');
        expect(editor.value()).toBe('');
    });
});

describe('igDateEditor milliseconds in its format', () => {
    // Bug 207713: a format with milliseconds (ff, tenths of a second) did not take the typed time.
    it('takes milliseconds typed as ff, and an hour past 12 without AM or PM as it is', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'dd,MM,yyyy hh:m:ss ff tt' });
        await editor.focus();

        await editor.type('30,10,2016 10:25:56 12 PM');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2016, 9, 30, 22, 25, 56, 120));
        expect(editor.displayValue()).toBe('30,10,2016 10:25:56 12 PM');

        // Dropped from the start of the field, the text replaces the field's text: AM or PM too.
        await dropText(editor, '30,10,2016 13:25:56 12');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2016, 9, 30, 13, 25, 56, 120));
        expect(editor.displayValue()).toBe('30,10,2016 01:25:56 12 PM');
    });

    // Bug 208887: the display text of milliseconds typed as fff was wrong.
    it('takes milliseconds typed as fff, a missing digit as 0', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'dd,MM,yyyy hh:m:ss fff tt' });
        await editor.focus();

        await editor.type('30,10,2016 10:25:56 12');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2016, 9, 30, 10, 25, 56, 120));
        expect(editor.displayValue()).toBe('30,10,2016 10:25:56 120 AM');

        await dropText(editor, '30,10,2016 10:25:56 112 PM');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2016, 9, 30, 22, 25, 56, 112));
        expect(editor.displayValue()).toBe('30,10,2016 10:25:56 112 PM');
    });
});

describe('igDateEditor yearShift', () => {
    it('shows the year shifted by yearShift, and takes a typed year back by it', async () => {
        const editor = createEditor('igDateEditor', {
            value: new Date(2017, 0, 10, 15, 18, 56, 1),
            dateInputFormat: 'MM/dd/yyyy',
            yearShift: 33,
        });
        expect(editor.displayValue()).toBe('01/10/2050');

        await editor.focus();
        expect(editor.text()).toBe('01/10/2050');
        await editor.type('01102040');
        await editor.blur();

        expect(editor.displayValue()).toBe('01/10/2040');
        expect(editor.value()).toEqual(new Date(2007, 0, 10, 15, 18, 56, 1));
    });
});
