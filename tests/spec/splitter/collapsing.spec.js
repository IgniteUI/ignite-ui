// Collapsing and expanding the panels of igSplitter: with the collapse buttons on the bar, with
// collapseAt and expandAt, with the collapsed option, the collapsed and expanded events, and a
// disabled splitter that ignores the mouse.
import { describe, expect, it } from 'vitest';
import { click, hover, loadIgnite, recordEvents, unhover } from '#harness';
import { BAR_SIZE, arrow, bar, collapseButton, createSplitter, dragBar, firstPanel, panelSizes } from './splitter.js';

await loadIgnite({ modules: ['igSplitter'] });

/** A 600×480 vertical splitter, 400px and 194px, whose second panel is collapsible. */
const collapsibleSecond = (options) => createSplitter({ width: 600, height: 480, panels: [{ size: 400 }, { size: 100, collapsible: true }], ...options });

describe('igSplitter collapse buttons', () => {
    it('highlights the bar under the pointer', async () => {
        const $splitter = collapsibleSecond();

        await hover(bar($splitter), { position: { x: 2, y: 20 } });
        expect(bar($splitter)[0]).toHaveClass('ui-igsplitter-splitbar-hover', 'ui-state-hover');

        await unhover(bar($splitter));
        expect(bar($splitter)[0]).not.toHaveClass('ui-igsplitter-splitbar-hover');
    });

    it('highlights the collapse button under the pointer, instead of the bar', async () => {
        const $splitter = collapsibleSecond();
        await hover(bar($splitter), { position: { x: 2, y: 20 } });

        await hover(collapseButton($splitter, 1));

        expect(collapseButton($splitter, 1)[0]).toHaveClass('ui-igsplitter-collapse-button-hover', 'ui-state-hover', 'ui-state-default');
        expect(bar($splitter)[0]).not.toHaveClass('ui-igsplitter-splitbar-hover');
    });

    it('collapses its panel on a click, and points the other way', async () => {
        const $splitter = collapsibleSecond();

        await click(collapseButton($splitter, 1));

        // The first panel takes the room, less the bar.
        expect(panelSizes($splitter)).toEqual([600 - BAR_SIZE, 0]);
        expect(bar($splitter)[0]).toHaveClass('ui-igsplitter-splitbar-collapsed');
        expect(collapseButton($splitter, 1)[0]).toHaveClass('ui-igsplitter-collapse-button-pressed', 'ui-igsplitter-collapse-button-vertical-right', 'ui-state-default');
        expect(arrow($splitter, 1)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-w');
        expect(arrow($splitter, 1)[0]).not.toHaveClass('ui-icon-triangle-1-e');
    });

    it('expands its panel to the size it had on a second click', async () => {
        const $splitter = collapsibleSecond();
        await click(collapseButton($splitter, 1));

        await click(collapseButton($splitter, 1));

        expect(panelSizes($splitter)).toEqual([400, 600 - 400 - BAR_SIZE]);
        expect(bar($splitter)[0]).not.toHaveClass('ui-igsplitter-splitbar-collapsed');
        expect(collapseButton($splitter, 1)[0]).not.toHaveClass('ui-igsplitter-collapse-button-pressed');
        expect(collapseButton($splitter, 1)[0]).toHaveClass('ui-state-default');
        expect(arrow($splitter, 1)[0]).toHaveClass('ui-icon', 'ui-icon-triangle-1-e');
        expect(arrow($splitter, 1)[0]).not.toHaveClass('ui-icon-triangle-1-w');
    });

    it('lays out as before after a panel is collapsed and expanded', async () => {
        const $splitter = collapsibleSecond();
        const before = { sizes: panelSizes($splitter), bar: [bar($splitter).width(), bar($splitter).css('float')], classes: bar($splitter).attr('class') };
        await click(collapseButton($splitter, 1));
        await click(collapseButton($splitter, 1));
        await unhover(bar($splitter));

        expect({ sizes: panelSizes($splitter), bar: [bar($splitter).width(), bar($splitter).css('float')], classes: bar($splitter).attr('class') }).toEqual(before);
    });

    it('hides the collapse button of the other panel while one is collapsed', async () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ collapsible: true }, { collapsible: true }] });

        await click(collapseButton($splitter, 0));

        expect(collapseButton($splitter, 1)[0]).not.toBeVisible();
        await click(collapseButton($splitter, 0));
        expect(collapseButton($splitter, 1)[0]).toBeVisible();
    });

    it('collapses the first panel of a horizontal splitter, upwards', async () => {
        const $splitter = createSplitter({ width: 600, height: 400, orientation: 'horizontal', panels: [{ size: 100, collapsible: true }, { collapsible: true }] });

        // In a horizontal splitter the panels cover the arrow above and below the bar, and the
        // resize handle covers the lower part of the bar: only the top two rows of the arrow take
        // a click (noticed, not logged; see the pull request). `force` skips Playwright's check that
        // the button is on top at its centre; the click goes to what is on top at its top row.
        await click(collapseButton($splitter, 0), { position: { x: 12, y: 0 }, force: true });

        expect(panelSizes($splitter)).toEqual([0, 400 - BAR_SIZE]);
        expect(arrow($splitter, 0)[0]).toHaveClass('ui-icon-triangle-1-s');
    });
});

