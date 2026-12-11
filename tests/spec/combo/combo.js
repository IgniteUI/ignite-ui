// igCombo in the specs: creating one, finding its parts, and driving it the way a user does.
//
// The markup, as the combo renders it on a <div> or <span> (the element becomes the wrapper):
//
//   div.ui-igcombo-wrapper                     comboWrapper(): the element itself, or a new <div>
//     div.ui-igcombo                           the box: the border around field and buttons
//       div.ui-igcombo-button > div.ui-igcombo-buttonicon
//       div.ui-igcombo-clear > div.ui-igcombo-clearicon      shown only while there is text
//       div.ui-igcombo-fieldholder > input.ui-igcombo-field  textInput()
//       input.ui-igcombo-hidden-field[type=hidden]           valueInput(): the value, for forms
//     div.ui-igcombo-dropdown                  dropDown(); in <body> unless dropDownAttachedToBody
//       div.ui-igcombo-header                  with headerTemplate
//       div.ui-igcombo-list                    list(): scrolls, unless virtualization is on
//         div.ui-igcombo-scrollholder > div.ui-igcombo-scroll   with virtualization: the scrollbar
//         ul.ui-igcombo-listitemholder > li.ui-igcombo-listitem  the items (li.ui-igcombo-group-header
//                                                                between groups with grouping)
//       div.ui-igcombo-footer                  with footerTemplate
//
// On an <input> the input becomes the field and is wrapped in the same markup (the button and the
// clear button come first in the box). On a <select> the select is hidden, the wrapper is inserted
// before it, and the options become the data source.
//
// The drop-down animates its height when it opens and closes (animationShowDuration and
// animationHideDuration, 100 ms each by default; with 0 it still finishes in a later frame). While
// it closes, dropDownOpened() is still true, so the combo treats a click on the button or an arrow
// key as if the list were open. Wait for the drop-down to settle (`dropDownSettled`) before the next
// action. The combo processes typed text on a timer, delayInputChangeProcessing (250 ms) after the
// last key; `typeText` waits for that.
//
//   createCombo(options, { html })     a combo on a fresh <div> (or the element in html), rendered
//   comboParts($combo)                 its parts: wrapper, box, button, input, dropDown, items, …
//   selectedTexts / selectedValues     what is selected, from the selectedItems API
//   dropDownSettled($combo, opened)    waits until the drop-down has opened or closed
//   openWithButton / closeWithButton   click the drop-down button and wait
//   typeText($combo, text)             types with the keyboard and waits until the combo processed it
//   clickItem($combo, text)            clicks a shown item
//   clickClearButton($combo)           clicks the clear button
import { vi } from 'vitest';
import { click, clickExactly, fixture, press, track, uniqueId, waitForEvent } from '#harness';

// As long as waitForEvent waits: the drop-down animates for 100 ms and typed text is processed
// 250 ms after the last key, but a busy machine can take much longer.
const WAIT_TIMEOUT = 5000;

/**
 * Creates an igCombo on a fresh element in the fixture and resolves once its items have rendered
 * (`itemsRendered`: at once for local data, after the response for remote data). The combo is
 * destroyed after the test.
 *
 *   const $combo = await createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID' });
 *   const $select = await createCombo({}, { html: '<select name="person"><option value="1">John</option></select>' });
 *
 * @param {object} options The igCombo options.
 * @param {object} [settings]
 * @param {string} [settings.html] The element to create the combo on: `<div>` by default, or a
 *   `<span>`, an `<input>` or a `<select>` with its options. It gets a unique id unless it has one.
 * @param {boolean} [settings.rendered] Set to false not to wait for the items (a combo that cannot
 *   render them, or one whose remote response the test holds back).
 * @returns {Promise<JQuery>} The element the combo was created on, whose events are the combo's.
 */
export async function createCombo(options, { html = '<div></div>', rendered = true } = {}) {
    const $ = window.jQuery;
    const $element = $(html);
    if (!$element.attr('id')) {
        $element.attr('id', uniqueId('combo'));
    }
    $element.appendTo(fixture());
    track($element, 'igCombo');
    let itemsRendered = false;
    $element.one('igcomboitemsrendered', () => {
        itemsRendered = true;
    });
    $element.igCombo(options);
    if (rendered && !itemsRendered) {
        await waitForEvent($element, 'igcomboitemsrendered');
    }
    return $element;
}

