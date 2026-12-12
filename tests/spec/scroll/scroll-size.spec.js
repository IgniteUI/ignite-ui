// igScroll's scrollHeight and scrollWidth options: they tell igScroll how tall and how wide the
// content is (a page that renders only what is in view uses them), so that it renders the scrollbars,
// sizes their thumbs and lets the content scroll as if it were that large.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { content } from './data.js';
import { mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** Which scrollbars `$scroll` has. */
function scrollbars($scroll) {
    const p = parts($scroll);
    return { vertical: p.vBar().length === 1, horizontal: p.hBar().length === 1 };
}

/**
 * The length of a thumb of `$scroll` (`vertical` or `horizontal`) and the length igScroll gives it:
 * as much of its track as the track is of the content's length (the content less than 15px of track).
 */
function thumbLength($scroll, axis) {
    const p = parts($scroll);
    const length = axis === 'vertical' ? 'height' : 'width';
    const track = (axis === 'vertical' ? p.vTrack() : p.hTrack())[0].getBoundingClientRect()[length];
    const contentLength = p.content()[0].getBoundingClientRect()[length];
    return {
        length: (axis === 'vertical' ? p.vThumb() : p.hThumb())[0].getBoundingClientRect()[length],
        expected: Math.max(track * track / contentLength, 15),
    };
}

describe('igScroll scrollHeight and scrollWidth', () => {
    // content.none() is 600 × 75 px, in a 600 × 400 px element: no scrollbars of its own.
    it.each([
        { options: { scrollHeight: 1000 }, bars: 'a vertical scrollbar', expected: { vertical: true, horizontal: false } },
        { options: { scrollWidth: 1000 }, bars: 'a horizontal scrollbar', expected: { vertical: false, horizontal: true } },
        { options: { scrollHeight: 1000, scrollWidth: 1000 }, bars: 'both scrollbars', expected: { vertical: true, horizontal: true } },
    ])('renders $bars for small content when it is created with $options', ({ options, expected }) => {
        const $scroll = mountScroll(options, { content: content.none() });

        expect(scrollbars($scroll)).toEqual(expected);
    });

    it.each([
        { option: 'scrollHeight', bars: 'a vertical scrollbar', expected: { vertical: true, horizontal: false } },
        { option: 'scrollWidth', bars: 'a horizontal scrollbar', expected: { vertical: false, horizontal: true } },
    ])('renders $bars for small content when $option is set high', ({ option, expected }) => {
        const $scroll = mountScroll({}, { content: content.none() });
        expect(scrollbars($scroll)).toEqual({ vertical: false, horizontal: false });

        $scroll.igScroll('option', option, 1000);

        expect(scrollbars($scroll)).toEqual(expected);
    });

    it.each([
        { option: 'scrollHeight', position: 'scrollTop', to: { top: 500, left: 0 } },
        { option: 'scrollWidth', position: 'scrollLeft', to: { top: 0, left: 200 } },
    ])('scrolls small content when it is created with a high $option and $position is set', ({ option, position, to }) => {
        const $scroll = mountScroll({ [option]: 1000 }, { content: content.none() });

        $scroll.igScroll('option', position, Math.max(to.top, to.left));

        expect(scrolled($scroll)).toEqual(to);
    });

    it.each([
        { option: 'scrollWidth', axis: 'horizontal', other: 'vertical', larger: 700, smaller: 500 },
        { option: 'scrollHeight', axis: 'vertical', other: 'horizontal', larger: 1000, smaller: 300 },
    ])('sizes the $axis thumb for $option, and removes the $axis scrollbar when $option is smaller than the element', ({ option, axis, other, larger, smaller }) => {
        // content.both() is 800 × 1375 px.
        const $scroll = mountScroll();
        const before = { [axis]: thumbLength($scroll, axis), [other]: thumbLength($scroll, other) };
        expect(before[axis].length).toBeCloseTo(before[axis].expected, 0);
        expect(before[other].length).toBeCloseTo(before[other].expected, 0);

        $scroll.igScroll('option', option, larger);

        const after = thumbLength($scroll, axis);
        expect(after.length).toBeCloseTo(after.expected, 0);
        expect(after.length).toBeGreaterThan(before[axis].length + 10);
        expect(thumbLength($scroll, other).length).toBeCloseTo(before[other].length, 1);

        $scroll.igScroll('option', option, smaller);

        expect(scrollbars($scroll)).toEqual({ [axis]: false, [other]: true });
    });
});
