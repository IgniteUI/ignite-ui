// igTileManager from a data source with templates: its grid by default, with column sizes in pixels
// and percent (in a container that scrolls), with items, with options set after it is created, with
// maximizedTileIndex, and disabled; each laid out, maximized, swapped, minimized and destroyed (see
// walkThrough).
import { describe, it } from 'vitest';
import { nextFrame } from '#harness';
import {
    MAXIMIZED_TEMPLATE, MINIMIZED_TEMPLATE, createTileManager, dataSource, loadTileManager, walkThrough, walkThroughMaximizedTileIndex,
} from './tilemanager.js';

// A walk-through moves the pointer over every tile twice: more than the default 15 s under load.
const $ = await loadTileManager();

const BASE = {
    marginLeft: 0, marginTop: 0, count: 13, items: null, rightPanelCols: 1, rightPanelTilesWidth: null, rightPanelTilesHeight: null,
    rightPanelHasScroll: true, showRightPanelScroll: true, splitterEnabled: true, splitterCollapsed: false, disabled: false,
    minimizedState: null, maximizedState: null, markup: false, api: false,
};
const TEMPLATES = { minimizedState: MINIMIZED_TEMPLATE, maximizedState: MAXIMIZED_TEMPLATE };
const ITEMS = [
    { colSpan: 2, rowSpan: 1, colIndex: 0, rowIndex: 0 }, { colSpan: 1, rowSpan: 1, colIndex: 2, rowIndex: 0 },
    { colSpan: 1, rowSpan: 2, colIndex: 0, rowIndex: 1 }, { colSpan: 2, rowSpan: 3, colIndex: 1, rowIndex: 1 },
    { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 3 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 4 },
    { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 4 }, { colSpan: 1, rowSpan: 1, colIndex: 2, rowIndex: 4 },
    { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 5 }, { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 5 },
    { colSpan: 1, rowSpan: 1, colIndex: 2, rowIndex: 5 }, { colSpan: 1, rowSpan: 1, colIndex: 0, rowIndex: 6 },
    { colSpan: 1, rowSpan: 1, colIndex: 1, rowIndex: 6 },
];
const scrollWidth = () => $.ig.util.getScrollWidth();
const scrollHeight = () => $.ig.util.getScrollHeight();

/** Creates the tile manager on the 13 records and waits a frame, as it lays out. */
async function fromData(options, size) {
    const $element = createTileManager({ dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0, ...options }, size);
    await nextFrame();
    return $element;
}

