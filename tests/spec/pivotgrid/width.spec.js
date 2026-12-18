// The widths of the columns of an igPivotGrid: the last column takes the room that is left. When the columns
// need more room than the grid has, they keep their widths and the grid scrolls.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { expand, gridWidths, pivotTable, salesDataSource } from './pivot.js';

await loadIgnite({ modules: ['igPivotGrid', ...FLAT_DATA_SOURCE] });

/** A pivot grid of 750 pixels that shows the sellers, whose columns need more room: about 1000 pixels. */
async function sellersGrid(options = {}) {
    const $grid = mount('igPivotGrid', { dataSource: salesDataSource(), width: 750, height: 300, ...options }, { tag: 'table' });
    await expand($grid, 'All Sellers');
    return $grid;
}

/** The last column is the total, All Sellers. Its caption takes more than 50 pixels in every layout. */
const ROOM_FOR_A_CAPTION = 50;

const LAYOUTS = [
    { layout: 'compact', options: {} },
    { layout: 'compact', options: { defaultRowHeaderWidth: null } },
    { layout: 'standard', options: { compactRowHeaders: false } },
    { layout: 'standard', options: { compactRowHeaders: false, defaultRowHeaderWidth: null } },
    { layout: 'tree', options: { rowHeadersLayout: 'tree' } },
];

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotGrid column widths', () => {
    // https://github.com/IgniteUI/ignite-ui/issues/2576: with jQuery 3 the last column got no width.
    it('shows the last column of a grid without a height whose columns do not fit', async () => {
        const $grid = await sellersGrid({ height: null });

        expect(pivotTable($grid).columns.at(-1)).toBe('All Sellers');
        expect($grid.find('tbody td').last().outerWidth()).toBeGreaterThan(ROOM_FOR_A_CAPTION);
    });

    it.each(LAYOUTS)('keeps the columns and scrolls when they do not fit, also after the width changes ($layout, $options)', async ({ options }) => {
        const $grid = await sellersGrid(options);
        const { lastColumn } = gridWidths($grid);
        expect(lastColumn).toBeGreaterThan(ROOM_FOR_A_CAPTION);

        for (const width of [750, 900, 600]) {
            $grid.igPivotGrid('option', 'width', width);
            const widths = gridWidths($grid);
            expect(widths.scrolls, `scrolls at ${width} pixels`).toBe(true);
            // Sizes are rounded to whole pixels.
            expect(Math.abs(widths.lastColumn - lastColumn), `the last column at ${width} pixels`).toBeLessThanOrEqual(2);
        }
    });

    it('gives the last column the room that is left when the grid gets wider, and takes it back', async () => {
        const $grid = await sellersGrid();
        const widths = gridWidths($grid);

        $grid.igPivotGrid('option', 'width', 1300);
        expect(gridWidths($grid)).toEqual({ headers: 1300, rows: 1300, lastColumn: 1300 - widths.rows + widths.lastColumn, scrolls: false });

        $grid.igPivotGrid('option', 'width', 750);
        expect(gridWidths($grid)).toEqual(widths);
    });

    it('forgets the widths of the columns when the data goes away', async () => {
        const $grid = await sellersGrid();
        const $empty = mount('igPivotGrid', { dataSource: null, width: 750, height: 300 }, { tag: 'table' });
        const tableWidth = ($table) => Math.round($table[0].getBoundingClientRect().width);

        $grid.igPivotGrid('option', 'dataSource', null);
        for (const width of [600, 900]) {
            $grid.igPivotGrid('option', 'width', width);
            $empty.igPivotGrid('option', 'width', width);
            expect(tableWidth($grid), `at ${width} pixels`).toBe(tableWidth($empty));
        }
    });

    it('fills the grid when the columns need less room than it has', () => {
        const $grid = mount('igPivotGrid', { dataSource: salesDataSource(), width: 750, height: 300 }, { tag: 'table' });

        for (const width of [750, 500, 900]) {
            $grid.igPivotGrid('option', 'width', width);
            expect(gridWidths($grid)).toMatchObject({ headers: width, rows: width, scrolls: false });
        }
    });
});
