// igGridSorting in multiple sorting mode, from the column headers: a click on another header sorts
// by that column within the columns sorted before, a click on a sorted header reverses its column,
// and Shift+click unsorts a column, with columnSorting and columnSorted as for a sort.
import { describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { PRODUCT_ORDER, productsGrid } from './data.js';
import { columnValues, sortByHeader, sortedBy, sortingExpressions, sortMarks, UNSORTED } from './sorting.js';

await loadIgnite({ modules: ['igGridSorting'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
/** The product ids by unit price: 10 (3), 18 (1), 19 (2), 21.35 (5), … */
const BY_PRICE = [3, 1, 2, 5, 4, 6, 7, 8, 9];

describe('igGridSorting in multiple sorting mode', () => {
    it('sorts by a second column within the first, and reverses the first on another click on its header', async () => {
        const $grid = await productsGrid({ sorting: { mode: 'multi' } });

        await sortByHeader($grid, 'Discontinued');
        await sortByHeader($grid, 'UnitPrice');

        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'asc']]);
        // Products on sale by price, then the discontinued ones (5 and 9) by price.
        expect(ids($grid)).toEqual([3, 1, 2, 4, 6, 7, 8, 5, 9]);
        // Both headers show their direction; the cells of the column sorted last are styled.
        expect(sortMarks($grid)).toEqual({ headers: { Discontinued: 'asc', UnitPrice: 'asc' }, cells: { UnitPrice: 'asc' } });

        await sortByHeader($grid, 'Discontinued');

        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'desc'], ['UnitPrice', 'asc']]);
        expect(ids($grid)).toEqual([5, 9, 3, 1, 2, 4, 6, 7, 8]);
        expect(sortMarks($grid)).toEqual({ headers: { Discontinued: 'desc', UnitPrice: 'asc' }, cells: { Discontinued: 'desc' } });
    });

    // Bug 237553: unsorting a column with Shift+click did not fire columnSorted.
    it('unsorts a column with Shift+click on its header, and fires columnSorting and columnSorted for it', async () => {
        const $grid = await productsGrid({ sorting: { mode: 'multi' } });
        await sortByHeader($grid, 'Discontinued');
        await sortByHeader($grid, 'UnitPrice');
        const fired = recordEvents($grid, ['iggridsortingcolumnsorting', 'iggridsortingcolumnsorted']);
        const events = () => fired.map(({ type, ui }) => [type, ui.columnKey, ui.direction]);

        await sortByHeader($grid, 'Discontinued', { shift: true });

        expect(events()).toEqual([
            ['iggridsortingcolumnsorting', 'Discontinued', undefined],
            ['iggridsortingcolumnsorted', 'Discontinued', undefined],
        ]);
        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));

        // Unsorting the last sorted column binds the records again, in their original order.
        await sortByHeader($grid, 'UnitPrice', { shift: true });

        expect(events().slice(2)).toEqual([
            ['iggridsortingcolumnsorting', 'UnitPrice', undefined],
            ['iggridsortingcolumnsorted', 'UnitPrice', undefined],
        ]);
        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(PRODUCT_ORDER);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });
});
