// igGridGroupBy with remote grouping: the grid asks the server for the records sorted by the grouped
// columns (OData `$orderby`) and groups them in the order they come back, alone, with remote sorting,
// and with local filtering, sorting and paging of the records it loaded. The server is faked with MSW
// (harness/remote.js).
import { describe, expect, it } from 'vitest';
import { click, clickExactly, fakeRemote, HttpResponse, http, loadIgnite, waitForEvent } from '#harness';
import { stockGrid, stockProducts } from './data.js';
import { clickLabel, groupByArea, header } from './group-by-area.js';
import { bodyRows, cellOf, expansionState, groupRows, groupRowText, toggleGroupRow } from './group-rows.js';
import { chooseCondition, DROP_DOWN_ANIMATION, typeFilter } from '../filtering/filter-row.js';
import { pager } from '../paging/pager.js';

await loadIgnite({ modules: ['igGridGroupBy', 'igGridFiltering', 'igGridSorting', 'igGridPaging'] });

/** Sorts `records` in place by an OData `$orderby` (`ProductID desc,UnitsInStock asc`). */
function orderBy(records, orderby) {
    const expressions = (orderby ?? '').split(',').filter(Boolean).map((expression) => expression.trim().split(/\s+/));
    return records.sort((a, b) => {
        for (const [key, dir = 'asc'] of expressions) {
            if (a[key] !== b[key]) {
                return (a[key] < b[key] ? -1 : 1) * (dir === 'desc' ? -1 : 1);
            }
        }
        return 0;
    });
}

/**
 * Answers /api/stock with the ten stock products, ids 0…9, as `{ records }`, sorted by the request's
 * `$orderby`. Returns the `$orderby` of every request, in order.
 */
async function stockServer() {
    const orderBys = [];
    await fakeRemote(http.get('/api/stock', ({ request }) => {
        const orderby = new URL(request.url).searchParams.get('$orderby');
        orderBys.push(orderby);
        return HttpResponse.json({ records: orderBy(stockProducts(10), orderby) });
    }));
    return orderBys;
}

/**
 * A grid of the products on /api/stock, grouped by `ProductID` on the server from the start, with
 * local filtering and the other `features` (Sorting, Paging).
 */
function remoteGroupedGrid(...features) {
    return stockGrid({
        dataSource: '/api/stock',
        dataSourceUrl: '/api/stock',
        responseDataKey: 'records',
        features: [
            { name: 'GroupBy', type: 'remote', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] },
            { name: 'Filtering', mode: 'simple', type: 'local', filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION },
            ...features,
        ],
    });
}

/** The rows of the grid body: the text of a group row (`ID: 0 (1)`) or the id of a product. */
function rows($grid) {
    return bodyRows($grid).map((_, row) => (row.getAttribute('data-grouprow') === 'true'
        ? groupRowText(row)
        : cellOf(row, 'ProductID').text())).get();
}

/** The expansion state of each group row (`expanded`, `collapsed` or a description of a mismatch). */
const expansionStates = ($grid) => groupRows($grid).map((_, row) => expansionState(row)).get();

/** The group row of a product, followed by the product's row, for each id. */
const groupsOf = (...ids) => ids.flatMap((id) => [`ID: ${id} (1)`, String(id)]);

/** Runs `action` and resolves once the grid has rendered its data again. */
async function rerendered($grid, action) {
    const rendered = waitForEvent($grid, 'iggriddatarendered');
    await action();
    await rendered;
}

/** Filters the products with ids greater than 1 through the filter row. */
async function filterIdsAboveOne($grid) {
    await chooseCondition($grid, 'ProductID', 'Greater than');
    await typeFilter($grid, 'ProductID', '1');
}