describe('igSplitter collapsed option', () => {
    it('renders a panel that is created collapsed with no size and the bar collapsed', () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ size: 100, collapsed: true, collapsible: true }, { size: 100, collapsible: true }] });

        expect(bar($splitter)[0]).toHaveClass('ui-igsplitter-splitbar-vertical', 'ui-igsplitter-splitbar-default', 'ui-state-default', 'ui-igsplitter-splitbar-collapsed');
        expect(panelSizes($splitter)).toEqual([0, 200 - BAR_SIZE]);
    });
});

describe('igSplitter collapseAt and expandAt', () => {
    it('collapses and expands a panel, with the collapsed and expanded events', () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ collapsible: true }, { collapsible: true }] });
        const events = recordEvents($splitter, ['igsplittercollapsed', 'igsplitterexpanded']);
        const instance = $splitter.data('igSplitter');

        $splitter.igSplitter('collapseAt', 0);
        expect(panelSizes($splitter)).toEqual([0, 200 - BAR_SIZE]);
        $splitter.igSplitter('expandAt', 0);

        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);
        expect(events.map(({ type, ui }) => [type, ui.index, ui.owner === instance])).toEqual([
            ['igsplittercollapsed', 0, true],
            ['igsplitterexpanded', 0, true],
        ]);
    });

    it('does not collapse a panel that is not collapsible', () => {
        const $splitter = collapsibleSecond();
        const events = recordEvents($splitter, ['igsplittercollapsed']);

        $splitter.igSplitter('collapseAt', 0);

        expect(panelSizes($splitter)).toEqual([400, 600 - 400 - BAR_SIZE]);
        expect(events).toHaveLength(0);
    });
});

describe('igSplitter disabled', () => {
    // Bug 200732: a disabled splitter still collapsed and resized.
    const disabled = () => createSplitter({ width: 300, height: 300, disabled: true, panels: [{ collapsible: true }, { collapsible: true }] });

    it('does not collapse a panel on a click on its button', async () => {
        const $splitter = disabled();

        await click(collapseButton($splitter, 1), { force: true });

        expect(bar($splitter)[0]).not.toHaveClass('ui-igsplitter-splitbar-collapsed');
        expect(panelSizes($splitter)).toEqual([150, 300 - 150 - BAR_SIZE]);
    });

    it('does not highlight the bar or a collapse button under the pointer', async () => {
        const $splitter = disabled();

        await hover(collapseButton($splitter, 1), { force: true });
        expect(collapseButton($splitter, 1)[0]).not.toHaveClass('ui-state-hover');
        await hover(firstPanel($splitter));
        await hover(bar($splitter), { force: true, position: { x: 2, y: 20 } });
        expect(bar($splitter)[0]).not.toHaveClass('ui-state-hover');
        await unhover(bar($splitter));

        expect(bar($splitter)[0]).not.toHaveClass('ui-state-hover');
    });

    it('does not resize when the bar is dragged', async () => {
        const $splitter = disabled();

        await dragBar($splitter, 50);

        expect(panelSizes($splitter)).toEqual([150, 300 - 150 - BAR_SIZE]);
    });
});
