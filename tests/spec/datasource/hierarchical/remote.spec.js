// $.ig.HierarchicalDataSource binding remote data: what its root asks the service for (how many
// levels of child records with `dbdepth`, or the child layouts to expand with OData's `$expand`), a
// JSONP service, and the parameters that name the parent row and the layout of child records loaded
// on demand.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { odataProducts } from '../data.js';
import { boundTransactions, gridLayouts, transactionFields, transactionsDataSource, transactionsService } from './hierarchical.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const noteIds = (notes) => notes.map((note) => note.noteid);

/** The parameters `names` of each request, as objects; a missing one is null. */
const paramsOf = (requests, names) => requests.map((params) => Object.fromEntries(names.map((name) => [name, params.get(name)])));

/**
 * An OData service at /api/odata/Products that answers with the nine products of data.js in
 * `{ d: [...] }`, each with its category expanded (`Category: { ID, Name }`). Returns the query
 * parameters of each request, in order.
 */
async function productsService() {
    const requests = [];
    await fakeRemote(http.get('/api/odata/Products', ({ request }) => {
        requests.push(new URL(request.url).searchParams);
        return HttpResponse.json({ d: odataProducts() });
    }));
    return requests;
}

/** Schema fields of the products: their ID and name, and their category. */
const productFields = () => [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }, { name: 'Category' }];

/** The layouts of a hierarchical grid of the products: their category, and the category's products. */
const productLayouts = () => gridLayouts({
    '/Category:ID': { key: 'Category', primaryKey: 'ID' },
    '/Category:ID/Products:ID': { key: 'Products', primaryKey: 'ID' },
});

/** A hierarchical data source of the OData service of productsService(), with productLayouts(). */
function productsDataSource(options) {
    return new $.ig.HierarchicalDataSource({
        dataSource: '/api/odata/Products?$format=json',
        responseDataType: 'json',
        odata: true,
        primaryKey: 'ID',
        schema: { fields: productFields(), searchField: 'd', layouts: productLayouts() },
        ...options,
    });
}

