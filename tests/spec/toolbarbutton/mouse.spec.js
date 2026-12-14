// igToolbarButton with the mouse: a click selects it, unless it is disabled; a button that does not
// toggle shows as pressed only while the mouse button is down on it.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, mount } from '#harness';
import { mouseDown, mouseUp, toolbarButton } from './toolbarbutton.js';

await loadIgnite({ modules: ['igToolbarButton'] });

describe('igToolbarButton with the mouse', () => {
    it('is selected when it is clicked', async () => {
        const $button = mount('igToolbarButton');
        const b = toolbarButton($button);

        await clickExactly($button);

        expect(b.selected()).toBe(true);
        expect(b.active()).toBe(true);
    });

    it('is not selected when it is clicked while disabled', async () => {
        const $button = mount('igToolbarButton');
        const b = toolbarButton($button);
        $button.igToolbarButton('option', 'disabled', true);

        await clickExactly($button);

        expect(b.selected()).toBe(false);
        expect(b.active()).toBe(false);
    });

    it('shows as pressed only while the mouse button is down when it does not toggle', async () => {
        const $button = mount('igToolbarButton', { allowToggling: false });
        const b = toolbarButton($button);

        await mouseDown($button);
        expect(b.active()).toBe(true);

        await mouseUp($button);
        expect(b.active()).toBe(false);
        expect(b.hovered()).toBe(false);
        expect(b.selected()).toBe(false);
    });
});
