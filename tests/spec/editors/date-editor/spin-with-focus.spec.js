// igDateEditor: spinning with focus, with the spin buttons, the arrow keys and the spinUp and spinDown
// methods. It spins the field at the caret by spinDelta (that field's delta, when spinDelta is an
// object), carrying over into the next larger field unless limitSpinToCurrentField is set. An empty
// field first gets today at midnight, the parts already typed in it kept.
//
// The arrow keys spin like the buttons. Long runs of spins use them: a click on a spin button starts
// auto-repeat when its mouse up comes more than 300 ms after the mouse down, as it can on a busy machine.
import { describe, expect, it, vi } from 'vitest';
import { press, recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { formatDate, loadDateEditors, TODAY } from './date-editor.js';

await loadDateEditors({ today: TODAY });

const KEYS = { u: '{ArrowUp}', d: '{ArrowDown}' };

/**
 * Spins the editor, which has focus: for each [caret, spins] of `steps`, puts the caret at `caret`
 * and spins up for each "u" and down for each "d" of `spins`, with the arrow keys, or with the spin
 * buttons when `buttons` is set.
 */
async function spin(editor, steps, { buttons = false } = {}) {
    for (const [caret, spins] of steps) {
        editor.setCaret(caret);
        for (const direction of spins) {
            if (buttons) {
                await (direction === 'u' ? editor.spinUp() : editor.spinDown());
            } else {
                await press(KEYS[direction]);
            }
        }
    }
}

describe('igDateEditor spin with focus', () => {
    it.each([
        // field, caret, value after two spins up, text after
        ['hours', 0, new Date(2017, 3, 13, 0, 1, 20), '00:01:20'],
        ['minutes', 3, new Date(2017, 3, 12, 22, 3, 20), '22:03:20'],
        ['seconds', 6, new Date(2017, 3, 12, 22, 1, 22), '22:01:22'],
    ])('spins the %s at the caret with the spin buttons', async (_, caret, value, text) => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'HH:mm:ss', value: new Date(2017, 3, 12, 22, 1, 20) });
        await editor.focus();

        await spin(editor, [[caret, 'uu']], { buttons: true });
        expect(editor.selection()).toEqual({ start: caret, end: caret });
        await editor.blur();

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(text);
    });

    it('spins the hours into the next day, keeping the milliseconds', async () => {
        const editor = createEditor('igDateEditor', {
            value: new Date(2015, 11, 30, 23, 58, 58, 999),
            buttonType: 'clear,spin',
            selectionOnFocus: 'browserDefault',
            dateInputFormat: 'dateTime',
        });
        await editor.focus();

        await spin(editor, [[12, 'uu']], { buttons: true });
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2015, 11, 31, 1, 58, 58, 999));
        expect(editor.displayValue()).toBe('12/31/2015 1:58 AM');
    });

    // #955: a spinDelta past the hours of a day gave hours that do not exist.
    it.each([
        // format, caret in the hours, spins, text after spinning up, spinDelta, value
        ['dateTime', 12, 2, '12/31/2015 03:58 AM', 2, new Date(2015, 11, 30, 23, 58, 58, 999)],
        ['hh:mm tt', 2, 2, '09:00 PM', 10, new Date(2016, 1, 1, 1, 0)],
        ['dd H:mm', 4, 3, '02 14:00', 5, new Date(2016, 1, 1, 23, 0)],
        ['dd hh:mm tt', 5, 5, '03 12:00 AM', 5, new Date(2016, 1, 1, 23, 0)],
        // Without a day or AM and PM in the format, only the hours are shown.
        ['hh:mm', 2, 5, '04:00', 15, new Date(2016, 1, 1, 1, 0)],
    ])('in the format %s, spins the hours at caret %i up %i times by spinDelta to %s, and back', async (dateInputFormat, caret, spins, text, spinDelta, value) => {
        const editor = createEditor('igDateEditor', { dateInputFormat, value, spinDelta, buttonType: 'spin' });
        const hoursOnly = !/d|t/.test(dateInputFormat);
        const spun = new Date(value.getTime());
        spun.setHours(spun.getHours() + spins * spinDelta);
        await editor.focus();
        const before = editor.text();

        editor.setCaret(caret);
        for (let i = 0; i < spins; i++) {
            editor.call('spinUp');
        }
        expect(editor.text()).toBe(text);
        await press('{Enter}');
        if (hoursOnly) {
            expect(editor.value().getHours()).toBe(spun.getHours());
        } else {
            expect(editor.value()).toEqual(spun);
        }

        editor.setCaret(caret);
        for (let i = 0; i < spins; i++) {
            editor.call('spinDown');
        }
        expect(editor.text()).toBe(before);
        await editor.blur();
        if (hoursOnly) {
            expect(editor.value().getHours()).toBe(value.getHours());
        } else {
            expect(editor.value()).toEqual(value);
        }
    });

    // #342: spinning 00:00 down showed a negative time.
    it('spins 00:00 down to 11:59 in a 12-hour format', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'hh:mm', value: new Date(), buttonType: 'spin', width: 100 });
        await editor.focus();
        await editor.type('0000');
        expect(editor.text()).toBe('00:00');

        await editor.spinDown();

        expect(editor.text()).toBe('11:59');
    });

    // Bug 209538: spinning each field with focus gave wrong dates.
    const format = 'yyyy/MM/dd HH:mm:ss:fff';
    it.each([
        // limitSpinToCurrentField, value, spins at each caret, value after
        [false, new Date(2015, 10, 11, 23, 5, 10), [[18, 'uud'], [15, 'ddu'], [12, 'uud'], [9, 'uud'], [6, 'uuudd'], [0, 'uuudd']], new Date(2016, 11, 13, 0, 4, 11)],
        [false, new Date(2015, 10, 30, 23, 59, 59), [[18, 'u'], [15, 'u'], [12, 'u'], [9, 'u'], [6, 'u'], [0, 'u']], new Date(2017, 0, 2, 1, 1, 0)],
        [false, new Date(2015, 0, 1, 0, 1, 1), [[18, 'd'], [15, 'd'], [12, 'd'], [9, 'd'], [6, 'd'], [0, 'd']], new Date(2013, 10, 30, 23, 0, 0)],
        [true, new Date(2015, 10, 30, 23, 59, 59), [[18, 'u'], [15, 'u'], [12, 'u'], [9, 'u'], [6, 'u'], [0, 'u']], new Date(2016, 11, 30, 23, 59, 59)],
        [true, new Date(2015, 0, 1, 0, 0, 0), [[18, 'd'], [15, 'd'], [12, 'd'], [9, 'd'], [6, 'd'], [0, 'd']], new Date(2014, 0, 1, 0, 0, 0)],
    ])('with limitSpinToCurrentField %s, spins each field of a date at the caret (row %#)', async (limitSpinToCurrentField, value, steps, after) => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', limitSpinToCurrentField, dateInputFormat: format, dateDisplayFormat: format, value });
        await editor.focus();

        await spin(editor, steps, { buttons: steps.every(([, spins]) => spins.length === 1) });
        await editor.blur();

        expect(editor.value()).toEqual(after);
        expect(editor.displayValue()).toBe(formatDate(after, format));
    });

    it('spins the milliseconds at the caret, and keeps them at 0 with limitSpinToCurrentField set at runtime', async () => {
        const value = new Date(2015, 10, 11, 23, 5, 10);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: format, dateDisplayFormat: format, value });
        const spinAndBlur = async (spins) => {
            await editor.focus();
            await spin(editor, [[21, spins]], { buttons: true });
            await editor.blur();
        };

        await spinAndBlur('u');
        expect(editor.value()).toEqual(new Date(2015, 10, 11, 23, 5, 10, 1));
        expect(editor.displayValue()).toBe('2015/11/11 23:05:10:001');

        await spinAndBlur('d');
        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe('2015/11/11 23:05:10:000');

        editor.option('limitSpinToCurrentField', true);
        await spinAndBlur('d');
        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe('2015/11/11 23:05:10:000');
    });

    it('spins the field at the caret with the arrow keys', async () => {
        const value = new Date(2015, 2, 1);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'dateTime', dateDisplayFormat: 'dateTime', value });

        await editor.focus();
        await spin(editor, [[0, 'u']]);
        expect(editor.text()).toBe('04/01/2015 12:00 AM');
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2015, 3, 1));

        await editor.focus();
        await spin(editor, [[0, 'd']]);
        await editor.blur();
        expect(editor.value()).toEqual(value);
    });

    // Bug 215523: canceling keydown did not stop the arrow keys from spinning.
    it('does not spin for an arrow key whose keydown event is canceled', async () => {
        const editor = createEditor('igDateEditor', {
            allowNullValue: true,
            dateInputFormat: 'HH:mm',
            tabIndex: 1,
            keydown: (event) => !(event.keyCode === 38 || event.keyCode === 40),
        });
        await editor.focus();

        await press('{ArrowDown}');

        expect(editor.text()).toBe('__:__');
    });

    // #701: the spin buttons fire textChanged, the methods do not.
    it.each([
        // field, caret, text after a spin up by 2
        ['month', 0, '03/10/2017 17:18:56:001'],
        ['day', 3, '01/12/2017 17:18:56:001'],
        ['year', 8, '01/10/2019 17:18:56:001'],
        ['hours', 12, '01/10/2017 19:18:56:001'],
        ['minutes', 15, '01/10/2017 17:20:56:001'],
        ['seconds', 18, '01/10/2017 17:18:58:001'],
        ['milliseconds', 21, '01/10/2017 17:18:56:003'],
    ])('spins the %s at the caret by spinDelta, firing textChanged only for the spin buttons', async (_, caret, text) => {
        const editor = createEditor('igDateEditor', {
            spinDelta: 2,
            value: new Date(Date.UTC(2017, 0, 10, 15, 18, 56, 1)),
            displayTimeOffset: 120,
            buttonType: 'spin',
            dateInputFormat: 'MM/dd/yyyy HH:mm:ss:fff',
        });
        await editor.focus();
        const before = editor.text();
        expect(before).toBe('01/10/2017 17:18:56:001');
        const fired = recordEvents(editor.element, ['igdateeditorvaluechanged', 'igdateeditortextchanged']);
        const events = () => fired.splice(0).map((event) => event.type);

        await spin(editor, [[caret, 'u']], { buttons: true });
        expect(editor.text()).toBe(text);
        expect(events()).toEqual(['igdateeditortextchanged']);

        await spin(editor, [[caret, 'd']], { buttons: true });
        expect(editor.text()).toBe(before);
        expect(events()).toEqual(['igdateeditortextchanged']);

        editor.setCaret(caret);
        editor.call('spinUp');
        expect(editor.text()).toBe(text);
        editor.setCaret(caret);
        editor.call('spinDown');
        expect(editor.text()).toBe(before);
        expect(events()).toEqual([]);
    });
});

