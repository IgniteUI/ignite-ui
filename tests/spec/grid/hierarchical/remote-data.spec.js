// Remote data: child grids that load their data when their row expands (load on demand), the URLs
// igHierarchicalGrid builds for them with REST, OData and MVC services, and remote features in
// child grids.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite, waitForEvent } from '#harness';
import { callRowMethod, childGrid, clickExpander, createHierarchicalGrid, expandRowAndLoad, parentRow, parentRows } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridFiltering', 'igGridSorting', 'igGridPaging'] });

/**
 * Answers GET requests under /api/ with `responses[pathAndQuery]`, where the key is the decoded
 * path plus the query parameters `keep` names, and 404 otherwise. Returns the keys of the
 * requests, in order.
 */
async function server(responses, { keep = [] } = {}) {
    const requests = [];
    await fakeRemote(http.get(/\/api\//, ({ request }) => {
        const url = new URL(request.url);
        const query = keep.filter((name) => url.searchParams.has(name))
            .map((name) => `${name}=${url.searchParams.get(name)}`).join('&');
        const key = decodeURIComponent(url.pathname) + (query ? `?${query}` : '');
        requests.push(key);
        return key in responses ? HttpResponse.json(responses[key]) : new HttpResponse(null, { status: 404 });
    }));
    return requests;
}

const levelColumns = () => [
    { headerText: 'Employee ID', key: 'ID', dataType: 'number', width: '120px' },
    { headerText: 'Name', key: 'Name', dataType: 'string' },
    { headerText: 'Level', key: 'Level', dataType: 'number' },
];

/** A record of level `level` (its ID is the level too), with an empty child collection. */
const levelRecord = (level, children = 'ChildData') => ({ ID: level, Name: 'Name0', ForeignKeyID: null, Level: level, ...(children ? { [children]: [] } : {}) });

/**
 * A grid four levels deep (root, product, orders, customers) that loads every child grid on
 * demand from `dataSource`.
 */
function levelsGrid(dataSource, options = {}) {
    const layout = (key, columnLayouts) => ({
        key, foreignKey: 'ForeignKeyID', rest: true, primaryKey: 'ID', width: '100%', autoGenerateColumns: false, columns: levelColumns(),
        ...(columnLayouts ? { columnLayouts } : {}),
    });
    return createHierarchicalGrid({
        dataSource,
        primaryKey: 'ID',
        initialDataBindDepth: 0,
        width: '600px',
        expandCollapseAnimations: false,
        autoGenerateColumns: false,
        columns: levelColumns(),
        columnLayouts: [layout('product', [layout('orders', [layout('customers')])])],
        ...options,
    });
}

/**
 * Expands the first row of the root grid, then of each child grid as it loads, and returns the
 * child grids, one per level.
 */
async function expandEveryLevel($grid) {
    const children = [];
    let $parent = $grid;
    for (let level = 1; level <= 3; level++) {
        const $child = await expandRowAndLoad($grid, parentRows($parent).first());
        children.push($child);
        $parent = $child;
    }
    return children;
}

/** The path, ids and Level value of each child grid. */
function describeLevels(children) {
    return children.map(($child, index) => [$child.attr('data-path'), $child.attr('data-ids'), $child.igGrid('getCellValue', index + 1, 'Level')]);
}

const EXPECTED_LEVELS = [
    ['product', 'ID:0', 1],
    ['product/orders', 'ID:0/ID:1', 2],
    ['product/orders/customers', 'ID:0/ID:1/ID:2', 3],
];

