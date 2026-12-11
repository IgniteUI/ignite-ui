// igNotifier: showing and hiding notifications, their states and the level from which they show.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createNotifier } from './notifier.js';

await loadIgnite({ modules: ['igNotifier'] });

describe('igNotifier notifications', () => {
    it('shows a notification with the classes of its state on the popover and the target', () => {
        const notifier = createNotifier({ direction: 'right' });

        notifier.call('notify', 'success');

        expect(notifier.visible()).toBe(true);
        expect(notifier.popover().is(':visible')).toBe(true);
        expect(notifier.popover().hasClass('ui-ignotify-success')).toBe(true);
        expect(notifier.target.hasClass('ui-ignotify-success')).toBe(true);
        expect(notifier.text()).toBe('Success');
    });

    it('shows the icon of the state only with showIcon', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');
        expect(notifier.content()).not.toContain('ui-icon-circle-check');
        expect(notifier.popover().find('.ui-ignotify-icon-container').hasClass('hidden')).toBe(true);

        notifier.option('showIcon', true);

        expect(notifier.popover().find('.ui-ignotify-icon-container:not(.hidden) .ui-icon.ui-icon-circle-check')).toHaveLength(1);
    });

    it('hides a notification and takes the class of its state off the target', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        notifier.call('hide');

        expect(notifier.visible()).toBe(false);
        expect(notifier.target.hasClass('ui-ignotify-success')).toBe(false);

        notifier.call('show');

        expect(notifier.visible()).toBe(true);
        expect(notifier.target.hasClass('ui-ignotify-success')).toBe(true);
    });

    it('shows the message that notify passes instead of the message of the state', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        notifier.call('notify', 'success', 'Temp');

        expect(notifier.text()).toBe('Temp');
    });

    it('refuses an unknown state and keeps its state', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        expect(() => notifier.option('state', 'random'))
            .toThrow("Not supported notification state! Use one of the supported states 'success', 'info', 'warning', 'error'");

        expect(notifier.option('state')).toBe('success');
    });

    it('changes the state of a shown notification with the state option', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        notifier.option('state', 'error');

        expect(notifier.visible()).toBe(true);
        expect(notifier.option('state')).toBe('error');
        expect(notifier.target.hasClass('ui-ignotify-error')).toBe(true);
        expect(notifier.target.hasClass('ui-ignotify-success')).toBe(false);
        expect(notifier.popover().hasClass('ui-ignotify-error')).toBe(true);
        expect(notifier.text()).toBe('Error');
    });

    // Bug 216623: notifyLevel set after initialization was not applied.
    it('shows only the notifications from notifyLevel up', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        notifier.option('notifyLevel', 'error');
        notifier.call('notify', 'success');

        expect(notifier.option('notifyLevel')).toBe('error');
        expect(notifier.visible()).toBe(false);

        notifier.call('notify', 'error');

        expect(notifier.visible()).toBe(true);

        notifier.option('notifyLevel', 'success');
        notifier.call('notify', 'success');

        expect(notifier.visible()).toBe(true);
        expect(notifier.option('state')).toBe('success');
    });
});