describe('igDateEditor spin with focus and a spinDelta object', () => {
    const spinDelta = { year: 4, month: 3, day: 10, hours: 12, minutes: 15, seconds: 10, milliseconds: 100 };
    const carets = [0, 3, 6, 12, 15, 18, 21];

    it.each([
        // spinDelta, value after a spin up of each field
        [spinDelta, new Date(Date.UTC(2021, 3, 21, 13, 16, 11, 101))],
        // The periods spinDelta leaves out spin by 1.
        [{ minutes: 15 }, new Date(Date.UTC(2018, 1, 12, 2, 16, 2, 2))],
    ])('with spinDelta %j, spins each field by its delta, and back', async (delta, spun) => {
        const value = new Date(Date.UTC(2017, 0, 11, 1, 1, 1, 1));
        const editor = createEditor('igDateEditor', { spinDelta: delta, value, displayTimeOffset: 120, buttonType: 'spin', dateInputFormat: 'MM/dd/yyyy HH:mm:ss:fff' });

        await editor.focus();
        await spin(editor, carets.map((caret) => [caret, 'u']), { buttons: true });
        await editor.blur();
        expect(editor.value()).toEqual(spun);

        await editor.focus();
        await spin(editor, carets.map((caret) => [caret, 'd']), { buttons: true });
        await editor.blur();
        expect(editor.value()).toEqual(value);
    });

    // #1141 and #1304: spinning the minutes or the hours of a 12-hour format changed the date wrongly.
    it.each([
        ['spins 12 hours across noon', 'dateTime', new Date(2017, 11, 8), [
            [12, 'u', '12/08/2017 12:00 PM'],
            [12, 'd', '12/08/2017 12:00 AM'],
        ]],
        ['spins 15 minutes and 12 hours across midnight', 'dateTime', new Date(2017, 11, 8, 1), [
            [15, 'd', '12/08/2017 12:45 AM'],
            [15, 'dddd', '12/07/2017 11:45 PM'],
            [15, 'd', '12/07/2017 11:30 PM'],
            [15, 'uu', '12/08/2017 12:00 AM'],
            [15, 'uuuu', '12/08/2017 01:00 AM'],
            [12, 'd', '12/07/2017 01:00 PM'],
            [12, 'd', '12/07/2017 01:00 AM'],
            [12, 'uu', '12/08/2017 01:00 AM'],
        ]],
        ['spins 24 hours to the next and the previous day', 'MM/dd/yyyy HH:mm:ss:fff', new Date(2017, 11, 8, 1), [
            [12, 'd', '12/07/2017 01:00:00:000'],
            [12, 'u', '12/08/2017 01:00:00:000'],
            [12, 'u', '12/09/2017 01:00:00:000'],
            [12, 'd', '12/08/2017 01:00:00:000'],
        ]],
    ])('%s', async (_, dateInputFormat, value, steps) => {
        const hours = dateInputFormat === 'dateTime' ? 12 : 24;
        const editor = createEditor('igDateEditor', { value, dataMode: 'date', dateInputFormat, spinDelta: { ...spinDelta, hours }, buttonType: 'spin' });
        await editor.focus();

        const texts = [];
        for (const [caret, spins] of steps) {
            await spin(editor, [[caret, spins]]);
            texts.push(editor.text());
        }

        expect(texts).toEqual(steps.map(([, , text]) => text));
    });

    // #1304: spinning the minutes of 12:45 PM up by 15 went to the next day.
    it('spins the minutes of a time after noon into 1 PM, and the hours of 1 PM by 12 into the next day', async () => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 11, 8, 12, 45), dataMode: 'date', dateInputFormat: 'dateTime', buttonType: 'spin', spinDelta });

        await editor.focus();
        await spin(editor, [[15, 'u']], { buttons: true });
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2017, 11, 8, 13, 0));
        expect(editor.displayValue()).toBe('12/8/2017 1:00 PM');

        await editor.focus();
        await spin(editor, [[12, 'u']], { buttons: true });
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2017, 11, 9, 1, 0));
        expect(editor.displayValue()).toBe('12/9/2017 1:00 AM');
    });

    it.each([
        // format, spinDelta, text after a spin up, text after a spin down
        ['fff', { milliseconds: 100 }, '101', '001'],
        ['ss', { seconds: 30 }, '31', '01'],
        ['mm', { minutes: 15 }, '16', '01'],
        ['dd', { day: 7 }, '18', '11'],
        ['MM', { month: 3 }, '04', '01'],
        ['yy', { year: 4 }, '21', '17'],
        ['yyyy', { year: 4 }, '2021', '2017'],
    ])('in the format %s, spins its only field by %j', async (dateInputFormat, delta, up, down) => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', value: new Date(2017, 0, 11, 1, 1, 1, 1), dateInputFormat, spinDelta: delta });
        await editor.focus();

        await spin(editor, [[0, 'u']], { buttons: true });
        expect(editor.text()).toBe(up);

        await spin(editor, [[0, 'd']], { buttons: true });
        expect(editor.text()).toBe(down);
    });
});

