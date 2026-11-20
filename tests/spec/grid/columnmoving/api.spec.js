// The moveColumn API: moving by key and by index, before or after the target, the callback, and
// moving in a grid with row virtualization.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite, rowTexts } from '#harness';
import { manyProducts, PRODUCT_KEYS } from './data.js';
import { cellKeys, columnKeys, expectOrder, headerKeys, moveColumn, productsGrid } from './moving.js';

await loadIgnite({ modules: ['igGridColumnMoving'] });

describe('igGridColumnMoving moveColumn', () => {
    it('moves a column before or after a target column given by key', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('moveColumn', 'Name', 'ProductID', false, true);
        await expectOrder($grid, ['Name', 'ProductID', 'ReorderPoint', 'ProductNumber', 'Color', 'SafetyStockLevel']);

        $grid.igGrid('moveColumn', 'Color', 'SafetyStockLevel', true, true);
        await expectOrder($grid, ['Name', 'ProductID', 'ReorderPoint', 'ProductNumber', 'SafetyStockLevel', 'Color']);
    });

    it('moves a column to the index given as the target, whatever `after` says', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('moveColumn', 'Name', 0, true, true);
        await expectOrder($grid, ['Name', 'ProductID', 'ReorderPoint', 'ProductNumber', 'Color', 'SafetyStockLevel']);

        $grid.igGrid('moveColumn', 'ReorderPoint', 4, false, true);
        await expectOrder($grid, ['Name', 'ProductID', 'ProductNumber', 'Color', 'ReorderPoint', 'SafetyStockLevel']);
    });

    it('moves the column at an index to another index', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('moveColumn', 0, 2, true, true);
        await expectOrder($grid, ['Name', 'ReorderPoint', 'ProductID', 'ProductNumber', 'Color', 'SafetyStockLevel']);

        $grid.igGrid('moveColumn', 4, 5, true, true);
        await expectOrder($grid, ['Name', 'ReorderPoint', 'ProductID', 'ProductNumber', 'SafetyStockLevel', 'Color']);
    });

    /**
     * Calls `moveColumn` of `widget` with a callback and resolves with what the callback received and
     * what the grid showed when it was called.
     */
    function moveWithCallback($grid, widget, ...args) {
        return new Promise((resolve) => {
            $grid[widget]('moveColumn', ...args, (columns) => resolve({
                columns: columns.map(({ key }) => key),
                headers: headerKeys($grid),
                cells: cellKeys($grid),
            }));
        });
    }

    it('calls the callback of igGridColumnMoving moveColumn with the moved columns once the cells have moved', async () => {
        const $grid = await productsGrid();
        const expected = ['Name', 'ReorderPoint', 'ProductID', 'ProductNumber', 'Color', 'SafetyStockLevel'];

        const result = await moveWithCallback($grid, 'igGridColumnMoving', 'ProductID', 'ReorderPoint', true, true);

        expect(result).toEqual({ columns: expected, headers: expected, cells: expected });
    });

    it('calls the callback of igGrid moveColumn with the moved columns once the cells have moved', async () => {
        const $grid = await productsGrid();
        const expected = ['ReorderPoint', 'ProductID', 'Name', 'ProductNumber', 'Color', 'SafetyStockLevel'];

        const result = await moveWithCallback($grid, 'igGrid', 'ReorderPoint', 0, false, true);

        expect(result).toEqual({ columns: expected, headers: expected, cells: expected });
    });

    it('moves the cells of a grid with row virtualization', async () => {
        const $grid = await productsGrid({ rowVirtualization: true, primaryKey: 'ProductID', dataSource: manyProducts(100) });
        expect(dataRows($grid).length).toBeLessThan(100);

        await moveColumn($grid, 'ProductID', 'Name', true, true);

        const expected = ['Name', 'ProductID', ...PRODUCT_KEYS.slice(2)];
        expect(columnKeys($grid)).toEqual(expected);
        expect(headerKeys($grid)).toEqual(expected);
        expect(rowTexts(dataRows($grid)[0]).slice(0, 2)).toEqual(['Adjustable Race', '1']);
    });
});
