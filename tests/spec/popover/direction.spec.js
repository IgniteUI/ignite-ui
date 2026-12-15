// igPopover: the side of its target it shows on (direction, directionPriority) and how it lines up
// with the target on that side (position).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { alignment, box, placeTarget, popoverOf, sideOf, sideOfCentre, stage } from './popover.js';

await loadIgnite({ modules: ['igPopover'] });

const DEFAULT_PRIORITY = ['bottom', 'top', 'right', 'left'];

/** A target in the middle of the viewport, with room for the popover on every side. */
const MIDDLE = { left: 400, top: 300, width: 300, height: 200 };

/** Shows the popover of a target placed on a new stage and returns the target. */
function showFor(place, options) {
    const $target = placeTarget(stage(), place, { contentTemplate: 'Content', ...options });
    $target.igPopover('show');
    return $target;
}

/**
 * Where the arrow is: whether its near edge touches the target's edge on that side, and whether its
 * centre is at the target's centre across the direction (to a pixel).
 */
function arrowPlacement($target, direction) {
    const a = box(popoverOf($target).arrow());
    const t = box($target);
    const gap = { right: a.left - t.right, left: t.left - a.right, bottom: a.top - t.bottom, top: t.top - a.bottom }[direction];
    const offCentre = direction === 'left' || direction === 'right'
        ? (a.top + a.height / 2) - (t.top + t.height / 2)
        : (a.left + a.width / 2) - (t.left + t.width / 2);
    return { touches: Math.abs(gap) <= 0.5, centred: Math.abs(offCentre) <= 1 };
}

describe('igPopover direction', () => {
    // Bug 228621: with direction "right", the popover showed above its target the first time.
    it.each([
        ['right', 'right'],
        ['left', 'left'],
        ['top', 'top'],
        ['bottom', 'bottom'],
        // The first side of the default directionPriority.
        ['auto', 'bottom'],
    ])('with direction %s, shows on the %s side of its target the first time, centred, with the arrow pointing at the target', (direction, side) => {
        const $target = showFor(MIDDLE, { direction });
        const p = popoverOf($target);

        expect(p.shown()).toBe(true);
        expect(sideOf(p.frame(), $target)).toBe(side);
        expect(p.arrowDirection()).toBe(side);
        expect(alignment(p.frame(), $target, side)).toBe('balanced');
        expect(arrowPlacement($target, side)).toEqual({ touches: true, centred: true });
    });

    it('moves to the new side when the direction changes while it shows', () => {
        const $target = showFor(MIDDLE, { direction: 'right' });
        const p = popoverOf($target);
        expect(sideOf(p.frame(), $target)).toBe('right');

        for (const [direction, side] of [['top', 'top'], ['bottom', 'bottom'], ['left', 'left'], ['auto', 'bottom'], ['right', 'right']]) {
            $target.igPopover('option', 'direction', direction);

            expect(sideOf(p.frame(), $target), `side after direction ${direction}`).toBe(side);
            expect(p.arrowDirection(), `arrow after direction ${direction}`).toBe(side);
            expect(alignment(p.frame(), $target, side), `alignment after direction ${direction}`).toBe('balanced');
        }
    });

    it.each([
        ['right', ['left', 'top', 'bottom']],
        ['left', ['right', 'bottom', 'top']],
        ['top', ['bottom', 'right', 'left']],
        ['bottom', ['top', 'left', 'right']],
    ])('shows %s when the direction says so, whatever directionPriority says (%j)', (direction, directionPriority) => {
        const $target = showFor(MIDDLE, { direction, directionPriority });

        expect(sideOf(popoverOf($target).frame(), $target)).toBe(direction);
    });

    // A target against the edge of the viewport on the side the direction names: the popover stays
    // on that side. To the right and below, it reaches past the viewport; to the left and above, it
    // is pushed back into it, over the target.
    it.each([
        ['right', { right: 20, top: 400, width: 300, height: 100 }, ['left', 'top', 'bottom']],
        ['bottom', { left: 400, bottom: 10, width: 300, height: 100 }, ['top', 'left', 'right']],
        ['left', { left: 20, top: 400, width: 300, height: 100 }, ['right', 'top', 'bottom']],
        ['top', { left: 400, top: 10, width: 300, height: 100 }, ['bottom', 'left', 'right']],
    ])('keeps to direction %s when there is no room on that side', (direction, place, directionPriority) => {
        const $target = showFor(place, { direction, directionPriority });
        const p = popoverOf($target);

        expect(p.arrowDirection()).toBe(direction);
        expect(sideOfCentre(p.frame(), $target, direction)).toBe(direction);
        if (direction === 'right' || direction === 'bottom') {
            expect(sideOf(p.frame(), $target)).toBe(direction);
        }
    });
});

