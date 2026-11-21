// igGridSorting methods and initial sorting: sortColumn by index or key, unsortColumn, the sorted style
// of cells that name more than their column in aria-describedby, sorting a column with allowSorting: false
// through the API, and the initial sort of columnSettings.currentSortDirection, with null and after a
// new data source is set.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeesGrid, PRODUCT_ORDER, products, productsGrid } from './data.js';
import {
    clickHeader, columnCells, columnValues, headerCell, sortByHeader, sortedBy, sortingExpressions, sortMarks, UNSORTED,
} from './sorting.js';

await loadIgnite({ modules: ['igGridSorting'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
/** The product ids by name: Aniseed Syrup (3), Boysenberry Spread (6), Cajun Seasoning (4), … */
const BY_NAME = [3, 6, 4, 1, 2, 8, 7, 5, 9];
/** The product ids by unit price: 10 (3), 18 (1), 19 (2), 21.35 (5), … */
const BY_PRICE = [3, 1, 2, 5, 4, 6, 7, 8, 9];

describe('igGridSorting methods', () => {
    it('sortColumn sorts by a column given by its index or its key, and unsortColumn removes the sort', async () => {
        const $grid = await productsGrid();

        $grid.igGridSorting('sortColumn', 2, 'ascending');

        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));

        $grid.igGridSorting('sortColumn', 'ProductName', 'descending');

        expect(sortingExpressions($grid)).toEqual([['ProductName', 'desc']]);
        expect(ids($grid)).toEqual(BY_NAME.toReversed());
        expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'desc'));

        $grid.igGridSorting('unsortColumn', 'ProductName');

        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(PRODUCT_ORDER);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    // The old page's test of cells that name more than their column in aria-describedby.
    it('styles the cells of a sorted column that an application describes further in aria-describedby, and unstyles them on unsortColumn', async () => {
        const $grid = await employeesGrid();
        // The application adds its own description to the postal codes whenever the rows render,
        // before igGridSorting styles the cells of the sorted column.
        const describe = () => columnCells($grid, 'PostalCode').each((_, td) => {
            td.setAttribute('aria-describedby', `${td.getAttribute('aria-describedby')} customDesc`);
        });
        describe();
        $grid.on('iggridrowsrendered', describe);

        await sortByHeader($grid, 'PostalCode');

        expect(columnCells($grid, 'PostalCode').attr('aria-describedby')).toBe(`${$grid.attr('id')}_PostalCode customDesc`);
        expect(sortMarks($grid)).toEqual(sortedBy('PostalCode', 'asc'));

        $grid.igGridSorting('unsortColumn', 'PostalCode');

        expect(columnCells($grid, 'PostalCode')).toHaveLength(9);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    // Bug 237873: a column with allowSorting: false could not be sorted through the API.
    it('sorts and unsorts a column with allowSorting: false through the API, and a click on another header replaces that sort', async () => {
        const $grid = await productsGrid({ sorting: { columnSettings: [{ columnKey: 'Discontinued', allowSorting: false }] } });
        expect(headerCell($grid, 'Discontinued').hasClass('ui-iggrid-sortableheader')).toBe(false);
        await clickHeader($grid, 'Discontinued');
        expect(sortingExpressions($grid)).toEqual([]);

        $grid.igGridSorting('sortColumn', 'Discontinued', 'asc');

        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc']]);
        // The products on sale in their original order, then the discontinued ones.
        expect(ids($grid)).toEqual([4, 1, 7, 2, 6, 3, 8, 9, 5]);
        expect(sortMarks($grid)).toEqual(sortedBy('Discontinued', 'asc'));

        $grid.igGridSorting('unsortColumn', 'Discontinued');

        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(PRODUCT_ORDER);
        // The header of this column keeps aria-sort (not checked, see the pull request); its class
        // and indicator go.
        const $header = headerCell($grid, 'Discontinued');
        expect($header.hasClass('ui-iggrid-colheaderasc')).toBe(false);
        expect($header.find('.ui-iggrid-colindicator-asc')).toHaveLength(0);
        expect(sortMarks($grid).cells).toEqual({});

        $grid.igGridSorting('sortColumn', 'Discontinued', 'asc');
        await sortByHeader($grid, 'ID');

        expect(sortingExpressions($grid)).toEqual([['ID', 'asc']]);
        expect(ids($grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(sortMarks($grid)).toEqual(sortedBy('ID', 'asc'));
    });
});

describe('igGridSorting initial sorting', () => {
    // Bug 214604: currentSortDirection: null, its default, threw.
    it('creates the grid unsorted when a column setting has currentSortDirection: null', async () => {
        const $grid = await productsGrid({ sorting: { columnSettings: [{ columnKey: 'ProductName', currentSortDirection: null }] } });

        expect(ids($grid)).toEqual(PRODUCT_ORDER);
        expect(sortingExpressions($grid)).toEqual([]);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    // Bug 246724: the initial sort was not applied to a data source set later.
    it('sorts by the column with a currentSortDirection from the start, and sorts a new data source by it too', async () => {
        const $grid = await productsGrid({ sorting: { columnSettings: [{ columnKey: 'UnitPrice', currentSortDirection: 'asc' }] } });

        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
        // The cells of an initially sorted column are not highlighted (not checked, see the pull
        // request).
        expect(sortMarks($grid).headers).toEqual({ UnitPrice: 'asc' });

        // The same products, ten times as expensive and with ids 11…19.
        $grid.igGrid('option', 'dataSource', products().map((product) => ({ ...product, ID: product.ID + 10, UnitPrice: product.UnitPrice * 10 })));

        expect(ids($grid)).toEqual(BY_PRICE.map((id) => id + 10));
        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
        expect(sortMarks($grid).headers).toEqual({ UnitPrice: 'asc' });
    });
});
