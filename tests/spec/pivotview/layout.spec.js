// The layout of igPivotView: the pivot grid and the data selector on the two sides of a splitter, their sizes
// when the pivot view is created, when the user moves the bar or collapses the data selector, and when the
// width or the height changes.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, loadIgnite } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { expand, gridWidths } from '../pivotgrid/pivot.js';
import { BAR_SIZE, collapseButton, dragBar } from '../splitter/splitter.js';
import { DATA_SELECTOR_SIZE, gridOf, HEIGHT, layout, pivotView, salesPivotView, splitterOf, WIDTH } from './pivot-view.js';

const $ = await loadIgnite({ modules: ['igPivotView', ...FLAT_DATA_SOURCE] });

/**
 * The layout of a pivot view of this size with the data selector on the right or the left. The bar takes its
 * room from the panel on the right.
 */
function layoutOf({ width = WIDTH, height = HEIGHT, location = 'right', dataSelector = DATA_SELECTOR_SIZE } = {}) {
    return location === 'right' ?
        {
            grid: { left: 0, top: 0, width: width - dataSelector, height },
            dataSelector: { left: width - dataSelector + BAR_SIZE, top: 0, width: dataSelector - BAR_SIZE, height },
        } :
        {
            dataSelector: { left: 0, top: 0, width: dataSelector, height },
            grid: { left: dataSelector + BAR_SIZE, top: 0, width: width - dataSelector - BAR_SIZE, height },
        };
}

/** The layout of a pivot view of this size whose data selector, on the right, is collapsed. */
function collapsedLayout({ width = WIDTH, height = HEIGHT } = {}) {
    return {
        grid: { left: 0, top: 0, width: width - BAR_SIZE, height },
        dataSelector: { left: width, top: 0, width: 0, height },
    };
}

describe('igPivotView layout', () => {
    it('has the grid on the left and the data selector, 250 pixels wide with the bar, on the right', () => {
        expect(layout(pivotView())).toEqual(layoutOf());
    });

    it('has the data selector on the left with dataSelectorPanel.location "left"', () => {
        const $view = pivotView({ dataSelectorPanel: { location: 'left' } });

        expect(layout($view)).toEqual(layoutOf({ location: 'left' }));
    });

    it('takes the size of the data selector from dataSelectorPanel.size', () => {
        expect(layout(pivotView({ dataSelectorPanel: { size: 400 } }))).toEqual(layoutOf({ dataSelector: 400 }));
    });

    // The splitter used to take the percentage again, of the pivot view.
    it.each([
        { width: '50%', height: '25%', pixels: { width: 600, height: 200 } },
        { width: '100%', height: '100%', pixels: { width: 1200, height: 800 } },
        { width: '50%', height: 400, pixels: { width: 600, height: 400 } },
        { width: 700, height: '50%', pixels: { width: 700, height: 400 } },
    ])('takes a width of $width and a height of $height of its parent', ({ width, height, pixels }) => {
        const $parent = $('<div>').css({ width: 1200, height: 800 }).appendTo(fixture());

        for (const location of ['right', 'left']) {
            const $view = pivotView({ width, height, dataSelectorPanel: { location } }, { parent: $parent });

            expect(layout($view), location).toEqual(layoutOf({ location, ...pixels }));
        }
    });

    it('gives the grid the whole width when the data selector is collapsed from the start', () => {
        expect(layout(pivotView({ dataSelectorPanel: { collapsed: true } }))).toEqual(collapsedLayout());
    });

    it('gives the grid the width of the data selector when it is collapsed, and takes it back when it is expanded', async () => {
        const $view = pivotView();

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(layout($view)).toEqual(collapsedLayout());

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(layout($view)).toEqual(layoutOf());
    });

    it('resizes the grid and the data selector when the bar is dragged', async () => {
        const $view = pivotView();

        await dragBar(splitterOf($view), -100);

        expect(layout($view)).toEqual(layoutOf({ dataSelector: DATA_SELECTOR_SIZE + 100 }));
    });
});

