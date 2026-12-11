// igSplitButton with the mouse: the default button runs the default item, the arrow opens and closes
// the list, an item of the list runs that item.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, hover, loadIgnite, unhover } from '#harness';
import { createSplitButton, recordSplitButtonEvents, splitButton } from './splitbutton.js';

const $ = await loadIgnite({ modules: ['igSplitButton'] });

const OPEN = { listShown: true, active: true };
const CLOSED = { listShown: false, active: false };

describe('igSplitButton with the mouse', () => {
    it('shows the hover state while the mouse is over it', async () => {
        const $button = createSplitButton();
        expect($button[0]).not.toHaveClass('ui-splitbutton-hover');

        await hover($button);
        expect($button[0]).toHaveClass('ui-splitbutton-hover');

        await unhover($button);
        expect($button[0]).not.toHaveClass('ui-splitbutton-hover');
    });

    it('fires click for the default item when the default button is clicked, and leaves the list closed', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const fired = recordSplitButtonEvents($button);

        await clickExactly(sb.defaultButton());

        expect(fired.names()).toEqual(['click']);
        expect(fired[0].ui.name).toBe('bold');
        expect(sb.state()).toEqual(CLOSED);
    });

    it('opens the list when the arrow is clicked, firing expanding before and expanded after', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const instance = $button.igSplitButton('instance');
        const fired = recordSplitButtonEvents($button, { state: sb.state });

        await clickExactly(sb.arrow());

        expect(sb.state()).toEqual(OPEN);
        expect(fired.map((e) => [e.name, e.state])).toEqual([['expanding', CLOSED], ['expanded', OPEN]]);
        for (const { ui } of fired) {
            expect(ui.owner).toBe(instance);
        }

        // Closed before the cleanup destroys it: destroyed open, it throws later (SPLITBUTTON-DESTROY-TIMER).
        $button.igSplitButton('collapse');
    });

    it('closes the list when the arrow is clicked again, firing collapsing before and collapsed after', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const instance = $button.igSplitButton('instance');
        await clickExactly(sb.arrow());
        const fired = recordSplitButtonEvents($button, { state: sb.state });

        await clickExactly(sb.arrow());

        expect(sb.state()).toEqual(CLOSED);
        expect(fired.map((e) => [e.name, e.state])).toEqual([['collapsing', OPEN], ['collapsed', CLOSED]]);
        for (const { ui } of fired) {
            expect(ui.owner).toBe(instance);
        }
    });

    it('closes the list when the focus leaves the arrow', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const $field = $('<input type="text">').appendTo(fixture());
        await clickExactly(sb.arrow());
        const fired = recordSplitButtonEvents($button, { state: sb.state });

        await clickExactly($field);

        // It closes 150 ms after the focus leaves, so that a click on an item still lands.
        await expect.poll(() => sb.state()).toEqual(CLOSED);
        expect(fired.map((e) => [e.name, e.state])).toEqual([['collapsing', OPEN], ['collapsed', CLOSED]]);
    });

    it('fires click for the item clicked in the open list, and then closes the list', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        await clickExactly(sb.arrow());
        const fired = recordSplitButtonEvents($button);

        await clickExactly(sb.item('underline'));

        // The item takes the focus from the arrow, which closes the list 150 ms later.
        await expect.poll(() => sb.state()).toEqual(CLOSED);
        expect(fired.names()).toEqual(['click', 'collapsing', 'collapsed']);
        expect(fired[0].ui.name).toBe('underline');
    });
});
