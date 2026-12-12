// igScroll destroy: nothing of the destroyed igScroll keeps reacting to the user, or holds it in
// memory.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, press } from '#harness';
import { clickContent, mountScroll, parts, scrolled } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

/**
 * The types of the handlers jQuery holds on `element`, without the focus and blur handlers that
 * jQuery 3.4 and later keep for themselves (namespace false).
 */
const handlers = (element) => Object.entries($._data(element, 'events') ?? {})
    .flatMap(([type, list]) => list.filter((handler) => handler.namespace !== false).map(() => type));

describe('igScroll destroy', () => {
    // With modifyDOM, the default, igScroll binds its handlers on the container it inserts into the
    // element, not on the element.
    it('removes its handlers from its container, so that the keys no longer scroll it', async () => {
        const $scroll = mountScroll({}, { attributes: { tabindex: 0 } });
        const container = parts($scroll).container()[0];
        expect(handlers(container)).toContain('keydown');

        $scroll.igScroll('destroy');

        expect(handlers(container)).toEqual([]);
        await clickContent($scroll);
        await press('{ArrowDown}');
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
    });

    // The scroll handler igScroll binds on the elements given as scrollbarV and scrollbarH holds the
    // instance, and scrolling such an element scrolls the igScroll's content.
    it('removes its handlers from the elements linked as scrollbarV and scrollbarH', () => {
        const $bar = (style, inner) => $(`<div style="${style}"><div style="${inner}"></div></div>`).appendTo(fixture());
        const $vBar = $bar('width: 30px; height: 400px; overflow-y: scroll;', 'height: 1375px;');
        const $hBar = $bar('width: 600px; height: 30px; overflow-x: scroll;', 'width: 800px; height: 1px;');
        const $scroll = mountScroll({ scrollbarType: 'none', scrollbarV: $vBar, scrollbarH: $hBar });
        expect(handlers($vBar[0])).toEqual(['scroll']);
        expect(handlers($hBar[0])).toEqual(['scroll']);

        $scroll.igScroll('destroy');

        expect(handlers($vBar[0])).toEqual([]);
        expect(handlers($hBar[0])).toEqual([]);
    });

    // The linked elements belong to the page (or to igGrid, whose column fixing links the same
    // scrollbar again each time it updates): only igScroll's handlers go, every copy of them.
    it('removes its handlers from elements linked more than once, and leaves the page\'s own there', () => {
        const pageHandler = () => {};
        const $bar = (style, inner) => $(`<div style="${style}"><div style="${inner}"></div></div>`)
            .appendTo(fixture()).on('scroll', pageHandler);
        const $vBar = $bar('width: 30px; height: 400px; overflow-y: scroll;', 'height: 1375px;');
        const $hBar = $bar('width: 600px; height: 30px; overflow-x: scroll;', 'width: 800px; height: 1px;');
        const $scroll = mountScroll({ scrollbarType: 'none', scrollbarV: $vBar, scrollbarH: $hBar });
        $scroll.igScroll('option', 'scrollbarV', $vBar);
        $scroll.igScroll('option', 'scrollbarH', $hBar);
        expect(handlers($vBar[0])).toEqual(['scroll', 'scroll', 'scroll']);
        expect(handlers($hBar[0])).toEqual(['scroll', 'scroll', 'scroll']);

        $scroll.igScroll('destroy');

        const scrollHandlers = (element) => $._data(element, 'events').scroll.map((handleObj) => handleObj.handler);
        expect(scrollHandlers($vBar[0])).toEqual([pageHandler]);
        expect(scrollHandlers($hBar[0])).toEqual([pageHandler]);
    });
});
