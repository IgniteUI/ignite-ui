// igTimePicker bound with Knockout, as the Knockout time picker specs use it: loading the editors'
// extension, binding a view the way a page does (markup with `data-bind`, then `ko.applyBindings`),
// and cleaning the bindings up after the test.
//
// The extension (src/js/extensions/infragistics.ui.editors.knockout-extensions.js) names "knockout"
// in its AMD wrapper, so the harness loads Knockout right after jQuery, the way a page includes it.
// Without AMD it uses the global `ko`, which the specs use too.
//
// The igTimePicker binding creates the time picker from its options and writes the picker's value, a
// Date, into the view model (into the observable, or into the plain property its `data-bind` names)
// when the value changes: when the field loses the focus or the user picks a drop-down item. It
// supports only that updateMode ("onChange"). When the observable changes, it sets the picker's value
// to `new Date(value)`, or clears it for null, undefined and "".
//
// The picker's parts and the user's actions are those of the editors' page object (`editorOf` in
// tests/spec/editors/editors.js); the times a test expects come from the time picker specs' helpers
// (tests/spec/editors/time-picker/time-picker.js), built in the page: the tests run in UTC on CI and
// in local time elsewhere.
import { fixture, uniqueId } from '#harness';
import { editorOf, loadEditors } from '../../editors/editors.js';

/** The editors' Knockout extension; it brings the editors and Knockout with it. */
export const KNOCKOUT_EDITORS_MODULE = 'extensions/infragistics.ui.editors.knockout-extensions';

/** Loads the editors, Knockout and the extension. Returns the page's jQuery and Knockout. */
export async function loadKnockoutTimePicker() {
    const $ = await loadEditors({ modules: [KNOCKOUT_EDITORS_MODULE] });
    return { $, ko: window.ko };
}

const views = [];

/**
 * Puts `html` into a new <div> in the fixture and binds `model` to it with `ko.applyBindings`, the
 * way a page does. Returns the elements of the markup that have a `data-ref` attribute, by its value,
 * plus `root`, the <div>; they are found before binding, since an editor wraps its element in markup
 * of its own. Each of them gets a unique id unless it has one (an editor derives the ids of its parts
 * from it, and real input cannot find parts whose ids start with a digit). `cleanViews` cleans the
 * bindings up after the test, unless `clean` is false (for a test that destroys the picker, after
 * which Knockout's cleanup threw until #2466 was fixed).
 *
 *   const { picker } = bindView(model, `<input data-ref="picker" data-bind="igTimePicker: { value: time }">`);
 */
export function bindView(model, html, { clean = true } = {}) {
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
    if (clean) {
        views.push($root[0]);
    }
    window.ko.applyBindings(model, $root[0]);
    return refs;
}

/**
 * Cleans every view `bindView` bound in the test with `ko.cleanNode`, as Knockout does when it
 * removes a node: it disposes the bindings, and the binding's dispose callback destroys the picker.
 * Call it in `afterEach`, so that no binding outlives its test.
 */
export function cleanViews() {
    while (views.length) {
        window.ko.cleanNode(views.pop());
    }
}

/** The editors' page object (`editorOf`) of the igTimePicker a binding created on `$element`. */
export function boundPicker($element) {
    return editorOf($element, 'igTimePicker');
}

/** A new Date: `date` at `hours`:`minutes`, its seconds kept, as the picker sets a typed time. */
export function atTime(date, hours, minutes) {
    const result = new Date(date.getTime());
    result.setHours(hours, minutes);
    return result;
}

/**
 * The jQuery handlers on `element`, as `type.namespace` (or the type alone without a namespace).
 * jQuery 3.4 and later keep a focus and a blur handler of their own (namespace false) on an element
 * that once had such handlers; they are left out.
 */
export function handlersOn(element) {
    const events = window.jQuery._data(element, 'events') || {};
    return Object.values(events).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => (handler.namespace ? `${handler.type}.${handler.namespace}` : handler.type));
}
