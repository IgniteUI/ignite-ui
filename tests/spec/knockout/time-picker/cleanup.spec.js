// The igTimePicker Knockout binding when Knockout cleans the picker's node (`ko.cleanNode`, which
// Knockout runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the
// picker is destroyed: no subscription to the view model's observable and no handler may outlive the
// picker, or the view model keeps the removed picker in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { today } from '../../editors/time-picker/time-picker.js';
import { bindView, boundPicker, cleanViews, handlersOn, loadKnockoutTimePicker } from './time-picker.js';

const { ko } = await loadKnockoutTimePicker();

afterEach(cleanViews);

const HTML = '<input data-ref="picker" data-bind="igTimePicker: { value: timeValue }">';

describe('igTimePicker Knockout binding cleanup', () => {
    it('destroys the time picker and leaves no subscription and no handler when Knockout cleans its node', async () => {
        const model = { timeValue: ko.observable(today('10:00')) };
        const { picker, root } = bindView(model, HTML);
        await boundPicker(picker).openDropDown();
        await boundPicker(picker).chooseItem(2);
        expect(model.timeValue.getSubscriptionsCount()).toBe(1);
        expect(handlersOn(picker[0])).toContain('igtimepickervaluechanged');

        ko.cleanNode(root[0]);

        expect(picker.igTimePicker('instance')).toBeUndefined();
        expect(model.timeValue.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(picker[0])).toEqual([]);
    });

    // Known bug KO-TIMEPICKER-DESTROY-LEAK, #2466 (tests/README.md): nothing disposes the binding when
    // the picker is destroyed, so its subscription to the observable and its valueChanged handler stay.
    it('leaves no subscription and no handler when the time picker is destroyed', () => {
        const model = { timeValue: ko.observable(today('10:00')) };
        const { picker } = bindView(model, HTML, { clean: false });

        picker.igTimePicker('destroy');

        expect(model.timeValue.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(picker[0])).toEqual([]);
    });

    // Known bug KO-TIMEPICKER-DESTROY-LEAK, #2466 (tests/README.md): the binding outlives the destroyed
    // picker and calls a method of it when the observable changes, which throws.
    it('does not call the destroyed time picker when the observable changes', () => {
        const model = { timeValue: ko.observable(today('10:00')) };
        const { picker } = bindView(model, HTML, { clean: false });
        picker.igTimePicker('destroy');

        expect(() => model.timeValue(today('11:00'))).not.toThrow();
    });

    // Known bug KO-TIMEPICKER-DESTROY-LEAK, #2466 (tests/README.md): the binding's dispose callback
    // destroys the picker again, which throws.
    it('lets Knockout clean the node of a time picker that was destroyed', () => {
        const model = { timeValue: ko.observable(today('10:00')) };
        const { picker, root } = bindView(model, HTML, { clean: false });
        picker.igTimePicker('destroy');

        expect(() => ko.cleanNode(root[0])).not.toThrow();
    });
});
