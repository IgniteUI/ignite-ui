// $.ig.RemoteDataSource with remote sorting (the default type of sorting) given as an expression
// string: the request carries it as OData's $orderby, or with the URL keys the data source is
// given, one parameter per field. The view keeps the server's order. ../sorting/remote.spec.js
// covers sorting expressions given as objects.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound, values } from '../datasource.js';
import { asked, remoteService, wcfProducts } from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A service at /api/products that sends wcfProducts() in reverse order, whatever it is asked. */
function productsService() {
    return remoteService('/api/products', () => HttpResponse.json({ d: wcfProducts().reverse() }));
}

/** A data source of productsService() with `sorting`, and the schema `fields` (ID and name by default). */
function sortedProducts(sorting, fields = [{ name: 'ProductID' }, { name: 'ProductName' }]) {
    return new $.ig.RemoteDataSource({
        responseDataType: 'json',
        dataSource: '/api/products',
        sorting,
        schema: { searchField: 'd', fields },
    });
}

const SERVER_ORDER = wcfProducts().reverse().map((product) => product.ProductID);

describe('$.ig.RemoteDataSource remote sorting by an expression string', () => {
    it('asks for the records sorted by each field of the expression with $orderby, and shows them in the order they come', async () => {
        const requests = await productsService();
        const dataSource = sortedProducts({ exprString: 'ProductID asc, ProductName desc' });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ method: 'GET', path: '/api/products', query: { $orderby: 'ProductID asc,ProductName desc' } }]);
        expect(values(dataSource, 'ProductID')).toEqual(SERVER_ORDER);
    });

    it.each([
        { label: 'untyped', fields: [{ name: 'ProductID' }, { name: 'ProductName' }], keys: ['sort(ProductID)', 'sort(ProductName)'] },
        {
            label: 'typed',
            fields: [{ name: 'ProductID', type: 'number' }, { name: 'ProductName', type: 'string' }],
            keys: ['sort(ProductID:number)', 'sort(ProductName:string)'],
        },
    ])('asks for the records sorted with sortUrlKey and its values, naming the type of $label fields', async ({ fields, keys }) => {
        const requests = await productsService();
        const dataSource = sortedProducts({
            exprString: 'ProductID asc, ProductName desc',
            sortUrlKey: 'sort',
            sortUrlAscValueKey: 'ascending',
            sortUrlDescValueKey: 'descending',
        }, fields);

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ method: 'GET', path: '/api/products', query: { [keys[0]]: 'ascending', [keys[1]]: 'descending' } }]);
        expect(values(dataSource, 'ProductID')).toEqual(SERVER_ORDER);
    });
});
