// igScroll's native scrollbars (scrollbarType "native"): elements of their own beside the container,
// which the browser scrolls. Scrolling one scrolls the content along, and the page scrolling the
// container moves them along. Which scrollbars render, and switching between the scrollbar types, are
// in rendering.spec.js and scrollbar-type.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { scrollNatively } from './helpers.js';
import { mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

describe('igScroll native scrollbars', () => {
    // The tests scroll the scrollbar's element as dragging its thumb does: the browser then fires
    // scroll on it.
    it.each([
        { bar: 'vertical', part: 'vBar', to: { top: 100 }, expected: { top: 100, left: 0 } },
        { bar: 'horizontal', part: 'hBar', to: { left: 100 }, expected: { top: 0, left: 100 } },
    ])('scrolls the content when its native $bar scrollbar is scrolled', async ({ part, to, expected }) => {
        const $scroll = mountScroll({ scrollbarType: 'native' });

        await scrollNatively(parts($scroll)[part](), to);

        expect(scrolled($scroll)).toEqual(expected);
        expect($scroll.igScroll('option', 'scrollTop')).toBe(expected.top);
        expect($scroll.igScroll('option', 'scrollLeft')).toBe(expected.left);
    });

    it.each([
        { bar: 'vertical', to: { top: 100 } },
        { bar: 'horizontal', to: { left: 100 } },
    ])('moves its native $bar scrollbar along when the page scrolls the container itself', async ({ to }) => {
        const $scroll = mountScroll({ scrollbarType: 'native' });
        const p = parts($scroll);

        await scrollNatively(p.container(), to);

        expect({ top: p.vBar()[0].scrollTop, left: p.hBar()[0].scrollLeft }).toEqual({ top: 0, left: 0, ...to });
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0, ...to });
    });
});
