// What the igScroll specs do to an igScroll beyond the keys and the clicks of the harness: the mouse
// wheel, a drag of a custom scrollbar's thumb, a touch swipe, and the page changing the size of the
// element. The arrows of the custom scrollbars take the harness's `click` (`parts($scroll).arrowRight()`
// in scroll.js): they are clickable while they are hidden, which only makes them transparent.
import { userEvent } from 'vitest/browser';
import { delay } from '#harness';
import { parts } from './scroll.js';

/** The DOM element of a jQuery object or element. */
function element(target) {
    return target?.jquery ? target[0] : target;
}

/**
 * Turns the mouse wheel over the container of `$scroll` (or over `over`, a part of it such as
 * `parts($scroll).vBar()`), a notch at a time: `notches` down, or up when less than 0, or right and
 * left with `horizontal`. Real wheel events: Chromium reports a notch of 100px as wheelDelta 120, which
 * igScroll turns into one step of `wheelStep` px (50 by default). Without `smoothing` (the default)
 * igScroll has scrolled when this resolves; with it, it scrolls over the next frames.
 */
export function turnWheel($scroll, notches, { horizontal = false, over = parts($scroll).container() } = {}) {
    const notch = Math.sign(notches) * 100;
    return userEvent.wheel(element(over), {
        delta: horizontal ? { x: notch } : { y: notch },
        times: Math.abs(notches),
    });
}

/** A whole-pixel point at the middle of `node`, in the coordinates of the page's viewport. */
function middle(node) {
    const box = node.getBoundingClientRect();
    return { x: Math.round(box.left + box.width / 2), y: Math.round(box.top + box.height / 2) };
}

/**
 * Drags the thumb of a custom scrollbar of `$scroll` with the mouse: presses the left button at the
 * middle of the thumb, moves the mouse by `y` px (the vertical thumb) or `x` px (the horizontal one)
 * in `steps` equal moves, and releases it there. igScroll follows the moves on <body> and the release
 * on the window, so the pointer may leave the scrollbar. Chromium sends one more `mousemove` at the
 * point where the button is released.
 */
export function dragThumb($scroll, { x = 0, y = 0, steps = 5 } = {}) {
    const p = parts($scroll);
    const thumb = (y ? p.vThumb() : p.hThumb())[0];
    const start = middle(thumb);
    const moves = Array.from({ length: steps }, (_, index) => ({
        coords: {
            x: start.x + Math.round(x * (index + 1) / steps),
            y: start.y + Math.round(y * (index + 1) / steps),
        },
    }));
    return userEvent.pointer([{ coords: start }, { keys: '[MouseLeft>]' }, ...moves, { keys: '[/MouseLeft]' }]);
}

/**
 * Swipes with one finger, starting at the middle of `target`: a `touchstart`, a `touchmove` for each
 * of `moves` (how far the finger moves from the last point: `{ x: 0, y: -10 }` is 10px up, which
 * scrolls the content down), `interval` ms apart, and a `touchend` right after the last move. igScroll
 * measures the speed of the finger from the time between the moves and goes on scrolling after a
 * fast swipe (inertia).
 *
 * Synthetic events: the test browser has no touch screen and Vitest's userEvent has no touch
 * gestures. They are real TouchEvents, as a browser sends them: dispatched on the element under the
 * finger where the swipe starts (the moves and the end go there too), bubbling and cancelable, with
 * the finger in `touches` and `changedTouches`. igScroll follows the finger on a desktop too (a
 * laptop with a touch screen), scrolling natively; on a touch-only device (`touchOnly()` in
 * scroll.js, called before creating it) it moves the content with a transform. Horizontally it does
 * not follow the finger for the first `swipeToleranceX` px.
 */
export async function swipe(target, moves, { interval = 10 } = {}) {
    let point = middle(element(target));
    const touched = document.elementFromPoint(point.x, point.y);
    const send = (type) => {
        const touch = new Touch({
            identifier: 1,
            target: touched,
            clientX: point.x,
            clientY: point.y,
            pageX: point.x + window.scrollX,
            pageY: point.y + window.scrollY,
            screenX: point.x,
            screenY: point.y,
        });
        const down = type === 'touchend' ? [] : [touch];
        touched.dispatchEvent(new TouchEvent(type, {
            bubbles: true,
            cancelable: true,
            composed: true,
            view: window,
            touches: down,
            targetTouches: down,
            changedTouches: [touch],
        }));
    };
    send('touchstart');
    for (const move of moves) {
        // The time between the moves is the swipe's speed to igScroll.
        await delay(interval);
        point = { x: point.x + (move.x ?? 0), y: point.y + (move.y ?? 0) };
        send('touchmove');
    }
    send('touchend');
}

/**
 * Sets the width and height (px) of the element of `$scroll`, as a page does, and resolves once
 * igScroll could react: it watches the element's `style` attribute with a MutationObserver, whose
 * callback runs before the next task. igScroll fires `resizing` and, unless that is cancelled,
 * refreshes and fires `resized`.
 */
export async function resize($scroll, { width, height } = {}) {
    $scroll.css({
        ...width === undefined ? {} : { width: `${width}px` },
        ...height === undefined ? {} : { height: `${height}px` },
    });
    await delay(0);
}
