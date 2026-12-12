// Dragging the thumbs of igScroll's custom scrollbars with the mouse: the content scrolls as far along
// its length as the thumb is dragged along its track. The thumbDragStart, thumbDragMove and
// thumbDragEnd events of a drag are in events.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { thumbFollows, thumbPlace } from './helpers.js';
import { dragThumb } from './input.js';
import { mountScroll, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

describe('igScroll scrollbar thumbs', () => {
    // A 5000 × 5000 px content: a pixel of a thumb's travel scrolls the content about 14px
    // (vertical) or 9px (horizontal).
    it.each([
        { axis: 'vertical', way: 'down', drag: { y: 50 }, along: 'top', across: 'left' },
        { axis: 'horizontal', way: 'right', drag: { x: 50 }, along: 'left', across: 'top' },
    ])('scrolls the content as far as the $axis thumb is dragged $way its track', async ({ axis, drag, along, across }) => {
        const $scroll = mountScroll({ scrollHeight: 5000, scrollWidth: 5000 });

        await dragThumb($scroll, drag);

        // The thumb is where the mouse left it, and the content as far along as the thumb.
        expect(thumbPlace($scroll, axis).at).toBeCloseTo(50, 0);
        await thumbFollows($scroll, axis);
        expect(scrolled($scroll)[along]).toBeGreaterThan(400);
        expect(scrolled($scroll)[across]).toBe(0);
    });
});
