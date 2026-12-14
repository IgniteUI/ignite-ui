// The igScroll specs' page: the element the old pages scrolled, and the parts igScroll adds to it.
//
// igScroll (with modifyDOM, the default) moves what its element holds into two <div>s it inserts: the
// container `<id>_container`, as large as the element, which it scrolls, and the content
// `<id>_content` inside it. A tabindex of the element is copied to the container, which then takes the
// focus and the keys. The custom scrollbars (scrollbarType "custom", the default) go next to the
// container: `<id>_vBar` holds the arrow `_vBar_arrowUp`, the track `_vBar_track` with the thumb
// `_vBar_drag`, and the arrow `_vBar_arrowDown`; `<id>_hBar` the same with `_hBar_arrowLeft` and
// `_hBar_arrowRight`. The native ones (scrollbarType "native") are `<id>_vBar` and `<id>_hBar` too,
// each with an element `_vBar_inner` / `_hBar_inner` as long as the content.
//
// On a desktop igScroll scrolls the container natively (scrollTop, scrollLeft); on a touch-only device
// (`touchOnly`) it moves the content with a CSS transform. `scrolled` reads what the page shows either
// way.
import { onTestFinished, vi } from 'vitest';
import { click, fixture, track, uniqueId } from '#harness';
import { content as contents } from './data.js';

/**
 * Makes the product see a touch-only device until the test ends: a touch screen, and scrollbars that
 * take no room. igScroll decides when it is created: it moves the content with a transform only when
 * the device is a touch device and scrollbars take no room. The test browser is a desktop Chromium
 * with 15px scrollbars (vitest.config.mjs), so a touch device alone (`isTouchDevice`, which the old
 * pages replaced) still scrolls natively here. Call it before `mountScroll`.
 */
export function touchOnly() {
    const util = window.jQuery.ig.util;
    const spies = [
        vi.spyOn(util, 'isTouchDevice').mockReturnValue(true),
        vi.spyOn(util, 'getScrollWidth').mockReturnValue(0),
        vi.spyOn(util, 'getScrollHeight').mockReturnValue(0),
    ];
    onTestFinished(() => {
        spies.forEach((spy) => spy.mockRestore());
    });
}

/**
 * Creates an igScroll with `options` on a `<div>` with a unique id, `width` × `height` px with
 * `overflow: hidden` like the old pages' element, holding `content` (HTML; see data.js) and carrying
 * `attributes` (`{ tabindex: 0 }`). The widget is destroyed after the test.
 */
export function mountScroll(options = {}, { content = contents.both(), width = 600, height = 400, attributes = {} } = {}) {
    const $element = window.jQuery('<div></div>')
        .attr({ id: uniqueId('scroll'), ...attributes })
        .css({ width: `${width}px`, height: `${height}px`, overflow: 'hidden' })
        .append(content)
        .appendTo(fixture());
    track($element, 'igScroll');
    $element.igScroll(options);
    return $element;
}

/** The parts igScroll adds to `$element`, found by their ids. Each accessor queries afresh. */
export function parts($element) {
    const $ = window.jQuery;
    const id = $element.attr('id');
    const byId = (suffix) => () => $(`#${id}${suffix}`);
    return {
        /** The element igScroll scrolls, as large as `$element`. */
        container: byId('_container'),
        /** What `$element` held, inside the container. */
        content: byId('_content'),
        /** The vertical scrollbar, custom or native. */
        vBar: byId('_vBar'),
        arrowUp: byId('_vBar_arrowUp'),
        arrowDown: byId('_vBar_arrowDown'),
        vTrack: byId('_vBar_track'),
        /** The thumb of the custom vertical scrollbar. */
        vThumb: byId('_vBar_drag'),
        /** The horizontal scrollbar, custom or native. */
        hBar: byId('_hBar'),
        arrowLeft: byId('_hBar_arrowLeft'),
        arrowRight: byId('_hBar_arrowRight'),
        hTrack: byId('_hBar_track'),
        /** The thumb of the custom horizontal scrollbar. */
        hThumb: byId('_hBar_drag'),
    };
}

/**
 * How far the content of `$element` is scrolled, as the page shows it: from the top left corner of
 * the content to that of the container, whether igScroll scrolled natively or with a transform.
 */
export function scrolled($element) {
    const p = parts($element);
    const container = p.container()[0].getBoundingClientRect();
    const content = p.content()[0].getBoundingClientRect();
    return { top: Math.round(container.top - content.top), left: Math.round(container.left - content.left) };
}

/**
 * Clicks into the scrolled area of `$element`, near its top left corner and clear of the scrollbars,
 * as a user does before using the keys. The container takes the focus if it has a tabindex.
 */
export function clickContent($element) {
    return click(parts($element).container(), { position: { x: 20, y: 20 } });
}
