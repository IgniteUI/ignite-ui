// igDateEditor and time zones: a value given in UTC is shown in local time; displayTimeOffset shows and
// edits the date at that offset from UTC instead; and in dataMode "date" the editor submits ISO 8601
// text in local time with the offset, or in UTC with enableUTCDates. The expected texts are worked out
// from the dates in the page, so the tests hold in any time zone (CI runs in UTC).
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { dropText, formatDate, loadDateEditors, localISOString, MESSAGES, repeatedLocalTime, skippedLocalTime } from './date-editor.js';

await loadDateEditors();

const format = 'dd/MM/yyyy HH:mm:ss';

describe('igDateEditor in local time', () => {
    const utc = Date.UTC(2009, 5, 15, 13, 45, 30);
    it.each([
        ['ISO 8601 text in UTC', '2009-06-15T13:45:30.000Z'],
        ['ISO 8601 text in UTC with seven decimals', '2009-06-15T13:45:30.0000000Z'],
        ['a Date', new Date(utc)],
        ['the JSON date format', `/Date(${utc})/`],
    ])('shows a value given as %s in local time, and takes a dropped date in local time', async (_, value) => {
        const editor = createEditor('igDateEditor', { dateInputFormat: format, value });

        expect(editor.value()).toEqual(new Date(utc));
        expect(editor.call('getSelectedDate')).toEqual(new Date(utc));
        expect(editor.displayValue()).toBe(formatDate(new Date(utc), format));
        expect(editor.hiddenInput().val()).toBe(localISOString(new Date(utc)));

        await dropText(editor, '25/01/2017 19:35:28');
        await editor.blur();

        const dropped = new Date(2017, 0, 25, 19, 35, 28);
        expect(editor.value()).toEqual(dropped);
        expect(editor.call('getSelectedDate')).toEqual(dropped);
        expect(editor.displayValue()).toBe('25/01/2017 19:35:28');
        expect(editor.hiddenInput().val()).toBe(localISOString(dropped));
    });

    it('takes a date dropped into it when it is empty in local time', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: format });

        await dropText(editor, '30/10/2009 10:25:56');
        await editor.blur();

        const dropped = new Date(2009, 9, 30, 10, 25, 56);
        expect(editor.value()).toEqual(dropped);
        expect(editor.displayValue()).toBe('30/10/2009 10:25:56');
        expect(editor.hiddenInput().val()).toBe(localISOString(dropped));
    });
});

