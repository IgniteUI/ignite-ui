// $.ig.TreeHierarchicalDataSource loading the children of a record on demand
// (treeDS.enableRemoteLoadOnDemand): the request it sends when a record is expanded for the first
// time, the expansion states it adds with persistExpansionStates, and a URL of the application's own
// (treeDS.customEncodeUrlFunc).
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { remoteService } from '../remote/remote.js';
import { ids, toggled, treeResponse } from './tree.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Two categories, Food (0) and Drinks (1), whose products are not loaded yet: their `Products` are empty. */
const categories = () => [{ ID: 0, Name: 'Food', Products: [] }, { ID: 1, Name: 'Drinks', Products: [] }];

/** The children of the records, by the path of the record: the keys from the root down. */
const CHILDREN = {
    0: [{ ID: 10, Name: 'Bread' }],
    1: [{ ID: 20, Name: 'Milk', Products: [] }],
    '1/20': [{ ID: 21, Name: 'Skimmed milk' }],
};

/**
 * The service of the categories at /api/categories, and of the children of a record at any other
 * path under /api/: of the record the `path` parameter names, or else of the category the
 * `category` parameter names (`food` or `drinks`).
 */
const categoriesService = () => remoteService(/\/api\//, (request) => {
    const url = new URL(request.url);
    if (url.pathname === '/api/categories') {
        return treeResponse(categories(), { totalRecCount: 2 });
    }
    const path = url.searchParams.get('path') ?? { food: '0', drinks: '1' }[url.searchParams.get('category')];
    return treeResponse(CHILDREN[path]);
});

/** A tree data source of the categories that loads their products from treeDS.dataSourceUrl on demand. */
const onDemand = (treeDS = {}) => new $.ig.TreeHierarchicalDataSource({
    dataSource: '/api/categories',
    primaryKey: 'ID',
    responseTotalRecCountKey: 'totalRecCount',
    schema: { fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }], searchField: 'data.results' },
    treeDS: {
        dataSourceUrl: '/api/products',
        childDataKey: 'Products',
        propertyDataLevel: 'dataLevel',
        propertyExpanded: 'expanded',
        initialExpandDepth: 0,
        enableRemoteLoadOnDemand: true,
        ...treeDS,
    },
});

/** What every request of onDemand() says about the tree. */
const TREE_PARAMS = {
    pk: 'ID', propertyDataLevel: 'dataLevel', propertyExpanded: 'expanded', childDataKey: 'Products', initialExpandDepth: '0', loadOnDemand: 'true',
};

describe('$.ig.TreeHierarchicalDataSource load on demand', () => {
    it('asks dataSourceUrl for the children of a record expanded for the first time, by its path and level', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 1]);
        expect(dataSource.getDataBoundDepth()).toBe(0);

        const result = await toggled(dataSource, 0);

        expect(requests.map(({ path, query }) => ({ path, query }))).toEqual([
            { path: '/api/categories', query: TREE_PARAMS },
            { path: '/api/products', query: { path: '0', depth: '0', ...TREE_PARAMS, expand: 'true' } },
        ]);
        expect(result).toMatchObject({ expanded: true, toggled: true });
        expect(dataSource.findRecordByKey(0).expanded).toBe(true);
        expect(ids(dataSource.findRecordByKey(0).Products, 'ID')).toEqual([10]);
        expect(dataSource.findRecordByKey(10).dataLevel).toBe(1);
        expect(dataSource.getDataBoundDepth()).toBe(1);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 10, 1]);
    });

    it('asks for the children of a record of a lower level with the keys of its ancestors', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        await toggled(dataSource, 1);

        await toggled(dataSource, 20);

        expect(requests[2].query).toMatchObject({ path: '1/20', depth: '1' });
        expect(ids(dataSource.findRecordByKey(20).Products, 'ID')).toEqual([21]);
        expect(dataSource.findRecordByKey(21).dataLevel).toBe(2);
        expect(dataSource.getDataBoundDepth()).toBe(2);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 1, 20, 21]);
    });

    it('does not ask again for the children it has loaded', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        await toggled(dataSource, 0);

        await toggled(dataSource, 0);
        await toggled(dataSource, 0);

        expect(requests).toHaveLength(2);
        expect(dataSource.findRecordByKey(0).expanded).toBe(true);
    });

    it('with persistExpansionStates, sends the expansion states with the request for the children', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        dataSource.settings.treeDS.persistExpansionStates = true;

        await toggled(dataSource, 0);

        expect(requests[1].query).toMatchObject({ path: '0', 'listExpansionStates[0]': 'true' });
    });
});

describe('$.ig.TreeHierarchicalDataSource customEncodeUrlFunc', () => {
    it('asks for the children at the URL the function returns, which gets the record and the expansion', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        const encodeUrl = vi.fn(() => '/api/custom/products?category=food');
        dataSource.settings.treeDS.customEncodeUrlFunc = encodeUrl;

        await toggled(dataSource, 0);

        expect(encodeUrl).toHaveBeenCalledWith(dataSource.findRecordByKey(0), true);
        expect(requests[1].path).toBe('/api/custom/products');
        expect(requests[1].query).toEqual({ category: 'food', ...TREE_PARAMS, expand: 'true' });
        expect(ids(dataSource.findRecordByKey(0).Products, 'ID')).toEqual([10]);
    });

    it('calls the global function whose name it is', async () => {
        const requests = await categoriesService();
        const dataSource = onDemand();
        await dataBound(dataSource);
        window.treeEncodeUrl = vi.fn(() => '/api/global/products?category=drinks');
        onTestFinished(() => delete window.treeEncodeUrl);
        dataSource.settings.treeDS.customEncodeUrlFunc = 'treeEncodeUrl';

        await toggled(dataSource, 1);

        expect(window.treeEncodeUrl).toHaveBeenCalledWith(dataSource.findRecordByKey(1), true);
        expect(requests[1].path).toBe('/api/global/products');
        expect(ids(dataSource.findRecordByKey(1).Products, 'ID')).toEqual([20]);
    });
});
