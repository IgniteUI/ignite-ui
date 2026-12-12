// What only the specs of the old virtualization page need on top of combo.js: the rows of a list
// with group headers, the mouse wheel, where the caret is after a key, and order lines with a key
// of their own.
//
//   listRows($combo)            the rendered rows in order, group headers as "[name]"
//   wheelList($combo, notches)  turns the mouse wheel over the list, a notch at a time
//   wheelToEnd($combo)          turns it until the list stops scrolling
//   selectionOnKeyUp(field)     the field's selection when the next key is released
//   orderLines(count)           orders() with a unique `Line` (1, 2, …), for valueKey
//
// With virtualization the combo renders visibleItemsCount rows and, when the list scrolls, puts the
// records at the new position into the same rows on the scroll event, which comes after the scroll.
// Wait for the rows with `expect.poll`. The wheel over a virtual list does not scroll it natively: the
// combo moves it by one item a notch and stops the event.
import { userEvent } from 'vitest/browser';
import { hover, nextFrame } from '#harness';
import { comboParts } from './combo.js';
import { orders } from './data.js';

/**
 * The rows of the list as they are rendered, items and group headers, in order: an item as its
 * text, a group header as its text in brackets (`[Exotic Liquids]`). Rows filtering hides are left out.
 */
export function listRows($combo) {
    const holder = comboParts($combo).itemHolder()[0];
    return [...holder.children]
        .filter((row) => !row.classList.contains('ui-helper-hidden'))
        .map((row) => (row.classList.contains('ui-igcombo-group-header') ? `[${row.textContent}]` : row.textContent));
}

let testIds = 0;

/**
 * Runs `wheel(list)` with a temporary, unique `data-testid` on the combo's list. Vitest locates the
 * element of `userEvent.wheel` again from its tag and text, and the text of a virtual list changes
 * with every notch, so the locator can match another element; a test id keeps it on the list.
 */
async function overList($combo, wheel) {
    const list = comboParts($combo).list()[0];
    testIds += 1;
    list.setAttribute('data-testid', `virtual-list-${testIds}`);
    try {
        await hover(list);
        return await wheel(list);
    } finally {
        list.removeAttribute('data-testid');
    }
}

/** Moves the pointer over the open list and turns the mouse wheel down `notches` times, `delta` px each. */
export function wheelList($combo, notches = 1, delta = 100) {
    return overList($combo, async (list) => {
        for (let i = 0; i < notches; i++) {
            await userEvent.wheel(list, { delta: { y: delta } });
            await nextFrame();
        }
    });
}

/**
 * Turns the mouse wheel down over the open list, a notch at a time, until the list no longer
 * scrolls (at most `notches` times). The rows follow on the scroll event: poll for them.
 */
export function wheelToEnd($combo, notches = 50) {
    return overList($combo, async (list) => {
        for (let i = 0; i < notches; i++) {
            const before = $combo.igCombo('listScrollTop');
            await userEvent.wheel(list, { delta: { y: 100 } });
            await nextFrame();
            if ($combo.igCombo('listScrollTop') === before) {
                return;
            }
        }
        throw new Error(`The list still scrolled after ${notches} notches of the mouse wheel.`);
    });
}

/**
 * Resolves with `[selectionStart, selectionEnd]` of `field` at the release of the next key, before
 * any timer of the combo runs (it processes the text delayInputChangeProcessing after a key up).
 */
export function selectionOnKeyUp(field) {
    return new Promise((resolve) => {
        field.addEventListener('keyup', () => resolve([field.selectionStart, field.selectionEnd]), { once: true });
    });
}

/**
 * `orders(count)` with a `Line` number, 1 to count. Nothing else in an order line is unique (an
 * order has three lines, and prices repeat), and the combo finds rows by their value.
 */
export function orderLines(count) {
    return orders(count).map((record, index) => ({ ...record, Line: index + 1 }));
}