describe('igTileManager from a data source', { timeout: 30000 }, () => {
    it('lays out 4×4 cells for 13 tiles by default, and maximizes, swaps and minimizes them on clicks', async () => {
        const $element = await fromData({}, { width: 666, height: 999 });

        await walkThrough($element, {
            ...BASE, width: 666, height: 999, cols: 4, rows: 4, colWidth: Math.floor(666 / 4), colHeight: Math.floor(999 / 4), maximize: 0, swap: 1,
        });
    });

    it('takes columnWidth and columnHeight in pixels in a container that scrolls, and works with the API', async () => {
        const $element = await fromData({
            columnWidth: 170, columnHeight: 100, marginLeft: 10, marginTop: 10, showRightPanelScroll: false, rightPanelCols: 2,
            rightPanelTilesWidth: 100, rightPanelTilesHeight: 100,
        }, { width: 540, height: 444 });

        await walkThrough($element, {
            ...BASE, width: 540, height: 444, cols: 2, rows: 7, colWidth: 170, colHeight: 100, marginLeft: 10, marginTop: 10,
            rightPanelCols: 2, rightPanelTilesWidth: 100, rightPanelTilesHeight: 100, showRightPanelScroll: false, maximize: 1, swap: 0, api: true,
        });
    });

    it('takes columnWidth and columnHeight in percent of a container that scrolls both ways, cols, and rearrangeItems off', async () => {
        const $element = await fromData({
            columnWidth: '50%', columnHeight: '33%', marginTop: 24, cols: 4, rearrangeItems: false, showRightPanelScroll: true,
            rightPanelCols: 1, rightPanelTilesWidth: 125, rightPanelTilesHeight: 100, splitterOptions: { enabled: false },
        }, { width: 1000, height: 1000 });

        await walkThrough($element, {
            ...BASE, width: 1000, height: 1000, cols: 4, rows: 4, marginTop: 24, colWidth: Math.floor((1000 - scrollWidth()) * 0.5),
            colHeight: Math.floor((1000 - scrollHeight()) * 0.33 - 24), rightPanelTilesWidth: 125, rightPanelTilesHeight: 100,
            splitterEnabled: false, maximize: 3, swap: 6,
        });
    });

    it('lays out items in a grid with room to spare, with cols and rows it cannot have', async () => {
        const $element = await fromData({
            columnWidth: 100, columnHeight: '10%', cols: '100', rows: '100', rearrangeItems: false, items: ITEMS, showRightPanelScroll: false,
        }, { width: 500, height: 500 });

        await walkThrough($element, {
            ...BASE, width: 500, height: 500, cols: 3, rows: 7, colWidth: 100, colHeight: 50, items: ITEMS, showRightPanelScroll: false,
            maximize: 3, swap: 6,
        });
    });

    it('lays out again with a new data source, items and the other options set after it is created', async () => {
        const items = ITEMS.slice(0, 8);
        const $element = await fromData({
            columnWidth: 100, columnHeight: 100, marginLeft: 10, marginTop: 10, rearrangeItems: false, maximizedState: '<h3>Maximized ${header}</h3>',
            rightPanelCols: 1, rightPanelTilesWidth: 100, rightPanelTilesHeight: 100,
        }, { width: 500, height: 500 });
        const set = (option, value) => $element.igTileManager('option', option, value);

        $element.width(1000).height(1000);
        set('dataSource', dataSource(8));
        set('items', items);
        set('columnWidth', '200px');
        // Empty: worked out from the height.
        set('columnHeight', '');
        set('marginLeft', 26);
        set('marginTop', 12);
        set('animationDuration', 0);
        set('minimizedState', MINIMIZED_TEMPLATE);
        set('maximizedState', MAXIMIZED_TEMPLATE);
        set('rightPanelCols', 2);
        set('rightPanelTilesWidth', 125);
        set('rightPanelTilesHeight', 75);
        set('showRightPanelScroll', true);
        set('splitterOptions', { enabled: true });
        await nextFrame();

        await walkThrough($element, {
            ...BASE, width: 1000, height: 1000, cols: 3, rows: 5, colWidth: 200, colHeight: Math.floor(1000 / 5 - 12), marginLeft: 26, marginTop: 12,
            count: 8, items, rightPanelCols: 2, rightPanelTilesWidth: 125, rightPanelTilesHeight: 75, rightPanelHasScroll: false, maximize: 6, swap: 5,
        });
    });

    it('does nothing on clicks while disabled', async () => {
        const $element = await fromData({ disabled: true, splitterOptions: { enabled: true, collapsed: true, collapsible: true } }, { width: 700, height: 700 });

        await walkThrough($element, {
            ...BASE, width: 700, height: 700, cols: 4, rows: 4, colWidth: 175, colHeight: 175, splitterCollapsed: true, disabled: true,
            maximize: 0, swap: 1,
        });
    });
});

describe('igTileManager from a data source with maximizedTileIndex', { timeout: 30000 }, () => {
    it('maximizes the tile of maximizedTileIndex in the grid of its items, and swaps it with a tile clicked', async () => {
        const $element = createTileManager({
            columnWidth: '50%', columnHeight: '25%', marginLeft: 20, marginTop: 33, items: ITEMS, maximizedTileIndex: 3,
            dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0,
        }, { width: 500, height: 500 });

        // In two columns the layout moves the items; the tiles are checked against its items, as the
        // old test did.
        await walkThroughMaximizedTileIndex($element, {
            ...BASE, maximizedTileIndex: 3, width: 500 - scrollWidth(), height: 500, cols: 2, rows: 10,
            colWidth: Math.floor((500 - scrollWidth()) * 0.5 - 20), colHeight: Math.floor(500 * 0.25 - 33), marginLeft: 20, marginTop: 33,
            items: 'layout', maximize: 6,
        });
    });
});
