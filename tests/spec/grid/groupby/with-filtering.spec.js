// igGridGroupBy with igGridFiltering: the groups and their expansion state while filters are applied,
// changed and cleared through the filter row and the advanced filter dialog, the group summaries of the
// filtered records, and remote filtering of a grouped grid.
import { describe, expect, it } from 'vitest';
import { clickExactly, fakeRemote, HttpResponse, http, loadIgnite, type, waitForEvent } from '#harness';
import { evenStockColumns, stockGrid, stockProducts } from './data.js';
import { clickLabel } from './group-by-area.js';
import {
    bodyRows, cellOf, expansionState, groupRows, groupRowTexts, recordRows, summaryRows, summaryTexts, toggleGroupRow,
} from './group-rows.js';
import { applyFilterDialog, filterDialog, openFilterDialog, valueEditor } from '../filtering/filter-dialog.js';
import { chooseCondition, DROP_DOWN_ANIMATION, filterInput, filterSummary, typeFilter } from '../filtering/filter-row.js';

await loadIgnite({ modules: ['igGridGroupBy', 'igGridFiltering', 'igGridSorting'] });

/**
 * A grid of the 40 stock products, ids 0…39, with igGridGroupBy and igGridFiltering; `groupBy` and
 * `filtering` are the features' options.
 */
function filteredGrid({ groupBy = {}, filtering = {}, ...options } = {}) {
    return stockGrid({
        count: 40,
        features: [
            { name: 'GroupBy', ...groupBy },
            { name: 'Filtering', filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION, ...filtering },
        ],
        ...options,
    });
}

/** igGridGroupBy options that group the column when the grid is created. */
const groupedBy = (columnKey) => ({ columnSettings: [{ columnKey, isGroupBy: true }] });

/** The expansion state of each group row (`expanded`, `collapsed` or a description of a mismatch). */
const expansionStates = ($grid) => groupRows($grid).map((_, row) => expansionState(row)).get();

/** Types over the text of the column's filter editor and resolves once the grid has filtered. */
async function retypeFilter($grid, key, text) {
    const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
    await type(filterInput($grid, key), `{Control>}a{/Control}${text}`);
    await filtered;
}

/** Opens the advanced filter dialog, clicks "Clear ALL" and "Search", and resolves once the grid has filtered. */
async function clearFilterDialog($grid, key) {
    await openFilterDialog($grid, key);
    await clickExactly(filterDialog($grid).find('button[data-af-clear-all-button]'));
    await applyFilterDialog($grid);
}

