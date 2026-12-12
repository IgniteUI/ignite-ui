// What the igScroll specs of the old scroll-test.js page need beyond scroll.js (the parts igScroll
// adds) and input.js (the wheel, a thumb drag, a swipe, a resize): how the custom scrollbars look and
// where their thumbs are, the steps igScroll scrolled by, holding the mouse button on a part of a
// scrollbar, the gesture events of Internet Explorer, and the elements a page links to an igScroll.
import { expect, onTestFinished } from 'vitest';
import { userEvent } from 'vitest/browser';
import { fixture, waitForEvent, uniqueId } from '#harness';
import { content as contents } from './data.js';
import { swipe } from './input.js';
import { parts, scrolled } from './scroll.js';

/** The DOM element of a jQuery object or element. */
function element(target) {
    return target?.jquery ? target[0] : target;
}

/**
 * How the custom scrollbars of `$scroll` look, from their computed style: each thumb `hidden`
 * (transparent), `thin` (5px) or `big` (9px), and the four arrows `shown` or `hidden`. While a
 * transition runs (0.1s) a part reads as its raw value, so poll for the look you expect.
 */
export function scrollbarsLook($scroll) {
    const p = parts($scroll);
    const thumb = ($thumb, size) => {
        const style = getComputedStyle($thumb[0]);
        if (style.opacity === '0') {
            return 'hidden';
        }
        const look = { '5px': 'thin', '9px': 'big' }[style[size]];
        return style.opacity === '0.9' && look ? look : `opacity ${style.opacity}, ${size} ${style[size]}`;
    };
    const arrows = [p.arrowUp(), p.arrowDown(), p.arrowLeft(), p.arrowRight()]
        .map(($arrow) => getComputedStyle($arrow[0]).opacity);
    const shown = { 0: 'hidden', 0.9: 'shown' }[arrows[0]];
    return {
        arrows: shown && arrows.every((opacity) => opacity === arrows[0]) ? shown : `opacities ${arrows.join(', ')}`,
        vThumb: thumb(p.vThumb(), 'width'),
        hThumb: thumb(p.hThumb(), 'height'),
    };
}

/** The box of an element as the page shows it. */
const box = (target) => element(target).getBoundingClientRect();

/**
 * Where the thumb of a custom scrollbar of `$scroll` is (`vertical` or `horizontal`), in px from the
 * start of its track, and where it belongs for how far the content is scrolled: as far along the
 * track's free length (the track less the thumb) as the content is along the length it can scroll.
 */
export function thumbPlace($scroll, axis) {
    const p = parts($scroll);
    const vertical = axis === 'vertical';
    const [start, length] = vertical ? ['top', 'height'] : ['left', 'width'];
    const track = box(vertical ? p.vTrack() : p.hTrack());
    const thumb = box(vertical ? p.vThumb() : p.hThumb());
    const room = box($scroll)[length];
    const content = box(p.content())[length];
    return {
        at: thumb[start] - track[start],
        expected: scrolled($scroll)[start] / (content - room) * (track[length] - thumb[length]),
    };
}

/** Waits until the thumb of `$scroll` on `axis` is where the content position puts it (within 1px). */
export async function thumbFollows($scroll, axis) {
    await expect.poll(() => {
        const { at, expected } = thumbPlace($scroll, axis);
        return Math.abs(at - expected);
    }, { message: `the ${axis} thumb is where the content position puts it` }).toBeLessThanOrEqual(1);
}

/**
 * How far the content of `$scroll` moved for each `scrolling` event from now on: igScroll fires
 * `scrolling` before every step it scrolls, so `steps()` lists the moves between one event and the
 * next, and from the last one to now, as `{ top, left }`.
 */
export function recordSteps($scroll) {
    const before = [];
    const onScrolling = () => {
        before.push(scrolled($scroll));
    };
    $scroll.on('igscrollscrolling', onScrolling);
    return {
        steps: () => {
            const positions = [...before, scrolled($scroll)];
            return before.map((from, index) => ({
                top: positions[index + 1].top - from.top,
                left: positions[index + 1].left - from.left,
            }));
        },
    };
}

/**
 * A whole-pixel point in `target`, in the coordinates of the page's viewport: `x` and `y` px from its
 * top left corner, or its middle.
 */
export function pointIn(target, { x, y } = {}) {
    const rect = box(target);
    return {
        x: Math.round(rect.left + (x ?? rect.width / 2)),
        y: Math.round(rect.top + (y ?? rect.height / 2)),
    };
}

let pressed = false;

/** Releases the left mouse button where the mouse is. */
export function release() {
    pressed = false;
    return userEvent.pointer({ keys: '[/MouseLeft]' });
}

/**
 * Moves the mouse to `point` (pointIn) and presses the left button there, and keeps it pressed until
 * `release` (or the end of the test, if the test stops before).
 */
