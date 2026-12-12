// The igTimePicker Knockout binding and the value of an observable: time pickers declared with
// `data-bind` on an <input>, a <div> and a <span> show its time, and the view model, the other pickers
// and Knockout's own bindings of the same observable follow the time the user types or picks in any
// of them; what the view model sets (a Date, a string, nothing) shows in the pickers.
//
// Every expected time is built in the page (today at a time, or a date in local time): the tests run
// in UTC on CI and in local time elsewhere.
import { afterEach, describe, expect, it } from 'vitest';
import { click, press } from '#harness';
import { clickOutside } from '../../editors/editors.js';
import { formatTime, today } from '../../editors/time-picker/time-picker.js';
import { atTime, bindView, boundPicker, cleanViews, loadKnockoutTimePicker } from './time-picker.js';

const { ko } = await loadKnockoutTimePicker();

afterEach(cleanViews);

const TAGS = ['input', 'div', 'span'];

/** Today at 20:32:16, local time. */
function initialTime() {
    const time = today('20:32');
    time.setSeconds(16);
    return time;
}

/**
 * A view model with the observable `timeValue` and `setTime`, which sets it to 10 November 2010
 * 10:10:10, bound to a time picker on each of an <input>, a <div> and a <span>, an <input> with
 * Knockout's `value` binding, a <span> with its `text` binding and a button with its `click` binding.
 */
function bindSharedTime() {
    const model = {
        timeValue: ko.observable(initialTime()),
        setTime: () => model.timeValue(new Date(2010, 10, 10, 10, 10, 10)),
    };
    const binding = "igTimePicker: { value: timeValue, isLimitedToListValues: false, width: '160px' }";
    const view = bindView(model, `
        <input data-ref="input" data-bind="${binding}">
        <div data-ref="div" data-bind="${binding}"></div>
        <span data-ref="span" data-bind="${binding}"></span>
        <input data-ref="koValue" data-bind="value: timeValue">
        <span data-ref="koText" data-bind="text: timeValue"></span>
        <button data-ref="reset" type="button" data-bind="click: setTime">reset</button>`);
    const pickers = TAGS.map((tag) => boundPicker(view[tag]));
    return { model, view, pickers };
}

/** Expects the three pickers to hold and show `time`, and Knockout's `value` and `text` bindings to show it. */
function expectAllToHold({ view, pickers }, time, message) {
    pickers.forEach((picker, index) => {
        expect(picker.value(), `${message}: the picker on <${TAGS[index]}>`).toEqual(time);
        expect(picker.displayValue(), `${message}: the text of the picker on <${TAGS[index]}>`).toBe(formatTime(time, 'h:mm tt'));
    });
    expect(view.koValue.val(), `${message}: the value binding`).toBe(String(time));
    expect(view.koText.text(), `${message}: the text binding`).toBe(String(time));
}

/** Types `text` over the text of the picker's field and leaves the field. */
async function typeTime(picker, text) {
    await picker.focus();
    await press('{Control>}a{/Control}');
    await picker.type(text);
    await picker.blur();
}

