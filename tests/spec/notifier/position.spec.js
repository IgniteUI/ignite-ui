// igNotifier: where the popover of a notification goes next to its target.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createNotifier } from './notifier.js';

const $ = await loadIgnite({ modules: ['igNotifier'] });

describe('igNotifier position', () => {
    it('slides the popover out from its target by animationSlideDistance', async () => {
        const notifier = createNotifier({ direction: 'right', animationSlideDistance: '0' });
        notifier.call('notify', 'info');
        await notifier.settled();
        const unslid = notifier.coordinates();

        notifier.option('animationSlideDistance', 10);
        notifier.call('notify', 'info');
        await notifier.settled();

        expect(notifier.option('animationSlideDistance')).toBe(10);
        expect(notifier.coordinates()).toEqual({ top: unslid.top, left: unslid.left + 10 });
    });

    // Bug 220794: a notification shown again while it was still sliding in from its first show was
    // positioned off its target.
    it('places a notification shown again during its animation next to its target', async () => {
        const notifier = createNotifier({
            contentTemplate: '<p>Entry reached the maximum value of 99999 for this field 323122p3 12321 213 123 123123 123 12333</p>',
            direction: 'top',
        }, { css: { marginTop: '200px', marginLeft: '200px' } });
        notifier.call('show');

        notifier.call('setContent', '<p>Entry reached the maximum value of 99999 for this field</p>');
        notifier.call('show');
        await notifier.settled();

        const popoverBottom = notifier.coordinates().top + notifier.popover().outerHeight();
        expect($.ig.util.offset(notifier.target).top - popoverBottom).toBe(notifier.option('animationSlideDistance'));
    });
});
