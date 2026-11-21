// igGridSorting with a multi-row layout (columns with rowIndex, columnIndex, rowSpan and colSpan): a
// column of either header row sorts from its header and through the API, and only its header and
// cells show the sort; in multiple sorting the headers of all sorted columns show their direction.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { products } from './data.js';
import { columnValues, sortByHeader, sortedBy, sortingExpressions, sortMarks, UNSORTED } from './sorting.js';

await loadIgnite({ modules: ['igGridSorting'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);

/**
 * Two rows per product, in multiple sorting mode:
 * 0: ID | Unit Price | Discontinued (two rows high)
 * 1: Quantity Per Unit | Product Name
 */
function mrlGrid() {
    return createGrid({
        autoGenerateColumns: false,
        dataSource: products(),
        primaryKey: 'ID',
        width: '800px',
        height: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', rowIndex: 0, columnIndex: 0 },
            { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string', rowIndex: 1, columnIndex: 0 },
            { headerText: 'Product Name', key: 'ProductName', dataType: 'string', rowIndex: 1, columnIndex: 1 },
            { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', rowIndex: 0, columnIndex: 1 },
            { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool', rowIndex: 0, columnIndex: 2, rowSpan: 2 },
        ],
        features: [{ name: 'Sorting', mode: 'multi' }],
    });
}

describe('igGridSorting with a multi-row layout', () => {
    it('sorts by a column of the second header row from its header, unsorts it, and sorts by a column of the first row through the API', async () => {
        const $grid = await mrlGrid();

        await sortByHeader($grid, 'ProductName');

        expect(ids($grid)).toEqual([3, 6, 4, 1, 2, 8, 7, 5, 9]);
        expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'asc'));

        $grid.igGridSorting('unsortColumn', 'ProductName');

        expect(sortMarks($grid)).toEqual(UNSORTED);

        $grid.igGridSorting('sortColumn', 'UnitPrice');

        expect(ids($grid)).toEqual([3, 1, 2, 5, 4, 6, 7, 8, 9]);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
    });

    it('shows every sorted column in its header and the cells of the column sorted last, also after another is unsorted', async () => {
        const $grid = await mrlGrid();

        $grid.igGridSorting('sortColumn', 'ProductName', 'desc');
        $grid.igGridSorting('sortColumn', 'ID', 'desc');

        expect(sortingExpressions($grid)).toEqual([['ProductName', 'desc'], ['ID', 'desc']]);
        expect(sortMarks($grid)).toEqual({ headers: { ProductName: 'desc', ID: 'desc' }, cells: { ID: 'desc' } });

        $grid.igGridSorting('unsortColumn', 'ProductName');

        expect(sortingExpressions($grid)).toEqual([['ID', 'desc']]);
        expect(ids($grid)).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
        expect(sortMarks($grid)).toEqual(sortedBy('ID', 'desc'));
    });
});
