// $.ig.DataSource bound to a URL, with remote sorting that groups: it asks the service for the
// records sorted by the grouped fields ($orderby) and groups them in the order they come, then pages
// and filters them locally.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { asked, remoteService } from '../remote/remote.js';
import { ids } from '../tree/tree.js';
import { groupedBy, layout, productFields, products } from './groupby.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/**
 * A service at /api/products that sends products(10) in `records`, sorted by the first field of the
 * $orderby it is asked for, in its direction, as the old page's fake service did.
 */
function productsService() {
    return remoteService('/api/products', (request) => {
        const [fieldName, dir] = (new URL(request.url).searchParams.get('$orderby') ?? '').split(',')[0].split(' ');
        const records = products(10);
        if (fieldName) {
            records.sort((x, y) => (x[fieldName] - y[fieldName]) * (dir === 'desc' ? -1 : 1));
        }
        return HttpResponse.json({ records });
    });
}

/**
 * A data source of productsService() grouped remotely by the Id, descending, with local filtering
 * and local paging of five: the old page's remote data source.
 */
function remoteProducts() {
    return new $.ig.DataSource({
        schema: { fields: productFields({ Id: 'number', ProductName: 'string', Promotion: 'bool' }).filter(({ name }) => name !== 'Date'), searchField: 'records' },
        filtering: { enabled: true, type: 'local' },
        paging: { enabled: true, type: 'local', pageSize: 5 },
        sorting: { enabled: true, type: 'remote', expressions: groupedBy(['Id'], 'desc'), defaultFields: groupedBy(['Id'], 'desc') },
        dataSource: '/api/products',
        responseDataKey: 'records',
    });
}

const REQUEST = { method: 'GET', path: '/api/products' };

describe('$.ig.DataSource group-by with remote sorting', () => {
    it('asks for the records sorted by the grouped field, and groups them in the order they come', async () => {
        const requests = await productsService();
        const dataSource = remoteProducts();

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ ...REQUEST, query: { $orderby: 'Id desc' } }]);
        // The first page of five of the twenty group and data records.
        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 9', 9, 'Id: 8', 8, 'Id: 7']);
        expect(dataSource.groupByDataView()[0].len).toBe(1);
        expect(ids(dataSource.data(), 'Id')).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);

        const ascending = groupedBy(['Id'], 'asc');
        dataSource.settings.sorting.expressions = ascending;
        dataSource.settings.sorting.defaultFields = ascending;
        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ ...REQUEST, query: { $orderby: 'Id desc' } }, { ...REQUEST, query: { $orderby: 'Id asc' } }]);
        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 0', 0, 'Id: 1', 1, 'Id: 2']);
        expect(dataSource.groupByDataView()[0].len).toBe(1);
        expect(ids(dataSource.data(), 'Id')).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    it('groups and pages the records a local filter leaves', async () => {
        const requests = await productsService();
        const dataSource = remoteProducts();
        await dataBound(dataSource);

        dataSource.settings.filtering.defaultFields = [{ fieldName: 'Id', cond: 'greaterThan', expr: 0 }];
        await dataBound(dataSource);

        // The filter is local: the request is the same, and the data keeps all ten records.
        expect(asked(requests)).toEqual([{ ...REQUEST, query: { $orderby: 'Id desc' } }, { ...REQUEST, query: { $orderby: 'Id desc' } }]);
        expect(ids(dataSource.data(), 'Id')).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 9', 9, 'Id: 8', 8, 'Id: 7']);
        expect(dataSource.groupByDataView()[0].len).toBe(1);
        // The products 1 to 9 and their groups: eighteen records, on four pages.
        expect(dataSource.pageCount()).toBe(4);

        dataSource.pageIndex(3);

        expect(layout(dataSource.groupByDataView())).toEqual([2, 'Id: 1', 1]);
    });
});
