// The tracks of igScroll's custom scrollbars: a click on a track beside the thumb scrolls the content
// a page that way (bigIncrementStep, by default the element's height or width), and the thumb
// follows; a mouse button held there goes on scrolling, a page every 50ms after the first 250ms, until
// it is released or the mouse leaves the track. Dragging the thumbs is in thumbs.spec.js.
//
// A click is a press and a release, and on a busy machine the release can come after the first
// 250ms: the tests check each step igScroll takes (recordSteps), not only where the content ends up.
import { describe, expect, it } from 'vitest';
import { delay, hover, loadIgnite, trigger } from '#harness';
import {
    moveTo, outside, pointIn, pressAt, recordSteps, release, thumbFollows, thumbPlace, untilStill,
} from './helpers.js';
import { mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

/** igScroll's hold timer scrolls a page every this many ms while a button is held on a track. */
const HOLD_STEP = 50;

// The content is 800 × 1375 px in a 600 × 400 px element: it scrolls 975px down and 200px right. A
// page is 400px down, 600px across. The vertical track is 355px long, its thumb about 92px; the
// horizontal track 555px, its thumb about 385px.
describe('igScroll scrollbar tracks', () => {
    it.each([
        { way: 'down', track: 'vTrack', axis: 'vertical', where: 'below', at: { y: 300 }, from: { top: 0, left: 0 }, step: { top: 400, left: 0 } },
        { way: 'up', track: 'vTrack', axis: 'vertical', where: 'above', at: { y: 150 }, from: { top: 975, left: 0 }, step: { top: -400, left: 0 } },
        // A page across is 600px, more than the content can scroll: it scrolls to the end.
        { way: 'right', track: 'hTrack', axis: 'horizontal', where: 'right of', at: { x: 500 }, from: { top: 0, left: 0 }, step: { top: 0, left: 200 } },
        { way: 'left', track: 'hTrack', axis: 'horizontal', where: 'left of', at: { x: 50 }, from: { top: 0, left: 200 }, step: { top: 0, left: -200 } },
    ])('scrolls the content a page $way when its track is clicked $where the thumb, and moves the thumb with it', async ({ track, axis, at, from, step }) => {
        const $scroll = mountScroll({ scrollTop: from.top, scrollLeft: from.left });
        await thumbFollows($scroll, axis);
        const record = recordSteps($scroll);

        await pressAt(pointIn(parts($scroll)[track](), at));
        await release();

        expect(record.steps()[0]).toEqual(step);
        await thumbFollows($scroll, axis);
    });

    // A 20000 × 20000 px content: room for many pages either way. The thumbs are 15px (minThumbSize).
    const room = { scrollHeight: 20000, scrollWidth: 20000 };

    it.each([
        { way: 'down', track: 'vTrack', where: 'below', at: { y: 250 }, from: { top: 0, left: 0 }, step: { top: 400, left: 0 } },
        { way: 'up', track: 'vTrack', where: 'above', at: { y: 150 }, from: { top: 19600, left: 0 }, step: { top: -400, left: 0 } },
        { way: 'right', track: 'hTrack', where: 'right of', at: { x: 400 }, from: { top: 0, left: 0 }, step: { top: 0, left: 600 } },
        { way: 'left', track: 'hTrack', where: 'left of', at: { x: 150 }, from: { top: 0, left: 19400 }, step: { top: 0, left: -600 } },
    ])('goes on scrolling the content a page $way at a time while the mouse button is held on its track $where the thumb, and stops when it is released', async ({ track, at, from, step }) => {
        const $scroll = mountScroll({ ...room, scrollTop: from.top, scrollLeft: from.left });
        const record = recordSteps($scroll);

        await pressAt(pointIn(parts($scroll)[track](), at));
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(3);
        await release();
        const held = record.steps();
        // The hold timer (_holdTimeoutID) would have scrolled several more pages by now.
        await delay(HOLD_STEP * 4);

        expect(held.every((each) => each.top === step.top && each.left === step.left)).toBe(true);
        expect(record.steps()).toEqual(held);
        expect(scrolled($scroll)).toEqual({
            top: from.top + held.length * step.top,
            left: from.left + held.length * step.left,
        });
    });

    it.each([
        { way: 'down', track: 'vTrack', where: 'below', at: { y: 350 }, from: { top: 0, left: 0 } },
        { way: 'up', track: 'vTrack', where: 'above', at: { y: 150 }, from: { top: 19600, left: 0 } },
        { way: 'right', track: 'hTrack', where: 'right of', at: { x: 300 }, from: { top: 0, left: 0 } },
    ])('stops scrolling the content $way when the mouse, held on its track $where the thumb, leaves the igScroll', async ({ track, at, from }) => {
        const $outside = outside();
        const $scroll = mountScroll({ ...room, scrollTop: from.top, scrollLeft: from.left });
        const record = recordSteps($scroll);
        await pressAt(pointIn(parts($scroll)[track](), at));
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);

        await moveTo(pointIn($outside));
        const stopped = record.steps();
        const where = scrolled($scroll);
        // The hold timer (_holdTimeoutID) would have scrolled several more pages by now.
        await delay(HOLD_STEP * 4);

        expect(record.steps()).toEqual(stopped);
        expect(scrolled($scroll)).toEqual(where);
        await release();
    });

    // A 5000px content scrolled 200px a page (bigIncrementStep): each page moves the thumb less than
    // its length (the vertical one 14px of its 25px, the horizontal one 22px of its 62px), so the thumb
    // cannot step over the pointer. The points are 113px and 108px along the tracks, where the thumb
    // stops with the pointer well inside it (12px from either end of the vertical one, 41px from the
    // start of the horizontal one).
    //
    // The press is triggered at the point, which igScroll reads as offsetY or offsetX, with the mouse
    // parked outside the igScroll: after a real press the pointer stays over the track, and when the
    // thumb slides under it the browser sends mouseout and mousemove at times of its own, which end the
    // hold or move the point igScroll compares with, so that the thumb's own check is not what stops it.
    it.each([
        { axis: 'vertical', track: 'vTrack', way: 'below', options: { scrollHeight: 5000 }, at: { offsetY: 113 } },
        { axis: 'horizontal', track: 'hTrack', way: 'right of', options: { scrollWidth: 5000 }, at: { offsetX: 108 } },
    ])('stops scrolling with the thumb under the pointer when the mouse button is held on the $axis track $way the thumb', async ({ axis, track, options, at }) => {
        await hover(outside());
        const $scroll = mountScroll({ ...options, bigIncrementStep: 200 });
        const $track = parts($scroll)[track]();
        const record = recordSteps($scroll);

        trigger($track, 'mousedown', at);
        // The first page at once, the next ones from 250ms on, a page every 50ms (HOLD_STEP).
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);
        await untilStill($scroll, { interval: HOLD_STEP * 6 });
        trigger($track, 'mouseup');

        const { at: thumbStart } = thumbPlace($scroll, axis);
        const thumb = (axis === 'vertical' ? parts($scroll).vThumb() : parts($scroll).hThumb())[0].getBoundingClientRect();
        const thumbEnd = thumbStart + (axis === 'vertical' ? thumb.height : thumb.width);
        const pointer = at.offsetY ?? at.offsetX;
        expect(thumbStart, `the thumb, ${Math.round(thumbStart)} to ${Math.round(thumbEnd)}px along the track, starts before the pointer`).toBeLessThan(pointer);
        expect(thumbEnd, `the thumb, ${Math.round(thumbStart)} to ${Math.round(thumbEnd)}px along the track, ends after the pointer`).toBeGreaterThan(pointer);
    });

    // The default page (bigIncrementStep null: the element's height or width) moves each thumb here
    // 10px farther than its length: a 2000px content gives the vertical track (355px) a 63px thumb that
    // a page moves 73px, a 3000px content gives the horizontal track (555px) a 103px thumb that a page
    // moves 113px. The points, 214px and 334px along the tracks, are in the middle of the gap between
    // the thumb after the second page and after the third (209–219px, 329–339px), 5px from either side
    // on jQuery 1.9, 3 and 4 alike (1.9 rounds the thumb's length, and places the thumb with it). The
    // press is triggered at the point, with the mouse parked outside, for the reason given above.
    //
    // The hold is to end with the thumb at the pointer: on the last page before the thumb would pass
    // the pointer, or on the page with which it reaches or passes it. Either leaves the thumb less than
    // a page's move from the pointer, and the content short of its end; a hold that scrolls on leaves
    // the thumb a page or more past the pointer.
    it.each([
        { axis: 'vertical', track: 'vTrack', options: { scrollHeight: 2000 }, at: { offsetY: 214 } },
        { axis: 'horizontal', track: 'hTrack', options: { scrollWidth: 3000 }, at: { offsetX: 334 } },
    ])('stops scrolling with the thumb at the pointer when the mouse button is held on the $axis track and a page moves the thumb farther than its length', async ({ axis, track, options, at }) => {
        await hover(outside());
        const $scroll = mountScroll(options);
        const $track = parts($scroll)[track]();
        const record = recordSteps($scroll);

        trigger($track, 'mousedown', at);
        // The first page at once, the next ones from 250ms on, a page every 50ms (HOLD_STEP).
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);
        await untilStill($scroll, { interval: HOLD_STEP * 6 });
        trigger($track, 'mouseup');

        const vertical = axis === 'vertical';
        const [start, length] = vertical ? ['top', 'height'] : ['left', 'width'];
        const { at: thumbStart } = thumbPlace($scroll, axis);
        const thumbLength = (vertical ? parts($scroll).vThumb() : parts($scroll).hThumb())[0].getBoundingClientRect()[length];
        const thumbEnd = thumbStart + thumbLength;
        const trackLength = $track[0].getBoundingClientRect()[length];
        // The page is the element's length; the thumb moves as far along the track's free length (the
        // track less the thumb) as the content along the length it can scroll (thumbPlace).
        const room = $scroll[0].getBoundingClientRect()[length];
        const scrollable = (vertical ? options.scrollHeight : options.scrollWidth) - room;
        const pageMove = room / scrollable * (trackLength - thumbLength);
        const pointer = at.offsetY ?? at.offsetX;
        const away = Math.max(thumbStart - pointer, pointer - thumbEnd, 0);
        expect(away, `the thumb, ${Math.round(thumbStart)} to ${Math.round(thumbEnd)}px along the track, is no more than a page's move (${Math.round(pageMove)}px) from the pointer at ${pointer}px`).toBeLessThanOrEqual(pageMove);
        expect(scrolled($scroll)[start], 'the content stops short of its end').toBeLessThan(scrollable);
    });

    // The same towards the start of the tracks, from the end of the content: the points, 141px and
    // 221px along the tracks, are in the middle of the gap between the thumb after the second page back
    // and after the third (136–146px, 216–226px), 5px from either side on jQuery 1.9, 3 and 4 alike.
    it.each([
        { way: 'up', axis: 'vertical', track: 'vTrack', options: { scrollHeight: 2000, scrollTop: 1600 }, at: { offsetY: 141 } },
        { way: 'left', axis: 'horizontal', track: 'hTrack', options: { scrollWidth: 3000, scrollLeft: 2400 }, at: { offsetX: 221 } },
    ])('stops scrolling $way with the thumb at the pointer when the mouse button is held on the $axis track and a page moves the thumb farther than its length', async ({ axis, track, options, at }) => {
        await hover(outside());
        const $scroll = mountScroll(options);
        await thumbFollows($scroll, axis);
        const $track = parts($scroll)[track]();
        const record = recordSteps($scroll);

        trigger($track, 'mousedown', at);
        await expect.poll(() => record.steps().length).toBeGreaterThanOrEqual(2);
        await untilStill($scroll, { interval: HOLD_STEP * 6 });
        trigger($track, 'mouseup');

        const [start, length] = axis === 'vertical' ? ['top', 'height'] : ['left', 'width'];
        const { at: thumbStart } = thumbPlace($scroll, axis);
        const thumbEnd = thumbStart + parts($scroll)[track === 'vTrack' ? 'vThumb' : 'hThumb']()[0].getBoundingClientRect()[length];
        const room = $scroll[0].getBoundingClientRect()[length];
        const scrollable = (options.scrollHeight ?? options.scrollWidth) - room;
        const pageMove = room / scrollable * ($track[0].getBoundingClientRect()[length] - (thumbEnd - thumbStart));
        const pointer = at.offsetY ?? at.offsetX;
        const away = Math.max(thumbStart - pointer, pointer - thumbEnd, 0);
        expect(away, `the thumb, ${Math.round(thumbStart)} to ${Math.round(thumbEnd)}px along the track, is no more than a page's move (${Math.round(pageMove)}px) from the pointer at ${pointer}px`).toBeLessThanOrEqual(pageMove);
        expect(scrolled($scroll)[start], 'the content stops short of its start').toBeGreaterThan(0);
    });

    // A thumb is narrower than its track (9px of 15px with the mouse over the scrollbar, 5px without),
    // so a press can land on the track beside the thumb, level with it: the thumb is at the pointer
    // already, and there is no page to scroll. With the same 5000px content, the points are 1px from
    // the track's edge, 10px down the vertical track (its thumb 0–25px) and 30px along the horizontal
    // one (its thumb 0–62px).
    it.each([
        { axis: 'vertical', track: 'vTrack', options: { scrollHeight: 5000 }, at: { x: 1, y: 10 } },
        { axis: 'horizontal', track: 'hTrack', options: { scrollWidth: 5000 }, at: { x: 30, y: 1 } },
    ])('does not scroll when the mouse button is held on the $axis track beside the thumb, level with it', async ({ track, options, at }) => {
        const $scroll = mountScroll(options);
        const record = recordSteps($scroll);

        await pressAt(pointIn(parts($scroll)[track](), at));
        // The first page would come at once, the hold timer (_holdTimeoutID) more from 250ms on.
        await delay(250 + HOLD_STEP * 4);
        await release();

        expect(record.steps()).toEqual([]);
        expect(scrolled($scroll)).toEqual({ top: 0, left: 0 });
    });
});
