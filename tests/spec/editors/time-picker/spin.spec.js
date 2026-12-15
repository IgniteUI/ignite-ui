// igTimePicker: spinning the time with the spin buttons, the spinUp and spinDown methods and the
// arrow keys: without focus by spinDelta's minutes, with focus the hours or the minutes at the caret,
// and limitSpinToCurrentField.
//
// The arrow keys spin like the buttons. Long runs of spins use them: a click on a spin button starts
// auto-repeat when its mouse up comes more than 300 ms after the mouse down, as it can on a busy machine.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { addMinutes, formatTime, midnight } from './time-picker.js';

await loadEditors();

/** Calls the method `name` `count` times and returns the text of the field after each call. */
function callEach(editor, name, count) {
    const shown = [];
    for (let i = 0; i < count; i++) {
        editor.call(name);
        shown.push(editor.text());
    }
    return shown;
}

/** Presses `key` `count` times and returns the text of the field after each press. */
async function pressEach(editor, key, count) {
    const shown = [];
    for (let i = 0; i < count; i++) {
        await press(key);
        shown.push(editor.text());
    }
    return shown;
}

/** Clicks the spin button `count` times and returns the text of the field after each click. */
async function clickEach(editor, spin, count) {
    const shown = [];
    for (let i = 0; i < count; i++) {
        await spin();
        shown.push(editor.text());
    }
    return shown;
}

describe('igTimePicker spin without focus', () => {
    it('spins an empty value up from midnight today by half an hour, around the clock and back to the day before', () => {
        const editor = createEditor('igTimePicker', { timeInputFormat: 'hh:mm tt', timeDisplayFormat: 'hh:mm tt', buttonType: 'spin' }, { tag: 'div' });
        expect(editor.option('spinDelta')).toMatchObject({ hours: 1, minutes: 30 });
        expect(editor.text()).toBe('');

        // The first spin of an empty value gives midnight, each further one adds (or takes) the 30
        // minutes of spinDelta: 48 spins up go round the day, 48 spins down back to the day before.
        const up = [midnight()];
        while (up.length < 48) {
            up.push(addMinutes(up.at(-1), 30));
        }
        const down = [addMinutes(up.at(-1), -30)];
        while (down.length < 48) {
            down.push(addMinutes(down.at(-1), -30));
        }
        const texts = (times) => times.map((time) => formatTime(time, 'hh:mm tt'));

        expect(callEach(editor, 'spinUp', 48)).toEqual(texts(up));
        expect(editor.value()).toEqual(up.at(-1));
        expect(callEach(editor, 'spinDown', 48)).toEqual(texts(down));
        expect(editor.value()).toEqual(down.at(-1));
    });

    it('takes midnight today when its spin button is clicked with an empty value', async () => {
        const editor = createEditor('igTimePicker', { timeInputFormat: 'hh:mm tt', buttonType: 'spin' }, { tag: 'div' });

        await editor.spinUp();

        expect(editor.text()).toBe('12:00 AM');
        expect(editor.value()).toEqual(midnight());
    });
});

