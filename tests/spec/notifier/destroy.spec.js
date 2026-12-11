// igNotifier: destroy takes the notifier off its target and out of the page.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createNotifier } from './notifier.js';

const $ = await loadIgnite({ modules: ['igNotifier'] });

/** The `resize` handlers igPopover binds on the window, one per live popover or notifier. */
function popoverResizeHandlers() {
    return ($._data(window, 'events')?.resize ?? []).filter((handler) => handler.namespace === 'popover').length;
}

describe('igNotifier destroy', () => {
    it('removes its popover and the classes of its state from the target', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'error');
        const popover = notifier.popover()[0];
        expect(notifier.target.attr('class')).toContain('ui-ignotify');

        notifier.call('destroy');

        expect(notifier.target.data('igNotifier')).toBeUndefined();
        expect(document.documentElement.contains(popover)).toBe(false);
        expect(notifier.target.attr('class') ?? '').not.toContain('ui-ignotify');
    });

    // Known bug POPOVER-RESIZE-LEAK, #2308 (tests/README.md): igPopover's destroy unbinds a different
    // function from the one its _create bound, so the window keeps a handler, and with it the notifier.
    it('removes its window resize handler', () => {
        const before = popoverResizeHandlers();
        const notifier = createNotifier({ direction: 'right' });
        expect(popoverResizeHandlers()).toBe(before + 1);

        notifier.call('destroy');

        expect(popoverResizeHandlers()).toBe(before);
    });
});
