// $.ig.RemoteDataSource with remote sorting: the sorting expressions go to the server as the OData
// parameter $orderby, and the view shows the records in the order the server returns them.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { dataBound, values } from '../datasource.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const PRODUCT_IDS = ['product-003', 'product-001', 'product-004', 'product-002'];

/**
 * A service at /api/products that answers with four products, sorted by ProductID in the direction
 * of the request's $orderby (in their stored order without one), in the shape
 * `{ status, data: { results } }`. Returns the query parameters of each request, as name-value pairs,
 * without the `_` that jQuery adds for the data source's `cache: false`.
 */
async function productsService() {
    const queries = [];
    await fakeRemote(http.get('/api/products', ({ request }) => {
        const { searchParams } = new URL(request.url);
        const orderBy = searchParams.get('$orderby');
        queries.push([...searchParams].filter(([name]) => name !== '_'));
        let ids = PRODUCT_IDS;
        if (orderBy) {
            ids = [...PRODUCT_IDS].sort();
            if (orderBy.endsWith(' desc')) {
                ids.reverse();
            }
        }
        return HttpResponse.json({ status: 'success', data: { results: ids.map((ProductID) => ({ ProductID })) } });
    }));
    return queries;
}

describe('$.ig.RemoteDataSource remote sorting', () => {
    it.each([
        ['asc', ['product-001', 'product-002', 'product-003', 'product-004']],
        ['desc', ['product-004', 'product-003', 'product-002', 'product-001']],
    ])('asks the server for the records sorted %s and shows them in its order', async (dir, expected) => {
        const queries = await productsService();
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            sorting: { expressions: [{ fieldName: 'ProductID', dir }] },
            dataSource: '/api/products',
            schema: { searchField: 'data.results', fields: [{ name: 'ProductID' }] },
        });

        await dataBound(dataSource);

        // $orderby and nothing else.
        expect(queries).toEqual([[['$orderby', `ProductID ${dir}`]]]);
        expect(values(dataSource, 'ProductID')).toEqual(expected);
    });
});