describe('igHierarchicalGrid load on demand', () => {
    // Bug 231966: the child URLs of a REST (Web API) service missed the ids of the parent rows.
    it('asks a REST service for the child records under the path of the parent rows', async () => {
        const requests = await server({
            '/api/values': [levelRecord(0)],
            '/api/values/0/product': [levelRecord(1)],
            '/api/values/0/product/1/orders': [levelRecord(2)],
            '/api/values/0/product/1/orders/2/customers': [levelRecord(3)],
        });
        const $grid = await levelsGrid('/api/values', { rest: true });

        const children = await expandEveryLevel($grid);

        expect(requests).toEqual(['/api/values', '/api/values/0/product', '/api/values/0/product/1/orders', '/api/values/0/product/1/orders/2/customers']);
        expect(describeLevels(children)).toEqual(EXPECTED_LEVELS);
    });

    // Bug 231966: the same for an OData service, when the records carry no deferred URI.
    it('asks an OData service for the child records of the parent entity', async () => {
        const requests = await server({
            '/api/odata/values': [levelRecord(0)],
            '/api/odata/values(0)/product': [levelRecord(1)],
            '/api/odata/product(1)/orders': [levelRecord(2)],
            '/api/odata/orders(2)/customers': [levelRecord(3)],
        });
        const $grid = await levelsGrid('/api/odata/values', { odata: true });

        const children = await expandEveryLevel($grid);

        expect(requests).toEqual(['/api/odata/values', '/api/odata/values(0)/product', '/api/odata/product(1)/orders', '/api/odata/orders(2)/customers']);
        expect(describeLevels(children)).toEqual(EXPECTED_LEVELS);
    });

    // Bug 231966: the same for an MVC action, which takes the path and the layout as parameters.
    it('asks an MVC action for the child records with the path of ids and the layout', async () => {
        const requests = await server({
            '/api/mvc': [levelRecord(0, 'product')],
            '/api/mvc?path=ID:0&layout=product': [levelRecord(1, 'orders')],
            '/api/mvc?path=ID:0/ID:1&layout=orders': [levelRecord(2, 'customers')],
            '/api/mvc?path=ID:0/ID:1/ID:2&layout=customers': [levelRecord(3, null)],
        }, { keep: ['path', 'layout'] });
        const $grid = await levelsGrid('/api/mvc');

        const children = await expandEveryLevel($grid);

        expect(requests).toEqual([
            '/api/mvc', '/api/mvc?path=ID:0&layout=product', '/api/mvc?path=ID:0/ID:1&layout=orders', '/api/mvc?path=ID:0/ID:1/ID:2&layout=customers',
        ]);
        expect(describeLevels(children)).toEqual(EXPECTED_LEVELS);
    });

    // Bug 219599: expanding a row threw when an OData child request returned a single entity.
    it('loads the child records of an OData service that returns a single entity', async () => {
        const requests = await server({
            '/api/Categories': { value: [{ ID: 0, Name: 'Food' }, { ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }] },
            '/api/Categories(0)/Products': { '@odata.context': '/api/$metadata#Categories/$entity', ID: 0, Name: 'Food' },
        });
        const $grid = await createHierarchicalGrid({
            autoGenerateColumns: false,
            autoGenerateLayouts: true,
            initialDataBindDepth: 0,
            columns: [
                { headerText: 'ID', key: 'ID', width: '100px', dataType: 'number' },
                { headerText: 'Name', key: 'Name', width: '150px', dataType: 'string' },
            ],
            columnLayouts: [{
                name: 'Products',
                autoGenerateColumns: false,
                childrenDataProperty: 'Products',
                responseDataKey: 'value',
                primaryKey: 'ID',
                columns: [
                    { key: 'ID', headerText: 'ID' },
                    { key: 'Description', headerText: 'Description' },
                    { key: 'Name', headerText: 'Product Name' },
                    { key: 'ReleaseDate', headerText: 'Release Date', dataType: 'date' },
                    { key: 'Price', headerText: 'Price', dataType: 'number' },
                ],
                features: [{ name: 'Filtering', type: 'remote' }],
            }],
            responseDataKey: 'value',
            features: [{ name: 'Filtering', type: 'remote' }, { name: 'Sorting', type: 'remote', inherit: false }],
            primaryKey: 'ID',
            dataSource: '/api/Categories?$format=json',
            odata: true,
        });
        expect(parentRows($grid)).toHaveLength(3);
        const rendered = waitForEvent($grid, 'ighierarchicalgridchildgridrendered');

        const [{ ui }] = await Promise.all([rendered, callRowMethod($grid, 'toggle', $grid.igHierarchicalGrid('rootWidget').rowAt(0))]);

        expect(requests).toEqual(['/api/Categories', '/api/Categories(0)/Products']);
        const $child = ui.childgrid.element;
        expect($child.attr('data-childgrid')).toBe('true');
        expect($child.igGrid('rows')).toHaveLength(1);
        expect($child.igGrid('rows').first().children('td').first().text()).toBe('0');
    });

    // Bug 229608: the child grid of an OData record with a deferred URI did not load.
    it('loads the child records of an OData record from its deferred URI', async () => {
        const requests = await server({
            '/api/MyCustomers': { d: { results: [{
                __metadata: { uri: "/api/MyCustomers('ALFKI')", type: 'NorthwindModel.Customer' },
                CustomerID: 'ALFKI', CompanyName: 'Alfreds Futterkiste', ContactName: 'Maria Anders', Country: 'Germany',
                Orders: { __deferred: { uri: "/api/MyCustomers('ALFKI')/Orders" } },
            }] } },
            "/api/MyCustomers('ALFKI')/Orders": { d: { results: [{ OrderID: 10643, CustomerID: 'ALFKI', ShipCity: 'Berlin' }], __count: '6' } },
        });
        const $grid = await createHierarchicalGrid({
            autoGenerateLayouts: false,
            autoGenerateColumns: false,
            odata: true,
            dataSource: '/api/MyCustomers?$format=json',
            columns: [
                { headerText: 'CustomerID', key: 'CustomerID', dataType: 'string', width: '15%' },
                { headerText: 'CompanyName', key: 'CompanyName', dataType: 'string', width: '25%' },
                { headerText: 'ContactName', key: 'ContactName', dataType: 'string', width: '25%' },
            ],
            primaryKey: 'CustomerID',
            responseDataKey: 'd.results',
            initialDataBindDepth: 0,
            columnLayouts: [{
                key: 'Orders',
                responseDataKey: 'd.results',
                autoGenerateColumns: false,
                primaryKey: 'OrderID',
                columns: [{ key: 'OrderID', headerText: 'OrderID', width: '125px' }, { key: 'ShipCity', headerText: 'ShipCity', width: '190px' }],
            }],
        });
        const rendered = waitForEvent($grid, 'ighierarchicalgridchildgridrendered');

        await clickExpander($grid, parentRow($grid, 'ALFKI'));
        await rendered;

        expect(requests).toEqual(['/api/MyCustomers', "/api/MyCustomers('ALFKI')/Orders"]);
        const $orders = childGrid($grid, 'ALFKI', 'Orders');
        expect($orders.data('igGrid').allRows()).toHaveLength(1);
        expect(parentRow($orders, 10643)).toHaveLength(1);
    });
});

