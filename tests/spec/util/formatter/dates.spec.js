// $.ig.formatter with dates: the named formats (date, dateLong, dateTime, time, timeLong), which
// take their patterns from the global regional settings, custom patterns, the names of months and
// days in the regional language, escaped pattern letters, and dates shown in UTC.
import { describe, expect, it } from 'vitest';
import { loadFormatter, useRegional } from './formatter.js';

const $ = await loadFormatter();

// $.ig.formatter(val, type, format, notTemplate, enableUTCDates, dateOffset, displayStyle, labelText, tabIndex, reg)
const format = (date, pattern) => $.ig.formatter(date, 'date', pattern);
const newYear2013 = (hours = 0) => new Date(2013, 0, 1, hours);

describe('$.ig.formatter dates (en-US)', () => {
    useRegional('en-US');

    it.each([
        [undefined, newYear2013(), '1/1/2013'],
        ['date', newYear2013(), '1/1/2013'],
        ['dateLong', newYear2013(), 'Tuesday, January 01, 2013'],
        ['dateTime', newYear2013(3), '1/1/2013 3:00 AM'],
        ['time', newYear2013(3), '3:00 AM'],
        ['timeLong', newYear2013(3), '3:00:00 AM'],
    ])('formats with the %s pattern of the regional settings', (name, date, text) => {
        expect(format(date, name)).toBe(text);
    });

    it.each([
        ['MM/dd/yyyy', newYear2013(), '01/01/2013'],
        ['M/d/yyyy', newYear2013(), '1/1/2013'],
        ['M/d/yy', newYear2013(), '1/1/13'],
        ['MM/dd/yy', newYear2013(), '01/01/13'],
        ['M/d/yy', new Date(2005, 0, 1), '1/1/05'],
        ['yy/MM/dd', newYear2013(), '13/01/01'],
        ['yyyy-MM-dd', newYear2013(), '2013-01-01'],
        ['dd-MMM-yy', newYear2013(), '01-Jan-13'],
        ['dddd, MMMM d, yyyy', newYear2013(), 'Tuesday, January 1, 2013'],
        ['h:mm tt', newYear2013(), '12:00 AM'],
        ['h:mm tt', newYear2013(15), '3:00 PM'],
        ['h:mm:ss tt', newYear2013(1), '1:00:00 AM'],
        ['hh:mm tt', newYear2013(1), '01:00 AM'],
        ['H:mm', newYear2013(15), '15:00'],
        ['HH:mm', newYear2013(1), '01:00'],
    ])('formats with the custom pattern %s', (pattern, date, text) => {
        expect(format(date, pattern)).toBe(text);
    });

    it('takes the weekday from the local date without enableUTCDates', () => {
        expect($.ig.formatter(new Date(2014, 0, 1, 1, 40), 'date', 'dddd', true, false)).toBe('Wednesday');
        expect($.ig.formatter(new Date(2014, 0, 1, 1, 40), 'date', 'ddd', true, false)).toBe('Wed');
    });

    // Bug 184712: enableUTCDates was ignored with the 'dddd' format.
    it('takes the weekday from the UTC date with enableUTCDates', () => {
        const lastEveningOf2013InUtc = new Date(Date.UTC(2013, 11, 31, 22, 1, 40));

        expect($.ig.formatter(lastEveningOf2013InUtc, 'date', 'dddd', true, true)).toBe('Tuesday');
        expect($.ig.formatter(lastEveningOf2013InUtc, 'date', 'ddd', true, true)).toBe('Tue');
    });

    // Bug 184712. Local and UTC dates differ only where the page's time zone is not UTC; CI runs in
    // UTC, so there this test cannot tell the two apart.
    it('names a different weekday with and without enableUTCDates when the local date is another day', () => {
        const offset = new Date(2014, 0, 1).getTimezoneOffset();
        // East of UTC, 23:45 UTC is already the next day; west of it, 00:15 UTC is still the day before.
        const date = offset < 0 ? new Date(Date.UTC(2013, 11, 31, 23, 45)) : new Date(Date.UTC(2014, 0, 1, 0, 15));
        const { dayNames } = $.ig.regional.defaults;

        expect($.ig.formatter(date, 'date', 'dddd', true, true)).toBe(dayNames[date.getUTCDay()]);
        expect($.ig.formatter(date, 'date', 'dddd', true, false)).toBe(dayNames[date.getDay()]);
    });

    // Bug 176543: $.ig.formatter did not handle escaped characters in date patterns.
    it('writes escaped pattern letters as they are', () => {
        expect(format(newYear2013(), '\\d \\y \\M\\M\\M \\m \\s \\t \\f')).toBe('d y MMM m s t f');
    });
});

describe('$.ig.formatter dates (bg)', () => {
    useRegional('bg');

    it.each([
        [undefined, newYear2013(), '01.01.2013 г.'],
        ['date', newYear2013(), '01.01.2013 г.'],
        ['dateLong', newYear2013(), '01 Януари 2013 г.'],
        ['dateTime', newYear2013(3), '01.01.2013 г. 03:00'],
        ['time', newYear2013(3), '03:00'],
        ['timeLong', newYear2013(3), '03:00:00'],
    ])('formats with the %s pattern of the Bulgarian settings', (name, date, text) => {
        expect(format(date, name)).toBe(text);
    });

    it('formats a custom pattern as it is, whatever the regional settings', () => {
        expect(format(newYear2013(), 'MM/dd/yyyy')).toBe('01/01/2013');
    });

    it('names the months and days in Bulgarian', () => {
        expect(format(newYear2013(), 'dddd, d MMMM, yyyy')).toBe('Вторник, 1 Януари, 2013');
        expect(format(newYear2013(), 'ddd, d MMM, yyyy')).toBe('Вто, 1 Яну, 2013');
    });
});

describe('$.ig.formatter dates (es)', () => {
    useRegional('es');

    it('names the months and days in Spanish, with escaped letters in the pattern', () => {
        expect(format(newYear2013(), 'dddd, dd \\de MMMM \\de yyyy')).toBe('Martes, 01 de Enero de 2013');
    });

    it('writes escaped letters as they are next to a day name that has the same letters', () => {
        expect(format(newYear2013(), '\\ddddd \\y \\M\\M\\M \\m \\s \\t \\f \\h \\H')).toBe('dMartes y MMM m s t f h H');
    });
});