describe('igGridGroupBy with remote grouping', () => {
    it('asks the server to sort by the grouped column and shows a group row before each product', async () => {
        const orderBys = await stockServer();

        const $grid = await remoteGroupedGrid({ name: 'Sorting' });

        expect(orderBys).toEqual(['ProductID asc']);
        expect(rows($grid)).toEqual(groupsOf(0, 1, 2, 3, 4, 5, 6, 7, 8, 9));
        expect(expansionStates($grid)).toEqual(Array(10).fill('expanded'));
    });

    it('asks the server for the other direction when the label is clicked and keeps a collapsed group collapsed', async () => {
        const orderBys = await stockServer();
        const $grid = await remoteGroupedGrid({ name: 'Sorting' });
        await toggleGroupRow(groupRows($grid).first());
        expect(rows($grid)).toEqual(['ID: 0 (1)', ...groupsOf(1, 2, 3, 4, 5, 6, 7, 8, 9)]);
        expect(expansionState(groupRows($grid).first())).toBe('collapsed');

        await rerendered($grid, () => clickLabel($grid, 'ProductID'));

        expect(orderBys).toEqual(['ProductID asc', 'ProductID desc']);
        expect(groupByArea($grid).sortIcon('ProductID').hasClass('ui-iggrid-desc')).toBe(true);
        expect(rows($grid)).toEqual([...groupsOf(9, 8, 7, 6, 5, 4, 3, 2, 1), 'ID: 0 (1)']);
        expect(expansionStates($grid)).toEqual([...Array(9).fill('expanded'), 'collapsed']);
    });

    it('filters the grouped products locally, without asking the server', async () => {
        const orderBys = await stockServer();
        const $grid = await remoteGroupedGrid({ name: 'Sorting' });

        await filterIdsAboveOne($grid);

        expect(rows($grid)).toEqual(groupsOf(2, 3, 4, 5, 6, 7, 8, 9));

        const cleared = waitForEvent($grid, 'iggridfilteringdatafiltered');
        await chooseCondition($grid, 'ProductID', 'Clear Filter');
        await cleared;

        expect(rows($grid)).toEqual(groupsOf(0, 1, 2, 3, 4, 5, 6, 7, 8, 9));
        expect(orderBys).toEqual(['ProductID asc']);
    });

    // igGridSorting has no type here: with a data source URL it sorts remotely.
    it('asks the server to sort by the grouped column first when another column is sorted remotely', async () => {
        const orderBys = await stockServer();
        const $grid = await remoteGroupedGrid({ name: 'Sorting' });

        await rerendered($grid, () => clickExactly(header($grid, 'UnitsInStock')));

        expect(orderBys).toEqual(['ProductID asc', 'ProductID asc,UnitsInStock asc']);
        expect(rows($grid)).toEqual(groupsOf(0, 1, 2, 3, 4, 5, 6, 7, 8, 9));

        await rerendered($grid, () => clickExactly(header($grid, 'UnitsInStock')));

        expect(orderBys.at(-1)).toBe('ProductID asc,UnitsInStock desc');
        expect(rows($grid)).toEqual(groupsOf(0, 1, 2, 3, 4, 5, 6, 7, 8, 9));
    });

    describe('with local paging', () => {
        // The group rows count towards the page size (pagingMode "allRecords").
        it('pages the group rows and the products together and keeps a group collapsed on its page', async () => {
            const orderBys = await stockServer();
            const $grid = await remoteGroupedGrid({ name: 'Paging', type: 'local', pageSize: 5 });
            expect(rows($grid)).toEqual([...groupsOf(0, 1), 'ID: 2 (1)']);

            await click(pager($grid).page(2).find('a'));

            expect(rows($grid)).toEqual(['2', ...groupsOf(3, 4)]);

            await toggleGroupRow(groupRows($grid).first());

            expect(rows($grid)).toEqual(['2', 'ID: 3 (1)', ...groupsOf(4), 'ID: 5 (1)']);
            expect(expansionStates($grid)).toEqual(['collapsed', 'expanded', 'expanded']);
            expect(orderBys).toEqual(['ProductID asc']);
        });

        // With local sorting the products are grouped locally as well: igGridSorting and igGridGroupBy
        // set the one sorting type of the data source, and igGridSorting comes later.
        it('pages the filtered and sorted groups and keeps a collapsed group collapsed when the user comes back to its page', async () => {
            const orderBys = await stockServer();
            const $grid = await remoteGroupedGrid({ name: 'Sorting', type: 'local' }, { name: 'Paging', type: 'local', pageSize: 5 });
            await filterIdsAboveOne($grid);
            // Descending, the order the products would have without the groups.
            await clickExactly(header($grid, 'UnitsInStock'));
            await clickExactly(header($grid, 'UnitsInStock'));
            expect(header($grid, 'UnitsInStock').attr('aria-sort')).toBe('descending');
            expect(rows($grid)).toEqual([...groupsOf(2, 3), 'ID: 4 (1)']);

            await toggleGroupRow(groupRows($grid).first());
            await click(pager($grid).page(2).find('a'));

            expect(rows($grid)).toEqual([...groupsOf(5, 6), 'ID: 7 (1)']);

            await click(pager($grid).page(1).find('a'));

            expect(rows($grid)).toEqual(['ID: 2 (1)', ...groupsOf(3, 4)]);
            expect(expansionStates($grid)).toEqual(['collapsed', 'expanded', 'expanded']);
            expect(orderBys).toHaveLength(1);
        });
    });
});
