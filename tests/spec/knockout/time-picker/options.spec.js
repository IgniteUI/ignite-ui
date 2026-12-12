// The igTimePicker binding on a plain property of the view model, the igEditorDisable binding on a
// time picker, and the update modes: the binding supports only "onChange".
import { afterEach, describe, expect, it } from 'vitest';
import { click, press } from '#harness';
import { bindView, boundPicker, cleanViews, loadKnockoutTimePicker } from './time-picker.js';

const { $, ko } = await loadKnockoutTimePicker();

afterEach(cleanViews);

describe('igTimePicker Knockout binding: a plain property', () => {
    it('writes the time the user types into the property, and keeps its time when the page changes the property', async () => {
        const model = { nonObservable: new Date(2010, 0, 1, 13, 45) };
        const { picker: $picker } = bindView(model, `<input data-ref="picker"
            data-bind="igTimePicker: { value: nonObservable, isLimitedToListValues: false, width: '160px' }">`);
        const picker = boundPicker($picker);

        await picker.focus();
        await press('{Control>}a{/Control}');
        await picker.type('08:12 AM');
        await picker.blur();

        expect(model.nonObservable).toEqual(new Date(2010, 0, 1, 8, 12));

        model.nonObservable = new Date(2120, 0, 12, 20, 33);

        expect(picker.value()).toEqual(new Date(2010, 0, 1, 8, 12));
    });
});

describe('igEditorDisable binding on igTimePicker', () => {
    it('disables and enables the time picker as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { picker: $picker, toggle } = bindView(model, `
            <input data-ref="picker" data-bind="igTimePicker: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const picker = boundPicker($picker);
        const disabledClass = $.ui.igTimePicker.prototype.css.disabled;
        const expectDisabled = (disabled) => {
            expect(picker.option('disabled'), 'the disabled option').toBe(disabled);
            expect(picker.field()[0].disabled, 'the field').toBe(disabled);
            expect(picker.container().hasClass(disabledClass), 'the container').toBe(disabled);
        };
        expectDisabled(false);

        await click(toggle);

        expect(model.isDisabled()).toBe(true);
        expectDisabled(true);

        await click(toggle);
        expectDisabled(false);
        await click(toggle);
        expectDisabled(true);
        await click(toggle);

        expect(model.isDisabled()).toBe(false);
        expectDisabled(false);
    });
});

describe('igTimePicker Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onChange' },
        { updateMode: 'onchange' },
    ])('writes the time into the observable when the field loses the focus with updateMode "$updateMode"', async ({ updateMode }) => {
        const model = { timeValue: ko.observable(new Date(2010, 0, 1, 13, 45)), updateMode };
        const { picker: $picker } = bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue, updateMode: updateMode }">');
        const picker = boundPicker($picker);

        await picker.focus();
        await press('{Control>}a{/Control}');
        await picker.type('08:12 AM');

        expect(model.timeValue()).toEqual(new Date(2010, 0, 1, 13, 45));

        await picker.blur();

        expect(model.timeValue()).toEqual(new Date(2010, 0, 1, 8, 12));
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { timeValue: ko.observable(null) };

        expect(() => bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue, updateMode: \'none\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });

    it('throws the locale error for updateMode "immediate", which it does not support', () => {
        const model = { timeValue: ko.observable(null) };

        expect(() => bindView(model, '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue, updateMode: \'immediate\' }">'))
            .toThrow($.ig.Editor.locale.updateModeNotSupported);
    });
});
