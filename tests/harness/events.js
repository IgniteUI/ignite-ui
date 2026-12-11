// Waiting for widgets: their events, the next frame, or a condition.
//
// To wait for a condition, prefer Vitest's own `await expect.poll(() => value).toBe(expected)` or
// `await vi.waitFor(() => { … })` over fixed delays.

const DEFAULT_TIMEOUT = 5000;

/**
 * Resolves with `{ event, ui }` the next time `eventName` fires on `target`. Start waiting before
 * you do what fires the event:
 *
 *   const changed = waitForEvent($grid, 'iggridpagingpageindexchanged');
 *   await click(pager.nextButton());
 *   const { ui } = await changed;
 */
export function waitForEvent(target, eventName, { timeout = DEFAULT_TIMEOUT } = {}) {
    const $target = window.jQuery(target);
    return new Promise((resolve, reject) => {
        const handler = (event, ui) => {
            clearTimeout(timer);
            resolve({ event, ui });
        };
        const timer = setTimeout(() => {
            $target.off(eventName, handler);
            reject(new Error(`"${eventName}" did not fire within ${timeout} ms.`));
        }, timeout);
        $target.one(eventName, handler);
    });
}

/**
 * Records every time the given events fire on `target`, with their arguments. Returns the list;
 * call `list.stop()` to unbind (the fixture also unbinds when the element is removed).
 *
 *   const fired = recordEvents($grid, ['iggridpagingpageindexchanging', 'iggridpagingpageindexchanged']);
 *   …
 *   expect(fired.map((e) => e.type)).toEqual([…]);
 */
export function recordEvents(target, eventNames) {
    const $target = window.jQuery(target);
    const list = [];
    const handler = (event, ui) => {
        list.push({ type: event.type, ui });
    };
    $target.on(eventNames.join(' '), handler);
    list.stop = () => $target.off(eventNames.join(' '), handler);
    return list;
}

/** Resolves after the browser has painted the next frame. */
export function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));
}

/**
 * Resolves after `ms` milliseconds. Use it only where the product itself waits on a timer (for
 * example a `delayOnPageChanged` option), and say so in a comment.
 */
export function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