export function pressAt(point) {
    if (!pressed) {
        pressed = true;
        onTestFinished(() => (pressed ? release() : undefined));
    }
    return userEvent.pointer([{ coords: point }, { keys: '[MouseLeft>]' }]);
}

/** Moves the mouse to `point` (pointIn), with the buttons as they are. */
export function moveTo(point) {
    return userEvent.pointer({ coords: point });
}

/**
 * An element of the page outside any igScroll, 200 × 50 px, to move the mouse to. Create it before
 * the igScroll, which then lies below it, clear of the mouse.
 */
export function outside() {
    return window.jQuery('<div style="width: 200px; height: 50px;"></div>').appendTo(fixture());
}

/**
 * Swipes like `swipe` (input.js), with the gesture events of Internet Explorer 10 and 11 instead of
 * touch events: MSGestureStart, an MSGestureChange for each move and MSGestureEnd, dispatched on
 * `target` with the finger's screen position, which is all igScroll reads of them. The test browser
 * has no gestures; they are MouseEvents of those names, as jQuery hands them on.
 */
export async function gestureSwipe(target, moves, { interval = 10 } = {}) {
    const node = element(target);
    let point = pointIn(node);
    const send = (type) => {
        node.dispatchEvent(new MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            view: window,
            clientX: point.x,
            clientY: point.y,
            screenX: point.x,
            screenY: point.y,
        }));
    };
    send('MSGestureStart');
    for (const move of moves) {
        // igScroll scrolls with each change; the time between them does not matter to it.
        await new Promise((resolve) => setTimeout(resolve, interval));
        point = { x: point.x + (move.x ?? 0), y: point.y + (move.y ?? 0) };
        send('MSGestureChange');
    }
    send('MSGestureEnd');
}

/** Touches `target` at its middle and lifts the finger, without moving it. */
export function tap(target) {
    return swipe(target, []);
}

/**
 * Waits until the content of `$scroll` stops moving (inertia, a smoothed wheel or a held mouse button
 * ends): until it is where it was `interval` ms before.
 */
export async function untilStill($scroll, { interval = 150, timeout = 5000 } = {}) {
    let last;
    await expect.poll(() => {
        const now = JSON.stringify(scrolled($scroll));
        const still = now === last;
        last = now;
        return still;
    }, { interval, timeout, message: 'the content stops moving' }).toBe(true);
}

/**
 * A `<div>` of the page with a unique id, `width` × `height` px with `overflow: hidden`, holding
 * `content` (HTML; see data.js), like the element of `mountScroll` but without an igScroll: an element
 * to link to an igScroll (`syncedElemsV`, `syncedElemsH`), or to create an igScroll on later.
 */
export function plainElement({ content = contents.both(), width = 600, height = 400 } = {}) {
    return window.jQuery('<div></div>')
        .attr({ id: uniqueId('scroll') })
        .css({ width: `${width}px`, height: `${height}px`, overflow: 'hidden' })
        .append(content)
        .appendTo(fixture());
}

/**
 * How far `$element` shows its content scrolled: from the top left corner of `$inner` (what it
 * scrolls) to its own, whether it scrolled natively or moved `$inner` with a transform.
 */
export function shownOf($element, $inner) {
    const outer = box($element);
    const inner = box($inner);
    return { top: Math.round(outer.top - inner.top), left: Math.round(outer.left - inner.left) };
}

/**
 * The element igScroll wraps the content of a plain element in when it links it (`syncedElemsV`,
 * `syncedElemsH`): `<id>_content`.
 */
export function linkedContent($element) {
    return window.jQuery(`#${$element.attr('id')}_content`);
}

/**
 * The markup of an igScroll that does not change the DOM (`modifyDOM: false`): a 600 × 400 element,
 * the container igScroll is created on (`overflow: hidden`), and the content inside it.
 */
export function unmodifiedScroll({ content = contents.both() } = {}) {
    const $ = window.jQuery;
    const id = uniqueId('scroll');
    const size = { width: '600px', height: '400px', overflow: 'hidden' };
    const $content = $(`<div id="${id}_content"></div>`).css({ position: 'absolute' }).append(content);
    const $container = $(`<div id="${id}_container"></div>`).css({ ...size, position: 'absolute' }).append($content);
    const $element = $(`<div id="${id}"></div>`).css({ ...size, position: 'relative' }).append($container).appendTo(fixture());
    return { $element, $container, $content };
}

/**
 * Scrolls `$element` (a native scrollbar of igScroll, or an element of the page) to `top` and `left`
 * as dragging its scrollbar does, and resolves once the browser has fired its `scroll` event.
 */
export async function scrollNatively($element, { top, left }) {
    const scrolledEvent = waitForEvent($element, 'scroll');
    if (top !== undefined) {
        $element[0].scrollTop = top;
    }
    if (left !== undefined) {
        $element[0].scrollLeft = left;
    }
    await scrolledEvent;
}
