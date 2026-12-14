// igScroll and the size of its element: when the page changes it (the element's style), igScroll
// fires resizing, then fits its container and its scrollbars to the new size and fires resized.
// Cancelling resizing (returning false) leaves igScroll as it was.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { resize } from './input.js';
import { mountScroll, parts } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** The size of an element as the page shows it (px). */
function size($element) {
    const box = $element[0].getBoundingClientRect();
    return { width: box.width, height: box.height };
}

/** What igScroll sized: its container, the scrollbars, and the horizontal thumb (% of its track). */
function sizes($scroll) {
    const p = parts($scroll);
    return {
        container: size(p.container()),
        vBarHeight: size(p.vBar()).height,
        hBarWidth: size(p.hBar()).width,
        hThumbWidth: p.hThumb()[0].style.width,
    };
}

describe('igScroll resizing and resized', () => {
    it('fires resizing and resized, and fits its container and scrollbars, when the element gets narrower', async () => {
        const $scroll = mountScroll();
        const before = sizes($scroll);
        expect(before).toEqual({ container: { width: 600, height: 400 }, vBarHeight: 400, hBarWidth: 600, hThumbWidth: expect.any(String) });
        const fired = recordEvents($scroll, ['igscrollresizing', 'igscrollresized']);

        await resize($scroll, { width: 300 });

        expect(fired.map(({ type }) => type)).toEqual(['igscrollresizing', 'igscrollresized']);
        expect(fired.map(({ ui }) => ui.owner)).toEqual([$scroll.igScroll('instance'), $scroll.igScroll('instance')]);
        const after = sizes($scroll);
        expect(size($scroll)).toEqual({ width: 300, height: 400 });
        expect(after.container).toEqual({ width: 300, height: 400 });
        expect(after.vBarHeight).toBe(400);
        expect(after.hBarWidth).toBe(300);
        // Half the width shows less of the content: the thumb takes less of its track.
        expect(parseFloat(after.hThumbWidth)).toBeLessThan(parseFloat(before.hThumbWidth));
    });

    it('leaves its container and the horizontal thumb as they were when resizing is cancelled', async () => {
        const resizing = vi.fn(() => false);
        const resized = vi.fn();
        const $scroll = mountScroll({ resizing, resized });
        const before = sizes($scroll);

        await resize($scroll, { width: 300 });

        expect(resizing).toHaveBeenCalledOnce();
        expect(resized).not.toHaveBeenCalled();
        expect(size($scroll)).toEqual({ width: 300, height: 400 });
        // The horizontal scrollbar is as wide as the element by its style sheet, refreshed or not.
        expect(sizes($scroll)).toEqual({ ...before, hBarWidth: 300 });
    });
});
