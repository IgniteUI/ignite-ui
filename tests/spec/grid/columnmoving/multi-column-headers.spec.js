// igGridColumnMoving with igGridMultiColumnHeaders: a group moves with its columns.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { groupedProductColumns } from './data.js';
import { cellKeys, headerRows, productsGrid } from './moving.js';

await loadIgnite({ modules: ['igGridColumnMoving', 'igGridMultiColumnHeaders'] });

describe('igGridColumnMoving with igGridMultiColumnHeaders', () => {
    it('moves a group with its columns after another group, and to an index', async () => {
        // Product ID | X: Name, Reorder Point | Y: Product Number, Color, Safety Level
        const $grid = await productsGrid({ columns: groupedProductColumns(), features: [{ name: 'MultiColumnHeaders' }] });

        $grid.igGrid('moveColumn', 'X', 'Y', true, true);
        await expect.poll(() => headerRows($grid)).toEqual([
            ['ProductID', 'Y', 'X'],
            ['ProductNumber', 'Color', 'SafetyStockLevel', 'Name', 'ReorderPoint'],
        ]);
        expect(cellKeys($grid)).toEqual(['ProductID', 'ProductNumber', 'Color', 'SafetyStockLevel', 'Name', 'ReorderPoint']);

        $grid.igGrid('moveColumn', 'Y', 0, true, true);
        await expect.poll(() => headerRows($grid)).toEqual([
            ['Y', 'ProductID', 'X'],
            ['ProductNumber', 'Color', 'SafetyStockLevel', 'Name', 'ReorderPoint'],
        ]);
        expect(cellKeys($grid)).toEqual(['ProductNumber', 'Color', 'SafetyStockLevel', 'ProductID', 'Name', 'ReorderPoint']);
    });
});
