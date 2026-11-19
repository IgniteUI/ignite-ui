// igGridCellMerging in igHierarchicalGrid: the parent grid and each child grid merge their own
// columns, and expanding a row splits the parent's merged groups around the child grid.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { adventureWorks } from './data.js';
import {
    childGrid, columnCells, mergedCells, physicalGroup, physicalMerging, sortByHeader, toggleRow, unmerged,
    visualGroup, visualMerging,
} from './merging.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridCellMerging', 'igGridSorting'] });

const INVENTORIES = 'ProductInventories';

/**
 * The 16 AdventureWorks products with their inventories as child grids. Both levels merge sorted
 * columns (with `cellMerging`); sorting is inherited by the child grids.
 */
function productsGrid(cellMerging = {}) {
    return mount('igHierarchicalGrid', {
        width: '600px',
        height: '400px',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        primaryKey: 'ProductID',
        dataSource: adventureWorks(),
        columns: [
            { key: 'ProductID', headerText: 'Product ID', dataType: 'number', width: '100px' },
            { key: 'Name', headerText: 'Name', dataType: 'string', width: '150px' },
            { key: 'ProductNumber', headerText: 'Product Number', dataType: 'string', width: '150px' },
            { key: 'Color', headerText: 'Color', dataType: 'string', width: '150px' },
        ],
        columnLayouts: [{
            key: INVENTORIES,
            autoGenerateColumns: false,
            primaryKey: 'LocationID',
            foreignKey: 'ProductID',
            columns: [
                { key: 'ProductID', headerText: 'Product ID', dataType: 'number', width: '100px' },
                { key: 'LocationID', headerText: 'Address ID', dataType: 'number', width: '100px' },
                { key: 'Shelf', headerText: 'Shelf', dataType: 'string', width: '100px' },
                { key: 'Bin', headerText: 'Bin', dataType: 'number' },
                { key: 'Quantity', headerText: 'Quantity', dataType: 'number' },
            ],
            features: [{ name: 'CellMerging', mergeOn: 'sorting', ...cellMerging }],
        }],
        features: [
            { name: 'CellMerging', mergeOn: 'sorting', ...cellMerging },
            { name: 'Sorting', inherit: true },
        ],
    }, { tag: 'table' });
}

describe('igGridCellMerging in igHierarchicalGrid', () => {
    it('merges the sorted column of the parent grid', async () => {
        const $grid = productsGrid();

        await sortByHeader($grid, 'Color');

        // No color × 7, Black × 4, Silver × 5.
        expect(visualMerging(columnCells($grid, 'Color'))).toEqual([...visualGroup(7), ...visualGroup(4), ...visualGroup(5)]);
    });

    it('merges the sorted column of a child grid', async () => {
        const $grid = productsGrid();

        await toggleRow($grid, 1);
        const $inventories = childGrid($grid, 1, INVENTORIES);
        await sortByHeader($inventories, 'Shelf');

        // Shelves A, A, B.
        expect(visualMerging(columnCells($inventories, 'Shelf'))).toEqual([...visualGroup(2), ...unmerged(1)]);
    });

    it('unmerges the parent grid when destroyed there, and leaves the child grids merging', async () => {
        const $grid = productsGrid();
        await sortByHeader($grid, 'Color');
        expect(mergedCells($grid).length).toBeGreaterThan(0);

        $grid.igGridCellMerging('destroy');
        expect(mergedCells($grid)).toHaveLength(0);

        // Expanding a row makes igGridCellMerging merge its grid again; once destroyed, it must not.
        // The child grid has an igGridCellMerging of its own.
        await toggleRow($grid, 1);
        const $inventories = childGrid($grid, 1, INVENTORIES);
        await sortByHeader($inventories, 'Shelf');

        expect(mergedCells($grid)).toHaveLength(0);
        expect(visualMerging(columnCells($inventories, 'Shelf'))).toEqual([...visualGroup(2), ...unmerged(1)]);
    });

    // Bug 240626: a physically merged group went on across the child grid of an expanded row.
    // Known bug JQ4-SPLICE, #90 (Tests/README.md): red under JQUERY=4 until igGridCellMerging stops calling
    // .splice on jQuery objects.
    it('splits a physically merged group at an expanded child grid and joins it when collapsed', async () => {
        const $grid = productsGrid({ mergeType: 'physical' });
        $grid.igGridSorting('sortColumn', 'Color', 'descending');

        // Silver 320, 321, 332, 351, 352, then Black × 4 and no color × 7.
        const merged = [...physicalGroup(5), ...physicalGroup(4), ...physicalGroup(7)];
        expect(physicalMerging(columnCells($grid, 'Color'))).toEqual(merged);

        await toggleRow($grid, 332);

        expect(physicalMerging(columnCells($grid, 'Color'))).toEqual([
            ...physicalGroup(3), ...physicalGroup(2), ...physicalGroup(4), ...physicalGroup(7),
        ]);
        // The second Silver group starts in the row after the child grid.
        const $container = $grid.children('tbody').children("tr[data-id='332']").next();
        expect($container.attr('data-container')).toBe('true');
        expect($container.next().attr('data-id')).toBe('351');

        await toggleRow($grid, 332);

        expect(physicalMerging(columnCells($grid, 'Color'))).toEqual(merged);
    });
});
