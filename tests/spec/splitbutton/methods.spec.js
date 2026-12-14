// igSplitButton methods: expand and collapse. Called by the page, they fire no events; expand gives
// the arrow the focus, so the list closes when the user moves the focus elsewhere.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, loadIgnite } from '#harness';
import { createSplitButton, recordSplitButtonEvents, splitButton } from './splitbutton.js';

const $ = await loadIgnite({ modules: ['igSplitButton'] });

const OPEN = { listShown: true, active: true };
const CLOSED = { listShown: false, active: false };

describe('igSplitButton methods', () => {
    it('opens the list with expand and closes it with collapse, without firing events', () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const fired = recordSplitButtonEvents($button);

        $button.igSplitButton('expand');
        expect(sb.state()).toEqual(OPEN);

        $button.igSplitButton('collapse');
        expect(sb.state()).toEqual(CLOSED);
        expect(fired.names()).toEqual([]);
    });

    it('gives the arrow the focus with expand, and closes the list when the focus leaves it', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const $field = $('<input type="text">').appendTo(fixture());
        const fired = recordSplitButtonEvents($button, { state: sb.state });

        $button.igSplitButton('expand');
        expect(document.activeElement).toBe(sb.arrow()[0]);

        await clickExactly($field);

        await expect.poll(() => sb.state()).toEqual(CLOSED);
        expect(fired.map((e) => [e.name, e.state])).toEqual([['collapsing', OPEN], ['collapsed', CLOSED]]);
    });
});
