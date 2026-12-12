// The Knockout bindings of all nine editors (src/js/extensions/infragistics.ui.editors.knockout-extensions.js)
// when the editor is destroyed, through its API or by jQuery's remove: the binding lets go of the view
// model's observable and its handlers go with the editor, and nothing the view model or Knockout does
// afterwards reaches the destroyed editor. The specs of each editor's binding are in the folders next
// to this one; this one checks the code all nine bindings share.
import { afterEach, describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { loadEditors } from '../../editors/editors.js';

const $ = await loadEditors({ modules: ['extensions/infragistics.ui.editors.knockout-extensions'] });
const { ko } = window;

const roots = [];

afterEach(() => {
    while (roots.length) {
        ko.cleanNode(roots.pop());
    }
});

// The binding, the name of its value, a value, another value, and further binding options.
const BINDINGS = [
    ['igTextEditor', 'value', () => 'a', () => 'b', ''],
    ['igTextEditor', 'value', () => 'a', () => 'b', ", updateMode: 'immediate'"],
    ['igNumericEditor', 'value', () => 1, () => 2, ''],
    ['igNumericEditor', 'value', () => 1, () => 2, ", updateMode: 'immediate'"],
    ['igCurrencyEditor', 'value', () => 1, () => 2, ", updateMode: 'immediate'"],
    ['igPercentEditor', 'value', () => 0.1, () => 0.2, ", updateMode: 'immediate'"],
    ['igMaskEditor', 'value', () => 'a', () => 'b', ''],
    ['igDateEditor', 'value', () => new Date(2020, 1, 1), () => new Date(2021, 1, 1), ''],
    ['igDatePicker', 'value', () => new Date(2020, 1, 1), () => new Date(2021, 1, 1), ''],
    ['igTimePicker', 'value', () => new Date(2020, 1, 1, 10), () => new Date(2021, 1, 1, 11), ''],
    ['igCheckboxEditor', 'checked', () => false, () => true, ''],
].map(([widget, key, value, other, options]) => ({ widget, key, value, other, options, label: `${widget}${options}` }));

/** An <input> in a new <div> in the fixture, bound with `widget: { key: value…options }` to a new observable. */
function bindEditor({ widget, key, value, options }) {
    const model = { value: ko.observable(value()) };
    const $root = $(`<div><input data-bind="${widget}: { ${key}: value${options} }"></div>`).appendTo(fixture());
    const $input = $root.find('input');
    roots.push($root[0]);
    ko.applyBindings(model, $root[0]);
    return { model, $root, $input };
}

/** The jQuery handlers on `element` but jQuery's own (namespace false, jQuery 3.4 and later). */
function handlersOn(element) {
    return Object.values($._data(element, 'events') ?? {}).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => handler.type);
}

describe('the editors\' Knockout bindings when the editor is destroyed', () => {
    // #2466: until it was fixed, the binding kept its subscription and its handlers, a change of the
    // observable called the destroyed editor, and Knockout's cleanup destroyed it again; both threw.
    it.each(BINDINGS)('$label lets go of the observable and its handlers, and nothing reaches the destroyed editor', (binding) => {
        const { model, $root, $input } = bindEditor(binding);
        expect(model.value.getSubscriptionsCount(), 'before destroy').toBe(1);

        $input[binding.widget]('destroy');

        expect(model.value.getSubscriptionsCount(), 'after destroy').toBe(0);
        expect(handlersOn($input[0])).toEqual([]);
        expect(() => model.value(binding.other())).not.toThrow();
        expect(() => ko.cleanNode($root[0])).not.toThrow();
    });

    it.each(BINDINGS)('$label lets go of the observable when the page removes the editor with jQuery', (binding) => {
        const { model, $root } = bindEditor(binding);

        $root.remove();

        expect(model.value.getSubscriptionsCount()).toBe(0);
    });
});
