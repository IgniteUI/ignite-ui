// igDateEditor bound with Knockout, as the Knockout specs of the date editors use it: loading the
// editors' extension with the date editors' helpers, the view the old pages of the igDateEditor and
// igDatePicker bindings shared, and typing a date. Binding a view (`bindView`), cleaning it up
// (`cleanViews`), the editors' page object (`boundEditor`) and typing into an input with Knockout's
// value binding (`enterIntoInput`) come from the numeric editor's Knockout helper
// (../numeric-editor/numeric-editor.js); the specs import them from there. igDatePicker is an
// igDateEditor with a calendar and its binding is a copy of the igDateEditor binding, so every function
// here that names an editor takes the widget, igDateEditor by default, and the specs of the igDatePicker
// binding can import this file.
//
// The igDateEditor binding creates the editor from its options and writes the editor's value, a Date,
// into the view model (into the observable, or into the plain property its `data-bind` names) when the
// value changes: when the field loses the focus. It supports only that updateMode ("onchange", in any
// case); "immediate" and any other text throw, after the editor is created. When the observable
// changes, it gives the editor null, undefined and "" as they are, "/Date(ticks)/" as the Date of those
// ticks, and anything else, a Date too, as text that the Date constructor reads: a Date's text,
// `toString()`, has no milliseconds. When that is not a date, it calls `value(undefined)`, which is the
// editor's getter, so the editor keeps its date.
//
// The tests run in UTC on CI and in local time elsewhere, so the dates a test expects are built in the
// page, as local dates (`new Date(2012, 11, 12)`) or instants (`new Date(ticks)`), and the texts from
// them (`formatDate` of the date editor specs, tests/spec/editors/date-editor/date-editor.js).
import { expect } from 'vitest';
import { loadDateEditors } from '../../editors/date-editor/date-editor.js';
import { KNOCKOUT_EDITORS_MODULE, TAGS, bindView, boundEditor } from '../numeric-editor/numeric-editor.js';

/**
 * Loads the editors, Knockout and the extension, as `loadDateEditors` does (`request` is what it
 * takes: `today`, `regional`). Returns the page's jQuery and Knockout.
 */
export async function loadKnockoutDateEditors(request = {}) {
    const $ = await loadDateEditors({ ...request, modules: [KNOCKOUT_EDITORS_MODULE, ...(request.modules ?? [])] });
    return { $, ko: window.ko };
}

/**
 * The view the old pages of the date editors' bindings shared: a view model with the observable
 * `dateValue` (set to `value`) bound to an editor `widget` on each of an <input>, a <div> and a <span>
 * (`value: dateValue, width: '160px'` and `options`), to an <input> with Knockout's `value` binding,
 * a <div> and a <span> with its `text` binding, and a button with Knockout's `click` binding for each
 * entry of `buttons`, a name and a function that returns the value its click sets the observable to.
 * `options` is a string (", updateMode: 'onchange'") for all three editors, or an object with a string
 * per tag (`{ input: ", updateMode: 'onchange'" }`).
 *
 * Returns `model`, `view` (the elements: `input`, `div`, `span`, `koValue`, `koDiv`, `koSpan` and a
 * button by each name of `buttons`) and `editors`, the page objects of the three editors in the order
 * of `TAGS`.
 *
 *   const bound = bindSharedDate({ value: new Date(2012, 11, 12), buttons: { setNow: () => new Date() } });
 *   await click(bound.view.setNow);
 */
export function bindSharedDate({ widget = 'igDateEditor', value, buttons = {}, options = '' }) {
    const { ko } = window;
    const model = { dateValue: ko.observable(value) };
    Object.entries(buttons).forEach(([name, make]) => {
        model[name] = () => model.dateValue(make());
    });
    const optionsOf = (tag) => (typeof options === 'string' ? options : options[tag] ?? '');
    const binding = (tag) => `${widget}: { value: dateValue, width: '160px'${optionsOf(tag)} }`;
    const view = bindView(model, `
        <input data-ref="input" data-bind="${binding('input')}">
        <div data-ref="div" data-bind="${binding('div')}"></div>
        <span data-ref="span" data-bind="${binding('span')}"></span>
        <input data-ref="koValue" data-bind="value: dateValue">
        <div data-ref="koDiv" data-bind="text: dateValue"></div>
        <span data-ref="koSpan" data-bind="text: dateValue"></span>
        ${Object.keys(buttons).map((name) => `<button data-ref="${name}" type="button" data-bind="click: ${name}">${name}</button>`).join('')}`);
    const editors = TAGS.map((tag) => boundEditor(view[tag], widget));
    return { model, view, editors };
}

/**
 * Expects the three editors of the shared view (`bindSharedDate`) to hold `date`, and Knockout's
 * `value` and `text` bindings of the observable to show it (as `String(date)`, the date's
 * `toString()`). With `text`, expects the three editors' fields to show that text too.
 *
 * With `toTheSecond`, the editors' dates are compared to the second, as their `toString()`: the binding
 * gives the editors a Date the view model sets as its text, which has no milliseconds (Noticed, not
 * logged, in the pull request of the igDateEditor binding's port). Use it for a date with milliseconds
 * that the view model set.
 */
export function expectAllToHold({ view, editors }, date, message, { text, toTheSecond = false } = {}) {
    editors.forEach((editor, index) => {
        const where = `${message}: the editor on <${TAGS[index]}>`;
        if (toTheSecond) {
            expect(editor.value(), where).toBeInstanceOf(Date);
            expect(String(editor.value()), where).toBe(String(date));
        } else {
            expect(editor.value(), where).toEqual(date);
        }
        if (text !== undefined) {
            expect(editor.text(), `${message}: the field of the editor on <${TAGS[index]}>`).toBe(text);
        }
    });
    expect(view.koValue.val(), `${message}: the value binding`).toBe(String(date));
    expect(view.koDiv.text(), `${message}: the text binding on a <div>`).toBe(String(date));
    expect(view.koSpan.text(), `${message}: the text binding on a <span>`).toBe(String(date));
}

/**
 * Types the date `text` ("09/25/2012", in the editor's input format) over the editor's date the way a
 * user does: clicks into the field and types the digits of `text` from the start of the field, over
 * the mask's positions. The field keeps the focus.
 */
export async function typeDate(editor, text) {
    await editor.focus();
    editor.setCaret(0);
    await editor.type(text.replace(/\D/g, ''));
}

/** Types the date `text` over the editor's date (`typeDate`) and clicks outside. */
export async function enterDate(editor, text) {
    await typeDate(editor, text);
    await editor.blur();
}
