// igNumericEditor bound with Knockout, as the Knockout specs of the numeric editors use it: loading the
// editors' extension, binding a view the way a page does (markup with `data-bind`, then
// `ko.applyBindings`), cleaning the bindings up after the test, and the view the old pages of the
// numeric editors shared. igCurrencyEditor and igPercentEditor build on igNumericEditor and their
// bindings are copies of its binding, so their specs can import this file: every function that names
// an editor takes the widget, igNumericEditor by default.
//
// The extension (src/js/extensions/infragistics.ui.editors.knockout-extensions.js) names "knockout"
// in its AMD wrapper, so the harness loads Knockout right after jQuery, the way a page includes it.
// Without AMD it uses the global `ko`, which the specs use too.
//
// The igNumericEditor binding creates the editor from its options and writes the editor's value into
// the view model (into the observable, or into the plain property its `data-bind` names):
// - with `updateMode: "onchange"` (the default) when the value changes: when the field loses the
//   focus or the user picks a drop-down item;
// - with `updateMode: "immediate"` on every change of the text: it gives the editor the text as its
//   value and writes that value, so the editor's value follows the text while the user types.
// When the observable changes, it sets the editor's value to it as a number (`parseFloat`), or to ""
// or null as they are; not for the change it made itself while the user typed in immediate mode.
//
// The editor's parts and the user's actions are those of the editors' page object (`editorOf` in
// tests/spec/editors/editors.js); entering a number into an editor is `enterText` of the numeric
// editor specs (tests/spec/editors/numeric-editor/numeric-editor.js).
import { expect } from 'vitest';
import { click, fixture, press, uniqueId } from '#harness';
import { clickOutside, editorOf, loadEditors } from '../../editors/editors.js';

/** The editors' Knockout extension; it brings the editors and Knockout with it. */
export const KNOCKOUT_EDITORS_MODULE = 'extensions/infragistics.ui.editors.knockout-extensions';

/**
 * Loads the editors, Knockout and the extension. Returns the page's jQuery and Knockout. `regional`
 * names extra regional settings to load, for editors bound with `regional: 'de'`; the last one loaded
 * makes itself the page's global regional settings, so this sets en-US back.
 */
export async function loadKnockoutNumericEditors({ regional = [] } = {}) {
    const $ = await loadEditors({ modules: [KNOCKOUT_EDITORS_MODULE], regional });
    if (regional.length) {
        $.ig.util.changeGlobalRegional('en-US');
    }
    return { $, ko: window.ko };
}

const views = [];

/**
 * Puts `html` into a new <div> in the fixture and binds `model` to it with `ko.applyBindings`, the
 * way a page does. Returns the elements of the markup that have a `data-ref` attribute, by its value,
 * plus `root`, the <div>; they are found before binding, since an editor wraps its element in markup
 * of its own. Each of them gets a unique id unless it has one (an editor derives the ids of its parts
 * from it, and real input cannot find parts whose ids start with a digit). `cleanViews` cleans the
 * bindings up after the test, those of a view whose binding threw too.
 *
 *   const { editor } = bindView(model, `<input data-ref="editor" data-bind="igNumericEditor: { value: amount }">`);
 */
export function bindView(model, html) {
    const $ = window.jQuery;
    const $root = $('<div></div>').html(html).appendTo(fixture());
    const refs = { root: $root };
    $root.find('[data-ref]').each((_, element) => {
        const name = element.getAttribute('data-ref');
        if (!element.id) {
            element.id = uniqueId(name);
        }
        refs[name] = $(element);
    });
    views.push($root[0]);
    window.ko.applyBindings(model, $root[0]);
    return refs;
}

/**
 * Cleans every view `bindView` bound in the test with `ko.cleanNode`, as Knockout does when it
 * removes a node: it disposes the bindings, and the binding's dispose callback destroys the editor.
 * Call it in `afterEach`, so that no binding outlives its test.
 */
export function cleanViews() {
    while (views.length) {
        window.ko.cleanNode(views.pop());
    }
}

/** The editors' page object (`editorOf`) of the editor `widget` a binding created on `$element`. */
export function boundEditor($element, widget = 'igNumericEditor') {
    return editorOf($element, widget);
}

/**
 * Enters `text` into a plain <input> with Knockout's `value` binding the way a user does: clicks into
 * it, replaces its text (deletes it when `text` is empty) and clicks outside, and the binding writes
 * the text into its observable on the change event. Knockout writes it as it is, a string.
 */
export async function enterIntoInput($input, text) {
    await click($input);
    await press(`{Control>}a{/Control}${text === '' ? '{Backspace}' : text}`);
    await clickOutside();
}

/** The elements the shared view (`bindSharedNumber`) puts an editor on, in order. */
export const TAGS = ['input', 'div', 'span'];

/**
 * The view the old pages of the numeric editors shared: a view model with the observable `numberValue`
 * (set to `value`) and `setDefaultNumber`, which sets it to `defaultValue`, bound to an editor `widget`
 * on each of an <input>, a <div> and a <span> (`value: numberValue, width: '160px'` and `options`), to
 * an <input> with Knockout's `value` binding, a <div> and a <span> with its `text` binding, and a
 * button with its `click` binding that calls `setDefaultNumber`. `options` is a string
 * (", updateMode: 'immediate'") for all three editors, or an object with a string per tag
 * (`{ input: ", updateMode: 'immediate'" }`).
 *
 * Returns `model`, `view` (the elements: `input`, `div`, `span`, `koValue`, `koDiv`, `koSpan`, `reset`)
 * and `editors`, the page objects of the three editors in the order of `TAGS`.
 */
export function bindSharedNumber({ widget = 'igNumericEditor', value, defaultValue, options = '' }) {
    const { ko } = window;
    const model = {
        numberValue: ko.observable(value),
        setDefaultNumber: () => model.numberValue(defaultValue),
    };
    const optionsOf = (tag) => (typeof options === 'string' ? options : options[tag] ?? '');
    const binding = (tag) => `${widget}: { value: numberValue, width: '160px'${optionsOf(tag)} }`;
    const view = bindView(model, `
        <input data-ref="input" data-bind="${binding('input')}">
        <div data-ref="div" data-bind="${binding('div')}"></div>
        <span data-ref="span" data-bind="${binding('span')}"></span>
        <input data-ref="koValue" data-bind="value: numberValue">
        <div data-ref="koDiv" data-bind="text: numberValue"></div>
        <span data-ref="koSpan" data-bind="text: numberValue"></span>
        <button data-ref="reset" type="button" data-bind="click: setDefaultNumber">reset</button>`);
    const editors = TAGS.map((tag) => boundEditor(view[tag], widget));
    return { model, view, editors };
}

/**
 * Expects the three editors of the shared view (`bindSharedNumber`) to hold `value`, and Knockout's
 * `value` and `text` bindings of the observable to show it (as `String(value)`). With `text`, expects
 * the three editors' fields to show that text too.
 */
export function expectAllToHold({ view, editors }, value, message, { text } = {}) {
    editors.forEach((editor, index) => {
        expect(editor.value(), `${message}: the editor on <${TAGS[index]}>`).toBe(value);
        if (text !== undefined) {
            expect(editor.text(), `${message}: the field of the editor on <${TAGS[index]}>`).toBe(text);
        }
    });
    expect(view.koValue.val(), `${message}: the value binding`).toBe(String(value));
    expect(view.koDiv.text(), `${message}: the text binding on a <div>`).toBe(String(value));
    expect(view.koSpan.text(), `${message}: the text binding on a <span>`).toBe(String(value));
}
