// $.ig.RemoteDataSource with remote paging (the default type of paging): each page is a request,
// with OData's $skip, $top and $inlinecount, or with the URL keys the data source is given, and the
// view holds the page the server sends.
import { describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite, odataPage } from '#harness';
import { values } from '../datasource.js';
import { asked, remoteService, wcfProducts } from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const PRODUCT_IDS = wcfProducts(25).map((product) => product.ProductID);

/**
 * An OData service of 25 products at /api/odata/Products that sends the page that $skip and $top
 * ask for, or the page that `page` and `psize` ask for, with the total of records in `d.__count`
 * (as text, as OData does).
 */
function productsService() {
    return remoteService('/api/odata/Products', (request) => {
        const params = new URL(request.url).searchParams;
        const products = wcfProducts(25);
        const size = Number(params.get('psize'));
        const page = params.has('page')
            ? products.slice(params.get('page') * size, (params.get('page') * size) + size)
            : odataPage(request, products).page;
        return HttpResponse.json({ d: { results: page, __count: String(products.length) } });
    });
}

/** A data source of productsService() with remote paging of 15 products and `paging` added. */
function pagedProducts(callback, paging = {}) {
    return new $.ig.RemoteDataSource({
        responseDataType: 'json',
        dataSource: '/api/odata/Products',
        paging: { enabled: true, pageSize: 15, ...paging },
        schema: { searchField: 'd.results', fields: [{ name: 'ProductID', type: 'number' }, { name: 'ProductName', type: 'string' }] },
        callback,
    });
}

describe('$.ig.RemoteDataSource remote paging', () => {
    it('asks for each page with $skip, $top and $inlinecount, and reads the total of records OData sends in d.__count', async () => {
        const requests = await productsService();
        const callback = vi.fn();
        const dataSource = pagedProducts(callback);

        dataSource.dataBind();
        await expect.poll(() => callback.mock.calls.length).toBe(1);

        expect(values(dataSource, 'ProductID')).toEqual(PRODUCT_IDS.slice(0, 15));
        expect(dataSource.totalRecordsCount()).toBe(25);
        expect(dataSource.pageCount()).toBe(2);

        dataSource.pageIndex(1);
        await expect.poll(() => callback.mock.calls.length).toBe(2);

        expect(asked(requests).map(({ query }) => query)).toEqual([
            { $skip: '0', $top: '15', $inlinecount: 'allpages' },
            { $skip: '15', $top: '15', $inlinecount: 'allpages' },
        ]);
        expect(callback.mock.calls.map((call) => call[0])).toEqual([true, true]);
        expect(values(dataSource, 'ProductID')).toEqual(PRODUCT_IDS.slice(15));
        expect(dataSource.pageIndex()).toBe(1);
    });

    it('asks for each page with pageIndexUrlKey and pageSizeUrlKey instead of the OData parameters', async () => {
        const requests = await productsService();
        const callback = vi.fn();
        const dataSource = pagedProducts(callback, { pageIndexUrlKey: 'page', pageSizeUrlKey: 'psize' });

        dataSource.dataBind();
        await expect.poll(() => callback.mock.calls.length).toBe(1);
        dataSource.pageIndex(1);
        await expect.poll(() => callback.mock.calls.length).toBe(2);

        expect(asked(requests).map(({ query }) => query)).toEqual([
            { page: '0', psize: '15' },
            { page: '1', psize: '15' },
        ]);
        expect(values(dataSource, 'ProductID')).toEqual(PRODUCT_IDS.slice(15));
    });
});
