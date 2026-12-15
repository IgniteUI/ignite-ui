// The arrows of igScroll's custom scrollbars: a click scrolls the content by smallIncrementStep (40px
// by default) that way, and the thumb follows; a mouse button held on an arrow goes on scrolling, a
// step every 50ms after the first 250ms, until it is released or the mouse leaves the arrow, and goes
// on again if the mouse comes back over the arrow with the button still held. The events the arrows
// fire are in events.spec.js.
//
// A click is a press and a release, and on a busy machine the release can come after the first
// 250ms: the tests therefore check each step igScroll takes (recordSteps), not only where the content
// ends up.
import { describe, expect, it } from 'vitest';
import { delay, hover, loadIgnite } from '#harness';
import {
    moveTo, outside, pointIn, pressAt, recordSteps, release, scrollbarsLook, thumbFollows,
} from './helpers.js';
import { mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** igScroll's hold timer scrolls a step every this many ms while a button is held on an arrow. */
const HOLD_STEP = 50;

// The content is 800 × 1375 px in a 600 × 400 px element: it scrolls 975px down and 200px right.
const arrows = [
    { name: 'down', part: 'arrowDown', bar: 'vBar', axis: 'vertical', step: { top: 40, left: 0 } },
    { name: 'up', part: 'arrowUp', bar: 'vBar', axis: 'vertical', step: { top: -40, left: 0 } },
    { name: 'left', part: 'arrowLeft', bar: 'hBar', axis: 'horizontal', step: { top: 0, left: -40 } },
    { name: 'right', part: 'arrowRight', bar: 'hBar', axis: 'horizontal', step: { top: 0, left: 40 } },
];
const arrow = (name) => arrows.find((row) => row.name === name);

describe('igScroll scrollbar arrows', () => {
    it.each([
        { ...arrow('down'), from: { top: 0, left: 0 } },
        { ...arrow('up'), from: { top: 80, left: 0 } },
        { ...arrow('left'), from: { top: 0, left: 100 } },
        { ...arrow('right'), from: { top: 0, left: 0 } },
    ])('scrolls the content $name by smallIncrementStep when the $name arrow is clicked, and moves the thumb with it', async ({ part, bar, axis, step, from }) => {
        const $scroll = mountScroll({ scrollTop: from.top, scrollLeft: from.left });
        const p = parts($scroll);
        await hover(p[bar]());
        await expect.poll(() => scrollbarsLook($scroll).arrows).toBe('shown');
        const record = recordSteps($scroll);

        await pressAt(pointIn(p[part]()));
        await release();

        const steps = record.steps();
        expect(steps[0]).toEqual(step);
        expect(steps.every((each) => each.top === step.top && each.left === step.left)).toBe(true);
        expect(scrolled($scroll)).toEqual({
            top: from.top + steps.length * step.top,
            left: from.left + steps.length * step.left,
        });
        await thumbFollows($scroll, axis);
    });

    it.each([
        { ...arrow('down'), end: 'bottom', at: { top: 975, left: 0 } },
        { ...arrow('up'), end: 'top', at: { top: 0, left: 0 } },
        { ...arrow('left'), end: 'left end', at: { top: 0, left: 0 } },
        { ...arrow('right'), end: 'right end', at: { top: 0, left: 200 } },
    ])('does not scroll the content when the $name arrow is clicked with the content at the $end', async ({ part, bar, at }) => {
        const $scroll = mountScroll({ scrollTop: at.top, scrollLeft: at.left });
        const p = parts($scroll);
        expect(scrolled($scroll)).toEqual(at);
        await hover(p[bar]());
        await expect.poll(() => scrollbarsLook($scroll).arrows).toBe('shown');

        await pressAt(pointIn(p[part]()));
        await release();

        expect(scrolled($scroll)).toEqual(at);
    });

    it.each([
        { ...arrow('up'), end: 'top', from: { top: 40, left: 0 } },
        { ...arrow('left'), end: 'left end', from: { top: 0, left: 40 } },
    ])('scrolls the content to the $end when the $name arrow is clicked a smallIncrementStep from it', async ({ part, axis, from }) => {
        const $scroll = mountScroll({ scrollTop: from.top, scrollLeft: from.left });

        await pressAt(pointIn(parts($scroll)[part]()));
        await release();

        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
        await thumbFollows($scroll, axis);
    });

    // A 5000 × 5000 px content: room for many steps either way.
    const room = { scrollHeight: 5000, scrollWidth: 5000 };

    it.each([
        { ...arrow('down'), from: { top: 0, left: 0 } },
        { ...arrow('up'), from: { top: 2000, left: 0 } },
        { ...arrow('left'), from: { top: 0, left: 2000 } },
        { ...arrow('right'), from: { top: 0, left: 0 } },
    ])('goes on scrolling the content $name a smallIncrementStep at a time while the mouse button is held on the $name arrow, and stops when it is released', async ({ part, step, from }) => {
        const $scroll = mountScroll({ ...room, scrollTop: from.top, scrollLeft: from.left });
        const record = recordSteps($scroll);

        await pressAt(pointIn(parts($scroll)[part]()));
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(3);
        await release();
        const held = record.steps();
        // The hold timer (_holdTimeoutID) would have scrolled several more steps by now.
        await delay(HOLD_STEP * 4);

        expect(held.every((each) => each.top === step.top && each.left === step.left)).toBe(true);
        expect(record.steps()).toEqual(held);
        expect(scrolled($scroll)).toEqual({
            top: from.top + held.length * step.top,
            left: from.left + held.length * step.left,
        });
    });

    it.each([
        { ...arrow('down'), from: { top: 0, left: 0 } },
        { ...arrow('up'), from: { top: 2000, left: 0 } },
        { ...arrow('left'), from: { top: 0, left: 2000 } },
        { ...arrow('right'), from: { top: 0, left: 0 } },
    ])('does not scroll again when the mouse, held on the $name arrow, leaves the igScroll, is released there and comes back over the arrow', async ({ part, from }) => {
        const $outside = outside();
        const $scroll = mountScroll({ ...room, scrollTop: from.top, scrollLeft: from.left });
        const record = recordSteps($scroll);
        const onArrow = pointIn(parts($scroll)[part]());
        await pressAt(onArrow);
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);

        await moveTo(pointIn($outside));
        await release();
        const where = scrolled($scroll);
        await moveTo(onArrow);
        // A button still held over the arrow scrolls at once, and on with the hold timer (_holdTimeoutID).
        await delay(HOLD_STEP * 4);

        expect(scrolled($scroll)).toEqual(where);
    });

    it.each([
        { ...arrow('down'), from: { top: 0, left: 0 } },
        { ...arrow('up'), from: { top: 2000, left: 0 } },
        { ...arrow('left'), from: { top: 0, left: 2000 } },
        { ...arrow('right'), from: { top: 0, left: 0 } },
    ])('stops scrolling when the mouse, held on the $name arrow, leaves it, and scrolls on $name when it comes back over the arrow with the button held', async ({ part, step, from }) => {
        const $outside = outside();
        const $scroll = mountScroll({ ...room, scrollTop: from.top, scrollLeft: from.left });
        const record = recordSteps($scroll);
        const onArrow = pointIn(parts($scroll)[part]());
        await pressAt(onArrow);
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);

        await moveTo(pointIn($outside));
        const stopped = record.steps().length;
        const where = scrolled($scroll);
        // The hold timer (_holdTimeoutID) would have scrolled several more steps by now.
        await delay(HOLD_STEP * 4);
        expect(record.steps()).toHaveLength(stopped);
        expect(scrolled($scroll)).toEqual(where);

        await moveTo(onArrow);
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(stopped + 2);
        await release();

        expect(record.steps().every((each) => each.top === step.top && each.left === step.left)).toBe(true);
    });
});