// A new width or height used to change only the splitter, under a grid and a data selector of the old size.
describe('igPivotView width and height', () => {
    it.each([
        { location: 'right', width: 700 },
        { location: 'right', width: 1200 },
        { location: 'left', width: 700 },
        { location: 'left', width: 1200 },
    ])('gives a new width of $width to the grid, with the data selector on the $location', ({ location, width }) => {
        const $view = pivotView({ dataSelectorPanel: { location } });

        $view.igPivotView('option', 'width', width);

        expect($view.width()).toBe(width);
        expect($view.igPivotView('option', 'width')).toBe(width);
        expect(layout($view)).toEqual(layoutOf({ location, width }));
    });

    it('gives a new height to the grid and the data selector', () => {
        const $view = pivotView();

        $view.igPivotView('option', 'height', 300);

        expect($view.height()).toBe(300);
        expect($view.igPivotView('option', 'height')).toBe(300);
        expect(layout($view)).toEqual(layoutOf({ height: 300 }));
    });

    it.each([
        { width: '800px', pixels: 800 },
        { width: '50%', pixels: 600 },
        // Without a width the pivot view is as wide as its parent.
        { width: null, pixels: 1200 },
    ])('takes the width $width', ({ width, pixels }) => {
        const $parent = $('<div>').css({ width: 1200 }).appendTo(fixture());
        const $view = pivotView({}, { parent: $parent });

        $view.igPivotView('option', 'width', width);

        expect($view.igPivotView('option', 'width')).toBe(width);
        expect(layout($view)).toEqual(layoutOf({ width: pixels }));
    });

    it('gives a new width to the grid of a pivot view that was created with a percentage', () => {
        const $parent = $('<div>').css({ width: 1200, height: 800 }).appendTo(fixture());
        const $view = pivotView({ width: '50%', height: '50%' }, { parent: $parent });

        $view.igPivotView('option', 'width', '75%');

        expect(layout($view)).toEqual(layoutOf({ width: 900, height: 400 }));
    });

    it('keeps the width the user gave the data selector', async () => {
        const $view = pivotView();
        await dragBar(splitterOf($view), -100);

        $view.igPivotView('option', 'width', 800);

        expect(layout($view)).toEqual(layoutOf({ width: 800, dataSelector: DATA_SELECTOR_SIZE + 100 }));
    });

    it('keeps the data selector collapsed, and expands it to the width it had', async () => {
        const $view = pivotView();
        await clickExactly(collapseButton(splitterOf($view), 1));

        $view.igPivotView('option', 'width', 700);
        expect(layout($view)).toEqual(collapsedLayout({ width: 700 }));

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(layout($view)).toEqual(layoutOf({ width: 700 }));
    });

    it('shares a width with no room for both between the grid and the data selector', () => {
        const $view = pivotView();

        $view.igPivotView('option', 'width', 200);

        const { grid, dataSelector } = layout($view);
        expect(grid.width).toBeGreaterThan(0);
        expect(dataSelector.width).toBeGreaterThan(0);
    });

    it.each(['right', 'left'])('gives the data selector on the %s its width back when there is room again', (location) => {
        const $view = pivotView({ dataSelectorPanel: { location } });

        $view.igPivotView('option', 'width', 200);
        $view.igPivotView('option', 'height', 300);
        $view.igPivotView('option', 'width', WIDTH);

        expect(layout($view)).toEqual(layoutOf({ location, height: 300 }));
    });
});

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotView grid width', () => {
    // Bug 212672 of the old tracker: the headers and the rows did not follow the width of the grid.
    it('fills the grid with the headers and the rows when the data selector is collapsed and expanded', async () => {
        const $view = await salesPivotView();

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(gridWidths(gridOf($view))).toMatchObject({ headers: WIDTH - BAR_SIZE, rows: WIDTH - BAR_SIZE, scrolls: false });

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(gridWidths(gridOf($view))).toMatchObject({ headers: WIDTH - DATA_SELECTOR_SIZE, rows: WIDTH - DATA_SELECTOR_SIZE, scrolls: false });
    });

    // https://github.com/IgniteUI/ignite-ui/issues/2576: the scrollbar and the width of the last column, the total, were
    // lost with jQuery 3. ../pivotgrid/width.spec.js has the cases of the grid on its own.
    it('scrolls to every column after the data selector is collapsed and expanded', async () => {
        const $view = await salesPivotView();
        await expand(gridOf($view), 'All Sellers');
        const { rows, lastColumn } = gridWidths(gridOf($view));
        expect(rows).toBeGreaterThan(WIDTH);

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(gridWidths(gridOf($view))).toMatchObject({ rows, lastColumn, scrolls: true });

        await clickExactly(collapseButton(splitterOf($view), 1));
        expect(gridWidths(gridOf($view))).toMatchObject({ rows, lastColumn, scrolls: true });
    });

    it('scrolls to every column after the width of the pivot view changes', async () => {
        const $view = await salesPivotView();
        await expand(gridOf($view), 'All Sellers');
        const { rows, lastColumn } = gridWidths(gridOf($view));

        $view.igPivotView('option', 'width', 800);

        expect(gridWidths(gridOf($view))).toMatchObject({ rows, lastColumn, scrolls: true });
    });
});
