// igCombo bound with Knockout, as the Knockout combo specs use it: loading the extension, binding a
// view the way a page does (markup with `data-bind`, then `ko.applyBindings`), cleaning the bindings up
// after the test, and reading what the view model's observables hold on to.
//
// The extension (src/js/extensions/infragistics.ui.combo.knockout-extensions.js) names "knockout" in
// its AMD wrapper, so the harness loads Knockout right after jQuery, the way a page includes it.
// Without AMD it uses the global `ko`, which the specs use too.
//
// The igCombo binding creates the combo from its options and adds bindings of its own: one on the
// combo's element for the selection (`selectedItems`), one on the drop-down for the data source, and
// one on each list item whose record is an observable. The drop-down is in <body>, outside the view.
//
// The combo's parts and the user's actions are those of the igCombo specs: `comboParts`,
// `openWithButton`, `clickItem`, `typeText`, `dropDownSettled` in tests/spec/combo/combo.js.
import { fixture, loadIgnite, uniqueId } from '#harness';
import { clickItem, dropDownSettled, openWithButton } from '../../combo/combo.js';

/** The igCombo Knockout extension; it brings igCombo and Knockout with it. */
export const KNOCKOUT_COMBO_MODULE = 'extensions/infragistics.ui.combo.knockout-extensions';

/** Loads igCombo, Knockout and the extension. Returns the page's jQuery and Knockout. */
export async function loadKnockoutCombo() {
    const $ = await loadIgnite({ modules: [KNOCKOUT_COMBO_MODULE] });
    return { $, ko: window.ko };
}

const views = [];

/**
 * Puts `html` into a new <div> in the fixture and binds `model` to it with `ko.applyBindings`, the
 * way a page does. Returns the elements of the markup that have a `data-ref` attribute, by its value,
 * plus `root`, the <div>. They are found before binding: the combo wraps an <input> in markup of its
 * own, but its events and methods stay on the element it was created on. Each of them gets a unique
 * id unless it has one (the combo derives the ids of its parts from it).
 *
 *   const { combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: { dataSource: data }">`);
 *
 * `cleanViews` cleans the bindings up after the test.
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
 * removes a node: it disposes the bindings and, through jQuery's cleanData, destroys the combos.
 * Call it in `afterEach`, so that no binding outlives its test.
 */
export function cleanViews() {
    while (views.length) {
        window.ko.cleanNode(views.pop());
    }
}

/**
 * Opens the drop-down with its button, clicks the item with text `text` and waits until the
 * drop-down has closed (single selection), the way a user picks an item.
 */
export async function pickItem($combo, text) {
    await openWithButton($combo);
    await clickItem($combo, text);
    await dropDownSettled($combo, false);
}

/** How many subscriptions each observable has (`getSubscriptionsCount`), by the name given to it. */
export function subscriptionCounts(observables) {
    return Object.fromEntries(Object.entries(observables).map(([name, observable]) => [name, observable.getSubscriptionsCount()]));
}

/**
 * The jQuery handlers on `element`, as `type.namespace` (`click.igcombo`, or the type alone without a
 * namespace). jQuery 3.4 and later keep a focus and a blur handler of their own (namespace false) on
 * an element that once had such handlers; they are left out.
 */
export function handlersOn(element) {
    const events = window.jQuery._data(element, 'events') || {};
    return Object.values(events).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => (handler.namespace ? `${handler.type}.${handler.namespace}` : handler.type));
}
