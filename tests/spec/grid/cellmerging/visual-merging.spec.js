// igGridCellMerging with the default mergeType, 'visual': when it merges a column, and how it gets
// out of the way when it is destroyed.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { columnCells, mergedCells, sortByHeader, unmerged, visualGroup, visualMerging } from './merging.js';

await loadIgnite({ modules: ['igGridCellMerging', 'igGridSorting', 'igGridPaging'] });

/** The 20 products, ten to a page, sortable by several columns at once. */
function productGrid(cellMerging) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        columns: productColumns(),
        dataSource: products(),
        features: [
            { name: 'Paging', pageSize: 10 },
            { name: 'CellMerging', ...cellMerging },
            { name: 'Sorting', mode: 'multiple' },
        ],
    });
}

/** `count` groups of two cells. */
const pairs = (count) => Array.from({ length: count }, () => visualGroup(2)).flat();

describe('igGridCellMerging visual merging', () => {
    it('merges runs of equal values without sorting when mergeOn is always', async () => {
        const $grid = await productGrid({ mergeOn: 'always' });

        // The first page costs $ 1000, $ 10, then $ 1000 eight times.
        expect(visualMerging(columnCells($grid, 'UnitPrice'))).toEqual([...unmerged(2), ...visualGroup(8)]);
    });

    it('merges a column when it is sorted, and only that column, when mergeOn is sorting', async () => {
        const $grid = await productGrid({ mergeOn: 'sorting' });
        expect(mergedCells($grid)).toHaveLength(0);

        await sortByHeader($grid, 'UnitsInStock');

        // Every stock level occurs twice: 15, 15, 25, 25, … 65, 65 on the first page. The
        // descriptions (Hamburger, Hamburger, coffee cup, coffee cup, …) and prices repeat too, but
        // their columns are not sorted.
        expect(visualMerging(columnCells($grid, 'UnitsInStock'))).toEqual(pairs(5));
        expect(visualMerging(columnCells($grid, 'ProductDescription'))).toEqual(unmerged(10));
        expect(visualMerging(columnCells($grid, 'UnitPrice'))).toEqual(unmerged(10));
    });

    it('merges every sorted column of the page shown after paging', async () => {
        const $grid = await productGrid({ mergeOn: 'sorting' });

        await sortByHeader($grid, 'UnitsInStock');
        await sortByHeader($grid, 'ProductDescription');
        $grid.igGridPaging('pageIndex', 1);

        // The second page by stock, then description: 69 fish, 69 fish, 98 BMW 323 CI, 98 BMW 323 CI,
        // 100 Laptop, 100 Laptop, 998 BMW 323 CI, 998 mouse, 4356 Beer, 4356 Beer. All but the last
        // cost $ 1000.
        expect(visualMerging(columnCells($grid, 'UnitsInStock'))).toEqual(pairs(5));
        expect(visualMerging(columnCells($grid, 'ProductDescription'))).toEqual([...pairs(3), ...unmerged(2), ...pairs(1)]);
        expect(visualMerging(columnCells($grid, 'UnitPrice'))).toEqual(unmerged(10));
    });

    it('removes its classes from the cells when it is destroyed', async () => {
        const $grid = await productGrid({ mergeOn: 'always' });
        expect(mergedCells($grid).length).toBeGreaterThan(0);

        $grid.igGridCellMerging('destroy');

        expect(mergedCells($grid)).toHaveLength(0);
    });
});
