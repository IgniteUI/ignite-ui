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
    // Known bug SCROLL-DESTROY-LEAK, #2493 (tests/README.md): _create binds the container's
    // handlers on the container it inserts (this._container.on(this._evts)), and destroy unbinds them
    // from the element (this.element.off(this._evts)). They stay, hold the instance, and the keys and
    // the mouse wheel still scroll the destroyed igScroll.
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

    // Known bug SCROLL-DESTROY-LEAK, #2493 (tests/README.md): the scroll handler that
    // _bindVScrollbar and _bindHScrollbar put on the elements given as scrollbarV and scrollbarH holds
    // the instance, and destroy does not remove it; scrolling such an element still scrolls the
    // destroyed igScroll's content.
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
});
