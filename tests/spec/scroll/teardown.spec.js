// igScroll going away, destroyed or removed from the page with its element: the handlers it put on
// <body> (the mouse moving while a thumb is dragged) and on the window (the mouse button released, the
// window resized) go with it. They hold the instance. What it leaves on its own parts is in
// destroy.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { mountScroll } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

/**
 * The handlers jQuery holds on `target`, with their type and namespace, without the focus and blur
 * handlers that jQuery 3.4 and later keep for themselves (namespace false).
 */
const handlers = (target) => Object.entries($._data(target, 'events') ?? {})
    .flatMap(([type, list]) => list.filter((handler) => handler.namespace !== false)
        .map(({ namespace, handler }) => ({ type, namespace, handler })));

/** The handlers on <body> and on the window. */
const pageHandlers = () => ({ body: handlers(document.body), window: handlers(window) });

describe('igScroll teardown', () => {
    it.each([
        { how: 'destroyed', end: ($scroll) => $scroll.igScroll('destroy') },
        { how: 'removed with its element', end: ($scroll) => $scroll.remove() },
    ])('leaves no handlers on the body or the window when it is $how', ({ end }) => {
        const before = pageHandlers();
        const $scroll = mountScroll();
        const namespace = `igscroll_${$scroll.attr('id')}`;
        const ofScroll = (list) => list.filter((handler) => handler.namespace === namespace).map(({ type }) => type).sort();
        const bound = pageHandlers();
        // One mousemove and one mouseup for each of the two custom scrollbars.
        expect(ofScroll(bound.body)).toEqual(['mousemove', 'mousemove']);
        expect(ofScroll(bound.window)).toEqual(['mouseup', 'mouseup', 'resize']);

        end($scroll);

        expect(pageHandlers()).toEqual(before);
    });
});