/** The parts of the combo created on `$combo`. Each accessor queries the DOM afresh. */
export function comboParts($combo) {
    const $ = window.jQuery;
    const wrapper = () => $combo.igCombo('comboWrapper');
    const box = () => wrapper().children('div.ui-igcombo');
    const dropDown = () => $combo.igCombo('dropDown');
    const list = () => $combo.igCombo('list');
    const items = () => list().children('ul.ui-igcombo-listitemholder').children('li.ui-igcombo-listitem');
    const shownItems = () => items().not('.ui-helper-hidden');
    const textOf = (_, element) => $(element).text();
    return {
        wrapper,
        /** The bordered box that holds the buttons and the field. */
        box,
        button: () => box().children('.ui-igcombo-button'),
        buttonIcon: () => box().children('.ui-igcombo-button').children('.ui-igcombo-buttonicon'),
        clearButton: () => box().children('.ui-igcombo-clear'),
        clearIcon: () => box().children('.ui-igcombo-clear').children('.ui-igcombo-clearicon'),
        fieldHolder: () => box().children('.ui-igcombo-fieldholder'),
        /** The text field the user types into. */
        input: () => $combo.igCombo('textInput'),
        /** The hidden input that holds the value for forms. */
        valueInput: () => $combo.igCombo('valueInput'),
        dropDown,
        header: () => dropDown().children('.ui-igcombo-header'),
        footer: () => dropDown().children('.ui-igcombo-footer'),
        /** The scrolling container of the items. */
        list,
        itemHolder: () => list().children('ul.ui-igcombo-listitemholder'),
        /** With virtualization: the container of the scrollbar, and the element that sizes it. */
        scrollHolder: () => list().children('.ui-igcombo-scrollholder'),
        scroll: () => list().children('.ui-igcombo-scrollholder').children('.ui-igcombo-scroll'),
        /** Every rendered item, including those filtering hides; not the group headers. */
        items,
        /** The items filtering has not hidden. */
        shownItems,
        /** The texts of the items filtering has not hidden. */
        itemTexts: () => shownItems().map(textOf).get(),
        /** The shown item whose text is `text`. */
        item: (text) => shownItems().filter((_, element) => $(element).text() === text),
        groupHeaders: () => list().children('ul.ui-igcombo-listitemholder').children('li.ui-igcombo-group-header'),
        /** The highlighted matches of the typed text inside the items. */
        highlights: () => items().find('.ui-igcombo-highlight'),
        /** The items shown as selected. */
        selectedItems: () => items().filter('.ui-state-active'),
        /** The item keyboard navigation is on (several while Shift is held with multiple selection). */
        focusedItems: () => items().filter('.ui-igcombo-item-in-focus'),
        noMatchItem: () => list().find('li.ui-igcombo-nomatchfound'),
        /** The text in the field. */
        text: () => $combo.igCombo('textInput').val(),
        /** The value in the hidden input. */
        value: () => $combo.igCombo('valueInput').val(),
    };
}

/** The texts (`textKey`) of the selected items, in selection order. */
export function selectedTexts($combo) {
    const textKey = $combo.igCombo('option', 'textKey');
    return ($combo.igCombo('selectedItems') || []).map((item) => item.data[textKey]);
}

/** The values (`valueKey`) of the selected items, in selection order. */
export function selectedValues($combo) {
    const valueKey = $combo.igCombo('option', 'valueKey');
    return ($combo.igCombo('selectedItems') || []).map((item) => item.data[valueKey]);
}

/**
 * Resolves once the drop-down has finished opening (`opened` true) or closing: dropDownOpened()
 * says so and its animation has ended.
 */
export async function dropDownSettled($combo, opened) {
    await vi.waitFor(() => {
        const state = $combo.igCombo('dropDownOpened');
        const animating = $combo.igCombo('dropDown').is(':animated');
        if (state !== opened || animating) {
            throw new Error(`The drop-down did not finish ${opened ? 'opening' : 'closing'} (dropDownOpened: ${state}, animating: ${animating}).`);
        }
    }, { timeout: WAIT_TIMEOUT });
}

/** Clicks the drop-down button of a closed combo and resolves once the drop-down is open. */
export async function openWithButton($combo) {
    await dropDownSettled($combo, false);
    await clickExactly(comboParts($combo).button());
    await dropDownSettled($combo, true);
}

/** Clicks the drop-down button of an open combo and resolves once the drop-down is closed. */
export async function closeWithButton($combo) {
    await dropDownSettled($combo, true);
    await clickExactly(comboParts($combo).button());
    await dropDownSettled($combo, false);
}

/**
 * Whether the combo has processed the text in its field. It does so on a timer after the last key
 * (delayInputChangeProcessing); `_options.inputVal` is the text it last processed, and nothing
 * public tells. With autoComplete the field then holds the typed text plus the completion, selected.
 */
export function inputProcessed($combo) {
    const field = $combo.igCombo('textInput')[0];
    const processed = $combo.data('igCombo')._options.inputVal;
    return processed === field.value ||
        (field.selectionEnd === field.value.length && processed === field.value.slice(0, field.selectionStart));
}

/**
 * Types `text` into the combo's field with the keyboard and resolves once the combo has processed it
 * (filtered, highlighted, auto-selected, opened the drop-down). For remote filtering that is when the
 * request is sent; wait for `igcombofiltered` for the response. Keys in braces work as in `press`
 * (`{Backspace}`, `{Enter}`; a literal brace is `{{`). With `replace`, selects the field's text first.
 *
 * A field without focus is clicked first, which puts the caret at the end of its text. In mode
 * "dropdown" that click also opens or closes the list; there, focus the field another way.
 */
export async function typeText($combo, text, { replace = false } = {}) {
    const field = comboParts($combo).input()[0];
    if (document.activeElement !== field) {
        await click(field);
    }
    if (replace) {
        await press('{Control>}a{/Control}');
    }
    await press(text);
    await vi.waitFor(() => {
        if (!inputProcessed($combo)) {
            throw new Error(`The combo did not process the text "${comboParts($combo).text()}".`);
        }
    }, { timeout: WAIT_TIMEOUT });
}

/**
 * Clicks the shown item with text `text` (it must be the only one) in an open drop-down. With single
 * selection the drop-down then closes; wait with `dropDownSettled($combo, false)`.
 */
export async function clickItem($combo, text) {
    const $item = comboParts($combo).item(text);
    if ($item.length !== 1) {
        throw new Error(`Expected one shown item "${text}", found ${$item.length}.`);
    }
    await clickExactly($item);
}

/** Clicks the clear button, which shows while the field has text. */
export async function clickClearButton($combo) {
    await clickExactly(comboParts($combo).clearButton());
}