describe('igPopover directionPriority', () => {
    it.each([
        ['the default when not set', undefined, DEFAULT_PRIORITY],
        ['the directions given', ['right', 'top', 'bottom'], ['right', 'top', 'bottom']],
        ['the valid directions of those given', ['wrong', 'bottom', 'verywrong', 'left'], ['bottom', 'left']],
        ['the default when none of those given is valid', ['wrong', 'verywrong'], DEFAULT_PRIORITY],
        ['the default when it is not an array', 'top', DEFAULT_PRIORITY],
    ])('is %s', (_, directionPriority, expected) => {
        const $target = placeTarget(stage(), MIDDLE, directionPriority === undefined ? {} : { directionPriority });

        expect($target.igPopover('option', 'directionPriority')).toEqual(expected);
    });

    it('keeps the valid directions when it is set at runtime', () => {
        const $target = placeTarget(stage(), MIDDLE, { directionPriority: ['wrong', 'bottom', 'verywrong', 'left'] });

        $target.igPopover('option', 'directionPriority', ['left', 'wrong', 'top', 'right']);

        expect($target.igPopover('option', 'directionPriority')).toEqual(['left', 'top', 'right']);
    });

    // Two targets: one along the top of the viewport, with no room above it or to its right (as on
    // a page where a notification bar fills the top), and one with room on every side but the left.
    const TOP_BAR = { left: 100, top: 0, right: 50, height: 100 };
    const NEAR_LEFT = { left: 5, top: 200, width: 500, height: 100 };
    it.each([
        ['the top bar', TOP_BAR, ['right', 'bottom'], 'bottom'],
        ['the top bar', TOP_BAR, ['right', 'top', 'bottom'], 'bottom'],
        ['the top bar', TOP_BAR, ['right', 'bottom', 'top'], 'bottom'],
        ['the top bar', TOP_BAR, ['top', 'right', 'left'], 'left'],
        ['the target near the left edge', NEAR_LEFT, ['right', 'left', 'bottom'], 'right'],
        ['the target near the left edge', NEAR_LEFT, ['left', 'top', 'right'], 'top'],
    ])('shows the popover of %s on the first side of %j with room: %s', (_, place, directionPriority, side) => {
        const $target = showFor(place, { directionPriority });
        const p = popoverOf($target);

        expect(sideOf(p.frame(), $target)).toBe(side);
        expect(p.arrowDirection()).toBe(side);
    });

    it('applies a directionPriority set at runtime the next time it shows', () => {
        const $target = showFor(TOP_BAR, { directionPriority: ['bottom', 'left'] });
        expect(sideOf(popoverOf($target).frame(), $target)).toBe('bottom');
        $target.igPopover('hide');

        $target.igPopover('option', 'directionPriority', ['right', 'left', 'bottom']);
        $target.igPopover('show');

        expect(sideOf(popoverOf($target).frame(), $target)).toBe('left');
    });
});

describe('igPopover position', () => {
    // A target lower than the popover, so the popover can line up with it in three ways.
    const SHORT = { left: 400, top: 400, width: 100, height: 40 };
    it.each([
        ['start', SHORT, 'start'],
        ['end', SHORT, 'end'],
        ['balanced', SHORT, 'balanced'],
        // auto: balanced when it fits, else whichever of start and end keeps it in the viewport.
        ['auto', SHORT, 'balanced'],
        ['auto', { ...SHORT, top: 10 }, 'start'],
        ['auto', { left: 400, bottom: 10, width: 100, height: 40 }, 'end'],
    ])('lines up a popover taller than its target as %s says (%j)', (position, place, expected) => {
        const $target = showFor(place, { direction: 'right', position, height: 120 });
        const p = popoverOf($target);

        expect(box(p.frame()).height).toBeGreaterThan(box($target).height);
        expect(sideOf(p.frame(), $target)).toBe('right');
        expect(alignment(p.frame(), $target, 'right')).toBe(expected);
    });
});
