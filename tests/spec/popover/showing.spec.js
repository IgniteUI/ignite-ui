// igPopover with the mouse and the focus: it shows on mouseenter, click or focus, hides when the
// pointer or the focus leaves its target or its close button is clicked, and fires showing, shown,
// hiding and hidden on the way. Handlers can cancel showing and hiding.
import { describe, expect, it } from 'vitest';
import { click, delay, hover, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { awayButton, createPopover, POPOVER_EVENTS, popoverOf } from './popover.js';

await loadIgnite({ modules: ['igPopover'] });

/**
 * The ways a popover shows (`showOn`) and what the user does to show it and to leave its target.
 * Targets that take the focus are a button and an input; the pointer starts on the away button.
 */
const SHOW_ON = [
    { showOn: 'mouseenter', tag: 'div', show: ($target) => hover($target), leave: ($away) => hover($away), how: 'the pointer leaves' },
    { showOn: 'click', tag: 'button', show: ($target) => click($target), leave: ($away) => click($away), how: 'the target loses the focus' },
    { showOn: 'focus', tag: 'input', show: ($target) => click($target), leave: ($away) => click($away), how: 'the target loses the focus' },
];

/**
 * An away button with the pointer on it, then a target 160 × 100 at (100, 100) with a popover to
 * its right.
 */
async function setUp(options = {}, { tag = 'div' } = {}) {
    const $away = awayButton();
    await hover($away);
    const $target = createPopover({ direction: 'right', contentTemplate: 'The logo', ...options }, {
        tag, html: tag === 'div' ? 'Logo' : '', style: 'margin: 100px 0 0 100px; width: 160px; height: 100px',
    });
    return { $away, $target, p: popoverOf($target) };
}

/** Does what shows the popover and resolves once it has shown. */
async function showBy(action, $target) {
    const shown = waitForEvent($target, 'igpopovershown');
    await action($target);
    await shown;
}

describe('igPopover showing and hiding', () => {
    it.each(SHOW_ON)('shows on $showOn and fires showing, then shown', async ({ showOn, tag, show }) => {
        const { $target, p } = await setUp({ showOn }, { tag });
        const fired = recordEvents($target, POPOVER_EVENTS);
        expect(p.shown()).toBe(false);

        await showBy(show, $target);

        expect(p.shown()).toBe(true);
        expect(p.popover().css('opacity')).toBe('1');
        expect(fired.map((e) => e.type)).toEqual(['igpopovershowing', 'igpopovershown']);
        for (const { ui } of fired) {
            expect(ui.element[0]).toBe($target[0]);
            expect(ui.content).toBe('The logo');
            expect(ui.popover[0]).toBe(p.popover()[0]);
            expect(ui.owner).toBe(p.instance());
        }
    });

    it.each(SHOW_ON)('with showOn $showOn, hides when $how and fires hiding, then hidden', async ({ showOn, tag, show, leave }) => {
        const { $away, $target, p } = await setUp({ showOn }, { tag });
        await showBy(show, $target);
        const fired = recordEvents($target, POPOVER_EVENTS);
        const hidden = waitForEvent($target, 'igpopoverhidden');

        await leave($away);
        await hidden;

        expect(p.shown()).toBe(false);
        expect(fired.map((e) => e.type)).toEqual(['igpopoverhiding', 'igpopoverhidden']);
        for (const { ui } of fired) {
            expect(ui.element[0]).toBe($target[0]);
            expect(ui.content).toBe('The logo');
            expect(ui.owner).toBe(p.instance());
        }
    });

    it.each(SHOW_ON)('with showOn $showOn and closeOnBlur false, stays shown when $how', async ({ showOn, tag, show, leave }) => {
        const { $away, $target, p } = await setUp({ showOn, closeOnBlur: false }, { tag });
        await showBy(show, $target);
        const fired = recordEvents($target, POPOVER_EVENTS);

        await leave($away);
        // With showOn "click" the popover would hide on a 10 ms timer after the target loses the focus.
        await delay(100);

        expect(p.shown()).toBe(true);
        expect(fired.map((e) => e.type)).toEqual([]);
    });

    it('hides on a second click on its target with showOn click', async () => {
        const { $target, p } = await setUp({ showOn: 'click' }, { tag: 'button' });
        await showBy(click, $target);
        const hidden = waitForEvent($target, 'igpopoverhidden');

        await click($target);
        await hidden;

        expect(p.shown()).toBe(false);
    });

    it('hides when its close button is clicked', async () => {
        const { $target, p } = await setUp({ closeOnBlur: false, headerTemplate: { closeButton: true, title: 'No title' } });
        await showBy(hover, $target);
        const fired = recordEvents($target, POPOVER_EVENTS);
        const hidden = waitForEvent($target, 'igpopoverhidden');

        await click(p.closeButton());
        await hidden;

        expect(p.shown()).toBe(false);
        expect(fired.map((e) => e.type)).toEqual(['igpopoverhiding', 'igpopoverhidden']);
    });

    it('stays hidden when a showing handler cancels', async () => {
        const { $target, p } = await setUp();
        const fired = recordEvents($target, POPOVER_EVENTS);
        $target.on('igpopovershowing', () => false);

        await hover($target);

        expect(fired.map((e) => e.type)).toEqual(['igpopovershowing']);
        expect(p.shown()).toBe(false);
    });

    it('stays shown when a hiding handler cancels', async () => {
        const { $away, $target, p } = await setUp();
        await showBy(hover, $target);
        const fired = recordEvents($target, POPOVER_EVENTS);
        $target.on('igpopoverhiding', () => false);

        await hover($away);

        expect(fired.map((e) => e.type)).toEqual(['igpopoverhiding']);
        expect(p.shown()).toBe(true);
        expect(p.animating()).toBe(false);
    });
});
