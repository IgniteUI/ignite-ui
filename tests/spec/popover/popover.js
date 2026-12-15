// igPopover leaves its element alone and renders the popover into <body> (or `appendTo`), hidden
// until it shows:
//
//   <div class="ui-widget ui-igpopover" id="<id>_popover">               the popover
//     <div class="ui-igpopover-arrow ui-igpopover-arrow-<side>">        the arrow (`<id>_popover_arrow`)
//     <div class="ui-widget-content ui-corner-all">                     the frame (`<id>_popover_contentFrame`)
//       <div class="ui-icon ui-icon-closethick ui-igpopover-close-button">  (`<id>_popover_closeBtn`)
//       <div class="ui-igpopover-title">                                 (`<id>_popover_title`)
//       <div>                                                            the content (`<id>_popover_contentInner`)
//
// The ids are there only when the element has an id. The arrow is created on the first show when
// `direction` is "auto". Its class names the side of the popover it is on, the opposite of the side
// of the target the popover shows on: a popover to the right of its target has
// `ui-igpopover-arrow-left`. The frame is shifted by the arrow's size away from the target, so the
// arrow sits between the two.
//
// This file knows that markup and turns the geometry of the frame and its target into what a user
// sees: on which side of the target the popover shows and how it lines up with it.
import { fixture, track, uniqueId } from '#harness';

/**
 * Creates `<tag>` with a unique id (unless `id` is null) and `html` inside, in `parent` (the fixture
 * by default), with the given attributes and inline style, and initializes an igPopover on it. The
 * widget is destroyed after the test.
 */
