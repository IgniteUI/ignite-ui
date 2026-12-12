// igScroll and touches on a touch device: it scrolls its content with the finger, unless the page has
// already handled the touches (prevented their default) on an element inside it.
import { describe, expect, it, onTestFinished } from 'vitest';
import { loadIgnite } from '#harness';
import { swipe } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** Collects the errors thrown in event handlers until the test ends. */
function collectErrors() {
    const errors = [];
    const onError = (event) => errors.push(event.error);
    window.addEventListener('error', onError);
    onTestFinished(() => window.removeEventListener('error', onError));
    return errors;
}

describe('igScroll touch', () => {
    // 52px up with the finger, slowing down at the end: the old pages' swipe.
    const swipeUp = [{ y: -3 }, { y: -7 }, { y: -15 }, { y: -15 }, { y: -6 }, { y: -5 }, { y: -1 }];

    it('does not scroll, nor throw, on a swipe whose touchstart, touchmove and touchend the page prevented', async () => {
        touchOnly();
        const errors = collectErrors();
        const $scroll = mountScroll();
        const prevent = (event) => event.preventDefault();
        const $table = parts($scroll).content().children('table').on('touchstart touchmove touchend', prevent);

        await swipe(parts($scroll).container(), swipeUp);

        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
        expect(errors).toEqual([]);

        // The same swipe scrolls the content once the page lets the touches through.
        $table.off('touchstart touchmove touchend', prevent);
        await swipe(parts($scroll).container(), swipeUp);
        expect(scrolled($scroll).top).toBeGreaterThan(0);
        expect(errors).toEqual([]);
    });
});