describe('igTimePicker Knockout binding: value', () => {
    it('registers the igTimePicker and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igTimePicker).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates a time picker declared with data-bind on a <%s>, with the time of the observable', (tag) => {
        const model = { timeValue: ko.observable(initialTime()) };

        const { picker: $picker } = bindView(model, `<${tag} data-ref="picker" data-bind="igTimePicker: { value: timeValue }"></${tag}>`);

        const picker = boundPicker($picker);
        expect($picker.igTimePicker('instance')).toBeDefined();
        expect(picker.value()).toEqual(initialTime());
        expect(picker.displayValue()).toBe(formatTime(initialTime(), 'h:mm tt'));
    });

    it('writes the time the user types into the observable, which the other pickers and Knockout bindings of it show', async () => {
        const bound = bindSharedTime();
        expectAllToHold(bound, initialTime(), 'initially');

        let expected = initialTime();
        for (const [index, text, hours, minutes] of [[0, '04:15 PM', 16, 15], [1, '03:22 AM', 3, 22], [2, '06:36 PM', 18, 36]]) {
            await typeTime(bound.pickers[index], text);

            // The picker sets the typed time on the day of its value, with its seconds.
            expected = atTime(expected, hours, minutes);
            expect(bound.model.timeValue(), `after typing into the picker on <${TAGS[index]}>`).toEqual(expected);
            expectAllToHold(bound, expected, `after typing into the picker on <${TAGS[index]}>`);
        }
    });

    it('shows the time the view model sets', async () => {
        const bound = bindSharedTime();

        await click(bound.view.reset);

        expectAllToHold(bound, new Date(2010, 10, 10, 10, 10, 10), 'after the click binding set it');
    });

    it('takes the time the user enters into an input with Knockout\'s value binding', async () => {
        const bound = bindSharedTime();
        const time = today('09:05');

        await click(bound.view.koValue);
        await press(`{Control>}a{/Control}${String(time)}`);
        await clickOutside();

        bound.pickers.forEach((picker, index) => {
            expect(picker.value(), `the picker on <${TAGS[index]}>`).toEqual(time);
        });
        expect(bound.view.koText.text()).toBe(String(time));
    });

    it('writes the time of the drop-down item the user picks into the observable', async () => {
        const model = { timeValue: ko.observable(today('10:00')) };
        const { picker: $picker } = bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue }">');
        const picker = boundPicker($picker);

        await picker.openDropDown();
        await picker.chooseItem(7);

        // The items are every 30 minutes from midnight: the eighth is 03:30.
        expect(model.timeValue()).toEqual(today('03:30'));
        expect(picker.value()).toEqual(today('03:30'));
    });

    it('shows a time the view model sets as an ISO string without an offset, in local time', () => {
        const model = { timeValue: ko.observable(today('09:00')) };
        const { picker: $picker } = bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue }">');

        model.timeValue('2018-08-16T17:46:40');

        expect(boundPicker($picker).value()).toEqual(new Date(2018, 7, 16, 17, 46, 40));
    });

    // Known bug KO-TIMEPICKER-STRING-VALUE, #2478 (tests/README.md): the binding takes a string as
    // `new Date(value)`, which is an invalid date for these strings, and the picker keeps its old time.
    it.each([
        { label: 'in its time input format', value: () => '10:30 AM', expected: () => today('10:30') },
        { label: 'in the JSON date format', value: () => `/Date(${Date.UTC(2018, 7, 16, 17, 46, 40)})/`, expected: () => new Date(Date.UTC(2018, 7, 16, 17, 46, 40)) },
    ])('shows a time the view model sets as a string $label', ({ value, expected }) => {
        const model = { timeValue: ko.observable(today('09:00')) };
        const { picker: $picker } = bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue }">');

        model.timeValue(value());

        expect(boundPicker($picker).value()).toEqual(expected());
    });

    /** Sets the observable of a picker bound to today at 09:00 to `value`, and expects the picker to be empty. */
    function expectClearedBy(value) {
        const model = { timeValue: ko.observable(today('09:00')) };
        const { picker: $picker } = bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue }">');
        const picker = boundPicker($picker);

        model.timeValue(value);

        expect(picker.value()).toBe('');
        expect(picker.displayValue()).toBe('');
        expect(picker.hiddenInput().val()).toBe('');
    }

    it.each([
        { label: 'null', value: null },
        { label: 'an empty string', value: '' },
    ])('clears the picker when the view model sets $label', ({ value }) => {
        expectClearedBy(value);
    });

    // Known bug KO-TIMEPICKER-UNDEFINED-VALUE, #2479 (tests/README.md): the binding calls value(undefined)
    // on the picker, which is the getter, so the picker keeps its time.
    it('clears the picker when the view model sets undefined', () => {
        expectClearedBy(undefined);
    });

    it('stays empty when the view model sets an invalid date, NaN, undefined or null', () => {
        const model = { invalidTime: ko.observable('') };
        const { picker: $picker } = bindView(model, "<input data-ref=\"picker\" data-bind=\"igTimePicker: { value: invalidTime, width: '160px' }\">");
        const picker = boundPicker($picker);

        for (const [label, value] of [['an invalid date', 'Invalid value'], ['NaN', NaN], ['undefined', undefined], ['null', null]]) {
            model.invalidTime(value);

            expect(picker.value(), label).toBe('');
            expect(picker.displayValue(), label).toBe('');
        }
    });
});
