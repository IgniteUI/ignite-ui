// igGridSorting with remote sorting: a grid bound to a JSONPDataSource sorts remotely unless `type`
// says otherwise, so a click on a header and sortColumn ask the server for the sorted rows (OData
// `$orderby`), and the grid shows the sort once they arrive; with multi-column headers and
// igGridHiding, a column hidden while another is sorted shows no sort when it is shown again. The
// old page used a JSONPDataSource on http://igniteui.com/api/products; the server is faked with MSW
// (harness/remote.js).
import { describe, expect, it } from 'vitest';
import { createGrid, fakeRemote, hoverExactly, http, jsonp, loadIgnite, unhover, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';
import { callHidingMethod } from '../hiding/hiding.js';
import { columnValues, headerCell, sortByHeader, sortedBy, sortingExpressions, sortMarks } from './sorting.js';

const $ = await loadIgnite({ modules: ['igGridSorting', 'igGridHiding', 'igGridMultiColumnHeaders'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
/** The product ids by unit price: 10 (3), 18 (1), 19 (2), 21.35 (5), … */
const BY_PRICE = [3, 1, 2, 5, 4, 6, 7, 8, 9];

/** Sorts `records` by an OData `$orderby` (`ID desc,UnitPrice asc`). */
function orderBy(records, orderby) {
    const expressions = (orderby ?? '').split(',').filter(Boolean).map((expression) => expression.trim().split(/\s+/));
    return records.toSorted((a, b) => {
        for (const [key, dir = 'asc'] of expressions) {
            if (a[key] !== b[key]) {
                return (a[key] < b[key] ? -1 : 1) * (dir === 'desc' ? -1 : 1);
            }
        }
        return 0;
    });
}

/**
 * Answers /api/sorting/products with the products as JSONP (`{ d: { results } }`), sorted by the
 * request's `$orderby`. Returns the `$orderby` of every request, in order (`null` for none).
 */
async function productsServer() {
    const orderBys = [];
    await fakeRemote(http.get('/api/sorting/products', ({ request }) => {
        const orderby = new URL(request.url).searchParams.get('$orderby');
        orderBys.push(orderby);
        return jsonp(request, { d: { results: orderBy(products(), orderby) } });
    }));
    return orderBys;
}

/** A grid of the products on the fake server, through a JSONPDataSource, with the `features`. */
function remoteGrid({ columns = productColumns(), features = [{ name: 'Sorting', persist: false }] } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns,
        dataSource: new $.ig.JSONPDataSource({ dataSource: '/api/sorting/products?callback=?', responseDataKey: 'd.results' }),
        height: '400px',
        features,
    });
}

/** Calls `action` and resolves once the grid has rendered the rows the server sent. */
async function rendered($grid, action) {
    const done = waitForEvent($grid, 'iggriddatarendered');
    action();
    await done;
}

describe('igGridSorting with remote sorting', () => {
    it('asks the server for the rows sorted by a column when its header is clicked, and shows the sort once they arrive', async () => {
        const orderBys = await productsServer();
        const $grid = await remoteGrid();
        expect($grid.igGridSorting('option', 'type')).toBe('remote');
        expect(orderBys).toEqual([null]);
        const titles = () => ['ID', 'UnitPrice', 'Discontinued'].map((key) => headerCell($grid, key).attr('title'));
        expect(titles()).toEqual(['Sort column', 'Sort column', 'Sort column']);

        const $price = headerCell($grid, 'UnitPrice');
        await hoverExactly($price);
        expect($price.hasClass('ui-state-hover')).toBe(true);
        await unhover($price);
        expect($price.hasClass('ui-state-hover')).toBe(false);

        await sortByHeader($grid, 'UnitPrice');

        expect(orderBys).toEqual([null, 'UnitPrice asc']);
        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
        expect($price.hasClass('ui-state-active')).toBe(true);
        expect(titles()).toEqual(['Sort column', 'Sorted ascending', 'Sort column']);
    });

    it('asks the server for the rows sorted by the column sortColumn names by its index', async () => {
        const orderBys = await productsServer();
        const $grid = await remoteGrid();

        await rendered($grid, () => $grid.igGridSorting('sortColumn', 2, 'ascending'));

        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
        expect(orderBys).toEqual([null, 'UnitPrice asc']);
        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
    });

    describe('with multi-column headers and igGridHiding', () => {
        /** Product ID and Product Name under "Product Information", in single sorting mode. */
        function groupedGrid() {
            const [id, name, ...others] = productColumns();
            return remoteGrid({
                columns: [{ headerText: 'Product Information', key: 'info', group: [id, name] }, ...others],
                features: [{ name: 'Sorting' }, { name: 'Hiding' }, { name: 'MultiColumnHeaders' }],
            });
        }

        // Bug 207121: a sorted column that was hidden while another column was sorted showed its
        // sort indicator when it was shown again.
        it('shows a column sorted before it was hidden as unsorted once it is shown after another column was sorted', async () => {
            const orderBys = await productsServer();
            const $grid = await groupedGrid();
            await rendered($grid, () => $grid.igGridSorting('sortColumn', 'ProductName', 'descending'));
            expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'desc'));
            await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'ProductName');

            await rendered($grid, () => $grid.igGridSorting('sortColumn', 'ID', 'descending'));
            await callHidingMethod($grid, 'igGridHiding', 'showColumn', 'ProductName');

            expect(orderBys.slice(1, 3)).toEqual(['ProductName desc', 'ID desc']);
            expect(ids($grid)).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
            expect(sortMarks($grid)).toEqual(sortedBy('ID', 'desc'));
        });

        // Bug 225848: in single sorting mode, the sort indicator of a sorted column that was hidden
        // while another column was sorted from its header stayed when it was shown again. The fix
        // matters for grids without multi-column headers, where a hidden column's header leaves the
        // page: with-other-features.spec.js has that case.
        it('shows a column sorted from its header before it was hidden as unsorted once it is shown after another header was clicked', async () => {
            const orderBys = await productsServer();
            const $grid = await groupedGrid();
            await sortByHeader($grid, 'UnitPrice');
            await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'UnitPrice');

            await sortByHeader($grid, 'Discontinued');
            await callHidingMethod($grid, 'igGridHiding', 'showColumn', 'UnitPrice');

            expect(orderBys.slice(1, 3)).toEqual(['UnitPrice asc', 'Discontinued asc']);
            expect(headerCell($grid, 'UnitPrice').is(':visible')).toBe(true);
            expect(sortMarks($grid)).toEqual(sortedBy('Discontinued', 'asc'));
        });
    });
});
