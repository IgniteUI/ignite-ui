// The date helpers of infragistics.util ($.ig.Date): .NET-style format strings, the date part of a
// date, today's date with the time of another, and OLE Automation dates.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });
const igDate = $.ig.Date.prototype;

describe('$.ig.Date toStringFormat', () => {
    // The browser's language picks the culture (en-US in the test browser).
    const noon = new Date('1980-10-11T12:00:00');
    const afternoon = new Date('1980-03-05T15:05:09');

    it.each([
        ['MM/dd', noon, '10/11'],
        ['MMM dd', noon, 'Oct 11'],
        ['MMM', noon, 'Oct'],
        ['yyyy', noon, '1980'],
        ['yy', noon, '80'],
        ['HH', noon, '12'],
        ['hh', noon, '12'],
        ['mm', noon, '00'],
        ['ss', noon, '00'],
        ['hh:mmtt', noon, '12:00PM'],
        ['MM/dd', afternoon, '03/05'],
        ['HH', afternoon, '15'],
        ['hh', afternoon, '03'],
        ['mm', afternoon, '05'],
        ['ss', afternoon, '09'],
        ['hh:mm:ss:ff', noon, '12:00:00:00'],
    ])('formats %s', (format, date, text) => {
        expect(igDate.toStringFormat(date, format)).toBe(text);
    });

    it.each([
        ['d', noon, '10/11/1980'],
        ['T', noon, '12:00:00 PM'],
    ])('formats the standard format %s as the culture does', (format, date, text) => {
        // Newer browsers put a narrow no-break space before AM and PM.
        expect(igDate.toStringFormat(date, format).replace(/\u202F/g, ' ')).toBe(text);
    });
});

describe('$.ig.Date getDate and getTimeOfDay', () => {
    // The days daylight saving time starts and ends in the US and in Bulgaria in 2018, at an hour
    // before the change and an hour after it. They only test the change where the page's time zone
    // has one on that day.
    const days = [
        ['the start of daylight saving time in the US', 2, 11],
        ['the start of daylight saving time in Bulgaria', 2, 25],
        ['the end of daylight saving time in the US', 10, 11],
        ['the end of daylight saving time in Bulgaria', 9, 28],
    ];

    it.each(days.flatMap(([name, month, day]) => [1, 5].map((hour) => [name, hour, month, day])))(
        'gives the midnight that starts %s, from %i o\'clock', (name, hour, month, day) => {
            const date = igDate.getDate(new Date(2018, month, day, hour));

            expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([2018, month, day, 0]);
            expect(igDate.getTimeOfDay(date)).toBe(0);
        });

    it('drops the minutes, seconds and milliseconds too', () => {
        const date = igDate.getDate(new Date(2018, 2, 11, 23, 25, 15, 19));

        expect([date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()]).toEqual([0, 0, 0, 0]);
        expect(igDate.getTimeOfDay(date)).toBe(0);
    });

    it('gives the time of day in milliseconds', () => {
        expect(igDate.getTimeOfDay(new Date(2018, 2, 11, 23, 25, 15, 19))).toBe((((23 * 60) + 25) * 60 + 15) * 1000 + 19);
    });
});

describe('$.ig.Date resetDateToCurrentDate', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it.each([
        ['a date', new Date(2007, 9, 21, 14, 35, 12, 250)],
        ['the date of 10,000,000 ms', new Date(10000000)],
        ['the date of a number that is not a whole millisecond', new Date(21 / 10 / 2007)],
        ['the date of null', new Date(null)],
    ])('gives today with the time of %s', (what, date) => {
        vi.useFakeTimers({ toFake: ['Date'] });
        vi.setSystemTime(new Date(2026, 4, 15, 9, 30));

        const result = igDate.resetDateToCurrentDate(date);

        expect([result.getFullYear(), result.getMonth(), result.getDate()]).toEqual([2026, 4, 15]);
        expect(igDate.getTimeOfDay(result)).toBe(igDate.getTimeOfDay(date));
    });

    it('gives back what is not a date', () => {
        expect(igDate.resetDateToCurrentDate(null)).toBeNull();
        expect(igDate.resetDateToCurrentDate('10:00')).toBe('10:00');
    });
});

describe('$.ig.Date OLE Automation dates', () => {
    it.each([
        new Date(2000, 1, 1),
        new Date(2004, 6, 30),
        new Date(2004, 0, 1, 11),
        new Date(2007, 12, 31, 11, 30),
        new Date('2011-10-10T14:48:00.000+09:00'),
    ])('gives back %s from its OLE Automation date', (date) => {
        expect(igDate.fromOADate(date.toOADate()).getTime()).toBe(date.getTime());
    });

    it('counts the days from 30 December 1899, with the time of day as a fraction', () => {
        const date = new Date(1999, 6, 4, 12, 0, 0);

        expect(date.toOADate()).toBe(36345.5);
        expect(igDate.fromOADate(36345.5).getTime()).toBe(date.getTime());
    });
});
