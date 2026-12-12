// Setting igScroll's scrollbarType after it was created: it removes the scrollbars it had and renders
// the new ones ("custom", "native" or none), at the content's position. Which scrollbars it renders
// when it is created is in rendering.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { thumbFollows } from './helpers.js';
import { swipe } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

/** The classes of the scrollbars of `$scroll`, by kind, and whether the filler between them is there. */
function scrollbarsOf($scroll) {
    const count = (css) => $scroll.find(`.${css}`).length;
    return {
        custom: { vertical: count('igscroll-vcontainer'), horizontal: count('igscroll-hcontainer') },
        native: { vertical: count('igscroll-vnative-outer'), horizontal: count('igscroll-hnative-outer') },
        filler: $(`#${$scroll.attr('id')}_scrollbarFiller`).length,
    };
}

const none = { vertical: 0, horizontal: 0 };
const both = { vertical: 1, horizontal: 1 };

/** Where the native scrollbars of `$scroll` are scrolled to. */
function nativeBars($scroll) {
    const p = parts($scroll);
    return { top: p.vBar()[0].scrollTop, left: p.hBar()[0].scrollLeft };
}

/** A swipe of the finger 52px up and 52px to the left, slowing down to a stop (no inertia). */
const swipeDiagonally = [3, 7, 15, 15, 6, 5, 1].map((px) => ({ x: -px, y: -px }));

describe('igScroll scrollbarType', () => {
    it('replaces its custom scrollbars with native ones when scrollbarType is set to native', () => {
        const $scroll = mountScroll();
        expect(scrollbarsOf($scroll)).toEqual({ custom: both, native: none, filler: 0 });

        $scroll.igScroll('option', 'scrollbarType', 'native');

        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: both, filler: 1 });
    });

    it('renders native scrollbars when scrollbarType is set from none to native', () => {
        const $scroll = mountScroll({ scrollbarType: 'none' });
        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: none, filler: 0 });

        $scroll.igScroll('option', 'scrollbarType', 'native');

        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: both, filler: 1 });
    });

    it('removes its native scrollbars and the filler between them when scrollbarType is set from native to none', () => {
        const $scroll = mountScroll({ scrollbarType: 'native' });
        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: both, filler: 1 });

        $scroll.igScroll('option', 'scrollbarType', 'none');

        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: none, filler: 0 });
    });

    it('renders native scrollbars without the filler between them when scrollbarType is set to native on a touch-only device', () => {
        touchOnly();
        const $scroll = mountScroll({ scrollbarType: 'none' });

        $scroll.igScroll('option', 'scrollbarType', 'native');

        expect(scrollbarsOf($scroll)).toEqual({ custom: none, native: both, filler: 0 });
    });

    it('puts the native scrollbars where the content is when scrollbarType is set back to native after scrollTop and scrollLeft were set without scrollbars', async () => {
        const $scroll = mountScroll({ scrollbarType: 'native' });
        $scroll.igScroll('option', 'scrollTop', 600);
        $scroll.igScroll('option', 'scrollLeft', 100);
        await expect.poll(() => nativeBars($scroll)).toEqual({ top: 600, left: 100 });

        $scroll.igScroll('option', 'scrollbarType', 'none');
        $scroll.igScroll('option', 'scrollTop', 700);
        $scroll.igScroll('option', 'scrollLeft', 200);
        $scroll.igScroll('option', 'scrollbarType', 'native');

        expect(scrolled($scroll)).toEqual({ top: 700, left: 200 });
        expect(nativeBars($scroll)).toEqual({ top: 700, left: 200 });
    });

    it('puts the native scrollbars where the content is when scrollbarType is set to native after a swipe without scrollbars on a touch-only device', async () => {
        touchOnly();
        const $scroll = mountScroll({ scrollbarType: 'none' });
        await swipe(parts($scroll).container(), swipeDiagonally);
        // igScroll does not follow the finger sideways for the first swipeToleranceX (30) px.
        expect(scrolled($scroll)).toEqual({ top: 52, left: 22 });

        $scroll.igScroll('option', 'scrollbarType', 'native');

        expect(nativeBars($scroll)).toEqual({ top: 52, left: 22 });
    });

    it('puts the custom thumbs where the content is when scrollbarType is set back to custom after scrollTop and scrollLeft were set without scrollbars', async () => {
        const $scroll = mountScroll({ scrollbarType: 'custom' });
        $scroll.igScroll('option', 'scrollTop', 600);
        $scroll.igScroll('option', 'scrollLeft', 100);
        await thumbFollows($scroll, 'vertical');
        await thumbFollows($scroll, 'horizontal');

        $scroll.igScroll('option', 'scrollbarType', 'none');
        $scroll.igScroll('option', 'scrollTop', 700);
        $scroll.igScroll('option', 'scrollLeft', 200);
        $scroll.igScroll('option', 'scrollbarType', 'custom');

        expect(scrolled($scroll)).toEqual({ top: 700, left: 200 });
        await thumbFollows($scroll, 'vertical');
        await thumbFollows($scroll, 'horizontal');
    });
});