describe('igDateEditor displayTimeOffset', () => {
    it('with displayTimeOffset 0, takes a typed date in UTC and shows nothing for a null value', async () => {
        const editor = createEditor('igDateEditor', { displayTimeOffset: 0, dateInputFormat: format, allowNullValue: true });

        await editor.focus();
        await editor.type('30102009102556');
        await editor.blur();

        const typed = new Date(Date.UTC(2009, 9, 30, 10, 25, 56));
        expect(editor.value()).toEqual(typed);
        expect(editor.displayValue()).toBe('30/10/2009 10:25:56');
        expect(editor.hiddenInput().val()).toBe(localISOString(typed));

        editor.value(null);
        expect(editor.displayValue()).toBe('');
        expect(editor.value()).toBeNull();
    });

    it.each([
        // enableUTCDates, what it submits for a date
        [false, localISOString],
        [true, (date) => date.toISOString()],
    ])('with displayTimeOffset 0 and enableUTCDates %s, shows dates in UTC', (enableUTCDates, submitted) => {
        const value = new Date(Date.UTC(2016, 9, 30, 13, 25, 56));
        const editor = createEditor('igDateEditor', { value: '2016-10-30T13:25:56.0000000Z', dateInputFormat: format, displayTimeOffset: 0, enableUTCDates });

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe('30/10/2016 13:25:56');
        expect(editor.hiddenInput().val()).toBe(submitted(value));

        const utc = new Date(Date.UTC(2016, 9, 25, 12, 0, 0));
        editor.value(utc);
        expect(editor.value()).toEqual(utc);
        expect(editor.displayValue()).toBe('25/10/2016 12:00:00');
        expect(editor.hiddenInput().val()).toBe(submitted(utc));

        const local = new Date(2016, 9, 25, 12, 0, 0);
        editor.value(local);
        expect(editor.value()).toEqual(local);
        expect(editor.displayValue()).toBe(formatDate(local, format, { offset: 0 }));
        expect(editor.hiddenInput().val()).toBe(submitted(local));
    });

    it.each([
        ['ISO 8601 text', '2016-10-30T13:25:56.0000000Z'],
        ['a Date', new Date(Date.UTC(2016, 9, 30, 13, 25, 56))],
    ])('with displayTimeOffset 420, shows a value given as %s at +07:00, and takes a typed date at +07:00', async (_, value) => {
        const editor = createEditor('igDateEditor', { value, dateInputFormat: format, displayTimeOffset: 420, enableUTCDates: true });

        expect(editor.value()).toEqual(new Date(Date.UTC(2016, 9, 30, 13, 25, 56)));
        expect(editor.displayValue()).toBe('30/10/2016 20:25:56');
        expect(editor.hiddenInput().val()).toBe('2016-10-30T13:25:56.000Z');

        await editor.focus();
        expect(editor.text()).toBe('30/10/2016 20:25:56');
        await editor.type('30102016222556');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(Date.UTC(2016, 9, 30, 15, 25, 56)));
        expect(editor.displayValue()).toBe('30/10/2016 22:25:56');
        expect(editor.hiddenInput().val()).toBe('2016-10-30T15:25:56.000Z');
    });

    it('shows its value at a displayTimeOffset set at runtime', () => {
        const editor = createEditor('igDateEditor', { value: '2016-03-26T23:59:56.0000000Z', dateInputFormat: format, displayTimeOffset: 300, enableUTCDates: true });
        expect(editor.displayValue()).toBe('27/03/2016 04:59:56');
        expect(editor.hiddenInput().val()).toBe('2016-03-26T23:59:56.000Z');

        editor.value('2016-10-29T23:59:56.0000000Z');
        editor.option('displayTimeOffset', 240);

        expect(editor.displayValue()).toBe('30/10/2016 03:59:56');
        expect(editor.text()).toBe('30/10/2016 03:59:56');
        expect(editor.hiddenInput().val()).toBe('2016-10-29T23:59:56.000Z');
    });

    it('spins the field at the caret at the offset, and shows its value at a displayTimeOffset set at runtime, with and without focus', async () => {
        const value = new Date(Date.UTC(2016, 9, 29, 23, 1, 56));
        const editor = createEditor('igDateEditor', { dateInputFormat: format, value: new Date(Date.UTC(2016, 9, 29, 22, 59, 56)), displayTimeOffset: 240, buttonType: 'spin' });
        expect(editor.displayValue()).toBe('30/10/2016 02:59:56');

        await editor.focus();
        editor.setCaret(15);
        await editor.spinUp();
        await editor.spinUp();
        await editor.blur();
        expect(editor.displayValue()).toBe('30/10/2016 03:01:56');
        expect(editor.value()).toEqual(value);

        await editor.focus();
        editor.option('displayTimeOffset', 180);
        expect(editor.text()).toBe('30/10/2016 02:01:56');
        expect(editor.displayValue()).toBe('30/10/2016 02:01:56');
        await editor.blur();
        expect(editor.value()).toEqual(value);

        editor.option('displayTimeOffset', 240);
        expect(editor.text()).toBe('30/10/2016 03:01:56');
        expect(editor.displayValue()).toBe('30/10/2016 03:01:56');
    });

    // Known bug DATEEDITOR-OFFSET-RUNTIME, #2425 (tests/README.md): displayTimeOffset set at runtime while
    // the editor does not have focus changes the display text but not the edit text, which keeps the old
    // offset; the editor reads that text back at the new offset when it loses focus, so its value moves by
    // the difference although nobody edited it.
    it('shows its edit text at a displayTimeOffset set at runtime without focus, and keeps its value when it gets and loses focus (DATEEDITOR-OFFSET-RUNTIME)', async () => {
        const value = new Date(Date.UTC(2016, 5, 15, 12, 0, 0));
        const editor = createEditor('igDateEditor', { value, dateInputFormat: format, displayTimeOffset: 240 });
        expect(editor.displayValue()).toBe('15/06/2016 16:00:00');

        editor.option('displayTimeOffset', 180);
        expect(editor.displayValue()).toBe('15/06/2016 15:00:00');

        await editor.focus();
        expect(editor.text()).toBe('15/06/2016 15:00:00');
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe('15/06/2016 15:00:00');
    });

    it('shows minValue and maxValue at the offset in its warnings', () => {
        const minValue = new Date(2015, 6, 1);
        const maxValue = new Date(2020, 11, 31);
        const dateFormat = 'yyyy/MM/dd';
        const shown = (date) => formatDate(date, dateFormat, { offset: 240 });
        const editor = createEditor('igDateEditor', { dateInputFormat: dateFormat, minValue, maxValue, displayTimeOffset: 240 });

        editor.value(new Date(2021, 11, 31));
        expect(editor.value()).toEqual(maxValue);
        expect(editor.displayValue()).toBe(shown(maxValue));
        expect(editor.message()).toBe(MESSAGES.maxExceeded(shown(maxValue)));

        editor.notifier().hide();
        editor.value(new Date(2021, 11, 31));
        expect(editor.displayValue()).toBe(shown(maxValue));

        editor.value('2015/05/01');
        expect(editor.value()).toEqual(minValue);
        expect(editor.message()).toBe(MESSAGES.minExceeded(shown(minValue)));
    });

    it('sets a typed date before minValue to minValue at the offset', async () => {
        const minValue = '2009-09-07T21:00:00.000Z';
        const editor = createEditor('igDateEditor', { dateInputFormat: format, value: new Date(minValue), minValue, displayTimeOffset: 360, enableUTCDates: true });
        expect(editor.displayValue()).toBe('08/09/2009 03:00:00');

        await editor.focus();
        await editor.type('08082009030000');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(minValue));
        expect(editor.displayValue()).toBe('08/09/2009 03:00:00');
        expect(editor.hiddenInput().val()).toBe(minValue);
        expect(editor.message()).toBe(MESSAGES.minExceeded('08/09/2009 03:00:00'));
    });

    // #460: the dates the editors submitted were wrong.
    it.each([
        // options, display text at +06:00
        [{ dateInputFormat: 'MM/dd/yyyy' }, '10/30/2016'],
        [{ dateInputFormat: 'time' }, '4:59 AM'],
        [{ dateInputFormat: 'timeLong' }, '4:59:56 AM'],
        [{ dateDisplayFormat: 'MM/dd/yyyy h:m' }, '10/30/2016 4:59'],
        [{ dateInputFormat: 'MM/dd' }, '10/30'],
        [{ dateInputFormat: 'H' }, '4'],
        [{ dateInputFormat: 'yyyy/MM/dd HH:mm:ss:fff' }, '2016/10/30 04:59:56:599'],
    ])('with %j, submits the date in UTC in dataMode "date" and the display text in dataMode "displayModeText"', (options, text) => {
        const value = new Date(Date.UTC(2016, 9, 29, 22, 59, 56, 599));
        const date = createEditor('igDateEditor', { ...options, dataMode: 'date', value, displayTimeOffset: 360, enableUTCDates: true });
        const display = createEditor('igDateEditor', { ...options, dataMode: 'displayModeText', value, displayTimeOffset: 360, enableUTCDates: true });

        expect(date.displayValue()).toBe(text);
        expect(date.hiddenInput().val()).toBe('2016-10-29T22:59:56.599Z');
        expect(display.displayValue()).toBe(text);
        expect(display.hiddenInput().val()).toBe(text);
        expect(display.value()).toBe(text);
    });
});

