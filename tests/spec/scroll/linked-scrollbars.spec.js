// Elements of the page linked to igScroll as its scrollbars, scrollbarV and scrollbarH (with
// scrollbarType "none"): scrolling one scrolls the content, and igScroll moves it when the content
// scrolls. With scrollOnlyVBar or scrollOnlyHBar igScroll scrolls only the linked scrollbar, and the
// page scrolls the content when the scrollbar scrolls. Elements linked to scroll along with the
// content (syncedElemsV, syncedElemsH) are in synced-elements.spec.js; what destroy leaves on linked
// scrollbars is in destroy.spec.js.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { scrollNatively, untilStill } from './helpers.js';
import { swipe, turnWheel } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

/**
 * A scrollbar of the page, like the old page's: an element that scrolls `length` px of content one
 * way (`vertical` or `horizontal`), with a native scrollbar.
 */
function pageScrollbar(axis, length) {
    const vertical = axis === 'vertical';
    const outer = vertical ?
        'overflow-x: hidden; overflow-y: auto; float: left; width: 18px; height: 385px;' :
        'overflow-x: auto; overflow-y: hidden; width: 585px; height: 18px;';
    const inner = vertical ? `width: 17px; height: ${length}px;` : `height: 17px; width: ${length}px;`;
    return $(`<div style="${outer}"><div style="${inner}"></div></div>`).appendTo(fixture());
}

/** Makes the page scroll the content of `$scroll` when `$bar` scrolls, as scrollOnlyVBar and scrollOnlyHBar expect of it. */
function pageScrollsContentWith($bar, $scroll) {
    $bar.on('scroll', (event) => {
        parts($scroll).container().scrollTop(event.target.scrollTop).scrollLeft(event.target.scrollLeft);
    });
}

/** A finger moving 52px, slowing down to a stop: no inertia. */
const slow = [3, 7, 15, 15, 6, 5, 1];

// The content is 800 × 1375 px in a 600 × 400 px element.
describe('igScroll linked scrollbars', () => {
    it.each([
        { option: 'scrollbarV', only: 'scrollOnlyVBar', axis: 'vertical', length: 1375, first: { top: 270 }, then: { top: 300 } },
        { option: 'scrollbarH', only: 'scrollOnlyHBar', axis: 'horizontal', length: 800, first: { left: 170 }, then: { left: 190 } },
    ])('leaves scrolling the content to the page when the $option it links with $only scrolls', async ({ option, only, axis, length, first, then }) => {
        const $bar = pageScrollbar(axis, length);
        const $scroll = mountScroll({ [only]: true, scrollbarType: 'none', [option]: $bar });

        await scrollNatively($bar, first);
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });

        pageScrollsContentWith($bar, $scroll);
        await scrollNatively($bar, then);
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0, ...then });
    });

    it('scrolls the scrollbarV it links with scrollOnlyVBar, not the content, for a notch of the mouse wheel', async () => {
        const $bar = pageScrollbar('vertical', 1375);
        const $scroll = mountScroll({ scrollOnlyVBar: true, scrollbarType: 'none', scrollbarV: $bar });

        await turnWheel($scroll, 1);
        await expect.poll(() => $bar[0].scrollTop).toBe(50);
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });

        pageScrollsContentWith($bar, $scroll);
        await turnWheel($scroll, 1);
        await expect.poll(() => $bar[0].scrollTop).toBe(100);
        await expect.poll(() => scrolled($scroll)).toEqual({ top: 100, left: 0 });
    });

    it('scrolls the scrollbarV it links with scrollOnlyVBar smoothly for a notch of the wheel with smoothing, and the page the content with it', async () => {
        const $bar = pageScrollbar('vertical', 1375);
        const $scroll = mountScroll({ smoothing: true, scrollOnlyVBar: true, scrollbarType: 'none', scrollbarV: $bar });
        pageScrollsContentWith($bar, $scroll);

        await turnWheel($scroll, 1);
        await untilStill($scroll);

        expect($bar[0].scrollTop).toBeGreaterThan(80);
        expect(scrolled($scroll)).toEqual({ top: $bar[0].scrollTop, left: 0 });
    });

    it('scrolls the scrollbarV it links with scrollOnlyVBar on a swipe on a touch-only device, and the page the content with it', async () => {
        touchOnly();
        const $bar = pageScrollbar('vertical', 1375);
        const $scroll = mountScroll({ scrollOnlyVBar: true, scrollbarType: 'none', scrollbarV: $bar });
        pageScrollsContentWith($bar, $scroll);

        await swipe(parts($scroll).container(), slow.map((px) => ({ y: -px })), { interval: 50 });

        await expect.poll(() => $bar[0].scrollTop).toBe(52);
        await expect.poll(() => scrolled($scroll)).toEqual({ top: 52, left: 0 });
    });

    it('scrolls the scrollbarH it links with scrollOnlyHBar on a swipe on a touch-only device, and the page the content with it', async () => {
        touchOnly();
        const $bar = pageScrollbar('horizontal', 800);
        const $scroll = mountScroll({ scrollOnlyHBar: true, scrollOnlyVBar: true, scrollbarType: 'none', scrollbarH: $bar });
        pageScrollsContentWith($bar, $scroll);

        await swipe(parts($scroll).container(), slow.map((px) => ({ x: -px })), { interval: 100 });

        // igScroll does not follow the finger sideways for the first swipeToleranceX (30) px.
        await expect.poll(() => $bar[0].scrollLeft).toBe(22);
        await expect.poll(() => scrolled($scroll)).toEqual({ top: 0, left: 22 });
    });

    it.each([
        { option: 'scrollbarV', axis: 'vertical', length: 1375, to: { top: 170 } },
        { option: 'scrollbarH', axis: 'horizontal', length: 800, to: { left: 170 } },
    ])('moves the content with a transform when the $option it links scrolls on a touch-only device', async ({ option, axis, length, to }) => {
        touchOnly();
        const $bar = pageScrollbar(axis, length);
        const $scroll = mountScroll({ scrollbarType: 'none', [option]: $bar });

        await scrollNatively($bar, to);

        expect(scrolled($scroll)).toEqual({ top: 0, left: 0, ...to });
        const container = parts($scroll).container()[0];
        expect({ top: container.scrollTop, left: container.scrollLeft }).toEqual({ top: 0, left: 0 });
    });

    it.each([
        { option: 'scrollbarH' },
        { option: 'scrollbarV' },
    ])('throws when an element that is not on the page is linked as $option', ({ option }) => {
        const $scroll = mountScroll();

        expect(() => $scroll.igScroll('option', option, $('#nowhere')))
            .toThrow('Scrollbar element that is being linked does not exists.');
    });
});
