// igScroll and the mouse wheel: a notch scrolls the content by wheelStep (50px by default) at once,
// or, with smoothing, about twice that over the next frames, starting slowly, speeding up and
// slowing down. The events it fires meanwhile are in events.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { recordSteps, untilStill } from './helpers.js';
import { turnWheel } from './input.js';
import { mountScroll, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

describe('igScroll mouse wheel', () => {
    it('scrolls the content down by wheelStep for a notch of the wheel', async () => {
        const $scroll = mountScroll({ smoothing: false });

        await turnWheel($scroll, 1);

        expect(scrolled($scroll)).toEqual({ top: 50, left: 0 });
    });

    it('scrolls the content down and up by wheelStep a notch, as the wheel turns', async () => {
        const $scroll = mountScroll({ smoothing: false });

        await turnWheel($scroll, 4);
        expect(scrolled($scroll)).toEqual({ top: 200, left: 0 });

        await turnWheel($scroll, -1);
        expect(scrolled($scroll)).toEqual({ top: 150, left: 0 });
    });

    it('scrolls the content down smoothly, in many small steps, for a notch of the wheel with smoothing', async () => {
        const $scroll = mountScroll({ smoothing: true });
        const record = recordSteps($scroll);

        await turnWheel($scroll, 1);
        await untilStill($scroll);

        const { top } = scrolled($scroll);
        expect(top).toBeGreaterThan(80);
        expect(top).toBeLessThan(120);
        const steps = record.steps();
        expect(steps.length).toBeGreaterThan(10);
        expect(steps.every((step) => step.left === 0 && step.top >= 0 && step.top < 20)).toBe(true);
    });

    it('scrolls the content up to the top smoothly for a notch of the wheel with smoothing, from where scrollTop put it', async () => {
        const $scroll = mountScroll({ smoothing: true, scrollTop: 80 });
        expect(scrolled($scroll)).toEqual({ top: 80, left: 0 });

        await turnWheel($scroll, -1);

        await expect.poll(() => scrolled($scroll)).toEqual({ top: 0, left: 0 });
    });
});
