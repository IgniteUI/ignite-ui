// igDateEditor: the options it refuses, when it is created and at runtime, and the drop-down methods
// it inherits but does not support.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors, MESSAGES } from './date-editor.js';

const $ = await loadDateEditors();

/**
 * Creates an igDateEditor with `options` on a new input of its own in the fixture (not with
 * createEditor: the harness would destroy the half-created editor) and returns the input.
 */
function create(options) {
    return $('<input>').appendTo(fixture()).igDateEditor(options);
}

describe('igDateEditor options it refuses when it is created', () => {
    it.each([100, -1])('refuses centuryThreshold %i', (centuryThreshold) => {
        expect(() => create({ centuryThreshold, value: '01/09/50', dateDisplayFormat: 'dd/MM/yyyy' }))
            .toThrow(MESSAGES.centuryThreshold);
    });

    it.each(['minValue', 'maxValue'])('refuses a %s that is not a date', (option) => {
        expect(() => create({ [option]: 'wrong value' })).toThrow(MESSAGES.invalidDate);
    });

    it.each([1860, 841, -721])('refuses displayTimeOffset %i, outside -720 to 840', (displayTimeOffset) => {
        expect(() => create({ value: new Date(Date.UTC(2016, 9, 30, 13, 25, 56)), displayTimeOffset, enableUTCDates: true }))
            .toThrow(MESSAGES.offsetRange);
    });

    it.each([840, -720])('takes displayTimeOffset %i', (displayTimeOffset) => {
        const editor = createEditor('igDateEditor', { displayTimeOffset });

        expect(editor.option('displayTimeOffset')).toBe(displayTimeOffset);
    });

    it.each([
        ['two', MESSAGES.spinDeltaType],
        [-5, MESSAGES.spinDeltaNegative],
    ])('refuses spinDelta %j', (spinDelta, message) => {
        expect(() => create({ spinDelta, buttonType: 'spin' })).toThrow(message);
    });

    it('takes the whole part of a fractional spinDelta', () => {
        const editor = createEditor('igDateEditor', { spinDelta: 5.765, buttonType: 'spin' });

        expect(editor.option('spinDelta')).toBe(5);
    });

    // A spinDelta object's limits: year 10, month 12, day 28, hours 12 (24 with a 24-hour format in
    // dateInputFormat; the default format has no hours), minutes and seconds 60, milliseconds 1000.
    it.each([
        [{ year: -5 }, MESSAGES.spinDeltaPeriodRange('year', 10)],
        [{ month: 'two' }, MESSAGES.spinDeltaPeriodType('month', 12)],
        [{ day: 31 }, MESSAGES.spinDeltaPeriodRange('day', 28)],
        [{ hours: "five o'clock" }, MESSAGES.spinDeltaPeriodType('hours', 12)],
        [{ minutes: 61 }, MESSAGES.spinDeltaPeriodRange('minutes', 60)],
        [{ seconds: null }, MESSAGES.spinDeltaPeriodType('seconds', 60)],
        [{ milliseconds: -100 }, MESSAGES.spinDeltaPeriodRange('milliseconds', 1000)],
    ])('refuses the spinDelta object %j', (spinDelta, message) => {
        expect(() => create({ spinDelta, buttonType: 'spin' })).toThrow(message);
    });

    it('takes 1 for the periods a spinDelta object leaves out', () => {
        const editor = createEditor('igDateEditor', { spinDelta: { minutes: 15 }, buttonType: 'spin' });

        expect(editor.option('spinDelta')).toEqual({ year: 1, month: 1, day: 1, hours: 1, minutes: 15, seconds: 1, milliseconds: 1 });
    });
});

describe('igDateEditor options it refuses at runtime', () => {
    it('refuses a new dateInputFormat and keeps its format', () => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 3, 13, 10, 12, 43) });

        expect(() => editor.option('dateInputFormat', 'timeLong')).toThrow(MESSAGES.runtimeOption('dateInputFormat'));

        expect(editor.option('dateInputFormat')).toBeNull();
        expect(editor.displayValue()).toBe('4/13/2017');
    });

    it('refuses a spinDelta object with a period out of its range and keeps its spinDelta', () => {
        const spinDelta = { year: 4, month: 3, day: 10, hours: 12, minutes: 15, seconds: 10, milliseconds: 100 };
        const editor = createEditor('igDateEditor', { spinDelta, buttonType: 'spin', dateInputFormat: 'MM/dd/yyyy HH:mm:ss:fff' });

        expect(() => editor.option('spinDelta', { day: -3 })).toThrow(MESSAGES.spinDeltaPeriodRange('day', 28));

        expect(editor.option('spinDelta')).toEqual(spinDelta);
    });
});

describe('igDateEditor drop-down methods', () => {
    it.each([
        ['dropDownButton', MESSAGES.noSuchMethodUseCalendar],
        ['dropDownContainer', MESSAGES.noSuchMethodUseCalendar],
        ['dropDownVisible', MESSAGES.noSuchMethodUseCalendar],
        ['findListItemIndex', MESSAGES.noSuchMethod],
        ['getSelectedListItem', MESSAGES.noSuchMethod],
        ['selectedListIndex', MESSAGES.noSuchMethod],
    ])('does not support %s', (method, message) => {
        const editor = createEditor('igDateEditor');

        expect(() => editor.call(method)).toThrow(message);
    });
});
