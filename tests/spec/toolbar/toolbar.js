// The parts of an igToolbar the specs look at, items to fill it with, and how to load it.
//
// igToolbar renders two things into its element: a collapse button (`<id>_collapseButton`, an
// igToolbarButton with an icon <span>) and the holder of its items (`<id>_toolbar_buttons`). Each item
// is an element `<id>_item_<name>` in the holder, made into the widget of the item's `type`: an
// igToolbarButton (`button`), an igCombo (`combo`), an igSplitButton (`splitButton`) or an
// igColorPickerSplitButton (`splitButtonColor`); an item without a type stays a plain <div>. An item's
// `props` become the widget's options, or go through the toolbar method their `action` names.
//
// A click on the collapse button collapses the toolbar: it switches the button's icon and title at
// once, animates the toolbar's width for 300ms and then hides the holder (`collapsed` fires then).
// The `isExpanded` option does the same without the animation.
import { clickExactly, loadIgnite, waitForEvent } from '#harness';

/**
 * Loads igToolbar with igCombo, for combo items, as the old QUnit page did. Neither is named in the
 * toolbar's AMD wrapper. The toolbar is built on igWidget (infragistics.ui.widget.js), so it is named
 * first: without it the toolbar fails to load with "base is not a constructor". (A toolbar without
 * igCombo on the page: loader.spec.js.)
 */
export function loadToolbar() {
    return loadIgnite({ modules: ['infragistics.ui.widget', 'igCombo', 'igToolbar'] });
}

/** The widgets the toolbar makes its items of, by item type. */
const ITEM_WIDGETS = ['igToolbarButton', 'igCombo', 'igSplitButton', 'igColorPickerSplitButton'];

/** The parts of the igToolbar on `$element`. Each accessor queries the DOM afresh. */
export function toolbar($element) {
    const id = $element.attr('id');
    const prefix = `${id}_item_`;
    const collapseButton = () => $element.children(`#${id}_collapseButton`);
    const holder = () => $element.children(`#${id}_toolbar_buttons`);
    const names = ($items) => $items.get().map((item) => item.id.slice(prefix.length));

    return {
        collapseButton,
        /**
         * The classes of the collapse button's icon besides the ones every icon has: the
         * `collapseButtonIcon` while expanded, the `expandButtonIcon` while collapsed.
         */
        iconClasses: () => collapseButton().children('.ui-button-icon-primary').attr('class').split(/\s+/)
            .filter((name) => name && name !== 'ui-button-icon-primary' && name !== 'ui-icon'),
        /** The element that holds the items. */
        holder,
        /** Whether the items show: the holder is not hidden. */
        expanded: () => holder().css('display') !== 'none',
        /** The items' elements, in order. */
        items: () => holder().children(),
        /** The element of the item named `name`. */
        item: (name) => holder().children(`#${prefix}${name}`),
        /** The names of the items, in order. */
        itemNames: () => names(holder().children()),
        /** The names of the items the toolbar has not hidden to fit, in order. */
        shownItemNames: () => names(holder().children().filter((i, item) => item.style.display !== 'none')),
        /** The item descriptors of the `items` option (the toolbar replaces the items with them). */
        descriptors: () => $element.igToolbar('option', 'items'),
    };
}

/** The widget an item element was made into (`igCombo`, …), or null for a plain element. */
export function widgetOf($item) {
    const $ = window.jQuery;
    return ITEM_WIDGETS.find((name) => $.data($item[0], `ui-${name}`) || $.data($item[0], name)) ?? null;
}

/**
 * The parts of a combo item a user works with. The item's element is the igCombo's element (with the
 * class `ui-igcombo-wrapper`); its drop-down list is in <body>.
 */
export function comboParts($item) {
    return {
        /** The input the user clicks and types in. */
        field: () => $item.find('input.ui-igcombo-field'),
        /** The items of the drop-down list, in order. */
        listItems: () => $item.igCombo('listItems'),
        /** Whether the drop-down list is open. */
        opened: () => $item.igCombo('dropDownOpened'),
    };
}

/**
 * Clicks the collapse button and resolves when the toolbar has finished collapsing or expanding.
 */
export async function clickCollapseButton($element) {
    const done = waitForEvent($element, $element.igToolbar('option', 'isExpanded') ? 'igtoolbarcollapsed' : 'igtoolbarexpanded');
    await clickExactly(toolbar($element).collapseButton());
    await done;
}

/**
 * A button item like the ones igHtmlEditor gives its toolbars: it toggles, and its tooltip, icon and
 * selection go through the toolbar's `_tooltipAction`, `_buttonIconAction` and `_isSelectedAction`.
 * `Bold` gets the title "Bold" and the icon class `ui-igbutton-bold`.
 */
export function buttonItem(name, { selected = false } = {}) {
    const key = name.toLowerCase();
    return {
        name,
        type: 'button',
        scope: null,
        props: {
            allowToggling: { value: true },
            [`is${name}`]: { value: selected, action: '_isSelectedAction' },
            [`${key}ButtonTooltip`]: { value: name, action: '_tooltipAction' },
            [`${key}ButtonIcon`]: { value: `ui-igbutton-${key}`, action: '_buttonIconAction' },
        },
    };
}

/** A combo item that lists `texts`. */
export function comboItem(name, texts) {
    return {
        name,
        type: 'combo',
        dataSource: texts.map((text, index) => ({ id: index + 1, text })),
        props: {
            valueKey: { value: 'id' },
            textKey: { value: 'text' },
        },
    };
}
