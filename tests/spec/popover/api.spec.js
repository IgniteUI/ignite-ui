// igPopover methods: show and hide without the events, and the content through setContent and
// getContent.
import { describe, expect, it } from 'vitest';
import { hover, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { awayButton, createPopover, POPOVER_EVENTS, popoverOf, sideOf } from './popover.js';

await loadIgnite({ modules: ['igPopover'] });

const PLACE = 'margin: 100px 0 0 100px; width: 160px; height: 100px';

describe('igPopover methods', () => {
    it('show shows the popover next to the target given, with the content given, without the showing and shown events', async () => {
        const $target = createPopover({ direction: 'right', contentTemplate: 'The logo' }, { style: PLACE });
        const $other = createPopover({}, { style: 'margin: 100px 0 0 500px; width: 100px; height: 60px' });
        const p = popoverOf($target);
        const fired = recordEvents($target, POPOVER_EVENTS);

        $target.igPopover('show', $other, 'Shown by the API');

        expect(p.shown()).toBe(true);
        expect(p.content().text()).toBe('Shown by the API');
        expect(sideOf(p.frame(), $other)).toBe('right');
        expect($target.igPopover('target')[0]).toBe($other[0]);
        // Shown fires at the end of the fade-in.
        await expect.poll(() => p.animating()).toBe(false);
        expect(fired.map((e) => e.type)).toEqual([]);
    });

    it('hide hides the popover without the hiding and hidden events', async () => {
        const $target = createPopover({ contentTemplate: 'The logo' }, { style: PLACE });
        const p = popoverOf($target);
        $target.igPopover('show');
        await expect.poll(() => p.animating()).toBe(false);
        const fired = recordEvents($target, POPOVER_EVENTS);

        $target.igPopover('hide');

        // Hidden fires at the end of the fade-out.
        await expect.poll(() => p.shown()).toBe(false);
        expect(fired.map((e) => e.type)).toEqual([]);
    });

    it('setContent sets the content the popover shows, and getContent returns it', async () => {
        const $away = awayButton();
        await hover($away);
        const $target = createPopover({ contentTemplate: 'The logo' }, { html: 'Logo', style: PLACE });
        const p = popoverOf($target);
        expect($target.igPopover('getContent')).toBe('The logo');

        $target.igPopover('setContent', '<b>New</b> content');
        const shown = waitForEvent($target, 'igpopovershown');
        await hover($target);
        await shown;

        expect(p.content().text()).toBe('New content');
        expect($target.igPopover('getContent')).toBe('<b>New</b> content');
    });
});