// Known bug DATEEDITOR-OFFSET-DST, #2419 (tests/README.md): with displayTimeOffset the editor works with a
// Date whose local time is the time at the offset. A time at the offset that the browser's time zone
// skips cannot be such a Date, so the editor shows and takes it an hour later, and its value moves an
// hour when it gets and loses focus. Without focus it spins the day in local time, so across a daylight
// saving change of the browser the time at the offset moves by an hour. Red only in a time zone with
// daylight saving time (Europe/Sofia); green in UTC, where CI runs.
describe('igDateEditor displayTimeOffset across a daylight saving change of the browser (DATEEDITOR-OFFSET-DST)', () => {
    const skipped = skippedLocalTime();
    const utc = (days, hours, minutes) => new Date(Date.UTC(skipped.year, skipped.month, skipped.day + days, hours, minutes));
    const inUTC = (date) => formatDate(date, format, { offset: 0 });

    it('shows a time at the offset that the browser skips, and keeps it when it gets and loses focus (DATEEDITOR-OFFSET-DST)', async () => {
        const value = utc(0, skipped.hours, skipped.minutes);
        const editor = createEditor('igDateEditor', { value, dateInputFormat: format, displayTimeOffset: 0, enableUTCDates: true });
        expect(editor.displayValue()).toBe(inUTC(value));

        await editor.focus();
        expect(editor.text()).toBe(inUTC(value));
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.hiddenInput().val()).toBe(value.toISOString());
    });

    it('takes a typed time at the offset that the browser skips (DATEEDITOR-OFFSET-DST)', async () => {
        const value = utc(0, skipped.hours, skipped.minutes);
        const editor = createEditor('igDateEditor', { dateInputFormat: format, displayTimeOffset: 0, enableUTCDates: true });

        await editor.focus();
        await editor.type(inUTC(value).replace(/\D/g, ''));
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(inUTC(value));
    });

    it('keeps the time at the offset when it spins the day without focus across a daylight saving change of the browser (DATEEDITOR-OFFSET-DST)', async () => {
        const editor = createEditor('igDateEditor', { value: utc(-1, 12, 0), dateInputFormat: format, displayTimeOffset: 0, buttonType: 'spin' });

        await editor.spinUp();

        expect(editor.value()).toEqual(utc(0, 12, 0));
        expect(editor.displayValue()).toBe(inUTC(utc(0, 12, 0)));
    });
});

// Known bug DATEEDITOR-REPEATED-HOUR, #2420 (tests/README.md): when the editor loses focus it reads its
// edit text back into a date and takes it if it differs from its value. The change back from daylight
// saving time shows the times of an hour twice, and the text of the second of them reads back as the
// first, an hour earlier: the value moves an hour though nobody edited it. Red only in a time zone with
// daylight saving time (Europe/Sofia); green in UTC, where CI runs.
describe('igDateEditor in the hour the browser shows twice (DATEEDITOR-REPEATED-HOUR)', () => {
    it('keeps a value in the second of the two hours when it gets and loses focus (DATEEDITOR-REPEATED-HOUR)', async () => {
        const value = repeatedLocalTime();
        const editor = createEditor('igDateEditor', { value, dateInputFormat: format });
        const text = editor.displayValue();

        await editor.focus();
        expect(editor.text()).toBe(text);
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.hiddenInput().val()).toBe(localISOString(value));
    });
});
