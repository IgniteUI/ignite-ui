// Moving the split bar of igSplitter with the keyboard. With the bar focused, the arrow keys along
// the splitter move a copy of the bar by 14px (10px and the bar's 4px) and Enter applies the move;
// Ctrl with an arrow collapses the panel the arrow points into, or expands the other one.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { BAR_SIZE, bar, barCopies, createSplitter, dragBar, panelSizes } from './splitter.js';

await loadIgnite({ modules: ['igSplitter'] });

const STEP = 10 + 4;

/** A 200×400 vertical splitter with two collapsible panels (100px and 94px), its bar focused. */
function focusedSplitter(options) {
    const $splitter = createSplitter({ width: 200, height: 400, panels: [{ collapsible: true }, { collapsible: true }], ...options });
    bar($splitter)[0].focus();
    return $splitter;
}

describe('igSplitter keyboard', () => {
    it('collapses the first panel with Ctrl+Left and expands it again with Ctrl+Right', async () => {
        const $splitter = focusedSplitter();

        await press('{Control>}{ArrowLeft}{/Control}');
        expect(panelSizes($splitter)).toEqual([0, 200 - BAR_SIZE]);

        await press('{Control>}{ArrowRight}{/Control}');
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);
    });

    it('collapses the second panel with Ctrl+Right', async () => {
        const $splitter = focusedSplitter();

        await press('{Control>}{ArrowRight}{/Control}');

        expect(panelSizes($splitter)).toEqual([200 - BAR_SIZE, 0]);
    });

    it('moves a copy of the bar with the arrow keys and resizes the panels on Enter', async () => {
        const $splitter = focusedSplitter();

        await press('{ArrowLeft}'.repeat(7) + '{ArrowRight}'.repeat(2));
        expect(barCopies()).toHaveLength(1);
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);

        await press('{Enter}');

        expect(barCopies()).toHaveLength(0);
        expect(panelSizes($splitter)).toEqual([100 - 5 * STEP, 200 - (100 - 5 * STEP) - BAR_SIZE]);
    });

    it('drops the move on Escape', async () => {
        const $splitter = focusedSplitter();

        await press('{ArrowLeft}{ArrowLeft}{Escape}');

        expect(barCopies()).toHaveLength(0);
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);
    });

    it('moves the bar of a horizontal splitter with the up and down arrows', async () => {
        const $splitter = focusedSplitter({ orientation: 'horizontal' });

        await press('{ArrowDown}{Enter}');

        // A focused horizontal bar is 6px high, without a border (infragistics.ui.splitter.css).
        const step = 10 + 6;
        expect(panelSizes($splitter)).toEqual([200 + step, 400 - (200 + step) - BAR_SIZE]);
    });

    it('does not move the bar beyond the end of the splitter', async () => {
        const $splitter = focusedSplitter();
        await dragBar($splitter, 200);
        bar($splitter)[0].focus();

        await press('{ArrowRight}{Enter}');

        expect(panelSizes($splitter)).toEqual([200 - BAR_SIZE, 0]);
    });

    it('does not move the bar beyond the start of the splitter', async () => {
        const $splitter = focusedSplitter();
        await dragBar($splitter, -400);
        bar($splitter)[0].focus();

        await press('{ArrowLeft}{Enter}');

        expect(panelSizes($splitter)).toEqual([0, 200 - BAR_SIZE]);
    });
});
