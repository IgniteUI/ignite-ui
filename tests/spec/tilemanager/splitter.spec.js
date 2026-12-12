// igTileManager's splitter between the maximized tile and the others: its collapsed and expanded
// events, collapsible and collapsed (which cannot change after create), and a tile manager created
// with its right panel collapsed.
import { describe, expect, it } from 'vitest';
import { click, nextFrame } from '#harness';
import {
    MAXIMIZED_TEMPLATE, MINIMIZED_TEMPLATE, createTileManager, dataSource, loadTileManager, partsOf, walkThrough,
} from './tilemanager.js';

await loadTileManager();

const TEMPLATES = { minimizedState: MINIMIZED_TEMPLATE, maximizedState: MAXIMIZED_TEMPLATE };
const tileManager = (splitterOptions) => createTileManager({
    columnWidth: 200, columnHeight: 200, dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0, splitterOptions,
}, { width: 1000, height: 800 });
/** The button on the split bar that collapses and expands the right panel. */
const collapseButton = ($element) => partsOf($element).splitbar().find('.ui-igsplitter-collapse-single-button');

async function maximizeFirst($element) {
    await click(partsOf($element).tile(0));
}

describe('igTileManager splitter', () => {
    it('fires the collapsed and expanded events of splitterOptions for the right panel', async () => {
        const calls = [];
        const $element = tileManager({
            enabled: true, collapsible: true,
            events: {
                collapsed: (event, ui) => calls.push([event.type, ui.index]),
                expanded: (event, ui) => calls.push([event.type, ui.index]),
            },
        });
        await maximizeFirst($element);

        await click(collapseButton($element));
        await click(collapseButton($element));

        expect(calls).toEqual([['igsplittercollapsed', 1], ['igsplitterexpanded', 1]]);
    });

    it('fires the events splitterOptions sets after it is created instead', async () => {
        const calls = [];
        const record = (name) => (event, ui) => calls.push([name, event.type, ui.index]);
        const $element = tileManager({ enabled: true, collapsible: true, events: { collapsed: record('first'), expanded: record('first') } });
        await maximizeFirst($element);

        $element.igTileManager({ splitterOptions: { events: { collapsed: record('second'), expanded: record('second') } } });
        await click(collapseButton($element));
        await click(collapseButton($element));

        expect(calls).toEqual([['second', 'igsplittercollapsed', 1], ['second', 'igsplitterexpanded', 1]]);
    });

    it('has no collapse button, and keeps the panels, when it is not collapsible', async () => {
        const $element = tileManager({ enabled: true, collapsible: false });
        await maximizeFirst($element);
        const parts = partsOf($element);
        const widths = () => [parts.leftPanel().width(), parts.rightPanel()[0].offsetWidth];
        const before = widths();

        expect(parts.splitbar().find('.ui-igsplitter-collapse-single-button:visible')).toHaveLength(0);
        $element.igTileManager('splitter').collapseAt(1);

        expect(widths()).toEqual(before);
    });

    it('gives the left panel the room of the right one when its button collapses it', async () => {
        const $element = tileManager({ enabled: true, collapsible: true });
        await maximizeFirst($element);
        const parts = partsOf($element);
        const left = parts.leftPanel().width();
        const right = parts.rightPanel()[0].offsetWidth;

        await click(collapseButton($element));

        expect(parts.leftPanel().width()).toBe(left + right);
        expect(parts.rightPanel().width()).toBe(0);
    });

    // The tiles of the collapsed right panel cannot be clicked: the API swaps and minimizes.
    it('maximizes into the whole width with the right panel collapsed from the start', { timeout: 30000 }, async () => {
        const $element = createTileManager({
            dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0, splitterOptions: { enabled: true, collapsed: true, collapsible: true },
        }, { width: 700, height: 700 });
        await nextFrame();

        await walkThrough($element, {
            width: 700, height: 700, cols: 4, rows: 4, colWidth: 175, colHeight: 175, marginLeft: 0, marginTop: 0, count: 13, items: null,
            rightPanelCols: 1, rightPanelTilesWidth: null, rightPanelTilesHeight: null, rightPanelHasScroll: true, showRightPanelScroll: true,
            splitterEnabled: true, splitterCollapsed: true, disabled: false, minimizedState: null, maximizedState: null, markup: false, api: true,
            maximize: 0, swap: 1,
        });
    });
});

describe('igTileManager splitterOptions after create', () => {
    it.each([['collapsible'], ['collapsed']])('refuses to change %s', (option) => {
        const $element = tileManager({ enabled: true, collapsible: false, collapsed: false });

        expect(() => $element.igTileManager({ splitterOptions: { [option]: true } })).toThrow(Error);
    });

    // Known bug TILEMANAGER-OPTION-MESSAGE, #2398 (tests/README.md): the error has an empty message
    // since 17.2: it reads errorSettingOption from the tile manager's resources, which do not have it.
    it('says why it refuses to change collapsible', () => {
        const $element = tileManager({ enabled: true, collapsible: false, collapsed: false });

        expect(() => $element.igTileManager('option', 'splitterOptions', { collapsible: true })).toThrow('Error setting option.');
    });
});
