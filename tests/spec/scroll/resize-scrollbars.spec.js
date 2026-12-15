// igScroll's scrollbars when the page changes the size of the element: igScroll notices the change of
// the element's style by itself, refreshes, and fits its container and scrollbars to the new size,
// removing a scrollbar the content no longer needs and adding it again when it does. resize.spec.js
// has the resizing and resized events it fires meanwhile; refresh.spec.js the refresh method.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { content } from './data.js';
import { resize } from './input.js';
import { mountScroll, parts } from './scroll.js';

const $ = await loadIgnite({ modules: ['igScroll'] });

const box = ($element) => $element[0].getBoundingClientRect();

/**
 * How `$scroll` and its custom scrollbars are laid out: the sizes of the element and the container,
 * and for each scrollbar its length and how far its track and its last arrow stop before the end of
 * the element (they leave room for the other scrollbar), or null if there is none.
 */
function customLayout($scroll) {
    const p = parts($scroll);
    const element = box($scroll);
    return {
        element: { width: element.width, height: element.height },
        container: { width: box(p.container()).width, height: box(p.container()).height },
        vBar: p.vBar().length ? {
            height: box(p.vBar()).height,
            trackGap: element.bottom - box(p.vTrack()).bottom,
            arrowGap: element.bottom - box(p.arrowDown()).bottom,
        } : null,
        hBar: p.hBar().length ? {
            width: box(p.hBar()).width,
            trackGap: element.right - box(p.hTrack()).right,
            arrowGap: element.right - box(p.arrowRight()).right,
        } : null,
    };
}

/** The layout `customLayout` reads for a `width` × `height` element with the scrollbars `bars`. */
function expectedCustomLayout({ width, height }, bars) {
    const both = bars.vertical && bars.horizontal;
    // A track leaves 15px for its arrow, and 15px more for the other scrollbar if there is one.
    const gaps = both ? { trackGap: 30, arrowGap: 15 } : { trackGap: 15, arrowGap: 0 };
    return {
        element: { width, height },
        container: { width, height },
        vBar: bars.vertical ? { height, ...gaps } : null,
        hBar: bars.horizontal ? { width, ...gaps } : null,
    };
}

/**
 * How `$scroll` and its native scrollbars are laid out: the sizes of the element and the container,
 * for each scrollbar its length and how far it stops before the end of the element, and whether the
 * filler (the square between two native scrollbars) is there.
 */
function nativeLayout($scroll) {
    const p = parts($scroll);
    const element = box($scroll);
    return {
        element: { width: element.width, height: element.height },
        container: { width: box(p.container()).width, height: box(p.container()).height },
        vBar: p.vBar().length ? { height: box(p.vBar()).height, gap: element.bottom - box(p.vBar()).bottom } : null,
        hBar: p.hBar().length ? { width: box(p.hBar()).width, gap: element.right - box(p.hBar()).right } : null,
        filler: $(`#${$scroll.attr('id')}_scrollbarFiller`).length === 1,
    };
}

/** The layout `nativeLayout` reads for a `width` × `height` element with the scrollbars `bars`. */
function expectedNativeLayout({ width, height }, bars) {
    const both = bars.vertical && bars.horizontal;
    const gap = both ? $.ig.util.getScrollWidth() : 0;
    return {
        element: { width, height },
        container: { width, height },
        vBar: bars.vertical ? { height: height - gap, gap } : null,
        hBar: bars.horizontal ? { width: width - gap, gap } : null,
        filler: both,
    };
}

const both = { vertical: true, horizontal: true };

describe('igScroll scrollbars when the element is resized', () => {
    it.each([
        { change: 'narrower', to: { width: 300, height: 400 } },
        { change: 'taller', to: { width: 600, height: 600 } },
    ])('fits its container and custom scrollbars to the element when the page makes it $change', async ({ to }) => {
        const $scroll = mountScroll();
        expect(customLayout($scroll)).toEqual(expectedCustomLayout({ width: 600, height: 400 }, both));

        await resize($scroll, to);

        expect(customLayout($scroll)).toEqual(expectedCustomLayout(to, both));
    });

    // content.both() is 800 × 1375 px, content.vertical() 600 × 875 px; the element is 400 × 400 px.
    it.each([
        { removed: 'horizontal', kept: 'vertical', content: 'both', change: 'wider', to: { width: 1200, height: 400 }, left: { vertical: true, horizontal: false } },
        { removed: 'vertical', kept: 'horizontal', content: 'vertical', change: 'taller', to: { width: 400, height: 1500 }, left: { vertical: false, horizontal: true } },
    ])('removes the custom $removed scrollbar and stretches the $kept one when the page makes the element $change than the content, and puts both back when it shrinks', async ({ content: kind, to, left }) => {
        const start = { width: 400, height: 400 };
        const $scroll = mountScroll({}, { content: content[kind](), ...start });
        expect(customLayout($scroll)).toEqual(expectedCustomLayout(start, both));

        await resize($scroll, to);
        expect(customLayout($scroll)).toEqual(expectedCustomLayout(to, left));

        await resize($scroll, start);
        expect(customLayout($scroll)).toEqual(expectedCustomLayout(start, both));
    });

    // With native scrollbars igScroll pads the content by a scrollbar's width on each side that has
    // one: content.vertical() then takes 615 × 890 px.
    it.each([
        { removed: 'horizontal', kept: 'vertical', change: 'wider', to: { width: 700, height: 400 }, left: { vertical: true, horizontal: false } },
        { removed: 'vertical', kept: 'horizontal', change: 'taller', to: { width: 400, height: 1500 }, left: { vertical: false, horizontal: true } },
    ])('removes the native $removed scrollbar and the filler, and stretches the $kept one, when the page makes the element $change than the content, and puts them back when it shrinks', async ({ to, left }) => {
        const start = { width: 400, height: 400 };
        const $scroll = mountScroll({ scrollbarType: 'native' }, { content: content.vertical(), ...start });
        expect(nativeLayout($scroll)).toEqual(expectedNativeLayout(start, both));

        await resize($scroll, to);
        expect(nativeLayout($scroll)).toEqual(expectedNativeLayout(to, left));

        await resize($scroll, start);
        expect(nativeLayout($scroll)).toEqual(expectedNativeLayout(start, both));
    });
});
