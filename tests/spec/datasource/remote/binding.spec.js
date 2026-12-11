// $.ig.RemoteDataSource binding the response of a remote service: JSON with the records under a
// path, an OData service, the JSON and XML bodies of a WCF service (bare and wrapped), and the
// records shaped by the server when the schema is not applied on the client. Also $.ig.DataSource
// recognizing a URL given as a string, which it trims without $.trim (gone in jQuery 4).
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound, values } from '../datasource.js';
import { odataProducts } from '../data.js';
import {
    asked, collectUncaughtErrors, productFields, productRecords, remoteService, wcfProducts, wcfXmlBare, wcfXmlWrapped, xmlResponse,
} from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const XML_BODIES = { bare: wcfXmlBare, wrapped: wcfXmlWrapped };

describe('$.ig.RemoteDataSource binding remote data', () => {
    // The old page's first service: the records and the paging information under `data`.
    it('binds the records a JSON service sends under a path, and reads the total of records from responseTotalRecCountKey', async () => {
        const productIds = ['product-001', 'product-002', 'product-003', 'product-004'];
        const requests = await remoteService('/api/products', () => HttpResponse.json({
            status: 'success',
            data: { paging: { current: 1, total: 5 }, results: productIds.map((ProductID) => ({ ProductID })) },
        }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            responseTotalRecCountKey: 'data.paging.total',
            paging: { enabled: true },
            dataSource: '/api/products',
            schema: { searchField: 'data.results', fields: [{ name: 'ProductID' }] },
        });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([
            { method: 'GET', path: '/api/products', query: { $skip: '0', $top: '5', $inlinecount: 'allpages' } },
        ]);
        expect(requests[0].cacheBuster).toBe(true);
        expect(values(dataSource, 'ProductID')).toEqual(productIds);
        expect(dataSource.totalRecordsCount()).toBe(5);
    });

    it('binds an OData service at a URL with a query string of its own, which the request keeps', async () => {
        const requests = await remoteService('/api/odata/Products', () => HttpResponse.json({ d: odataProducts() }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/odata/Products?$format=json',
            schema: { fields: [{ name: 'Price' }, { name: 'Name' }, { name: 'ID' }], searchField: 'd' },
        });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ method: 'GET', path: '/api/odata/Products', query: { $format: 'json' } }]);
        expect(dataSource.dataView()).toEqual(odataProducts().map(({ Price, Name, ID }) => ({ Price, Name, ID })));
        expect(dataSource.dataView()[0].Name).toBe('Bread');
    });

    // A WCF operation with the bare body style sends the array itself; the wrapped style puts it in
    // a property named after the operation. The old page wrapped both in an object of its own.
    it.each([
        { style: 'bare', body: () => wcfProducts(), searchField: undefined },
        { style: 'wrapped', body: () => ({ GetProductsResult: wcfProducts() }), searchField: 'GetProductsResult' },
    ])('binds the JSON of a WCF service with the $style body style, keeping the fields of the schema', async ({ body, searchField }) => {
        const requests = await remoteService('/api/ProductService.svc/GetProducts', () => HttpResponse.json(body()));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/ProductService.svc/GetProducts',
            schema: { fields: productFields(), searchField },
        });

        await dataBound(dataSource);

        expect(requests).toHaveLength(1);
        expect(dataSource.dataView()).toEqual(productRecords());
        expect(dataSource.dataView()[0].ProductName).toBe('Chai');
    });

    // Without responseDataType the data source recognizes XML by its first character; the old
    // page's mock sent it as plain text, a WCF service as application/xml. The elements are in
    // namespaces, so the schema finds the records and their fields by their local names.
    it.each([
        { style: 'bare', contentType: 'application/xml; charset=utf-8' },
        { style: 'bare', contentType: 'text/plain' },
        { style: 'wrapped', contentType: 'application/xml; charset=utf-8' },
        { style: 'wrapped', contentType: 'text/plain' },
    ])('binds the XML of a WCF service with the $style body style sent as $contentType, typed by the schema', async ({ style, contentType }) => {
        const requests = await remoteService('/api/ProductService.svc/GetProductsXml', () => xmlResponse(XML_BODIES[style](), contentType));
        const dataSource = new $.ig.RemoteDataSource({
            dataSource: '/api/ProductService.svc/GetProductsXml',
            schema: { fields: productFields(), searchField: 'Product' },
        });

        await dataBound(dataSource);

        expect(requests).toHaveLength(1);
        expect(dataSource.dataView()).toEqual(productRecords());
    });

    // Known bug REMOTE-XML-DATATYPE, #2467 (tests/README.md): with responseDataType "xml", the
    // data source reads the text of the response as if it were the parsed document, throws in
    // jQuery's handler of the response ("data.evaluate is not a function"), and never calls back.
    // The errors are collected here, so that only this test fails, not the file.
    it.each([
        { style: 'bare' },
        { style: 'wrapped' },
    ])('binds the XML of a WCF service with the $style body style with responseDataType "xml"', async ({ style }) => {
        const errors = collectUncaughtErrors();
        await remoteService('/api/ProductService.svc/GetProductsXml', () => xmlResponse(XML_BODIES[style]()));
        const callback = vi.fn();
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'xml',
            dataSource: '/api/ProductService.svc/GetProductsXml',
            schema: { fields: productFields(), searchField: 'Product' },
        });

        dataSource.dataBind(callback);
        await expect.poll(() => callback.mock.calls.length + errors.length).toBeGreaterThan(0);

        expect(errors.map(String)).toEqual([]);
        expect(callback.mock.calls[0].slice(0, 2)).toEqual([true, '']);
        expect(dataSource.dataView()).toEqual(productRecords());
    });

    // Known bug REMOTE-XML-RECORDS-ROOT, #2468 (tests/README.md): in XML with namespaces, the
    // schema looks for the element that holds the records by walking the whole document, and an
    // element after it (here an out parameter of the operation) makes it lose what it found: it
    // throws in jQuery's handler of the response and never calls back. Without namespaces the same
    // XML binds. The errors are collected here, so that only this test fails, not the file.
    it('binds the XML of a WCF service with the wrapped body style and an out parameter after the result', async () => {
        const errors = collectUncaughtErrors();
        await remoteService('/api/ProductService.svc/GetProductsXml', () => xmlResponse(wcfXmlWrapped(wcfProducts(), '<total>77</total>')));
        const callback = vi.fn();
        const dataSource = new $.ig.RemoteDataSource({
            dataSource: '/api/ProductService.svc/GetProductsXml',
            schema: { fields: productFields(), searchField: 'Product' },
        });

        dataSource.dataBind(callback);
        await expect.poll(() => callback.mock.calls.length + errors.length).toBeGreaterThan(0);

        expect(errors.map(String)).toEqual([]);
        expect(callback.mock.calls[0].slice(0, 2)).toEqual([true, '']);
        expect(dataSource.dataView()).toEqual(productRecords());
    });

    it('asks for the fields of the schema with $select when localSchemaTransform is false, and keeps the records as the server sends them', async () => {
        const products = wcfProducts().map(({ ProductID, ProductName }) => ({ ProductID, ProductName }));
        const requests = await remoteService('/api/odata/Products', () => HttpResponse.json({ d: products }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/odata/Products',
            localSchemaTransform: false,
            responseDataKey: 'd',
            schema: { fields: [{ name: 'ProductID', type: 'number' }, { name: 'ProductName', type: 'string' }], searchField: 'd' },
        });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ method: 'GET', path: '/api/odata/Products', query: { $select: 'ProductID,ProductName' } }]);
        expect(dataSource.dataView()).toEqual(products);
    });

    // igGridFiltering asks the data source for the type of a column (_getColType), to offer the
    // conditions of that type. For a field with a mapper, that is the type of what the mapper
    // returns, which a remote data source can know only from the records of the response.
    it('takes the type of a field with a mapper from what the mapper returns for the records of the response', async () => {
        await remoteService('/api/categories', () => HttpResponse.json({
            d: [
                { ID: 1, CategoryName: 'Beverages', Products: [{ ID: 1, ProductName: 'Chai' }] },
                { ID: 2, CategoryName: 'Condiments', Products: [{ ID: 3, ProductName: 'Aniseed Syrup' }] },
            ],
        }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/categories',
            schema: {
                searchField: 'd',
                fields: [
                    { name: 'ID', type: 'number' },
                    { name: 'CategoryName', type: 'string' },
                    { name: 'Products', type: 'object', mapper: (record) => record.Products[0].ProductName },
                ],
            },
        });

        await dataBound(dataSource);

        expect(dataSource._getFieldTypeFromSchema('Products')).toBe('string');
        expect(dataSource.dataView().map((record) => dataSource.getCellValue('Products', record))).toEqual(['Chai', 'Aniseed Syrup']);
    });
});

