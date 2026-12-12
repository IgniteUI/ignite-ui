// Swiping igScroll's content with a finger on a touch-only device: the content follows the finger
// (sideways only after the first swipeToleranceX, 30px), and after a fast swipe it goes on scrolling
// for a while and slows down (inertia), until a touch or setting scrollTop or scrollLeft stops it.
// Internet Explorer 10 and 11 send gesture events instead of touches. touch.spec.js has the swipes
// whose touch events the page prevented.
import { describe, expect, it } from 'vitest';
import { delay, loadIgnite } from '#harness';
import { gestureSwipe, tap, untilStill } from './helpers.js';
import { swipe, turnWheel } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** A finger moving 52px, slowing down to a stop: igScroll does not go on after it. */
const slow = [3, 7, 15, 15, 6, 5, 1];
/**
 * A finger moving 13px (27px sideways) fast, 1ms (10ms) apart, and lifted at speed: inertia. igScroll
 * measures the speed only between moves less than 100ms apart, so the swipes have several moves: on
 * a busy machine one of them can come late.
 */
const fast = { vertical: [2, 2, 2, 2, 2, 3], horizontal: [2, 3, 3, 3, 4, 4, 4, 4] };
const interval = { vertical: 1, horizontal: 10 };
/** A 5000 × 5000 px content, so that the inertia does not reach its end. */
const room = { scrollHeight: 5000, scrollWidth: 5000 };

const up = (moves) => moves.map((px) => ({ y: -px }));
const left = (moves) => moves.map((px) => ({ x: -px }));

/** How long the inertia of a fast swipe goes on, at least (ms; about 120 frames). */
const INERTIA = 1000;

describe('igScroll touch swipes', () => {
    it.each([
        { way: 'vertical', moves: up(slow), expected: { top: 52, left: 0 } },
        // igScroll does not follow the finger sideways for the first swipeToleranceX (30) px.
        { way: 'horizontal', moves: left(slow), expected: { top: 0, left: 22 } },
    ])('scrolls the content with the finger on a $way swipe, and stops where the finger stopped', async ({ moves, expected }) => {
        touchOnly();
        const $scroll = mountScroll();

        await swipe(parts($scroll).container(), moves);

        expect(scrolled($scroll)).toEqual(expected);
        await untilStill($scroll);
        expect(scrolled($scroll)).toEqual(expected);
    });

    it('goes on scrolling the content down after a fast vertical swipe, further than the finger moved', async () => {
        touchOnly();
        const $scroll = mountScroll(room);

        await swipe(parts($scroll).container(), up(fast.vertical), { interval: interval.vertical });

        await expect.poll(() => scrolled($scroll).top).toBeGreaterThan(13 * 3);
        const moving = scrolled($scroll).top;
        await untilStill($scroll);
        expect(scrolled($scroll).top).toBeGreaterThan(moving);
        expect(scrolled($scroll).left).toBe(0);
    });

    it('goes on scrolling the content right after a fast horizontal swipe, although the finger moved less than swipeToleranceX', async () => {
        touchOnly();
        const $scroll = mountScroll({ ...room, inertiaDuration: 0.2 });

        await swipe(parts($scroll).container(), left(fast.horizontal), { interval: interval.horizontal });

        await expect.poll(() => scrolled($scroll).left).toBeGreaterThan(0);
        await untilStill($scroll);
        expect(scrolled($scroll).left).toBeGreaterThan(0);
        expect(scrolled($scroll).top).toBe(0);
    });

    it.each([
        { way: 'vertical', moves: up(fast.vertical), along: 'top' },
        { way: 'horizontal', moves: left(fast.horizontal), along: 'left' },
    ])('stops the inertia of a fast $way swipe when the content is touched', async ({ way, moves, along }) => {
        touchOnly();
        const $scroll = mountScroll(room);
        await swipe(parts($scroll).container(), moves, { interval: interval[way] });
        await expect.poll(() => scrolled($scroll)[along]).toBeGreaterThan(30);

        await tap(parts($scroll).container());
        const where = scrolled($scroll);
        // The inertia (a requestAnimationFrame loop, _touchInertiaAnimID) would have gone on scrolling
        // for at least this long.
        await delay(INERTIA / 2);

        expect(scrolled($scroll)).toEqual(where);
    });

    it.each([
        { way: 'vertical', moves: up(fast.vertical), along: 'top', option: 'scrollTop', expected: { top: 20, left: 0 } },
        { way: 'horizontal', moves: left(fast.horizontal), along: 'left', option: 'scrollLeft', expected: { top: 0, left: 20 } },
    ])('stops the inertia of a fast $way swipe and scrolls the content to $option when it is set meanwhile', async ({ way, moves, along, option, expected }) => {
        touchOnly();
        const $scroll = mountScroll(room);
        await swipe(parts($scroll).container(), moves, { interval: interval[way] });
        await expect.poll(() => scrolled($scroll)[along]).toBeGreaterThan(30);

        $scroll.igScroll('option', option, 20);

        expect(scrolled($scroll)).toEqual(expected);
        // The inertia (a requestAnimationFrame loop, _touchInertiaAnimID) would have gone on scrolling
        // for at least this long.
        await delay(INERTIA / 2);
        expect(scrolled($scroll)).toEqual(expected);
    });

    it.each([
        { way: 'vertical', moves: up(slow), expected: { top: 52, left: 0 } },
        { way: 'horizontal', moves: left(slow), expected: { top: 0, left: 22 } },
    ])("scrolls the content with the finger on a $way swipe of Internet Explorer's gesture events", async ({ moves, expected }) => {
        touchOnly();
        const $scroll = mountScroll();

        await gestureSwipe(parts($scroll).container(), moves);

        expect(scrolled($scroll)).toEqual(expected);
    });

    it('scrolls the content on by wheelStep with the mouse wheel after a swipe', async () => {
        touchOnly();
        const $scroll = mountScroll();
        await swipe(parts($scroll).container(), up(slow));
        expect(scrolled($scroll)).toEqual({ top: 52, left: 0 });

        await turnWheel($scroll, 1);

        expect(scrolled($scroll)).toEqual({ top: 102, left: 0 });
    });
});
