// igDateEditor: minValue and maxValue. A value past a limit, given at creation, by the value method or
// typed, is set to that limit with a warning; the spin button towards a limit is disabled while the
// value is at it; and the limits can be set at runtime, as dates or as text.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors, MESSAGES } from './date-editor.js';

await loadDateEditors();

/** Whether a spin button is disabled: it looks disabled and takes no clicks. */
function disabled(button) {
    return button.attr('disabled') === 'disabled' && button.hasClass('ui-state-disabled');
}

describe('igDateEditor minValue and maxValue', () => {
    it('takes limits set at runtime, as dates or as text, and moves its value into them', () => {
        const editor = createEditor('igDateEditor', { value: '10/10/2010', dateDisplayFormat: 'dateTime' });

        editor.option('minValue', '01/10/2010');
        expect(editor.option('minValue')).toEqual(new Date(2010, 0, 10));
        expect(editor.value()).toEqual(new Date(2010, 9, 10));

        editor.option('minValue', new Date(2011, 0, 10));
        expect(editor.value()).toEqual(new Date(2011, 0, 10));
        expect(editor.text()).toBe('1/10/2011 12:00 AM');
        expect(editor.message()).toBe(MESSAGES.minExceeded('1/10/2011 12:00 AM'));

        editor.value(new Date(2014, 9, 10));
        editor.option('maxValue', '01/12/2015');
        expect(editor.option('maxValue')).toEqual(new Date(2015, 0, 12));
        expect(editor.value()).toEqual(new Date(2014, 9, 10));

        editor.option('maxValue', new Date(2014, 0, 12));
        expect(editor.value()).toEqual(new Date(2014, 0, 12));
        expect(editor.text()).toBe('1/12/2014 12:00 AM');
        expect(editor.message()).toBe(MESSAGES.maxExceeded('1/12/2014 12:00 AM'));

        editor.option('minValue', null);
        editor.option('maxValue', null);
        expect(editor.option('minValue')).toBeNull();
        expect(editor.option('maxValue')).toBeNull();
        editor.value(new Date(2020, 0, 1));
        expect(editor.value()).toEqual(new Date(2020, 0, 1));
    });

    // #731: a value past maxValue was not set to maxValue.
    it('sets a value past a limit that the value method gives it to the limit, with a warning', () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'yyyy/MM/dd', minValue: new Date(2015, 6, 1), maxValue: '2020/12/31' });

        editor.value('2021/12/31');
        expect(editor.value()).toEqual(new Date(2020, 11, 31));
        expect(editor.message()).toBe(MESSAGES.maxExceeded('2020/12/31'));

        // #207198: a valid value hides the warning.
        editor.value('2016/12/31');
        expect(editor.value()).toEqual(new Date(2016, 11, 31));
        expect(editor.displayValue()).toBe('2016/12/31');
        expect(editor.message()).toBeNull();

        editor.value('2015/05/01');
        expect(editor.value()).toEqual(new Date(2015, 6, 1));
        expect(editor.message()).toBe(MESSAGES.minExceeded('2015/07/01'));
    });

    // #664: the spin buttons went past the limits.
    it.each([
        ['dates', { maxValue: new Date(2016, 11, 5), minValue: new Date(2016, 11, 1) }, (month, day) => new Date(2016, month, day)],
        ['text', { dateInputFormat: 'MM/dd/yyyy', maxValue: '12/05/2016', minValue: '12/01/2016' }, (month, day) => `${month + 1}/${day}/2016`],
    ])('with the limits as %s, sets typed dates past them to them and disables the spin button towards a limit it is at', async (_, limits, date) => {
        const editor = createEditor('igDateEditor', { ...limits, buttonType: 'spin' });
        const up = editor.spinUpButton();
        const down = editor.spinDownButton();
        const typeDate = async (text) => {
            await editor.focus();
            await editor.type(text);
            await editor.blur();
        };

        await typeDate('12122016');
        expect(editor.value()).toEqual(new Date(2016, 11, 5));
        expect(disabled(up)).toBe(true);
        expect(disabled(down)).toBe(false);
        // A disabled button takes no clicks: the editor does not even try to spin.
        const fired = recordEvents(editor.element, ['igdateeditorvaluechanging', 'igdateeditortextchanged']);
        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2016, 11, 5));
        expect(fired.map((event) => event.type)).toEqual([]);
        fired.stop();

        await editor.spinDown();
        expect(editor.value()).toEqual(new Date(2016, 11, 4));
        expect(disabled(up)).toBe(false);

        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2016, 11, 5));
        expect(disabled(up)).toBe(true);

        await typeDate('11112016');
        expect(editor.value()).toEqual(new Date(2016, 11, 1));
        expect(disabled(up)).toBe(false);
        expect(disabled(down)).toBe(true);
        const firedDown = recordEvents(editor.element, ['igdateeditorvaluechanging', 'igdateeditortextchanged']);
        await editor.spinDown();
        expect(editor.value()).toEqual(new Date(2016, 11, 1));
        expect(firedDown.map((event) => event.type)).toEqual([]);
        firedDown.stop();

        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2016, 11, 2));
        expect(disabled(down)).toBe(false);

        await editor.spinDown();
        expect(editor.value()).toEqual(new Date(2016, 11, 1));
        expect(disabled(down)).toBe(true);

        // Spinning to a limit disables the button towards it.
        await typeDate('12042016');
        await editor.spinUp();
        expect(editor.value()).toEqual(new Date(2016, 11, 5));
        expect(disabled(up)).toBe(true);

        await typeDate('12022016');
        await editor.spinDown();
        expect(editor.value()).toEqual(new Date(2016, 11, 1));
        expect(disabled(up)).toBe(false);
        expect(disabled(down)).toBe(true);

        // So does a value past a limit, given by the value method.
        editor.value(date(11, 12));
        expect(editor.value()).toEqual(new Date(2016, 11, 5));
        expect(disabled(up)).toBe(true);

        editor.value(date(10, 11));
        expect(editor.value()).toEqual(new Date(2016, 11, 1));
        expect(disabled(up)).toBe(false);
        expect(disabled(down)).toBe(true);
    });

    const dates = { maxValue: new Date(2016, 11, 5), minValue: new Date(2016, 11, 1) };
    const texts = { dateInputFormat: 'MM/dd/yyyy', maxValue: '12/05/2016', minValue: '12/01/2016' };
    it.each([
        // value it is created with, limits, value it takes, warning, the button disabled, value after a spin of the other one
        ['at maxValue', dates, new Date(2016, 11, 5), new Date(2016, 11, 5), null, 'up', new Date(2016, 11, 4)],
        ['at minValue', dates, new Date(2016, 11, 1), new Date(2016, 11, 1), null, 'down', new Date(2016, 11, 2)],
        ['past maxValue', dates, new Date(2016, 11, 10), new Date(2016, 11, 5), MESSAGES.maxExceeded('12/5/2016'), 'up', new Date(2016, 11, 4)],
        ['past minValue', dates, new Date(2016, 10, 30), new Date(2016, 11, 1), MESSAGES.minExceeded('12/1/2016'), 'down', new Date(2016, 11, 2)],
        ['at maxValue, with the limits as text', texts, '12/05/2016', new Date(2016, 11, 5), null, 'up', new Date(2016, 11, 4)],
        ['at minValue, with the limits as text', texts, '12/01/2016', new Date(2016, 11, 1), null, 'down', new Date(2016, 11, 2)],
    ])('created with a value %s, disables the spin button towards it until the other one spins', async (_, limits, value, taken, message, button, spun) => {
        const editor = createEditor('igDateEditor', { ...limits, value, buttonType: 'spin' });
        const [stopped, other, spin] = button === 'up'
            ? [editor.spinUpButton(), editor.spinDownButton(), editor.spinDown]
            : [editor.spinDownButton(), editor.spinUpButton(), editor.spinUp];

        expect(editor.value()).toEqual(taken);
        expect(editor.message()).toBe(message);
        expect(disabled(stopped)).toBe(true);
        expect(disabled(other)).toBe(false);

        await spin();

        expect(editor.value()).toEqual(spun);
        expect(disabled(stopped)).toBe(false);
        // A spin hides the warning.
        await expect.poll(() => editor.message()).toBeNull();
    });
});
