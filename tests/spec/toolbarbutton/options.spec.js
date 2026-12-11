// igToolbarButton's options: whether it toggles, and whether it is selected.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, mount } from '#harness';
import { toolbarButton } from './toolbarbutton.js';

await loadIgnite({ modules: ['igToolbarButton'] });

describe('igToolbarButton options', () => {
    it('toggles, and starts deselected, by default', () => {
        const $button = mount('igToolbarButton');
        const b = toolbarButton($button);

        expect($button.igToolbarButton('option', 'allowToggling')).toBe(true);
        expect(b.selected()).toBe(false);
        expect(b.active()).toBe(false);
    });

    it('stops toggling when allowToggling is set to false', async () => {
        const $button = mount('igToolbarButton');
        const b = toolbarButton($button);

        $button.igToolbarButton('option', 'allowToggling', false);
        expect($button.igToolbarButton('option', 'allowToggling')).toBe(false);

        await clickExactly($button);
        expect(b.selected()).toBe(false);
        expect(b.active()).toBe(false);
    });

    it('is deselected by the next click once isSelected is set', async () => {
        const $button = mount('igToolbarButton');
        const b = toolbarButton($button);

        $button.igToolbarButton('option', 'isSelected', true);
        expect(b.selected()).toBe(true);

        await clickExactly($button);
        expect(b.selected()).toBe(false);
        expect(b.active()).toBe(false);
    });
});