// jQuery 4 removed $.trim (#2302). The data source trims a URL given as a string, and a text
// response, without it: these tests take $.trim away on jQuery 3 too. jQuery 1.9 calls $.trim
// itself (for the data type of every request), so it keeps it there.
describe('$.ig.DataSource bound to a URL given as a string, without $.trim', () => {
    /** A service at /api/products that answers with three records in `d.results`, as text with spaces around it. */
    async function paddedTextService() {
        const trim = $.trim;
        if (trim && parseInt($.fn.jquery, 10) >= 3) {
            delete $.trim;
            onTestFinished(() => {
                $.trim = trim;
            });
        }
        return remoteService('/api/products', () => new HttpResponse('  { "d": { "results": [{ "ID": 1 }, { "ID": 2 }, { "ID": 3 }] } }  ', {
            headers: { 'Content-Type': 'text/plain' },
        }));
    }

    it('recognizes the URL and binds the records of the response', async () => {
        const requests = await paddedTextService();
        const dataSource = new $.ig.DataSource({ dataSource: '/api/products', responseDataKey: 'd.results' });

        expect(dataSource.analyzeDataSource()).toBe('remoteUrl');
        await dataBound(dataSource);

        expect(requests).toHaveLength(1);
        expect(dataSource.dataView()).toEqual([{ ID: 1 }, { ID: 2 }, { ID: 3 }]);
    });

    it('binds the records of the URL with type "json"', async () => {
        const requests = await paddedTextService();
        const dataSource = new $.ig.DataSource({ type: 'json', dataSource: '/api/products', responseDataKey: 'd.results' });

        await dataBound(dataSource);

        expect(requests).toHaveLength(1);
        expect(dataSource.dataView()).toEqual([{ ID: 1 }, { ID: 2 }, { ID: 3 }]);
    });
});
