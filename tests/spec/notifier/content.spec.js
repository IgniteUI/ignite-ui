// igNotifier: what a notification shows, from contentTemplate and headerTemplate.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite } from '#harness';
import { createNotifier } from './notifier.js';

const $ = await loadIgnite({ modules: ['igNotifier'] });

/** The HTML the browser makes of `html`. */
function normalized(html) {
    return $('<div></div>').append(html).html();
}

describe('igNotifier content', () => {
    it('takes its content from a contentTemplate string set later', () => {
        const notifier = createNotifier({ direction: 'right' });
        notifier.call('notify', 'success');

        notifier.option('contentTemplate', "<div id='newContent'>nothing to replace</div>");

        expect(notifier.content()).toBe('<div id="newContent">nothing to replace</div>');
    });

    it('shows on a click on its target, with the title from headerTemplate', async () => {
        const title = "There's a message below to take notice of:";
        const notifier = createNotifier({
            mode: 'popover',
            state: 'success',
            showOn: 'click',
            headerTemplate: { closeButton: true, title },
        }, { tag: 'p' });
        expect(notifier.visible()).toBe(false);

        await click(notifier.target);

        expect(notifier.visible()).toBe(true);
        expect(notifier.title()[0]).toBeVisible();
        expect(notifier.title().text()).toBe(title);
    });

    it('calls a contentTemplate function with the state and fills in the icon and the message', async () => {
        const template = "<span class='{0}'><span class='{1}'></span></span> {2} <span class='{0}'><span class='{1}'></span></span> ";
        const calls = [];
        const notifier = createNotifier({
            mode: 'popover',
            contentTemplate(state) {
                calls.push({ target: this, state });
                return template;
            },
            state: 'success',
            showOn: 'click',
            showIcon: true,
        }, { tag: 'p' });

        await click(notifier.target);

        expect(calls.at(-1)).toEqual({ target: notifier.target[0], state: 'success' });
        expect(notifier.content()).toBe(normalized(template
            .replace(/\{0\}/g, 'ui-ignotify-icon-container')
            .replace(/\{1\}/g, 'ui-icon ui-icon-circle-check')
            .replace(/\{2\}/g, 'Success')));
    });

    it('shows the content of a jQuery object that a contentTemplate function returns', () => {
        const notifier = createNotifier({
            mode: 'popover',
            contentTemplate: () => $('<div></div>').append('<div>Ea</div>'),
            state: 'success',
        });

        notifier.call('show');

        expect(notifier.content()).toBe('<div>Ea</div>');
    });
});
