// igScroll's scrollTop and scrollLeft options: set when igScroll is created or later, they scroll the
// content there (on a desktop natively, on a touch-only device with a transform of the content);
// read, they say how far the content is scrolled, however it got there. The keys, the wheel and the
// scrollbars scroll it too (keyboard.spec.js, wheel.spec.js, arrows.spec.js, ...).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { content } from './data.js';
import { swipe, turnWheel } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** A swipe of the finger 52px up and 52px to the left, slowing down to a stop (no inertia). */
const swipeDiagonally = [3, 7, 15, 15, 6, 5, 1].map((px) => ({ x: -px, y: -px }));

describe('igScroll scrollTop and scrollLeft', () => {
    it.each([
        { device: 'a desktop', touch: false },
        { device: 'a touch-only device', touch: true },
    ])('scrolls the content to the scrollTop and scrollLeft it is created with, on $device', ({ touch }) => {
        if (touch) {
            touchOnly();
        }

        const $scroll = mountScroll({ scrollTop: 200, scrollLeft: 100 });

        expect(scrolled($scroll)).toEqual({ top: 200, left: 100 });
    });

    it('scrolls the content and its native scrollbars to the scrollTop and scrollLeft it is created with', () => {
        const $scroll = mountScroll({ scrollbarType: 'native', scrollTop: 200, scrollLeft: 100 });

        expect(scrolled($scroll)).toEqual({ top: 200, left: 100 });
        expect(parts($scroll).vBar()[0].scrollTop).toBe(200);
        expect(parts($scroll).hBar()[0].scrollLeft).toBe(100);
    });

    it.each([
        { device: 'a desktop', touch: false },
        { device: 'a touch-only device', touch: true },
    ])('leaves content smaller than the element where it is when it is created with scrollTop and scrollLeft, on $device', ({ touch }) => {
        if (touch) {
            touchOnly();
        }

        const $scroll = mountScroll({ scrollTop: 200, scrollLeft: 100 }, { content: content.none() });

        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
        // On a touch-only device the getters negate the transform's 0, which gives -0.
        expect($scroll.igScroll('option', 'scrollTop') + 0).toBe(0);
        expect($scroll.igScroll('option', 'scrollLeft') + 0).toBe(0);
    });

    it('scrolls the content when scrollTop and scrollLeft are set', () => {
        const $scroll = mountScroll();

        $scroll.igScroll('option', 'scrollTop', 500);
        expect(scrolled($scroll)).toEqual({ top: 500, left: 0 });

        $scroll.igScroll('option', 'scrollLeft', 100);
        expect(scrolled($scroll)).toEqual({ top: 500, left: 100 });
    });

    it('moves the content from the scrollTop and scrollLeft it was created with to the ones set later', () => {
        const $scroll = mountScroll({ scrollTop: 200, scrollLeft: 100 });
        expect(scrolled($scroll)).toEqual({ top: 200, left: 100 });

        $scroll.igScroll('option', 'scrollTop', 500);
        expect(scrolled($scroll)).toEqual({ top: 500, left: 100 });

        $scroll.igScroll('option', 'scrollLeft', 200);
        expect(scrolled($scroll)).toEqual({ top: 500, left: 200 });
    });

    it.each([
        { option: 'scrollTop', to: { top: 100, left: 0 } },
        { option: 'scrollLeft', to: { top: 0, left: 100 } },
    ])('moves the content with a transform, not by scrolling the container, when $option is set on a touch-only device', ({ option, to }) => {
        touchOnly();
        const $scroll = mountScroll();
        const p = parts($scroll);

        $scroll.igScroll('option', option, 100);

        expect(scrolled($scroll)).toEqual(to);
        expect({ top: p.container()[0].scrollTop, left: p.container()[0].scrollLeft }).toEqual({ top: 0, left: 0 });
        expect(p.content()[0].style.transform).toBe(`translate3d(${-to.left}px, ${-to.top}px, 0px)`);
    });

    it('says how far the content is scrolled when scrollTop and scrollLeft are read, after the mouse wheel scrolled it', async () => {
        const $scroll = mountScroll({ scrollbarType: 'native' });

        await turnWheel($scroll, 4);
        await turnWheel($scroll, 2, { horizontal: true });

        // A notch of the wheel scrolls wheelStep, 50px.
        expect(scrolled($scroll)).toEqual({ top: 200, left: 100 });
        expect($scroll.igScroll('option', 'scrollTop')).toBe(200);
        expect($scroll.igScroll('option', 'scrollLeft')).toBe(100);
    });

    it('says how far the content is scrolled when scrollTop and scrollLeft are read, after a swipe on a touch-only device', async () => {
        touchOnly();
        const $scroll = mountScroll({ scrollbarType: 'native' });

        await swipe(parts($scroll).container(), swipeDiagonally);

        // igScroll does not follow the finger sideways for the first swipeToleranceX (30) px.
        expect(scrolled($scroll)).toEqual({ top: 52, left: 22 });
        expect($scroll.igScroll('option', 'scrollTop')).toBe(52);
        expect($scroll.igScroll('option', 'scrollLeft')).toBe(22);
        // Moved with a transform: the container itself is not scrolled.
        expect(parts($scroll).container()[0].scrollTop).toBe(0);
    });
});
