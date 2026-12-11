// igDateEditor: spinning without focus, with the spin buttons and the spinUp and spinDown methods. It
// spins the day by spinDelta (its day, when spinDelta is an object), or the smallest field of the
// format when the format has no day; limitSpinToCurrentField keeps the other fields as they are. The
// spin buttons fire valueChanged and textChanged, the methods do not. Spinning milliseconds past a
// second is here with and without focus.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { addDays, formatDate, loadDateEditors, TODAY } from './date-editor.js';

await loadDateEditors({ today: TODAY });

/** A new Date `ms` milliseconds after `date`. */
const later = (date, ms) => new Date(date.getTime() + ms);

describe('igDateEditor spin without focus', () => {
    it.each([
        ['HH:mm:ss:f', '23:05:10:2', 200],
        ['HH:mm:ss:ff', '23:05:10:02', 20],
        ['HH:mm:ss:fff', '23:05:10:002', 2],
    ])('in the format %s, spins up the milliseconds by the step of the format to %s', async (format, text, ms) => {
        const value = new Date(2015, 10, 11, 23, 5, 10);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat: format, dateDisplayFormat: format, value });

        await editor.spinUp();
        await editor.spinUp();

        expect(editor.value()).toEqual(later(value, ms));
        expect(editor.displayValue()).toBe(text);
        expect(editor.focused()).toBe(false);
    });

    it.each([
        // format, button, value after, display text after
        ['MM HH:mm:ss', 'up', new Date(2015, 10, 11, 23, 5, 11), '11 23:05:11'],
        ['yyyy MM HH:mm', 'up', new Date(2015, 10, 11, 23, 6, 10), '2015 11 23:06'],
        ['yyyy MM HH', 'down', new Date(2015, 10, 11, 22, 5, 10), '2015 11 22'],
        ['yyyy MM', 'down', new Date(2015, 9, 11, 23, 5, 10), '2015 10'],
        ['yyyy', 'up', new Date(2016, 10, 11, 23, 5, 10), '2016'],
    ])('in the format %s, without a day, spins the smallest field %s', async (dateInputFormat, button, value, text) => {
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat, value: new Date(2015, 10, 11, 23, 5, 10) });

        await (button === 'up' ? editor.spinUp() : editor.spinDown());

        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(text);
    });

    // #701: spinDelta was not always used, and the methods fired events.
    it('spins the day by spinDelta, firing valueChanged and textChanged only for the spin buttons', async () => {
        const value = new Date(Date.UTC(2017, 0, 10, 15, 18, 56, 1));
        const format = 'MM/dd/yyyy HH:mm:ss:fff';
        const editor = createEditor('igDateEditor', { spinDelta: 2, value, displayTimeOffset: 120, buttonType: 'spin', dateInputFormat: format });
        const fired = recordEvents(editor.element, ['igdateeditorvaluechanged', 'igdateeditortextchanged']);
        const shown = (date) => formatDate(date, format, { offset: 120 });
        const events = () => fired.splice(0).map((event) => event.type);

        await editor.spinUp();
        expect(editor.value()).toEqual(addDays(value, 2));
        expect(editor.displayValue()).toBe(shown(addDays(value, 2)));
        expect(events()).toEqual(['igdateeditorvaluechanged', 'igdateeditortextchanged']);

        await editor.spinDown();
        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(shown(value));
        expect(events()).toEqual(['igdateeditorvaluechanged', 'igdateeditortextchanged']);

        editor.call('spinUp');
        expect(editor.value()).toEqual(addDays(value, 2));
        expect(editor.displayValue()).toBe(shown(addDays(value, 2)));
        editor.call('spinDown');
        expect(editor.value()).toEqual(value);
        expect(editor.displayValue()).toBe(shown(value));
        expect(events()).toEqual([]);

        editor.call('spinUp', 0);
        editor.call('spinDown', 0);
        expect(editor.value()).toEqual(value);
        expect(events()).toEqual([]);
    });

    it('takes today when it is empty, and spins from there by spinDelta', async () => {
        const editor = createEditor('igDateEditor', { spinDelta: 2, buttonType: 'spin', dateInputFormat: 'MM/dd/yyyy' });

        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2017, 3, 12));

        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2017, 3, 14));
    });

    // #978: spinDelta as an object of deltas for each field.
    it('spins the day by the day of a spinDelta object, also after spinDelta is set at runtime', async () => {
        const value = new Date(Date.UTC(2017, 0, 11, 1, 1, 1, 1));
        const editor = createEditor('igDateEditor', {
            spinDelta: { year: 4, month: 3, day: 10, hours: 12, minutes: 15, seconds: 10, milliseconds: 100 },
            value,
            displayTimeOffset: 120,
            buttonType: 'spin',
            dateInputFormat: 'MM/dd/yyyy HH:mm:ss:fff',
        });
        const spins = async () => {
            const days = [];
            for (const button of ['spinUp', 'spinDown', 'spinDown', 'spinUp']) {
                await editor[button]();
                days.push(editor.value());
            }
            return days;
        };

        expect(await spins()).toEqual([addDays(value, 10), value, addDays(value, -10), value]);

        editor.option('spinDelta', { day: 3 });

        expect(await spins()).toEqual([addDays(value, 3), value, addDays(value, -3), value]);
    });

    it.each([
        // format, spinDelta, value after a spin up
        ['fff', { milliseconds: 100 }, new Date(2017, 0, 11, 1, 1, 1, 101)],
        ['ss', { seconds: 30 }, new Date(2017, 0, 11, 1, 1, 31, 1)],
        ['mm', { minutes: 15 }, new Date(2017, 0, 11, 1, 16, 1, 1)],
        ['dd', { day: 7 }, new Date(2017, 0, 18, 1, 1, 1, 1)],
        ['MM', { month: 3 }, new Date(2017, 3, 11, 1, 1, 1, 1)],
        ['yy', { year: 4 }, new Date(2021, 0, 11, 1, 1, 1, 1)],
        ['yyyy', { year: 4 }, new Date(2021, 0, 11, 1, 1, 1, 1)],
    ])('in the format %s, spins its only field by %j', async (dateInputFormat, spinDelta, spun) => {
        const value = new Date(2017, 0, 11, 1, 1, 1, 1);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', value, dateInputFormat, spinDelta });

        await editor.spinUp();
        expect(editor.value()).toEqual(spun);

        await editor.spinDown();
        expect(editor.value()).toEqual(value);
    });
});

