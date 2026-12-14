// The parts of an igSplitButton the specs look at.
//
// igSplitButton renders three parts into its element: the default button, an igToolbarButton
// `<div id="<id>_<item name>">` that runs the default item; the arrow, an igToolbarButton
// `<div id="<id>_arrow">` that opens the list; and the list of the other items, a hidden
// `<ul class="ui-splitbutton-list">` with an igToolbarButton `<a id="<id>_<item name>">` in an `<li>` for
// each. Every button holds an icon `<span id="…_picn">` and a label `<span id="…_lbl">`. The list is open
// while it shows and the element has `ui-state-active`.
//
// igColorPickerSplitButton keeps the default button and the arrow and opens an igColorPicker instead of
// the list; its specs use `splitButton` and `recordSplitButtonEvents` from here.
import { mount } from '#harness';

/**
 * Creates an igSplitButton with three items, `bold` (the default), `italic` and `underline`, each with
 * its own icon so that a mix-up shows. `options` are added to these. Destroyed after the test.
 */
export function createSplitButton(options = {}) {
    return mount('igSplitButton', {
        defaultItemName: 'bold',
        items: [
            { name: 'bold', label: 'Bold', iconClass: 'ui-icon-gear' },
            { name: 'italic', label: 'Italic', iconClass: 'ui-icon-pencil' },
            { name: 'underline', label: 'Underline', iconClass: 'ui-icon-tag' },
        ],
        ...options,
    });
}

/** The parts of the igSplitButton (or igColorPickerSplitButton) on `$element`. Each accessor queries the DOM afresh. */
export function splitButton($element) {
    const $ = window.jQuery;
    const list = () => $element.children('ul.ui-splitbutton-list');
    return {
        /** The button that runs the default item. */
        defaultButton: () => $element.children('.ui-igtoolbarbutton').not('.ui-splitbutton-arrow'),
        /** The arrow that opens and closes the list. */
        arrow: () => $element.children('.ui-splitbutton-arrow'),
        /** The list of the items other than the default. */
        list,
        /** The entries (`<li>`) of the list, in order. */
        entries: () => list().children('li'),
        /** The button of an item in the list, by the item's name. */
        item: (name) => list().find('a').filter((_, a) => $(a).igToolbarButton('option', 'name') === name),
        /** The names of the items in the list, in order. */
        itemNames: () => list().find('a').get().map((a) => $(a).igToolbarButton('option', 'name')),
        /** Whether the list shows, and whether the element is drawn active: both, while it is open. */
        state: () => ({ listShown: list().is(':visible'), active: $element.hasClass('ui-state-active') }),
    };
}

/** The icon of a button: the default button, the arrow or an item. */
export function icon($button) {
    return $button.children('.ui-icon');
}

/** The label of a button. */
export function label($button) {
    return $button.children('.ui-button-text');
}

/** The events igSplitButton fires, without the widget's prefix. */
export const EVENTS = ['click', 'expanding', 'expanded', 'collapsing', 'collapsed'];

/**
 * Records the events of the split button on `$element`: `{ name, ui, state }` for each, in order, with
 * the name without the widget's prefix (`expanding`) and, when `state` is given, what it returned at the
 * moment the event fired. `prefix` is the widget's event prefix (`igsplitbutton`,
 * `igcolorpickersplitbutton`), `events` the names to record. `names()` lists the names.
 */
export function recordSplitButtonEvents($element, { prefix = 'igsplitbutton', events = EVENTS, state } = {}) {
    const fired = [];
    $element.on(events.map((name) => prefix + name).join(' '), (event, ui) => {
        fired.push({ name: event.type.slice(prefix.length), ui, state: state?.() });
    });
    fired.names = () => fired.map((e) => e.name);
    return fired;
}
