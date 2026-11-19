// igGridCellMerging with mergeRows: cells next to each other in a row merge into one with a colspan.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridCellMerging', 'igGridGroupBy', 'igGridSelection', 'igGridRowSelectors'] });

/**
 * The 20 products in a grid with continuous virtualization and `features`. Every row merges its
 * description into the price cell next to it, whatever the values.
 */
function descriptionIntoPriceGrid(features) {
    return createGrid({
        autoGenerateColumns: false,
        height: '300px',
        rowVirtualization: true,
        virtualizationMode: 'continuous',
        columns: productColumns(),
        dataSource: products(),
        features: [
            ...features,
            { name: 'CellMerging', mergeRows: true, rowMergeStrategy: (firstKey) => firstKey === 'ProductDescription' },
        ],
    });
}

/** How row merging left a cell: `'span N'` (colspan N), `'hidden'`, or `'-'`. */
function rowMergeState(cell) {
    if (cell.hasAttribute('colspan')) {
        return `span ${cell.getAttribute('colspan')}`;
    }
    return window.getComputedStyle(cell).display === 'none' ? 'hidden' : '-';
}

/** For every rendered record, the `rowMergeState` of its cells in column order, joined. */
function rowMerging($grid) {
    return dataRows($grid).not("[data-grouprow='true']").map((_, row) => $(row).children('td[aria-describedby]')
        .map((__, cell) => rowMergeState(cell)).get().join(' ')).get();
}

describe('igGridCellMerging row merging', () => {
    // The rows of a grouped grid start with an empty cell that belongs to no column.
    // Known bug JQ4-SPLICE, #90 (Tests/README.md): red under JQUERY=4 until igGridCellMerging stops calling
    // .splice on jQuery objects.
    it('merges the cells of the columns, not of the indent, in a grid grouped with igGridGroupBy', async () => {
        const $grid = await descriptionIntoPriceGrid([
            { name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] },
        ]);

        const merging = rowMerging($grid);
        expect(merging.length).toBeGreaterThan(0);
        expect(merging).toEqual(merging.map(() => '- - span 2 hidden'));
    });

    // The rows of a grid with row selectors start with a selector cell that belongs to no column.
    it('merges the cells of the columns, not of the row selector, in a grid with igGridRowSelectors', async () => {
        const $grid = await descriptionIntoPriceGrid([{ name: 'Selection' }, { name: 'RowSelectors' }]);

        const merging = rowMerging($grid);
        expect(merging.length).toBeGreaterThan(0);
        expect(merging).toEqual(merging.map(() => '- - span 2 hidden'));
    });

    // Bug 256133: rows were not merged after the grid was bound to new data.
    it('merges the rows of data the grid is bound to after it was created', async () => {
        const compared = [];
        const $grid = await createGrid({
            width: '1000px',
            height: '500px',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', hidden: true },
                { headerText: 'Stock', key: 'UnitsInStock', dataType: 'number' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
            ],
            dataSource: [],
            features: [{
                name: 'CellMerging',
                mergeOn: 'always',
                mergeRows: true,
                rowMergeStrategy(firstKey, secondKey, record) {
                    compared.push(`${firstKey} ${secondKey}`);
                    return record[firstKey] === record[secondKey];
                },
            }],
        });
        expect(compared).toEqual([]);

        $grid.igGrid('option', 'dataSource', [
            { ProductID: 1, UnitsInStock: 989, UnitPrice: 989, DateAdded: '2006-12-25T17:29:46.108' },
        ]);

        // The stock and the price are equal, the date differs.
        expect(compared).toContain('UnitsInStock UnitPrice');
        expect(rowMerging($grid)).toEqual(['span 2 hidden -']);
    });
});
