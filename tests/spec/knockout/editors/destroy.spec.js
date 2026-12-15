// The Knockout bindings of all nine editors (src/js/extensions/infragistics.ui.editors.knockout-extensions.js)
// when the editor is destroyed (#2466): the binding lets go of the view model's observable and its handlers
// go with the editor, and nothing the view model or Knockout does afterwards reaches the destroyed editor,
// while a value the editor's own destroy commits still reaches the view model. The specs of each editor's
// binding are in the folders next to this one; this one runs the code the nine bindings share, with each
// handler a binding binds.
import { afterEach, describe, expect, it } from 'vitest';
import { fixture, uniqueId } from '#harness';
import { editorOf, loadEditors, outside } from '../../editors/editors.js';

const $ = await loadEditors({ modules: ['extensions/infragistics.ui.editors.knockout-extensions'] });
const { ko } = window;

const roots = [];

afterEach(() => {
    while (roots.length) {
        ko.cleanNode(roots.pop());
    }
});

const IMMEDIATE = ", updateMode: 'immediate'";

// The binding, the name of its value, a value, another value, further binding options, and the
// handlers the binding binds with these options.
const BINDINGS = [
    ['igTextEditor', 'value', () => 'a', () => 'b', '', ['igtexteditorvaluechanged']],
    ['igTextEditor', 'value', () => 'a', () => 'b', `${IMMEDIATE}, listItems: ['a', 'b']`,
        ['igtexteditortextchanged', 'igtexteditordropdownitemselecting']],
    ['igNumericEditor', 'value', () => 1, () => 2, '', ['ignumericeditorvaluechanged']],
    ['igNumericEditor', 'value', () => 1, () => 2, IMMEDIATE, ['ignumericeditortextchanged']],
    ['igCurrencyEditor', 'value', () => 1, () => 2, '', ['igcurrencyeditorvaluechanged']],
    ['igCurrencyEditor', 'value', () => 1, () => 2, IMMEDIATE, ['igcurrencyeditortextchanged']],
    ['igPercentEditor', 'value', () => 0.1, () => 0.2, '', ['igpercenteditorvaluechanged']],
    ['igPercentEditor', 'value', () => 0.1, () => 0.2, IMMEDIATE, ['igpercenteditortextchanged']],
    ['igMaskEditor', 'value', () => 'a', () => 'b', '', ['igmaskeditorvaluechanged']],
    ['igDateEditor', 'value', () => new Date(2020, 1, 1), () => new Date(2021, 1, 1), '', ['igdateeditorvaluechanged']],
    ['igDatePicker', 'value', () => new Date(2020, 1, 1), () => new Date(2021, 1, 1), '', ['igdatepickervaluechanged']],
    ['igTimePicker', 'value', () => new Date(2020, 1, 1, 10), () => new Date(2021, 1, 1, 11), '', ['igtimepickervaluechanged']],
    ['igCheckboxEditor', 'checked', () => false, () => true, '', ['igcheckboxeditorvaluechanged']],
].map(([widget, key, value, other, options, handlers]) => ({ widget, key, value, other, options, handlers, label: `${widget}${options}` }));

/** An <input> in a new <div> in the fixture, bound with `widget: { key: value…options }` to a new observable. */
function bindEditor({ widget, key, value, options }) {
    const model = { value: ko.observable(value()) };
    const $root = $(`<div><input data-bind="${widget}: { ${key}: value${options} }"></div>`).appendTo(fixture());
    const $input = $root.find('input');
    roots.push($root[0]);
    ko.applyBindings(model, $root[0]);
    return { model, $root, $input };
}

/** The types of the jQuery handlers on `element` but jQuery's own (namespace false, jQuery 3.4 and later). */
function handlersOn(element) {
    return Object.values($._data(element, 'events') ?? {}).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => handler.type);
}

describe('the editors\' Knockout bindings when the editor is destroyed', () => {
    it.each(BINDINGS)('$label lets go of the observable and its handlers, and nothing reaches the destroyed editor', (binding) => {
        const { model, $root, $input } = bindEditor(binding);
        expect(model.value.getSubscriptionsCount(), 'before destroy').toBe(1);
        expect(handlersOn($input[0]), 'before destroy').toEqual(expect.arrayContaining(binding.handlers));

        $input[binding.widget]('destroy');

        expect(model.value.getSubscriptionsCount(), 'after destroy').toBe(0);
        expect(handlersOn($input[0]), 'after destroy').toEqual([]);
        expect(() => model.value(binding.other())).not.toThrow();
        expect(() => ko.cleanNode($root[0])).not.toThrow();
    });

    // The binding lets go only after the editor's own destroy, which can still commit what the user typed:
    // igDatePicker does when its calendar is open and the field has lost focus.
    it('igDatePicker still writes into the observable the value its destroy commits when Knockout removes it', async () => {
        const model = { value: ko.observable(new Date(2020, 1, 1)) };
        const $root = $(`<div><input id="${uniqueId('picker')}" data-bind="igDatePicker: { value: value }"></div>`).appendTo(fixture());
        const $input = $root.find('input');
        roots.push($root[0]);
        ko.applyBindings(model, $root[0]);
        const picker = editorOf($input, 'igDatePicker');
        await picker.focus();
        picker.setCaret(0, picker.text().length);
        await picker.type('03042021');
        $input.igDatePicker('showDropDown');
        await expect.poll(() => $('#ui-datepicker-div').is(':visible')).toBe(true);
        // Focus leaves the field as it does when the user clicks into the calendar; a click outside would
        // close the calendar, which commits the value.
        outside()[0].focus();
        expect(model.value()).toEqual(new Date(2020, 1, 1));

        ko.cleanNode($root[0]);

        expect(model.value()).toEqual(new Date(2021, 2, 4));
    });
});