describe('igDateEditor spin with focus when it is empty', () => {
    it('fills the field with today at midnight on the first spin', async () => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: 'dateTime', dateDisplayFormat: 'dateTime' });
        await editor.focus();

        await spin(editor, [[3, 'u']], { buttons: true });
        expect(editor.text()).toBe('04/12/2017 12:00 AM');
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2017, 3, 12));
    });

    it.each([
        // format, caret, text after a spin up, text after a spin down
        ['HH:mm:ss:fff', 10, '00:00:00:000', '23:59:59:999'],
        ['HH:mm:ss:ff', 10, '00:00:00:00', '23:59:59:99'],
        ['HH:mm:ss:f', 10, '00:00:00:0', '23:59:59:9'],
        ['HH:mm:ss', 7, '00:00:00', '23:59:59'],
        ['HH:mm', 4, '00:00', '23:59'],
        ['HH', 0, '00', '23'],
        ['tt', 0, 'AM', 'PM'],
    ])('in the format %s, spins to midnight first and then down from it', async (dateInputFormat, caret, up, down) => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat });
        await editor.focus();

        await spin(editor, [[caret, 'u']], { buttons: true });
        expect(editor.text()).toBe(up);

        await spin(editor, [[caret, 'd']], { buttons: true });
        expect(editor.text()).toBe(down);
    });

    // The fields a format leaves out come from today, also for the limits of the day and the month.
    it.each([
        // format, today, text after the first spin down, text after the second
        ['fff', TODAY, '000', '999'],
        ['ss', TODAY, '00', '59'],
        ['mm', TODAY, '00', '59'],
        ['HH', TODAY, '00', '23'],
        ['dd', TODAY, '12', '11'],
        ['MM', TODAY, '04', '03'],
        ['yy', TODAY, '17', '16'],
        ['yyyy', TODAY, '2017', '2016'],
        // The day before the 1st of March of a leap year, and the month before January.
        ['dd', new Date(2016, 2, 1, 12), '01', '29'],
        ['MM', new Date(2017, 0, 12, 12), '01', '12'],
    ])('in the format %s, spins down to today and then down from it (row %#)', async (dateInputFormat, today, first, second) => {
        vi.setSystemTime(today);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat });
        await editor.focus();

        await spin(editor, [[0, 'd']], { buttons: true });
        expect(editor.text()).toBe(first);

        await spin(editor, [[0, 'd']], { buttons: true });
        expect(editor.text()).toBe(second);
    });

    // Bugs 215134 and 216293: spinning a field typed into an empty editor gave a wrong date.
    it.each([
        // selection and text inserted, caret and spin, text after (TODAY is 12 April 2017)
        [[3, 4, '2'], [3, 'u'], '04/03/2017'],
        [[0, 2, '10'], [0, 'd'], '09/12/2017'],
        [[7, 8, '7'], [7, 'u'], '04/12/0008'],
        [[7, 10, '100'], [7, 'd'], '04/12/0099'],
    ])('spins a field after %j was inserted into the empty field, taking the rest from today', async ([start, end, text], [caret, spins], after) => {
        const editor = createEditor('igDateEditor');
        await editor.focus();

        editor.call('select', start, end);
        editor.call('insert', text);
        editor.call('select', caret, caret + 1);
        await press(KEYS[spins]);

        expect(editor.text()).toBe(after);
    });

    it('keeps a typed date when it spins AM and PM after the clear button emptied it', async () => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 11, 8, 12, 45), dataMode: 'date', dateInputFormat: 'dateTime', buttonType: 'clear, spin' });
        await editor.focus();
        await editor.clear();
        expect(editor.text()).toBe('__/__/____ __:__ __');

        await editor.type('020220121220');
        await press('{ArrowRight}');
        expect(editor.text()).toBe('02/02/2012 12:20 __');
        editor.setCaret(17, 18);
        await press('{ArrowDown}');
        expect(editor.text()).toBe('02/02/2012 12:20 AM');
        await press('{Enter}');

        expect(editor.value()).toEqual(new Date(2012, 1, 2, 0, 20));
        expect(editor.displayValue()).toBe('2/2/2012 12:20 AM');
    });
});
