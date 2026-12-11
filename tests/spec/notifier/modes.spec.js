// igNotifier: a notification in a popover or inline, after its target.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createNotifier } from './notifier.js';

await loadIgnite({ modules: ['igNotifier'] });

describe('igNotifier modes', () => {
    it('refuses an unknown mode and keeps its mode', () => {
        const notifier = createNotifier({ notifyLevel: 'warning' });
        notifier.call('show');

        expect(() => notifier.option('mode', 'random'))
            .toThrow("Not supported notification mode! Use one of the supported modes 'auto', 'popover', 'inline'");

        expect(notifier.option('mode')).toBe('auto');
    });

    it('moves a shown notification inline, right after its target, and back into a popover', () => {
        const notifier = createNotifier({ notifyLevel: 'warning' });
        notifier.call('show');
        expect(notifier.popover().hasClass('ui-ignotify-inline')).toBe(false);

        notifier.option('mode', 'inline');

        expect(notifier.option('mode')).toBe('inline');
        expect(notifier.visible()).toBe(true);
        expect(notifier.popover().hasClass('ui-ignotify-inline')).toBe(true);
        expect(notifier.popover().prev()[0]).toBe(notifier.target[0]);

        notifier.option('mode', 'popover');

        expect(notifier.visible()).toBe(true);
        expect(notifier.popover().hasClass('ui-ignotify-inline')).toBe(false);
        expect(notifier.popover().parent()[0]).toBe(document.body);
    });
});