describe('igHierarchicalGrid remote features in child grids', () => {
    // Bug 229607: remote paging in a child grid of OData data asked the wrong URL.
    it('pages a child grid remotely from the URL of its parent record', async () => {
        const order = (id, shipName) => ({ OrderID: id, CustomerID: 'ALFKI', ShipName: shipName, ShipAddress: 'Obere Str. 57' });
        const orders = [order(10643, 'Alfreds Futterkiste'), order(10692, "Alfred's Futterkiste"), order(10702, "Alfred's Futterkiste")];
        const pages = [];
        await fakeRemote(
            http.get('/api/Customers', () => HttpResponse.json({ d: { results: [{
                CustomerID: 'ALFKI', CompanyName: 'Alfreds Futterkiste', ContactTitle: 'Sales Representative', Country: 'Germany',
                Orders: { __count: '3', results: orders },
            }] } })),
            http.get(/\/api\/Customers\('ALFKI'\)\/Orders/, ({ request }) => {
                const params = new URL(request.url).searchParams;
                pages.push([params.get('$skip'), params.get('$top')]);
                return HttpResponse.json({ d: { results: [orders[0]], __count: 3 } });
            }),
        );
        const $grid = await createHierarchicalGrid({
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            odata: true,
            dataSource: '/api/Customers?$format=json',
            columns: [
                { headerText: 'CustomerID', key: 'CustomerID', dataType: 'string', width: '15%' },
                { headerText: 'CompanyName', key: 'CompanyName', dataType: 'string', width: '25%' },
                { headerText: 'ContactTitle', key: 'ContactTitle', dataType: 'string', width: '25%' },
                { headerText: 'Country', key: 'Country', dataType: 'string', width: '35%' },
            ],
            primaryKey: 'CustomerID',
            responseDataKey: 'd.results',
            columnLayouts: [{
                key: 'Orders',
                responseDataKey: 'results',
                autoGenerateColumns: false,
                primaryKey: 'OrderID',
                columns: [
                    { key: 'OrderID', headerText: 'OrderID', width: '125px' },
                    { key: 'ShipName', headerText: 'ShipName', width: '190px' },
                    { key: 'ShipAddress', headerText: 'ShipAddress', width: '155px' },
                ],
                features: [{ name: 'Paging', type: 'remote', recordCountKey: 'd.__count', pageIndexUrlKey: null, pageSizeUrlKey: null, pageSize: 3 }],
            }],
        });

        await clickExpander($grid, parentRow($grid, 'ALFKI'));

        // The first page comes with the parent record.
        const $orders = childGrid($grid, 'ALFKI', 'Orders');
        expect(pages).toEqual([]);
        expect($orders.data('igGrid').allRows()).toHaveLength(3);

        const rendered = waitForEvent($orders, 'iggriddatarendered');
        $orders.igGridPaging('pageSize', 1);
        await rendered;

        expect(pages).toEqual([['0', '1']]);
        expect(childGrid($grid, 'ALFKI', 'Orders').data('igGrid').allRows()).toHaveLength(1);
    });
});
