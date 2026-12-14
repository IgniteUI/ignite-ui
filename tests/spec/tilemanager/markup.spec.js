// igTileManager on tiles of its own markup: its grid with the default sizes, with column sizes in
// pixels, percent, * and lists, with items spanning rows and columns, with options set after it is
// created (also while a tile is maximized), and with maximizedTileIndex; each laid out, maximized,
// swapped, minimized and destroyed (see walkThrough).
import { describe, expect, it } from 'vitest';
import { nextFrame } from '#harness';
import { createTileManager, layoutPlacements, loadTileManager, tilesMarkup, walkThrough, walkThroughMaximizedTileIndex } from './tilemanager.js';

// A walk-through moves the pointer over every tile twice: more than the default 15 s under load.
const $ = await loadTileManager();

const BASE = {
    marginLeft: 0, marginTop: 0, count: 9, items: null, rightPanelCols: 1, rightPanelTilesWidth: null, rightPanelTilesHeight: null,
    rightPanelHasScroll: true, showRightPanelScroll: true, splitterEnabled: true, splitterCollapsed: false, disabled: false,
    minimizedState: null, maximizedState: null, markup: true, api: false,
};
const STATES = { minimizedState: '.minimized', maximizedState: '.maximized' };
const SPANNED = [
    { colSpan: 2, rowSpan: 1, colIndex: 0, rowIndex: 0 }, { colSpan: 1, rowSpan: 1, colIndex: 2, rowIndex: 0 },
    { colSpan: 1, rowSpan: 2, colIndex: 0, rowIndex: 1 }, { colSpan: 2, rowSpan: 3, colIndex: 1, rowIndex: 1 },
    { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 3 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 4 },
    { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 4 }, { colSpan: 1, rowSpan: 1, colIndex: 2, rowIndex: 4 },
    { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 5 },
];
// SPANNED in two columns: the layout moves the items up into the gaps, and lists them by their new
// places. It then gives the tiles the items in that order, so the fourth tile (2×3 in SPANNED) is
// laid out 1×1 and the fifth 2×3 (noticed, not logged): the walk-through checks the tiles against the
// layout's items, as the old test did, and the spec the places themselves.
const SPANNED_IN_TWO_COLUMNS = [
    { colSpan: 2, rowSpan: 1, colIndex: 0, rowIndex: 0 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 1 },
    { colSpan: 1, rowSpan: 2, colIndex: 1, rowIndex: 1 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 2 },
    { colSpan: 2, rowSpan: 3, colIndex: 0, rowIndex: 3 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 6 },
    { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 6 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 7 },
    { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 7 },
];
const scrollWidth = () => $.ig.util.getScrollWidth();

/** Creates the tile manager on 9 tiles and waits a frame, as it lays out. */
async function onMarkup(options, size) {
    const $element = createTileManager(options, { markup: tilesMarkup(9), ...size });
    await nextFrame();
    return $element;
}