describe('$.ig.HierarchicalDataSource remote data', () => {
    it('binds the parent records of a service, typed by its schema, with their child collections as they come', async () => {
        await transactionsService();
        const dataSource = transactionsDataSource({ dataSource: '/api/transactions' });

        await dataBound(dataSource);

        expect(dataSource.root().dataView()).toEqual(boundTransactions());
        expect(dataSource.root().dataView()[0].transactionDate).toBeInstanceOf(Date);
        expect(noteIds(dataSource.dataAt('txnId:84020003', 'notes'))).toEqual([31, 32]);
    });

    it.each([
        { label: 'by default', options: {}, dbdepth: '0' },
        { label: 'with initialDataBindDepth 1', options: { initialDataBindDepth: 1 }, dbdepth: '1' },
        { label: 'with initialDataBindDepth -1 (every level)', options: { initialDataBindDepth: -1 }, dbdepth: '-1' },
    ])('asks the service for the levels of child records to send, dbdepth=$dbdepth, $label', async ({ options, dbdepth }) => {
        const requests = await transactionsService();
        const dataSource = transactionsDataSource({ dataSource: '/api/transactions', ...options });

        await dataBound(dataSource);

        expect(paramsOf(requests, ['dbdepth'])).toEqual([{ dbdepth }]);
    });

    it('binds a JSONP service through a $.ig.JSONPDataSource and calls the callback option once the records are there', async () => {
        const requests = await transactionsService();
        let callback;
        const calledBack = new Promise((resolve) => {
            callback = (...args) => resolve(args);
        });
        const dataSource = transactionsDataSource({ dataSource: '/api/transactions?$callback=?', callback });
        expect(dataSource.root()).toBeInstanceOf($.ig.JSONPDataSource);

        dataSource.dataBind();
        const [success, , root] = await calledBack;

        expect(success).toBe(true);
        expect(root).toBe(dataSource.root());
        expect(requests).toHaveLength(1);
        expect(requests[0].get('$callback')).toMatch(/^jQuery\d+_\d+$/);
        expect(requests[0].get('dbdepth')).toBe('0');
        expect(root.dataView()).toEqual(boundTransactions());
        expect(noteIds(dataSource.dataAt('txnId:84020000', 'notes'))).toEqual([1, 2]);
    });

    // The old page gave the layouts as a plain array, for which the data source asks for an empty
    // $expand; igHierarchicalGrid gives them as productLayouts() does.
    it.each([
        { depth: 1 },
        { depth: -1 },
    ])('asks an OData service to expand the child layouts with initialDataBindDepth $depth', async ({ depth }) => {
        const requests = await productsService();
        const dataSource = productsDataSource({ initialDataBindDepth: depth });

        await dataBound(dataSource);

        expect(paramsOf(requests, ['$format', '$expand', 'dbdepth'])).toEqual([{ $format: 'json', $expand: 'Category,Category/Products', dbdepth: null }]);
        expect(dataSource.root()).toBeInstanceOf($.ig.DataSource);
        expect(dataSource.root().dataView()).toHaveLength(9);
        expect(dataSource.dataAt('ID:2', 'Category')).toEqual({ ID: 1, Name: 'Beverages' });
    });

    it('asks an OData service for the parent records only with initialDataBindDepth 0', async () => {
        const requests = await productsService();
        const dataSource = productsDataSource({ initialDataBindDepth: 0 });

        await dataBound(dataSource);

        expect(paramsOf(requests, ['$expand', 'dbdepth'])).toEqual([{ $expand: null, dbdepth: '0' }]);
    });

    it('makes a $.ig.DataSource it is given ask for the levels of child records to send', async () => {
        const requests = await transactionsService();
        const given = new $.ig.DataSource({
            dataSource: '/api/transactions',
            responseDataKey: 'Records',
            schema: { fields: transactionFields(), searchField: 'Records' },
        });
        const dataSource = transactionsDataSource({ dataSource: given, initialDataBindDepth: 1 });

        await dataBound(dataSource);

        expect(dataSource.root()).toBe(given);
        expect(paramsOf(requests, ['dbdepth'])).toEqual([{ dbdepth: '1' }]);
        expect(noteIds(dataSource.dataAt('txnId:84020003', 'notes'))).toEqual([31, 32]);
    });

    it('makes a $.ig.DataSource it is given ask an OData service to expand its child layouts', async () => {
        const requests = await productsService();
        const given = new $.ig.DataSource({
            dataSource: '/api/odata/Products',
            responseDataType: 'json',
            schema: { fields: productFields(), searchField: 'd' },
        });
        const dataSource = productsDataSource({ dataSource: given, initialDataBindDepth: 1 });

        await dataBound(dataSource);

        expect(paramsOf(requests, ['$expand'])).toEqual([{ $expand: 'Category,Category/Products' }]);
        expect(dataSource.dataAt('ID:7', 'Category')).toEqual({ ID: 2, Name: 'Electronics' });
    });

    // igHierarchicalGrid loads the records of a child grid on demand from the URL of the parent
    // records, with these parameters added (infragistics.ui.grid.hierarchical.js); the Ignite UI
    // MVC wrappers read them.
    it('names the parent row and the layout of child records to load on demand with path and layout', async () => {
        const requests = await transactionsService();
        const dataSource = transactionsDataSource({ dataSource: '/api/transactions' });
        await dataBound(dataSource);

        const children = new $.ig.DataSource({
            dataSource: $.ig.util.appendToQueryString('/api/transactions', dataSource._encodeUrlPath('txnId:84020003', 'notes')),
            responseDataKey: 'Records',
        });
        await dataBound(children);

        expect(paramsOf(requests, ['dbdepth', 'path', 'layout'])).toEqual([
            { dbdepth: '0', path: null, layout: null },
            { dbdepth: null, path: 'txnId:84020003', layout: 'notes' },
        ]);
        expect(noteIds(children.dataView())).toEqual([31, 32]);
    });
});
