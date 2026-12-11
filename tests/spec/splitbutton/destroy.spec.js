// igSplitButton destroy: what it leaves of the element, and of itself.
import { describe, expect, it } from 'vitest';
import { clickExactly, delay, fixture, loadIgnite } from '#harness';
import { createSplitButton, splitButton } from './splitbutton.js';

const $ = await loadIgnite({ modules: ['igSplitButton'] });

/**
 * An open split button and a count of the `collapsing` events it fires. The handler cancels the
 * collapse, so that a collapse that runs after destroy fails the test instead of throwing.
 */
async function openSplitButton() {
    const collapsing = { count: 0 };
    const $button = createSplitButton({
        collapsing: () => {
            collapsing.count += 1;
            return false;
        },
    });
    await clickExactly(splitButton($button).arrow());
    expect(splitButton($button).state()).toEqual({ listShown: true, active: true });
    return { $button, collapsing };
}

describe('igSplitButton destroy', () => {
    it('empties its element and removes its classes, its tabindex and its handlers', () => {
        const $button = createSplitButton();

        $button.igSplitButton('destroy');

        expect($button.children()).toHaveLength(0);
        expect($button.attr('class') ?? '').toBe('');
        expect($button.attr('tabindex')).toBeUndefined();
        expect($._data($button[0], 'events')).toBeUndefined();
        expect($button.igSplitButton('instance')).toBeUndefined();
    });

    // #2337: when the focus leaves the arrow of an open list, a 150 ms timer starts that closes the
    // list. Until it was fixed, destroy left that timer running, and destroying an open split button
    // started it too, since destroy takes the focus from the arrow. The timer then collapsed the
    // destroyed widget, which threw a TypeError.
    it('does not go on to close the list when it is destroyed while the list is open', async () => {
        const { $button, collapsing } = await openSplitButton();

        $button.igSplitButton('destroy');

        await delay(300); // the product's timer: 150 ms
        expect(collapsing.count).toBe(0);
    });

    // #2337: see above.
    it('does not go on to close the list when it is destroyed right after the focus left the arrow', async () => {
        const { $button, collapsing } = await openSplitButton();
        const $field = $('<input type="text">').appendTo(fixture());

        // In one go, so that the timer cannot run out in between.
        $field[0].focus();
        $button.igSplitButton('destroy');

        await delay(300); // the product's timer: 150 ms
        expect(collapsing.count).toBe(0);
    });
});