describe('igTileManager on markup', { timeout: 30000 }, () => {
    it('lays out 3×3 tiles of 333 pixels by default, and maximizes, swaps and minimizes them on clicks', async () => {
        const $element = await onMarkup({ animationDuration: 0, width: 1000, height: 1000 });

        await walkThrough($element, {
            ...BASE, width: 1000, height: 1000, cols: 3, rows: 3, colWidth: 333, colHeight: 333, maximize: 0, swap: 1,
        });
    });

    it('takes columnWidth and columnHeight in pixels, the right panel options, and works with the API', async () => {
        const $element = await onMarkup({
            columnWidth: '180', columnHeight: '175px', marginLeft: 20, marginTop: 25, showRightPanelScroll: false, rightPanelCols: 2,
            rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, splitterOptions: { enabled: true }, animationDuration: 0, ...STATES,
        }, { width: 650, height: 600 });

        await walkThrough($element, {
            ...BASE, ...STATES, width: 650, height: 600, cols: 3, rows: 3, colWidth: 180, colHeight: 175, marginLeft: 20, marginTop: 25,
            rightPanelCols: 2, rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, showRightPanelScroll: false, maximize: 1, swap: 0, api: true,
        });
    });

    it('takes columnWidth and columnHeight in percent', async () => {
        const $element = await onMarkup({
            columnWidth: '50%', columnHeight: '20%', marginLeft: 10, marginTop: 33, showRightPanelScroll: true, rightPanelCols: 3,
            rightPanelTilesWidth: 75, rightPanelTilesHeight: 100, splitterOptions: { enabled: true }, animationDuration: 0, ...STATES,
        }, { width: 750, height: 750 });

        await walkThrough($element, {
            ...BASE, ...STATES, width: 750, height: 750, cols: 2, rows: 5, colWidth: Math.floor(750 * 0.5 - 10), colHeight: Math.floor(750 * 0.2 - 33),
            marginLeft: 10, marginTop: 33, rightPanelCols: 3, rightPanelTilesWidth: 75, rightPanelTilesHeight: 100, rightPanelHasScroll: false,
            maximize: 3, swap: 6,
        });
    });

    it('lays out items spanning rows and columns', async () => {
        const $element = await onMarkup({ marginLeft: 8, marginTop: 15, items: SPANNED, animationDuration: 0, ...STATES }, { width: 1000, height: 500 });

        await walkThrough($element, {
            ...BASE, ...STATES, width: 1000, height: 500, cols: 3, rows: 6, colWidth: Math.floor(1000 / 3 - 8), colHeight: Math.floor(500 / 6 - 15),
            marginLeft: 8, marginTop: 15, items: SPANNED, maximize: 6, swap: 5,
        });
    });

    it('lays out again with the options set after it is created, in a container that scrolls', async () => {
        const $element = await onMarkup({
            columnWidth: 100, columnHeight: 100, marginLeft: 10, marginTop: 10, rearrangeItems: false, rightPanelCols: 1,
            rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, minimizedState: '.maximized',
        }, { width: 500, height: 500 });
        const set = (option, value) => $element.igTileManager('option', option, value);

        set('width', 1000);
        set('height', 1000);
        set('rearrangeItems', true);
        set('items', SPANNED);
        set('columnWidth', '50%');
        set('columnHeight', '150px');
        set('marginLeft', 20);
        set('marginTop', 0);
        set('animationDuration', 0);
        set('minimizedState', '.minimized');
        set('maximizedState', '.maximized');
        set('rightPanelCols', 2);
        set('rightPanelTilesWidth', 125);
        set('rightPanelTilesHeight', 75);
        set('showRightPanelScroll', true);
        set('splitterOptions', { enabled: false });
        await nextFrame();
        expect(layoutPlacements($element)).toEqual(SPANNED_IN_TWO_COLUMNS);

        await walkThrough($element, {
            ...BASE, ...STATES, width: 1000, height: 1000, cols: 2, rows: 8, colWidth: Math.floor((1000 - scrollWidth()) * 0.5 - 20), colHeight: 150,
            marginLeft: 20, items: 'layout', rightPanelCols: 2, rightPanelTilesWidth: 125, rightPanelTilesHeight: 75,
            rightPanelHasScroll: false, splitterEnabled: false, maximize: 6, swap: 5,
        });
    });

    it('lays out again with the options set while a tile is maximized', async () => {
        const $element = await onMarkup({
            columnWidth: 100, columnHeight: 100, marginLeft: 10, marginTop: 10, rearrangeItems: false, rightPanelCols: 1,
            rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, minimizedState: '.maximized', animationDuration: 0,
        }, { width: 500, height: 500 });
        const maximize = (index) => $element.igTileManager('maximize', $element.find(`[data-index=${index}]`));
        const set = (option, value) => $element.igTileManager('option', option, value);
        const steps = [
            () => $element.width(1000), () => $element.height(1000), () => set('rearrangeItems', true), () => set('cols', 5),
            () => set('rows', 5), () => set('items', SPANNED), () => set('columnWidth', '50%'), () => set('columnHeight', '150px'),
            () => set('marginLeft', 20), () => set('marginTop', 0), () => set('animationDuration', 0), () => set('minimizedState', '.minimized'),
            () => set('maximizedState', '.maximized'), () => set('rightPanelCols', 2), () => set('rightPanelTilesWidth', 125),
            () => set('rightPanelTilesHeight', 75), () => set('showRightPanelScroll', false), () => set('splitterOptions', { enabled: false }),
        ];
        steps.forEach((step, i) => {
            maximize(i % 9);
            step();
        });
        $element.igTileManager('minimize');
        await nextFrame();
        expect(layoutPlacements($element)).toEqual(SPANNED_IN_TWO_COLUMNS);

        await walkThrough($element, {
            ...BASE, ...STATES, width: 1000, height: 1000, cols: 2, rows: 8, colWidth: Math.floor((1000 - scrollWidth()) * 0.5 - 20), colHeight: 150,
            marginLeft: 20, items: 'layout', rightPanelCols: 2, rightPanelTilesWidth: 125, rightPanelTilesHeight: 75,
            rightPanelHasScroll: false, showRightPanelScroll: false, splitterEnabled: false, maximize: 6, swap: 5,
        });
    });

    it('takes columnWidth and columnHeight *', async () => {
        const $element = await onMarkup({
            columnWidth: '*', columnHeight: '*', marginLeft: 0, marginTop: 0, showRightPanelScroll: false, rightPanelCols: 2,
            rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, splitterOptions: { enabled: true }, animationDuration: 0, ...STATES,
        }, { width: 800, height: 600 });

        await walkThrough($element, {
            ...BASE, ...STATES, width: 800, height: 600, cols: 3, rows: 3, colWidth: Math.floor(800 / 3), colHeight: Math.floor(600 / 3),
            rightPanelCols: 2, rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, showRightPanelScroll: false, maximize: 1, swap: 0, api: true,
        });
    });

    it('takes columnWidth and columnHeight lists of percent, pixels and *', async () => {
        const $element = await onMarkup({
            columnHeight: ['20%', '200px', '*'], columnWidth: ['20%', '*', '*'], marginLeft: 0, marginTop: 0, showRightPanelScroll: false,
            splitterOptions: { enabled: true }, animationDuration: 0, ...STATES,
        }, { width: 800, height: 600 });

        await walkThrough($element, {
            ...BASE, ...STATES, width: 800, height: 600, cols: 3, rows: 3, colWidth: [160, 320, 320], colHeight: [120, 200, 280],
            rightPanelTilesWidth: 320, rightPanelTilesHeight: 280, showRightPanelScroll: false, maximize: 1, swap: 0, api: true,
        });
    });
});

