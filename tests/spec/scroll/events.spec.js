// igScroll's events: rendered once it is created; scrolling before and scrolled after the user scrolls
// it, with what scrolled it (smallIncrement for the arrows, bigIncrement for a page, horizontal) and how
// far (stepX, stepY); thumbDragStart, thumbDragMove and thumbDragEnd while a scrollbar's thumb is
// dragged. Cancelling scrolling (returning false) keeps the content where it is and leaves scrolled
// out; cancelling thumbDragMove does the same for the drag and leaves thumbDragEnd out.
import { describe, expect, it, vi } from 'vitest';
import { click, loadIgnite } from '#harness';
import { dragThumb, turnWheel } from './input.js';
import { mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** The `ui` argument of each call of an event handler made with vi.fn(). */
const uiOf = (handler) => handler.mock.calls.map(([, ui]) => ui);

describe('igScroll rendered', () => {
    it('fires rendered once, with its scrollbars in place and the igScroll as owner', () => {
        let barsWhenRendered;
        const rendered = vi.fn((event) => {
            const p = parts(window.jQuery(event.target));
            barsWhenRendered = { vBar: p.vBar().length, hBar: p.hBar().length };
        });

        const $scroll = mountScroll({ rendered });

        expect(rendered).toHaveBeenCalledOnce();
        expect(uiOf(rendered)[0].owner).toBe($scroll.igScroll('instance'));
        expect(barsWhenRendered).toEqual({ vBar: 1, hBar: 1 });
    });
});

describe('igScroll scrolling and scrolled', () => {
    it('fires scrolling before the mouse wheel scrolls the content, with the step it is about to scroll', async () => {
        let topWhenScrolling;
        const scrolling = vi.fn((event) => {
            topWhenScrolling = scrolled(window.jQuery(event.target)).top;
        });
        const $scroll = mountScroll({ scrolling });

        await turnWheel($scroll, 1);

        expect(uiOf(scrolling)).toEqual([{
            owner: $scroll.igScroll('instance'),
            smallIncrement: 0,
            bigIncrement: 0,
            horizontal: false,
            stepX: 0,
            stepY: 50,
        }]);
        expect(topWhenScrolling).toBe(0);
        expect(scrolled($scroll)).toEqual({ top: 50, left: 0 });
    });

    it('fires scrolled after an arrow of the horizontal scrollbar scrolled the content', async () => {
        let leftWhenScrolled;
        const scrolledHandler = vi.fn((event) => {
            leftWhenScrolled = scrolled(window.jQuery(event.target)).left;
        });
        const $scroll = mountScroll({ scrolled: scrolledHandler });

        await click(parts($scroll).arrowRight());

        expect(uiOf(scrolledHandler)).toEqual([{
            owner: $scroll.igScroll('instance'),
            smallIncrement: 1,
            bigIncrement: 0,
            horizontal: true,
        }]);
        // A click scrolls a step (40px); a mouse button held down longer than 250ms goes on scrolling.
        expect(leftWhenScrolled).toBeGreaterThan(0);
        expect(leftWhenScrolled).toBe(scrolled($scroll).left);
    });

    it('does not scroll on the mouse wheel, nor fire scrolled, when scrolling is cancelled', async () => {
        const scrolling = vi.fn(() => false);
        const scrolledHandler = vi.fn();
        const $scroll = mountScroll({ scrolling, scrolled: scrolledHandler });

        await turnWheel($scroll, 1);

        expect(scrolling).toHaveBeenCalledOnce();
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
        expect(scrolledHandler).not.toHaveBeenCalled();
    });

    // Issue #175: scrolled fired although scrolling was cancelled. It still does when scrollLeft is
    // set (the fix of 2016 left _scrollLeft out), which is not checked here.
    it('does not scroll when scrollLeft is set and scrolling is cancelled', () => {
        const scrolling = vi.fn(() => false);
        const $scroll = mountScroll({ scrolling });

        $scroll.igScroll('option', 'scrollLeft', 100);

        expect(uiOf(scrolling)).toEqual([expect.objectContaining({ horizontal: true, stepX: 100, stepY: 0 })]);
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
    });
});

describe('igScroll thumb drag events', () => {
    // A 5000px high content: the 25px thumb of the 355px track moves about 14px of content a pixel.
    const options = { scrollHeight: 5000 };
    const names = ['thumbDragStart', 'thumbDragMove', 'thumbDragEnd', 'scrolling', 'scrolled'];

    /**
     * Drags the vertical thumb 40px down and returns the events fired meanwhile, by option name, with
     * their `ui` and how far the content was scrolled down (`top`) when each fired.
     */
    async function dragDown($scroll) {
        const types = names.map((name) => `igscroll${name.toLowerCase()}`);
        const fired = [];
        $scroll.on(types.join(' '), (event, ui) => {
            fired.push({ name: names[types.indexOf(event.type)], ui, top: scrolled($scroll).top });
        });
        await dragThumb($scroll, { y: 40 });
        return fired;
    }

    it('fires thumbDragStart when a drag of the vertical thumb starts, before the content scrolls', async () => {
        const $scroll = mountScroll(options);

        const fired = await dragDown($scroll);

        expect(fired.filter(({ name }) => name === 'thumbDragStart')).toEqual([
            { name: 'thumbDragStart', ui: { owner: $scroll.igScroll('instance'), horizontal: false }, top: 0 },
        ]);
    });

    it('fires thumbDragMove as the vertical thumb moves, with how far the content is about to scroll', async () => {
        const $scroll = mountScroll(options);

        const moves = (await dragDown($scroll)).filter(({ name }) => name === 'thumbDragMove');

        // The thumb moved 40px of its 330px of travel: the content scrolled about 560px of its 4600px.
        expect(scrolled($scroll).top).toBeGreaterThan(500);
        expect(moves.length).toBeGreaterThan(1);
        // Where the content was at each move, and where the drag left it.
        const tops = [...moves.map(({ top }) => top), scrolled($scroll).top];
        moves.forEach(({ ui, top }, index) => {
            expect(ui).toEqual({ owner: $scroll.igScroll('instance'), horizontal: false, stepX: 0, stepY: expect.any(Number) });
            // igScroll scrolls by fractions of a pixel; the page shows whole ones.
            const scrolledBy = tops[index + 1] - top;
            expect(Math.abs(scrolledBy - ui.stepY), `move ${index + 1}: stepY ${ui.stepY}, scrolled ${scrolledBy}px`).toBeLessThanOrEqual(1);
        });
    });

    it('fires thumbDragEnd when the mouse button is released after a drag of the vertical thumb', async () => {
        const $scroll = mountScroll(options);

        const fired = await dragDown($scroll);

        expect(fired.filter(({ name }) => name === 'thumbDragEnd').map(({ ui }) => ui)).toEqual([
            { owner: $scroll.igScroll('instance'), horizontal: false },
        ]);
    });

    it('fires thumbDragStart, then thumbDragMove and scrolling for each move, then thumbDragEnd and scrolled', async () => {
        const $scroll = mountScroll(options);

        const order = (await dragDown($scroll)).map(({ name }) => name);

        const moves = (order.length - 3) / 2;
        expect(moves).toBeGreaterThan(1);
        expect(order).toEqual([
            'thumbDragStart',
            ...Array.from({ length: moves }, () => ['thumbDragMove', 'scrolling']).flat(),
            'thumbDragEnd',
            'scrolled',
        ]);
    });

    it('does not scroll, nor fire thumbDragEnd, when thumbDragMove is cancelled', async () => {
        const thumbDragMove = vi.fn(() => false);
        const thumbDragEnd = vi.fn();
        const $scroll = mountScroll({ ...options, thumbDragMove, thumbDragEnd });

        await dragThumb($scroll, { y: 40 });

        expect(thumbDragMove).toHaveBeenCalled();
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
        expect(thumbDragEnd).not.toHaveBeenCalled();
    });
});
