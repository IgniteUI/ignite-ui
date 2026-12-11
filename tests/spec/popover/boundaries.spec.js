// igPopover with little room: it looks for a side with room in the viewport, then in the whole
// document, and keeps inside its containment.
import { afterEach, describe, expect, it } from 'vitest';
import { click, fixture, loadIgnite, waitForEvent } from '#harness';
import { alignment, box, createPopover, inside, placeTarget, popoverOf, sideOf, stage, viewport } from './popover.js';

const $ = await loadIgnite({ modules: ['igPopover'] });

/** Content 150 px high and 50 px wide: the popover needs about 175 px above or below a target. */
const TALL_CONTENT = '<div style="height: 150px; width: 50px">Content</div>';

afterEach(() => {
    window.scrollTo(0, 0);
});

describe('igPopover in the viewport', () => {
    // Bug 230963: the popover was not positioned as expected when it did not fit.
    it.each([
        ['bottom', 'below it', { left: 0, top: 0, right: 0, bottom: 200 }],
        ['top', 'above it', { left: 0, top: 200, right: 0, bottom: 0 }],
        ['right', 'to its right', { left: 0, top: 0, right: 100, bottom: 0 }],
        ['left', 'to its left', { left: 100, top: 0, right: 0, bottom: 0 }],
    ])('shows %s of a target that leaves room only %s', (side, _, place) => {
        const $target = placeTarget(stage(), place, { contentTemplate: TALL_CONTENT });

        $target.igPopover('show');

        const p = popoverOf($target);
        expect(p.arrowDirection()).toBe(side);
        expect(sideOf(p.frame(), $target)).toBe(side);
        expect(inside(p.frame(), viewport())).toBe(true);
    });
});

describe('igPopover in a document larger than the viewport', () => {
    /**
     * A page of the given CSS size at the top left of the document, which it makes larger than the
     * viewport, with a target placed in it (CSS `left`, `top`, `width`, `height`).
     */
    function pageWithTarget(size, place) {
        const $page = $('<div></div>').css({ position: 'absolute', left: 0, top: 0, ...size }).appendTo(fixture());
        const $target = createPopover({ contentTemplate: TALL_CONTENT }, {
            parent: $page[0],
            style: `position: absolute; background: #ccc; ${Object.entries(place).map(([key, value]) => `${key}: ${value}`).join('; ')}`,
        });
        return { $page, $target };
    }

    // Bug 230963: with no room anywhere in the viewport, the popover uses the room the document has
    // outside it. Each target covers the viewport, scrolled as given, and the document reaches
    // 200 px below it, 200 px above it, 100 px to its right or 100 px to its left.
    it.each([
        ['bottom', 'below', { width: '100%', height: 'calc(100vh + 200px)' }, { left: 0, top: 0, width: '100%', height: '100vh' }, [0, 0]],
        ['top', 'above', { width: '100%', height: 'calc(100vh + 200px)' }, { left: 0, top: '200px', width: '100%', height: '100vh' }, [0, 200]],
        ['right', 'to the right of', { width: 'calc(100% + 100px)', height: '100%' }, { left: 0, top: 0, width: 'calc(100% - 100px)', height: '100%' }, [0, 0]],
        ['left', 'to the left of', { width: 'calc(100% + 100px)', height: '100%' }, { left: '100px', top: 0, width: 'calc(100% - 100px)', height: '100%' }, [100, 0]],
    ])('shows %s of a target that covers the viewport when the document has room %s it', (side, _, size, place, [x, y]) => {
        const { $page, $target } = pageWithTarget(size, place);
        window.scrollTo(x, y);
        expect(inside(viewport(), $target), 'the target covers the viewport').toBe(true);

        $target.igPopover('show');

        const p = popoverOf($target);
        expect(p.arrowDirection()).toBe(side);
        expect(sideOf(p.frame(), $target)).toBe(side);
        expect(inside(p.frame(), $page)).toBe(true);
    });
});

describe('igPopover containment', () => {
    /** A 500 × 400 containment with an input in its middle, like the page of issue #1918. */
    function containmentWithInput(options) {
        const $containment = $('<div></div>')
            .css({ width: 500, height: 400, margin: '50px 0 0 100px', display: 'flex', flexFlow: 'column', alignItems: 'center', justifyContent: 'center', background: 'bisque' })
            .appendTo(fixture());
        const $input = createPopover({ containment: $containment, showOn: 'focus', ...options }, {
            tag: 'input', style: 'width: 250px', parent: $containment[0],
        });
        return { $containment, $input };
    }

    // https://github.com/IgniteUI/ignite-ui/issues/1918: with direction "right" and no room for
    // the popover to the right of the target inside the containment, the popover showed below the
    // containment. It shows over the target, inside the containment.
    it('shows a popover with direction right over its target, inside the containment, when there is no room to the right', async () => {
        const { $containment, $input } = containmentWithInput({ direction: 'right', position: 'end', height: 100, width: 300 });
        const p = popoverOf($input);
        const shown = waitForEvent($input, 'igpopovershown');

        await click($input);
        await shown;

        expect(p.arrowDirection()).toBe('right');
        expect(inside(p.frame(), $containment), 'frame inside the containment').toBe(true);
        expect(inside(p.arrow(), $containment), 'arrow inside the containment').toBe(true);
        expect(sideOf(p.frame(), $input)).toBe('over');
        expect(alignment(p.frame(), $input, 'right')).toBe('end');
    });

    it('takes the first side of directionPriority with room inside the containment', async () => {
        // About 205 px high: more than the room above and below the input inside the containment.
        const { $containment, $input } = containmentWithInput({ contentTemplate: '<div style="height: 180px; width: 50px">Content</div>' });
        const p = popoverOf($input);
        const shown = waitForEvent($input, 'igpopovershown');
        expect(viewport().bottom - box($input).bottom, 'room below the input in the viewport').toBeGreaterThan(300);

        await click($input);
        await shown;

        expect(box(p.popover()).height).toBeGreaterThan(box($input).top - box($containment).top);
        expect(box(p.popover()).height).toBeGreaterThan(box($containment).bottom - box($input).bottom);
        expect(p.arrowDirection()).toBe('right');
        expect(sideOf(p.frame(), $input)).toBe('right');
        expect(inside(p.frame(), $containment)).toBe(true);
    });
});
