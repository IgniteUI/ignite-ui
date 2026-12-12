// Elements linked to igScroll with syncedElemsV and syncedElemsH: when the content scrolls on that
// axis, they scroll along, plain elements of the page (igScroll wraps what they hold in an element of
// its own, `<id>_content`) as well as other igScrolls, also ones that link back, and also on a
// touch-only device, where igScroll moves contents with a transform. Elements linked as scrollbars
// (scrollbarV, scrollbarH) are in linked-scrollbars.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite, track } from '#harness';
import { content } from './data.js';
import {
    linkedContent, plainElement, scrollNatively, shownOf, unmodifiedScroll, untilStill,
} from './helpers.js';
import { swipe } from './input.js';
import { mountScroll, parts, scrolled, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** Creates an igScroll with `options` on an element made with `plainElement`; destroyed after the test. */
function initScroll($element, options) {
    track($element, 'igScroll');
    return $element.igScroll(options);
}

/** A finger moving 52px (and as far sideways), slowing down to a stop: no inertia. */
const slow = [3, 7, 15, 15, 6, 5, 1];
/**
 * A finger moving 13px (27px sideways) fast, 1ms (10ms) apart, and lifted at speed: inertia. igScroll
 * measures the speed only between moves less than 100ms apart, so the swipes have several moves: on
 * a busy machine one of them can come late.
 */
const fast = {
    vertical: { moves: [2, 2, 2, 2, 2, 3].map((px) => ({ y: -px })), interval: 1 },
    horizontal: { moves: [2, 3, 3, 3, 4, 4, 4, 4].map((px) => ({ x: -px })), interval: 10 },
};

const axisOf = (option) => (option === 'syncedElemsV' ? 'top' : 'left');

describe('igScroll synced elements', () => {
    it.each([
        { option: 'syncedElemsV', when: 'when it is created', later: false },
        { option: 'syncedElemsH', when: 'when it is created', later: false },
        { option: 'syncedElemsV', when: 'after it was created', later: true },
        { option: 'syncedElemsH', when: 'after it was created', later: true },
    ])('scrolls an element of the page linked with $option $when along with the content, on that axis only', ({ option, later }) => {
        const $linked = plainElement();
        const $scroll = mountScroll(later ? {} : { [option]: [$linked] });
        if (later) {
            $scroll.igScroll('option', option, [$linked]);
        }
        const along = axisOf(option);

        $scroll.igScroll('option', 'scrollTop', 100);
        $scroll.igScroll('option', 'scrollLeft', 100);

        expect(scrolled($scroll)).toEqual({ top: 100, left: 100 });
        expect(shownOf($linked, linkedContent($linked))).toEqual({ top: 0, left: 0, [along]: 100 });
    });

    it.each([
        { option: 'syncedElemsV', way: 'vertical' },
        { option: 'syncedElemsH', way: 'horizontal' },
    ])('moves the content of an element of the page linked with $option along after a fast $way swipe on a touch-only device', async ({ option, way }) => {
        touchOnly();
        const $linked = plainElement();
        const $scroll = mountScroll({ [option]: [$linked] });
        const along = axisOf(option);

        await swipe(parts($scroll).container(), fast[way].moves, { interval: fast[way].interval });
        await untilStill($scroll);

        expect(scrolled($scroll)[along]).toBeGreaterThan(13);
        expect(shownOf($linked, linkedContent($linked))).toEqual({ top: 0, left: 0, [along]: scrolled($scroll)[along] });
    });

    it.each([
        { option: 'syncedElemsV', way: 'vertically', kind: 'vertical' },
        { option: 'syncedElemsH', way: 'horizontally', kind: 'horizontal' },
    ])('moves the content of an element of the page linked with $option only $way on a diagonal swipe on a touch-only device', async ({ option, kind }) => {
        touchOnly();
        const $linked = plainElement({ content: content[kind]() });
        const $scroll = mountScroll({ [option]: [$linked] });
        const along = axisOf(option);

        await swipe(parts($scroll).container(), slow.map((px) => ({ x: -px, y: -px })));

        // igScroll does not follow the finger sideways for the first swipeToleranceX (30) px.
        expect(scrolled($scroll)).toEqual({ top: 52, left: 22 });
        expect(shownOf($linked, linkedContent($linked))).toEqual({ top: 0, left: 0, [along]: scrolled($scroll)[along] });
    });

    it.each([
        { option: 'syncedElemsV', position: 'scrollTop', device: 'a desktop', touch: false },
        { option: 'syncedElemsH', position: 'scrollLeft', device: 'a desktop', touch: false },
        { option: 'syncedElemsV', position: 'scrollTop', device: 'a touch-only device', touch: true },
        { option: 'syncedElemsH', position: 'scrollLeft', device: 'a touch-only device', touch: true },
    ])('scrolls another igScroll it links with $option, and which links it back, along when $position is set, on $device', ({ option, position, touch }) => {
        if (touch) {
            touchOnly();
        }
        // Like a page that creates the two one after the other: the first links the second before
        // the second is an igScroll.
        const $other = plainElement();
        const $scroll = mountScroll({ [option]: [$other] });
        initScroll($other, { [option]: [$scroll] });
        const expected = { top: 0, left: 0, [axisOf(option)]: 100 };

        $scroll.igScroll('option', position, 100);

        expect(scrolled($scroll)).toEqual(expected);
        expect(scrolled($other)).toEqual(expected);
        expect($scroll.igScroll('option', position)).toBe(100);
        expect($other.igScroll('option', position)).toBe(100);
    });

    it.each([
        { option: 'syncedElemsV', position: 'scrollTop' },
        { option: 'syncedElemsH', position: 'scrollLeft' },
    ])('scrolls another igScroll without modifyDOM, whose content it links with $option, along when $position is set', ({ option, position }) => {
        const first = unmodifiedScroll();
        const second = unmodifiedScroll();
        initScroll(first.$container, { modifyDOM: false, [option]: [second.$content] });
        initScroll(second.$container, { modifyDOM: false, [option]: [first.$content] });
        const expected = { top: 0, left: 0, [axisOf(option)]: 100 };

        first.$container.igScroll('option', position, 100);

        expect(shownOf(first.$container, first.$content)).toEqual(expected);
        expect(shownOf(second.$container, second.$content)).toEqual(expected);
        expect(second.$container.igScroll('option', position)).toBe(100);
    });

    it('scrolls the igScroll linked with syncedElemsV only vertically and the one linked with syncedElemsH only horizontally when its native scrollbars are scrolled', async () => {
        // The igScroll first on the page, in view, and the two it links below it.
        const $scroll = plainElement();
        const $linkedV = mountScroll();
        const $linkedH = mountScroll();
        initScroll($scroll, { scrollbarType: 'native', syncedElemsV: [$linkedV], syncedElemsH: [$linkedH] });

        // Both in one go, as the page of the old test did: once one native scrollbar has scrolled the
        // content, igScroll ignores the next scroll of the other one.
        await Promise.all([
            scrollNatively(parts($scroll).hBar(), { left: 100 }),
            scrollNatively(parts($scroll).vBar(), { top: 300 }),
        ]);

        await expect.poll(() => scrolled($scroll)).toEqual({ top: 300, left: 100 });
        expect(scrolled($linkedV)).toEqual({ top: 300, left: 0 });
        expect(scrolled($linkedH)).toEqual({ top: 0, left: 100 });
    });

    it('scrolls the igScroll linked with syncedElemsV only vertically and the one linked with syncedElemsH only horizontally on a diagonal swipe on a touch-only device', async () => {
        touchOnly();
        const $scroll = plainElement();
        const $linkedV = mountScroll();
        const $linkedH = mountScroll();
        initScroll($scroll, { syncedElemsV: [$linkedV], syncedElemsH: [$linkedH] });
        const sideways = [20, 17, 17, 17, 7, 6, 1];

        await swipe(parts($scroll).container(), slow.map((px, index) => ({ x: -sideways[index], y: -px })));

        // The finger moved 85px sideways, of which igScroll ignores swipeToleranceX (30) px.
        expect(scrolled($scroll)).toEqual({ top: 52, left: 55 });
        expect(scrolled($linkedV)).toEqual({ top: 52, left: 0 });
        expect(scrolled($linkedH)).toEqual({ top: 0, left: 55 });
    });

    it.each([
        { option: 'syncedElemsH' },
        { option: 'syncedElemsV' },
    ])('throws when an element that is not on the page is linked with $option', ({ option }) => {
        const $scroll = mountScroll();

        expect(() => $scroll.igScroll('option', option, [window.jQuery('#nowhere')]))
            .toThrow('Element that is being linked does not exists.');
    });
});