describe('igDateEditor spinning milliseconds past a second, without and with focus', () => {
    // The step is 100 ms for f, 10 ms for ff and 1 ms for fff. Without limitSpinToCurrentField the
    // spin carries over into the seconds; with it, the milliseconds stop at their first and last value.
    const second = new Date(2015, 10, 11, 23, 5, 11);
    it.each([
        // format, value (the last step of the milliseconds before 23:05:11, or 23:05:11), limitSpinToCurrentField,
        // first spin, text after it, text after a spin back
        ['HH:mm:ss:f', 'the last step', false, 'up', '23:05:11:0', '23:05:10:9'],
        ['HH:mm:ss:ff', 'the last step', false, 'up', '23:05:11:00', '23:05:10:99'],
        ['HH:mm:ss:fff', 'the last step', false, 'up', '23:05:11:000', '23:05:10:999'],
        ['HH:mm:ss:f', 'the last step', true, 'up', '23:05:10:9', '23:05:10:8'],
        ['HH:mm:ss:ff', 'the last step', true, 'up', '23:05:10:99', '23:05:10:98'],
        ['HH:mm:ss:fff', 'the last step', true, 'up', '23:05:10:999', '23:05:10:998'],
        ['HH:mm:ss:f', 'a whole second', false, 'down', '23:05:10:9', '23:05:11:0'],
        ['HH:mm:ss:ff', 'a whole second', false, 'down', '23:05:10:99', '23:05:11:00'],
        ['HH:mm:ss:fff', 'a whole second', false, 'down', '23:05:10:999', '23:05:11:000'],
        ['HH:mm:ss:f', 'a whole second', true, 'down', '23:05:11:0', '23:05:11:1'],
        ['HH:mm:ss:ff', 'a whole second', true, 'down', '23:05:11:00', '23:05:11:01'],
        ['HH:mm:ss:fff', 'a whole second', true, 'down', '23:05:11:000', '23:05:11:001'],
    ])('in the format %s from %s, with limitSpinToCurrentField %s, spins %s to %s and back to %s', async (dateInputFormat, from, limitSpinToCurrentField, first, text, back) => {
        const size = { 1: 100, 2: 10, 3: 1 }[dateInputFormat.split(':')[3].length];
        const value = from === 'a whole second' ? second : later(second, -size);
        const editor = createEditor('igDateEditor', { buttonType: 'spin', dateInputFormat, value, limitSpinToCurrentField });
        const step = size * (first === 'up' ? 1 : -1);
        const [spin, spinBack] = first === 'up' ? [editor.spinUp, editor.spinDown] : [editor.spinDown, editor.spinUp];

        await spin();
        const spun = limitSpinToCurrentField ? value : later(value, step);
        expect(editor.value()).toEqual(spun);
        expect(editor.displayValue()).toBe(text);

        await spinBack();
        expect(editor.value()).toEqual(later(spun, -step));
        expect(editor.displayValue()).toBe(back);

        if (limitSpinToCurrentField) {
            await spin();
            expect(editor.value()).toEqual(value);
            expect(editor.displayValue()).toBe(text);
        }

        // With focus, the spin buttons spin the milliseconds at the caret the same way.
        await editor.focus();
        editor.setCaret(10);
        await spin();
        expect(editor.text()).toBe(text);
        editor.setCaret(10);
        await spinBack();
        expect(editor.text()).toBe(back);
    });
});
