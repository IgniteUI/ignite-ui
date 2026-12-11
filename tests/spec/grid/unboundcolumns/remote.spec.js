// Unbound columns of a grid bound to remote data, with local sorting: the values of unboundValues
// and setUnboundValues stay with their records when the rows are sorted by the unbound column,
// without showing up in other rows, and the formula of an unbound column runs with the column as
// `this`. The grid is bound to a JSONP URL, which makes its data remote. The old page loaded
// http://igniteui.com/api/products?callback=?; the server is faked with MSW (harness/remote.js).
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, fakeRemote, http, jsonp, loadIgnite } from '#harness';
import { remoteProducts } from './data.js';
import { cellOf } from './unbound-columns.js';

await loadIgnite({ modules: ['igGridSorting'] });

/**
 * Answers /api/unboundcolumns/products with `remoteProducts()` as JSONP (`{ d: { results } }`).
 * Returns the URL of every request, in order.
 */
async function productsServer() {
    const urls = [];
    await fakeRemote(http.get('/api/unboundcolumns/products', ({ request }) => {
        urls.push(new URL(request.url));
        return jsonp(request, { d: { results: remoteProducts() } });
    }));
    return urls;
}

/**
 * The old page's remote grid: the products with ID hidden, an unbound Total with the `formula`, and
 * the unbound number column uc1 with the `unboundValues` (none for `null`), sorted locally.
 */
function remoteGrid({ formula = () => undefined, unboundValues = [1, 2, 3] } = {}) {
    return createGrid({
        dataSource: '/api/unboundcolumns/products?callback=?',
        responseDataKey: 'd.results',
        height: 400,
        primaryKey: 'ID',
        autoGenerateColumns: false,
        columns: [
            { headerText: 'ID', key: 'ID', width: '100px', dataType: 'number', hidden: true },
            { headerText: 'ProductName', key: 'ProductName', width: '100px', dataType: 'string' },
            { headerText: 'SupplierName', key: 'SupplierName', width: '100px', dataType: 'string' },
            { headerText: 'Discontinued', key: 'Discontinued', width: '100px', dataType: 'bool' },
            { headerText: 'Total', key: 'UnboundTotal', width: '80px', unbound: true, formula },
            { headerText: 'UnitPrice', key: 'UnitPrice', width: '100px', dataType: 'number' },
            {
                headerText: 'Unbound', key: 'uc1', width: '100px', unbound: true, dataType: 'number',
                ...(unboundValues ? { unboundValues } : {}),
            },
        ],
        features: [{ name: 'Sorting', type: 'local' }],
    });
}

/** `[ID, text of uc1]` of every row, in order (an empty cell is `''`). */
function uc1ByRow($grid) {
    return dataRows($grid).map((_, row) => [[Number(row.getAttribute('data-id')), cellOf(row, 'uc1').text().trim()]]).get();
}

describe('igGrid unbound columns with remote data', () => {
    // Bugs 169743, 130586 and 154987: sorting a grid with remote data repeated the values of an
    // unbound column in the rows without one, or lost them.
    it('keeps the values of unboundValues with their records when the rows are sorted by the column, and the other rows empty', async () => {
        const urls = await productsServer();
        const $grid = await remoteGrid();
        expect($grid.data('igGrid').dataSource.type()).toBe('remoteUrl');
        expect(urls).toHaveLength(1);
        expect(urls[0].searchParams.get('callback')).toMatch(/^jQuery\d+_\d+$/);
        expect(uc1ByRow($grid)).toEqual([[1, '1'], [2, '2'], [3, '3'], [4, ''], [5, ''], [6, ''], [7, ''], [8, '']]);

        $grid.igGridSorting('sortColumn', 'uc1', 'ascending');

        expect(uc1ByRow($grid)).toEqual([[4, ''], [5, ''], [6, ''], [7, ''], [8, ''], [1, '1'], [2, '2'], [3, '3']]);
        // Sorting is local: the server is not asked again.
        expect(urls).toHaveLength(1);
    });

    // Bug 170230.
    it('shows the values setUnboundValues sets in place of the old ones with their records once the rows are sorted', async () => {
        await productsServer();
        const $grid = await remoteGrid();

        $grid.igGrid('setUnboundValues', 'uc1', [10, 20, 30, 40], true);

        expect(uc1ByRow($grid)).toEqual([[1, '10'], [2, '20'], [3, '30'], [4, '40'], [5, ''], [6, ''], [7, ''], [8, '']]);

        $grid.igGridSorting('sortColumn', 'uc1', 'descending');

        expect(uc1ByRow($grid)).toEqual([[4, '40'], [3, '30'], [2, '20'], [1, '10'], [5, ''], [6, ''], [7, ''], [8, '']]);
    });

    // Bug 172283: sorting a grid with remote data repeated the values setUnboundValues had set.
    it('does not repeat the values setUnboundValues sets for a column without unboundValues when the rows are sorted', async () => {
        await productsServer();
        const $grid = await remoteGrid({ unboundValues: null });
        expect(uc1ByRow($grid).map(([, text]) => text)).toEqual(['', '', '', '', '', '', '', '']);

        $grid.igGrid('setUnboundValues', 'uc1', [1, 2, 3, 4], true);
        $grid.igGridSorting('sortColumn', 'uc1', 'ascending');

        expect(uc1ByRow($grid)).toEqual([[5, ''], [6, ''], [7, ''], [8, ''], [1, '1'], [2, '2'], [3, '3'], [4, '4']]);
    });

    // Bug 170559: the formula ran with the window as `this`, not the column.
    it('calls the formula with its column as this, and with the record and the grid element', async () => {
        await productsServer();
        const calls = [];
        const $grid = await remoteGrid({
            formula(record, grid) {
                calls.push({ column: this, record, grid });
            },
        });

        const column = $grid.igGrid('getUnboundColumnByKey', 'UnboundTotal');
        expect(column.key).toBe('UnboundTotal');
        expect(calls.map(({ record }) => record.ProductName)).toEqual(remoteProducts().map(({ ProductName }) => ProductName));
        calls.forEach(({ column: context, grid }, index) => {
            expect(context, `call ${index}`).toBe(column);
            expect(grid[0], `call ${index}`).toBe($grid[0]);
        });
    });
});