describe('igTimePicker spin with focus', () => {
    it('spins the hours or the minutes at the caret, with the spin buttons and the arrow keys', async () => {
        // A day with no daylight saving change, so the times are the same in every time zone.
        const value = new Date(2018, 7, 2, 23, 30);
        const editor = createEditor('igTimePicker', { value, timeInputFormat: 'hh:mm tt', timeDisplayFormat: 'hh:mm tt', buttonType: 'spin' }, { tag: 'div' });
        await editor.focus();

        editor.setCaret(1);
        await editor.spinDown();
        expect(editor.text()).toBe('10:30 PM');
        await editor.spinUp();
        expect(editor.text()).toBe('11:30 PM');
        expect(editor.selection()).toEqual({ start: 1, end: 1 });

        editor.setCaret(5);
        await press('{ArrowUp}');
        expect(editor.text()).toBe('12:00 AM');
        // Past midnight, the value is on the next day.
        await editor.blur();
        expect(editor.value()).toEqual(new Date(2018, 7, 3, 0, 0));

        await editor.focus();
        editor.setCaret(5);
        await press('{ArrowDown}');
        expect(editor.text()).toBe('11:30 PM');
        await editor.blur();
        expect(editor.value()).toEqual(value);
    });

    it.each([
        {
            spinDelta: { hours: 2, minutes: 0 }, start: [16, 30], shown: '16:30 PM', edit: '04:30 PM',
            hours: ['06:30 PM', '08:30 PM', '10:30 PM'], minutes: ['04:30 PM', '04:30 PM'],
        },
        {
            spinDelta: { hours: 8, minutes: 1 }, start: [10, 58], shown: '10:58 AM', edit: '10:58 AM',
            hours: ['06:58 PM', '02:58 AM', '10:58 AM'], minutes: ['10:59 AM', '11:00 AM', '11:01 AM'],
        },
        {
            spinDelta: { hours: 4, minutes: 10 }, start: [9, 0], shown: '09:00 AM', edit: '09:00 AM',
            hours: ['01:00 PM', '05:00 PM', '09:00 PM'],
            minutes: ['09:10 AM', '09:20 AM', '09:30 AM', '09:40 AM', '09:50 AM', '10:00 AM'],
        },
    ])('spins the hours by $spinDelta.hours and the minutes by $spinDelta.minutes with spinDelta set at runtime', async ({ spinDelta, start, shown, edit, hours, minutes }) => {
        // A day with no daylight saving change, so the times are the same in every time zone.
        const value = new Date(2018, 7, 2, ...start);
        const editor = createEditor('igTimePicker', { value, timeInputFormat: 'hh:mm tt', timeDisplayFormat: 'HH:mm tt', buttonType: 'spin' }, { tag: 'div' });
        editor.option('spinDelta', spinDelta);
        expect(editor.text()).toBe(shown);
        await editor.focus();
        expect(editor.text()).toBe(edit);

        // Spinning down goes back the way spinning up came.
        const back = (steps) => [...steps.slice(0, -1).reverse(), edit];
        editor.setCaret(1);
        expect(await clickEach(editor, editor.spinUp, hours.length)).toEqual(hours);
        expect(await clickEach(editor, editor.spinDown, hours.length)).toEqual(back(hours));

        editor.setCaret(5);
        expect(await pressEach(editor, '{ArrowUp}', minutes.length)).toEqual(minutes);
        expect(await pressEach(editor, '{ArrowDown}', minutes.length)).toEqual(back(minutes));

        await editor.blur();
        expect(editor.value()).toEqual(value);
    });

    it('with limitSpinToCurrentField, stops the hours and the minutes at the ends of their range instead of going on', async () => {
        // A day with no daylight saving change, so the times are the same in every time zone.
        const editor = createEditor('igTimePicker', {
            value: new Date(2018, 7, 2, 23, 30),
            spinDelta: { hours: 1, minutes: 15 },
            limitSpinToCurrentField: true,
            timeInputFormat: 'HH:mm',
            timeDisplayFormat: 'HH:mm',
            buttonType: 'spin',
        }, { tag: 'div' });
        await editor.focus();

        editor.setCaret(1);
        await editor.spinUp();
        expect(editor.text()).toBe('23:30');
        expect((await pressEach(editor, '{ArrowDown}', 24)).at(-1)).toBe('00:30');

        editor.setCaret(5);
        await editor.spinUp();
        expect(editor.text()).toBe('00:45');
        await editor.spinUp();
        expect(editor.text()).toBe('00:45');
        expect(await pressEach(editor, '{ArrowDown}', 2)).toEqual(['00:30', '00:15']);

        await editor.blur();
        // The day did not change.
        expect(editor.value()).toEqual(new Date(2018, 7, 2, 0, 15));
    });

    it('with limitSpinToCurrentField, keeps the minutes when a spin down would go into the previous hour', async () => {
        const editor = createEditor('igTimePicker', {
            value: new Date(2018, 7, 2, 10, 10),
            spinDelta: { hours: 1, minutes: 15 },
            limitSpinToCurrentField: true,
            timeInputFormat: 'HH:mm',
            timeDisplayFormat: 'HH:mm',
            buttonType: 'spin',
        }, { tag: 'div' });
        await editor.focus();
        editor.setCaret(5);

        await press('{ArrowDown}');
        expect(editor.text()).toBe('10:10');
        await editor.spinDown();
        expect(editor.text()).toBe('10:10');

        await editor.blur();
        expect(editor.value()).toEqual(new Date(2018, 7, 2, 10, 10));
    });
});