describe('igTileManager on markup with maximizedTileIndex', { timeout: 30000 }, () => {
    it('maximizes the tile maximizedTileIndex set after create names in the grid, and swaps it with a tile clicked', async () => {
        const $element = createTileManager({ animationDuration: 0, maximizedTileIndex: 1 }, { markup: tilesMarkup(9), width: 1000, height: 1000 });
        $element.igTileManager('option', 'maximizedTileIndex', 2);

        await walkThroughMaximizedTileIndex($element, {
            ...BASE, maximizedTileIndex: 2, width: 1000, height: 1000, cols: 3, rows: 3, colWidth: 333, colHeight: 333, maximize: 0,
        });
    });

    it('keeps maximizedTileIndex with items set after create, and works with the API', async () => {
        const items = [
            { rowIndex: 0, colIndex: 0, rowSpan: 1, colSpan: 1 }, { rowIndex: 0, colIndex: 1, rowSpan: 1, colSpan: 1 },
            { rowIndex: 0, colIndex: 2, rowSpan: 1, colSpan: 1 }, { rowIndex: 0, colIndex: 3, rowSpan: 1, colSpan: 1 },
            { rowIndex: 1, colIndex: 0, rowSpan: 1, colSpan: 1 }, { rowIndex: 1, colIndex: 1, rowSpan: 2, colSpan: 2 },
            { rowIndex: 1, colIndex: 3, rowSpan: 1, colSpan: 1 }, { rowIndex: 2, colIndex: 0, rowSpan: 1, colSpan: 1 },
            { rowIndex: 2, colIndex: 3, rowSpan: 1, colSpan: 1 },
        ];
        const $element = createTileManager({ marginLeft: 15, marginTop: 15, maximizedTileIndex: 5, animationDuration: 0, ...STATES }, {
            markup: tilesMarkup(9), width: 750, height: 600,
        });
        $element.igTileManager('option', 'items', items);

        await walkThroughMaximizedTileIndex($element, {
            ...BASE, ...STATES, maximizedTileIndex: 5, width: 750, height: 600, cols: 4, rows: 3, colWidth: Math.floor(750 / 4 - 15),
            colHeight: Math.floor(600 / 3 - 15), marginLeft: 15, marginTop: 15, items, maximize: 0, api: true,
        });
    });
});
