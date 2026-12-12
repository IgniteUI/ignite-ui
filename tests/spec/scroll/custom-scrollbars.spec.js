// How igScroll's custom scrollbars show (scrollbarType "custom", the default): thin thumbs without
// arrows when it is created and while the mouse is over the content, big thumbs with arrows while the
// mouse is over a scrollbar, and nothing 2 seconds after the mouse has left; alwaysVisible keeps them
// shown. What the arrows, the tracks and the thumbs do is in arrows.spec.js, tracks.spec.js and
// thumbs.spec.js.
import { describe, expect, it } from 'vitest';
import { delay, hover, loadIgnite } from '#harness';
import { outside, scrollbarsLook } from './helpers.js';
import { swipe } from './input.js';
import { mountScroll, parts, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

const thin = { arrows: 'hidden', vThumb: 'thin', hThumb: 'thin' };
const big = { arrows: 'shown', vThumb: 'big', hThumb: 'big' };
const hidden = { arrows: 'hidden', vThumb: 'hidden', hThumb: 'hidden' };

/** igScroll hides its scrollbars this long after it was created or the mouse left it (ms). */
const HIDE_AFTER = 2000;

/** A swipe of the finger 52px up, slowing down to a stop (no inertia). */
const swipeUp = [3, 7, 15, 15, 6, 5, 1].map((px) => ({ y: -px }));

/**
 * Mounts an igScroll with `options` below an element outside it, which the mouse is moved to first,
 * so that the mouse starts outside the igScroll.
 */
async function mountAwayFromTheMouse(options) {
    const $outside = outside();
    await hover($outside);
    const $scroll = mountScroll(options);
    return { $scroll, $outside };
}

describe('igScroll custom scrollbars', () => {
    it('shows thin scrollbars without arrows when it is created, and hides them 2 seconds later', async () => {
        const start = performance.now();
        const { $scroll } = await mountAwayFromTheMouse();

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);
        expect(performance.now() - start).toBeGreaterThanOrEqual(HIDE_AFTER);
    });

    it('shows thin scrollbars without arrows when the mouse enters the container', async () => {
        const { $scroll } = await mountAwayFromTheMouse();
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);

        await hover(parts($scroll).container());

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);
    });

    it('hides its scrollbars 2 seconds after the mouse leaves the container', async () => {
        const { $scroll, $outside } = await mountAwayFromTheMouse();
        await hover(parts($scroll).container());
        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);
        // Half of the time after which igScroll's timer from its creation (_hideScrollbarID) hides
        // the scrollbars, which entering the container cancels: had it not, they would hide 1s after
        // the mouse leaves.
        await delay(HIDE_AFTER / 2);

        const left = performance.now();
        await hover($outside);

        expect(scrollbarsLook($scroll)).toEqual(thin);
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);
        expect(performance.now() - left).toBeGreaterThanOrEqual(HIDE_AFTER);
    });

    it('hides its scrollbars after the mouse leaves the container, and shows them again when the mouse comes back', async () => {
        const { $scroll, $outside } = await mountAwayFromTheMouse();
        await hover(parts($scroll).container());
        await hover($outside);
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);

        await hover(parts($scroll).container());

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);
    });

    it('turns the thin scrollbars big, with arrows, when the mouse moves from the container onto the vertical scrollbar', async () => {
        const { $scroll } = await mountAwayFromTheMouse();
        await hover(parts($scroll).container());
        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);

        await hover(parts($scroll).vBar());

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(big);
    });

    it('turns big scrollbars thin again, without hiding them, 2 seconds after the mouse moves from a scrollbar back into the container', async () => {
        const { $scroll } = await mountAwayFromTheMouse();
        await hover(parts($scroll).vBar());
        await expect.poll(() => scrollbarsLook($scroll)).toEqual(big);

        const back = performance.now();
        await hover(parts($scroll).container());

        expect(scrollbarsLook($scroll)).toEqual(big);
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(thin);
        expect(performance.now() - back).toBeGreaterThanOrEqual(HIDE_AFTER);
        // Leaving the scrollbar started two timers of HIDE_AFTER ms, one that makes the scrollbars thin
        // (_toSimpleScrollbarsID) and one that hides them (_hideScrollbarID); entering the container
        // cancelled the second, so they stay thin after both ran out.
        await delay(500);
        expect(scrollbarsLook($scroll)).toEqual(thin);
    });

    it('shows big scrollbars, with arrows, when the mouse enters the vertical scrollbar from outside the igScroll', async () => {
        const { $scroll } = await mountAwayFromTheMouse();
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);

        await hover(parts($scroll).vBar());

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(big);
    });
});

describe('igScroll alwaysVisible', () => {
    it('shows big scrollbars, with arrows, from the start, and keeps them after the time it hides them otherwise, when it is created with alwaysVisible', async () => {
        const { $scroll } = await mountAwayFromTheMouse({ alwaysVisible: true });

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(big);
        // igScroll's timer that hides the scrollbars HIDE_AFTER ms after it was created
        // (_hideScrollbarID) runs out meanwhile; it leaves scrollbars that are always visible.
        await delay(HIDE_AFTER + 300);
        expect(scrollbarsLook($scroll)).toEqual(big);
    });

    it('shows thin scrollbars without arrows from the start, and keeps them after a swipe, when it is created with alwaysVisible on a touch-only device', async () => {
        touchOnly();
        const { $scroll } = await mountAwayFromTheMouse({ alwaysVisible: true });
        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);

        // Without alwaysVisible igScroll hides them when the finger is lifted, and when its timer of
        // HIDE_AFTER ms after creation (_hideScrollbarID) runs out, which it does meanwhile.
        await swipe(parts($scroll).container(), swipeUp);
        await delay(HIDE_AFTER + 300);

        expect(scrollbarsLook($scroll)).toEqual(thin);
    });

    it('shows big scrollbars, with arrows, when alwaysVisible is set after they were hidden, and does not hide them when the mouse leaves', async () => {
        const { $scroll, $outside } = await mountAwayFromTheMouse();
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);

        $scroll.igScroll('option', 'alwaysVisible', true);

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(big);
        await hover(parts($scroll).container());
        await hover($outside);
        // The timer that hides the scrollbars HIDE_AFTER ms after the mouse left the container
        // (_hideScrollbarID) runs out meanwhile; it leaves scrollbars that are always visible.
        await delay(HIDE_AFTER + 300);
        const look = scrollbarsLook($scroll);
        expect(look.vThumb).not.toBe('hidden');
        expect(look.hThumb).not.toBe('hidden');
    });

    it('shows thin scrollbars without arrows when alwaysVisible is set after they were hidden on a touch-only device, and keeps them after a swipe', async () => {
        touchOnly();
        const { $scroll } = await mountAwayFromTheMouse();
        await expect.poll(() => scrollbarsLook($scroll), { timeout: HIDE_AFTER + 2000 }).toEqual(hidden);

        $scroll.igScroll('option', 'alwaysVisible', true);

        await expect.poll(() => scrollbarsLook($scroll)).toEqual(thin);
        // Without alwaysVisible igScroll hides them when the finger is lifted, and the thumbs then fade
        // out in their 0.1s opacity transition (infragistics.ui.scroll.css), which is over by now.
        await swipe(parts($scroll).container(), swipeUp);
        await delay(300);
        expect(scrollbarsLook($scroll)).toEqual(thin);
    });
});