export function createPopover(options = {}, { tag = 'div', html = '', attrs = {}, style = '', id = uniqueId('popover'), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $element = $(`<${tag}></${tag}>`).attr(attrs).attr('style', style).append(html).appendTo(parent);
    if (id) {
        $element.attr('id', id);
    }
    track($element, 'igPopover');
    return $element.igPopover(options);
}

/** The events of igPopover. */
export const POPOVER_EVENTS = ['igpopovershowing', 'igpopovershown', 'igpopoverhiding', 'igpopoverhidden'];

/**
 * A button in the bottom right corner of the viewport, in the fixture: a place to move the pointer
 * to, or to click to take the focus, away from targets and popovers.
 */
export function awayButton() {
    return window.jQuery('<button type="button">Away</button>')
        .css({ position: 'fixed', right: 0, bottom: 0, width: 60, height: 24 })
        .appendTo(fixture());
}

/** Which direction the popover shows in, from the arrow's class. */
const ARROW_CLASS_TO_DIRECTION = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' };

/** The parts of the popover of the igPopover on `$element`. Each accessor queries afresh. */
export function popoverOf($element) {
    const instance = () => $element.data('igPopover');
    const popover = () => instance().popover;
    const frame = () => popover().children('.ui-widget-content');
    return {
        instance,
        /** The popover, the element positioned next to the target. */
        popover,
        /** The arrow, or nothing before the first show when the direction is "auto". */
        arrow: () => popover().children('.ui-igpopover-arrow'),
        /** The frame around the title, the close button and the content. */
        frame,
        title: () => frame().children('.ui-igpopover-title'),
        closeButton: () => frame().children('.ui-igpopover-close-button'),
        /** The element that holds the content (what the `container` method returns). */
        content: () => $element.igPopover('container'),
        /** Whether the popover shows (it fades in and out with `display` set while it does). */
        shown: () => popover().css('display') !== 'none',
        /** Whether the popover still fades in or out. */
        animating: () => popover().is(':animated'),
        /**
         * The direction the arrow says the popover shows in relative to its target: `right` for
         * `ui-igpopover-arrow-left`.
         */
        arrowDirection() {
            const match = /ui-igpopover-arrow-(left|right|top|bottom)/.exec(this.arrow().attr('class') ?? '');
            return match ? ARROW_CLASS_TO_DIRECTION[match[1]] : null;
        },
    };
}

/** The box of an element (DOM or jQuery) in viewport coordinates; a box is returned as it is. */
export function box(element) {
    const node = element.jquery ? element[0] : element;
    return node instanceof Element ? node.getBoundingClientRect() : node;
}

/**
 * On which side of `target` the frame of the popover lies, all of it beyond the target's edge (with
 * half a pixel of slack): `top`, `bottom`, `left` or `right`, or `over` when it overlaps the target.
 */
export function sideOf(frame, target) {
    const f = box(frame);
    const t = box(target);
    if (f.left >= t.right - 0.5) {
        return 'right';
    }
    if (f.right <= t.left + 0.5) {
        return 'left';
    }
    if (f.top >= t.bottom - 0.5) {
        return 'bottom';
    }
    if (f.bottom <= t.top + 0.5) {
        return 'top';
    }
    return 'over';
}

/**
 * On which side of the centre of `target` the centre of the frame lies, along the axis of
 * `direction`: the side a popover pushed over its target by the edge of the viewport is still on.
 */
export function sideOfCentre(frame, target, direction) {
    const f = box(frame);
    const t = box(target);
    if (direction === 'left' || direction === 'right') {
        return f.left + f.width / 2 > t.left + t.width / 2 ? 'right' : 'left';
    }
    return f.top + f.height / 2 > t.top + t.height / 2 ? 'bottom' : 'top';
}

/**
 * How the frame lines up with `target` across the direction it shows in (vertically for `left` and
 * `right`, horizontally for `top` and `bottom`), to a pixel: `start` (the tops or the left edges
 * match), `end` (the bottoms or the right edges), `balanced` (the centres) or `none`.
 */
export function alignment(frame, target, direction) {
    const f = box(frame);
    const t = box(target);
    const [fStart, fEnd, tStart, tEnd] = direction === 'left' || direction === 'right'
        ? [f.top, f.bottom, t.top, t.bottom]
        : [f.left, f.right, t.left, t.right];
    const near = (a, b) => Math.abs(a - b) <= 1;
    if (near((fStart + fEnd) / 2, (tStart + tEnd) / 2)) {
        return 'balanced';
    }
    if (near(fStart, tStart)) {
        return 'start';
    }
    if (near(fEnd, tEnd)) {
        return 'end';
    }
    return 'none';
}

/** Whether `inner` lies inside `outer` (elements or boxes), with half a pixel of slack. */
export function inside(inner, outer) {
    const i = box(inner);
    const o = box(outer);
    return i.left >= o.left - 0.5 && i.top >= o.top - 0.5 && i.right <= o.right + 0.5 && i.bottom <= o.bottom + 0.5;
}

/** The viewport as a box, without the scrollbars. */
export function viewport() {
    const { clientWidth, clientHeight } = document.documentElement;
    return { left: 0, top: 0, right: clientWidth, bottom: clientHeight, width: clientWidth, height: clientHeight };
}

/**
 * A positioned `<div>` in the fixture that covers the viewport (without scrollbars), for targets
 * placed with `placeTarget`. The page does not scroll.
 */
export function stage() {
    const $ = window.jQuery;
    const { clientWidth, clientHeight } = document.documentElement;
    return $('<div></div>')
        .css({ position: 'relative', width: clientWidth, height: clientHeight })
        .appendTo(fixture());
}

/**
 * Creates an igPopover on a `<div>` placed absolutely in `$stage` with the CSS `left`, `top`,
 * `right`, `bottom`, `width` and `height` in `place` (pixels), and returns the jQuery object.
 */
export function placeTarget($stage, place, options = {}) {
    const style = Object.entries(place).map(([key, value]) => `${key}: ${value}px`).join('; ');
    return createPopover(options, { parent: $stage[0], style: `position: absolute; background: #ccc; ${style}` });
}
