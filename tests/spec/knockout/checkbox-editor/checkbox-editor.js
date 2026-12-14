// igCheckboxEditor bound with Knockout, as the Knockout checkbox specs use it: loading the editors'
// extension, binding a view the way a page does (markup with `data-bind`, then `ko.applyBindings`),
// cleaning the bindings up after the test, and reading what the view model's observables hold on to.
//
// The extension (src/js/extensions/infragistics.ui.editors.knockout-extensions.js) names "knockout"
// in its AMD wrapper, so the harness loads Knockout right after jQuery, the way a page includes it.
// Without AMD it uses the global `ko`, which the specs use too.
//
// The igCheckboxEditor binding creates the editor from its options, writes the `checked` state into
// the view model when the user changes it (into the observable, or into the plain property its
// `data-bind` names), and sets the editor's `checked` option when the observable changes. The
// igEditorDisable binding sets the editor's `disabled` option.
//
// The editor's parts and the user's actions are those of the igCheckboxEditor specs: `checkboxOf`
// in tests/spec/editors/checkbox-editor/checkbox-editor.js on the editors' page object (`editorOf`).
import { fixture, uniqueId } from '#harness';
import { editorOf } from '../../editors/editors.js';
import { checkboxOf, loadCheckboxEditor } from '../../editors/checkbox-editor/checkbox-editor.js';

/** The editors' Knockout extension; it brings the editors and Knockout with it. */
export const KNOCKOUT_EDITORS_MODULE = 'extensions/infragistics.ui.editors.knockout-extensions';

/** Loads the editors (with the shared style sheet the checkbox needs), Knockout and the extension. */
export async function loadKnockoutCheckbox() {
    const $ = await loadCheckboxEditor({ modules: [KNOCKOUT_EDITORS_MODULE] });
    return { $, ko: window.ko };
}

const views = [];

/**
 * Puts `html` into a new <div> in the fixture and binds `model` to it with `ko.applyBindings`, the
 * way a page does. Returns the elements of the markup that have a `data-ref` attribute, by its value,
 * plus `root`, the <div>; they are found before binding, since an editor wraps its element in markup
 * of its own. Each of them gets a unique id unless it has one (an editor derives the ids of its parts
 * from it). `cleanViews` cleans the bindings up after the test, unless `clean` is false (for a test
 * that cleans them itself, or destroys the editor, after which Knockout's cleanup throws: #2466).
 *
 *   const { editor } = bindView(model, `<input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }">`);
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
 * removes a node: it disposes the bindings, and the binding's dispose callback destroys the editor.
 * Call it in `afterEach`, so that no binding outlives its test.
 */
export function cleanViews() {
    while (views.length) {
        window.ko.cleanNode(views.pop());
    }
}

/** The checkbox page object (`checkboxOf`) of the igCheckboxEditor a binding created on `$element`. */
export function boundCheckbox($element) {
    return checkboxOf(editorOf($element, 'igCheckboxEditor'));
}

/**
 * The jQuery handlers on `element`, as `type.namespace` (or the type alone without a namespace).
 * jQuery 3.4 and later keep a focus and a blur handler of their own (namespace false), and a click
 * handler on checkboxes, on an element that once had such handlers; they are left out.
 */
export function handlersOn(element) {
    const events = window.jQuery._data(element, 'events') || {};
    return Object.values(events).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => (handler.namespace ? `${handler.type}.${handler.namespace}` : handler.type));
}
