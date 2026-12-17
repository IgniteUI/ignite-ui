// User input. These drive the real browser through Vitest's `userEvent` (Playwright underneath), so
// the product sees trusted events with the full sequence a user produces: pointer moves, mousedown,
// mouseup, click, focus, keydown, keypress, input, keyup. They accept a DOM element or a jQuery
// object and wait until the browser has handled the input.
//
// Prefer these to `$(el).trigger('mousedown')`: a synthetic jQuery event skips native handlers and
// default actions and lets a test pass for input no user could produce. Use `trigger` (below) only
// when no real input can produce the event, and say why in the test.
import { commands, userEvent } from 'vitest/browser';

function element(target) {
    const node = target?.jquery ? target[0] : target;
    if (!node) {
        throw new Error('The element to interact with does not exist (empty jQuery object?).');
    }
    return node;
}

/** Clicks the element (its centre, unless `options.position` says otherwise). */
export function click(target, options) {
    return userEvent.click(element(target), options);
}

let testIds = 0;

/**
 * Clicks the element like `click`, with a temporary `data-testid` on it. Vitest finds the element
 * again through a locator it builds from the element's role and text, and when that text is not
 * unique (a drop-down item "Empty" next to "Not empty") or empty (a header checkbox) the locator
 * matches another element too, and the click fails or lands elsewhere. A test id makes it exact.
 */
export function clickExactly(target, options) {
    return exactly([target], ([node]) => userEvent.click(node, options));
}

/**
 * Double-clicks the element (its centre, unless `options.position` says otherwise), located exactly
 * like `clickExactly`.
 */
export function dblClickExactly(target, options) {
    return exactly([target], ([node]) => userEvent.dblClick(node, options));
}

/** Runs `action` on the elements with a temporary, unique `data-testid` on each (see `clickExactly`). */
async function exactly(targets, action) {
    const nodes = targets.map(element);
    const marked = [...new Set(nodes)];
    for (const node of marked) {
        testIds += 1;
        node.setAttribute('data-testid', `exactly-${testIds}`);
    }
    try {
        return await action(nodes);
    } finally {
        for (const node of marked) {
            node.removeAttribute('data-testid');
        }
    }
}

/** Moves the pointer over the element. */
export function hover(target, options) {
    return userEvent.hover(element(target), options);
}

/** Moves the pointer over the element, located exactly like `clickExactly`. */
export function hoverExactly(target, options) {
    return exactly([target], ([node]) => userEvent.hover(node, options));
}

/** Moves the pointer off the element. */
export function unhover(target, options) {
    return userEvent.unhover(element(target), options);
}

/**
 * Moves the pointer out of the page, where it is over nothing. The harness does it before each spec file
 * (setup.js): the files of a worker follow each other in one browser page, and the pointer stays where the
 * last of them left it, so a widget that rendered there was hovered from the start.
 */
export function parkPointer() {
    return commands.igParkPointer();
}

/**
 * Clicks the element and types into it key by key. Supports `{Enter}`-style keys (see Vitest's
 * userEvent.keyboard).
 *
 * Not `userEvent.type`: in Vitest 5.1 it locates the element by a CSS path that breaks on ids
 * starting with a digit, and igEditor generates such ids for its inputs (`1795017788053EditingInput`).
 */
export async function type(target, text) {
    await userEvent.click(element(target));
    await userEvent.keyboard(text);
}

/**
 * Replaces the value of an input in one step (fast; no per-key events). Has the same id problem as
 * `userEvent.type`; use `type` for editor inputs.
 */
export function fill(target, text, options) {
    return userEvent.fill(element(target), text, options);
}

/** Presses keys on whatever has focus: `press('{Enter}')`, `press('{Shift>}{Tab}{/Shift}')`. */
export function press(keys) {
    return userEvent.keyboard(keys);
}

/**
 * Drags one element onto another, both located exactly like `clickExactly`. `options.sourcePosition`
 * and `targetPosition` pick the points (relative to each element's top left corner) and `steps` the
 * number of pointer moves in between.
 */
export function dragAndDrop(source, target, options) {
    return exactly([source, target], ([from, to]) => userEvent.dragAndDrop(from, to, options));
}

/**
 * Fires a synthetic jQuery event. Last resort: see the note at the top of this file.
 */
export function trigger(target, type, properties) {
    window.jQuery(element(target)).trigger(properties ? window.jQuery.Event(type, properties) : type);
}