describe('igGridGroupBy with igGridFiltering', () => {
    describe('filter row', () => {
        it('keeps a collapsed group collapsed when a changed filter brings back another group', async () => {
            const $grid = await filteredGrid({ groupBy: groupedBy('ProductID') });
            await chooseCondition($grid, 'ProductID', 'Greater than');

            await typeFilter($grid, 'ProductID', '1');

            // A group row and a record row for each of the products 2…39.
            expect(filterSummary($grid).text()).toBe('38 matching records');
            expect(groupRows($grid)).toHaveLength(38);
            expect(groupRowTexts($grid).slice(0, 2)).toEqual(['ID: 2 (1)', 'ID: 3 (1)']);
            expect(bodyRows($grid)).toHaveLength(76);

            await toggleGroupRow(groupRows($grid).first());

            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(filterSummary($grid).text()).toBe('38 matching records');
            expect(bodyRows($grid)).toHaveLength(75);

            await retypeFilter($grid, 'ProductID', '0');

            // A group row for each of the products 1…39, and the records of all of them but product 2.
            expect(filterSummary($grid).text()).toBe('39 matching records');
            expect(groupRowTexts($grid).slice(0, 3)).toEqual(['ID: 1 (1)', 'ID: 2 (1)', 'ID: 3 (1)']);
            expect(expansionStates($grid).slice(0, 3)).toEqual(['expanded', 'collapsed', 'expanded']);
            expect(recordRows($grid)).toHaveLength(38);
            expect(bodyRows($grid)).toHaveLength(77);
            expect($grid.igGrid('rowById', 2)).toHaveLength(0);
        });

        it('keeps a collapsed group collapsed when the filtered groups are sorted the other way', async () => {
            const $grid = await filteredGrid({ groupBy: groupedBy('ProductID') });

            // Units In Stock 4, 14, 24 and 34.
            await typeFilter($grid, 'UnitsInStock', '4');

            expect(groupRowTexts($grid)).toEqual(['ID: 4 (1)', 'ID: 14 (1)', 'ID: 24 (1)', 'ID: 34 (1)']);
            await toggleGroupRow(groupRows($grid).first());

            await clickLabel($grid, 'ProductID');

            expect($grid.igGridGroupBy('option', 'groupedColumns')[0].dir).toBe('desc');
            expect(groupRowTexts($grid)).toEqual(['ID: 34 (1)', 'ID: 24 (1)', 'ID: 14 (1)', 'ID: 4 (1)']);
            expect(expansionStates($grid)).toEqual(['expanded', 'expanded', 'expanded', 'collapsed']);
            expect(recordRows($grid).map((_, row) => cellOf(row, 'ProductID').text()).get()).toEqual(['34', '24', '14']);
            expect(filterSummary($grid).text()).toBe('4 matching records');
        });
    });

    describe('advanced filter dialog', () => {
        it('keeps the expansion state of a group while a filter is applied and cleared', async () => {
            const $grid = await filteredGrid({
                columns: evenStockColumns(),
                groupBy: groupedBy('IsEven'),
                filtering: { mode: 'advanced' },
            });
            expect(groupRowTexts($grid)).toEqual(['Is Even: false (20)', 'Is Even: true (20)']);
            await toggleGroupRow(groupRows($grid).last());

            // Units In Stock 4, 14, 24 and 34, all even. The dialog's condition for a string column is
            // "Contains".
            await openFilterDialog($grid, 'UnitsInStock');
            await type(valueEditor($grid), '4');
            await applyFilterDialog($grid);

            expect(groupRowTexts($grid)).toEqual(['Is Even: true (4)']);
            expect(expansionStates($grid)).toEqual(['collapsed']);
            expect(bodyRows($grid)).toHaveLength(1);
            expect(filterSummary($grid).text()).toBe('4 matching records');

            await toggleGroupRow(groupRows($grid).first());

            expect(expansionStates($grid)).toEqual(['expanded']);
            expect(bodyRows($grid)).toHaveLength(5);

            await clearFilterDialog($grid, 'UnitsInStock');

            expect(groupRowTexts($grid)).toEqual(['Is Even: false (20)', 'Is Even: true (20)']);
            expect(expansionStates($grid)).toEqual(['expanded', 'expanded']);
            expect(bodyRows($grid)).toHaveLength(42);
            expect(filterSummary($grid).is(':visible')).toBe(false);
        });
    });

    it('calculates the group summaries from the filtered records', async () => {
        const $grid = await filteredGrid({ columns: evenStockColumns(), groupBy: { groupSummaries: true, ...groupedBy('IsEven') } });
        const idSummaries = () => summaryRows($grid).get().map((row) => summaryTexts(row, 'ProductID'));
        // The odd ids 1…39, then the even ids 0…38.
        expect(idSummaries()).toEqual([
            ['Count = 20', 'Min = 1', 'Max = 39', 'Sum = 400', 'Avg = 20'],
            ['Count = 20', 'Min = 0', 'Max = 38', 'Sum = 380', 'Avg = 19'],
        ]);

        await typeFilter($grid, 'ProductID', '1');

        expect(groupRowTexts($grid)).toEqual(['Is Even: false (1)']);
        expect(idSummaries()).toEqual([['Count = 1', 'Min = 1', 'Max = 1', 'Sum = 1', 'Avg = 1']]);
    });

    describe('remote filtering', () => {
        /**
         * Answers /api/stock with the 40 stock products, sorted as asked, or with product 1000 alone when
         * the request has a filter. Returns the query of every request, in order.
         */
        async function stockServer() {
            const queries = [];
            await fakeRemote(http.get('/api/stock', ({ request }) => {
                const params = new URL(request.url).searchParams;
                queries.push({ orderby: params.get('$orderby'), filter: params.get('$filter') });
                if (params.get('$filter')) {
                    return HttpResponse.json([{
                        ProductID: 1000,
                        UnitsInStock: 'Units In Stock 1000',
                        ProductDescription: 'Description 1000',
                        UnitPrice: 100000,
                        IsEven: true,
                    }]);
                }
                const products = stockProducts(40);
                if (params.get('$orderby') === 'ProductDescription asc') {
                    products.sort((a, b) => a.ProductDescription.localeCompare(b.ProductDescription));
                }
                return HttpResponse.json(products);
            }));
            return queries;
        }

        // Bug 229075: with remote filtering and local grouping and sorting, the grid went on showing the
        // groups of the old records after filtering. The old test made grouping and sorting remote as
        // well, which never reached the fix; it is kept as the second case.
        it.each([
            ['local', [{ orderby: null, filter: 'ProductID eq 1000' }]],
            ['remote', [
                { orderby: 'ProductDescription asc', filter: null },
                { orderby: 'ProductDescription asc', filter: 'ProductID eq 1000' },
            ]],
        ])('groups the records the server returns for a filter (grouping and sorting %s)', async (operations, expectedQueries) => {
            const queries = await stockServer();
            const $grid = await stockGrid({
                count: 40,
                dataSourceUrl: '/api/stock',
                features: [
                    { name: 'GroupBy', type: operations },
                    { name: 'Sorting', type: operations },
                    { name: 'Filtering', type: 'remote' },
                ],
            });
            let rendered = waitForEvent($grid, 'iggriddatarendered');
            $grid.igGridGroupBy('groupByColumn', 'ProductDescription');
            await rendered;
            expect(groupRows($grid)).toHaveLength(40);

            rendered = waitForEvent($grid, 'iggriddatarendered');
            $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: 1000, cond: 'equals', logic: 'AND' }]);
            await rendered;

            expect(queries).toEqual(expectedQueries);
            expect(groupRowTexts($grid)).toEqual(['Product Description: Description 1000 (1)']);
            expect(recordRows($grid)).toHaveLength(1);
            expect(cellOf(recordRows($grid), 'ProductDescription').text()).toBe('Description 1000');
        });
    });
});
