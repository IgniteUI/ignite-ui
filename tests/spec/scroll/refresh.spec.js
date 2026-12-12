// igScroll's refresh method: after the page changed the size of the element, it fits its container
// and its scrollbars to the new size, and adds or removes a scrollbar the content now needs or no
// longer needs. igScroll also refreshes by itself when the element's style changes: that is in
// resize.spec.js (the resizing and resized events) and resize-scrollbars.spec.js (the scrollbars).
// The tests here call refresh right after changing the size, before igScroll notices the change.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { content } from './data.js';
import { mountScroll, parts } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

/** The size of an element as the page shows it (px). */
function size($element) {
    const { width, height } = $element[0].getBoundingClientRect();
    return { width, height };
}

/** Sets the element's size and refreshes igScroll right away. */
function resizeAndRefresh($scroll, { width, height }) {
    $scroll.css({ width: `${width}px`, height: `${height}px` });
    $scroll.igScroll('refresh');
}

describe('igScroll refresh', () => {
    it.each([
        { change: 'smaller', to: { width: 500, height: 300 } },
        { change: 'larger', to: { width: 700, height: 500 } },
    ])('fits its container and custom scrollbars to the element when it got $change', ({ to }) => {
        const $scroll = mountScroll();
        const p = parts($scroll);
        const before = { vThumb: size(p.vThumb()).height, hThumb: size(p.hThumb()).width };

        resizeAndRefresh($scroll, to);

        expect(size(p.container())).toEqual(to);
        expect(size(p.vBar()).height).toBe(to.height);
        expect(size(p.hBar()).width).toBe(to.width);
        // Each track leaves room for its two arrows and for the other scrollbar, 15px each.
        expect(size(p.vTrack()).height).toBeCloseTo(to.height - 45, 0);
        expect(size(p.hTrack()).width).toBeCloseTo(to.width - 45, 0);
        // A shorter track gets a shorter thumb, a longer one a longer thumb.
        const grew = to.height > 400;
        expect(size(p.vThumb()).height > before.vThumb).toBe(grew);
        expect(size(p.hThumb()).width > before.hThumb).toBe(grew);
    });

    it.each([
        { change: 'smaller', to: { width: 500, height: 300 } },
        { change: 'larger', to: { width: 700, height: 500 } },
    ])('fits its container and native scrollbars to the element when it got $change', ({ to }) => {
        const scrollbar = $.ig.util.getScrollWidth();
        const $scroll = mountScroll({ scrollbarType: 'native' });
        const p = parts($scroll);

        resizeAndRefresh($scroll, to);

        expect(size(p.container())).toEqual(to);
        // Each native scrollbar ends where the other one begins.
        expect(size(p.vBar()).height).toBe(to.height - scrollbar);
        expect(size(p.hBar()).width).toBe(to.width - scrollbar);
    });

    it.each([
        { axis: 'horizontal', content: 'horizontal', larger: { width: 1000, height: 400 } },
        { axis: 'vertical', content: 'vertical', larger: { width: 600, height: 2000 } },
    ])('removes the custom $axis scrollbar when the element got large enough for the content, and adds it again when it got smaller', ({ axis, content: kind, larger }) => {
        const $scroll = mountScroll({ scrollbarType: 'custom' }, { content: content[kind]() });
        const bar = () => (axis === 'vertical' ? parts($scroll).vBar() : parts($scroll).hBar());
        expect(bar()).toHaveLength(1);

        resizeAndRefresh($scroll, larger);
        expect(bar()).toHaveLength(0);

        resizeAndRefresh($scroll, { width: 600, height: 400 });
        expect(bar()).toHaveLength(1);
        expect(bar()[0]).toHaveClass(axis === 'vertical' ? 'igscroll-vcontainer' : 'igscroll-hcontainer');
    });

    // The native scrollbars take room from the content: igScroll pads it by a scrollbar's width on
    // the side of each.
    it.each([
        { axis: 'horizontal', padding: 'padding-bottom', content: 'horizontal', width: 600, larger: { width: 1000, height: 400 } },
        { axis: 'vertical', padding: 'padding-right', content: 'vertical', width: 700, larger: { width: 700, height: 2000 } },
    ])("removes the native $axis scrollbar and the content's $padding when the element got large enough for the content", ({ axis, padding, content: kind, width, larger }) => {
        const scrollbar = $.ig.util.getScrollWidth();
        const $scroll = mountScroll({ scrollbarType: 'native' }, { content: content[kind](), width });
        const p = parts($scroll);
        const bar = () => (axis === 'vertical' ? p.vBar() : p.hBar());
        const otherBar = () => (axis === 'vertical' ? p.hBar() : p.vBar());
        const filler = () => $(`#${$scroll.attr('id')}_scrollbarFiller`);
        expect(bar()).toHaveLength(1);
        expect(otherBar()).toHaveLength(0);
        expect(p.content().css(padding)).toBe(`${scrollbar}px`);

        resizeAndRefresh($scroll, larger);

        expect(bar()).toHaveLength(0);
        expect(filler()).toHaveLength(0);
        expect(p.content().css(padding)).toBe('0px');

        resizeAndRefresh($scroll, { width, height: 400 });
        expect(bar()).toHaveLength(1);
        expect(p.content().css(padding)).toBe(`${scrollbar}px`);
    });
});
