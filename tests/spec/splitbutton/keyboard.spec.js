// igSplitButton with the keyboard: Enter opens and closes the list.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { createSplitButton, recordSplitButtonEvents, splitButton } from './splitbutton.js';

await loadIgnite({ modules: ['igSplitButton'] });

const OPEN = { listShown: true, active: true };
const CLOSED = { listShown: false, active: false };

describe('igSplitButton keyboard', () => {
    it('opens the list with Enter and closes it with Enter again, firing its events', async () => {
        const $button = createSplitButton();
        const sb = splitButton($button);
        const fired = recordSplitButtonEvents($button, { state: sb.state });
        $button[0].focus();

        await press('{Enter}');

        expect(sb.state()).toEqual(OPEN);
        expect(fired.map((e) => [e.name, e.state])).toEqual([['expanding', CLOSED], ['expanded', OPEN]]);

        await press('{Enter}');

        expect(sb.state()).toEqual(CLOSED);
        expect(fired.map((e) => [e.name, e.state])).toEqual([
            ['expanding', CLOSED], ['expanded', OPEN], ['collapsing', OPEN], ['collapsed', CLOSED],
        ]);
    });
});
