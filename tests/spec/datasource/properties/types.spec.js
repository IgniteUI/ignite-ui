// The data sources of a fixed kind ($.ig.JSONDataSource, $.ig.JSONPDataSource, $.ig.XmlDataSource …):
// each sets the type (or, for JSONP, the response data type) of $.ig.DataSource for its kind of data
// and binds that kind.
import { describe, expect, it } from 'vitest';
import { HttpResponse, jsonp, loadIgnite } from '#harness';
import { productTable } from '../data.js';
import { dataBound } from '../datasource.js';
import { ids, products, service } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('the data sources of a fixed kind', () => {
    it.each([
        ['JSONDataSource', 'json'],
        ['HtmlTableDataSource', 'htmlTableDom'],
        ['ArrayDataSource', 'array'],
        ['XmlDataSource', 'xml'],
        ['FunctionDataSource', 'function'],
        ['RemoteDataSource', 'remoteUrl'],
    ])('$.ig.%s is of the type %s, created with or without options', (name, type) => {
        expect(new $.ig[name]().type()).toBe(type);
        expect(new $.ig[name]({}).type()).toBe(type);
    });

    it('$.ig.JSONPDataSource asks for its data with JSONP', () => {
        expect(new $.ig.JSONPDataSource().settings.responseDataType).toBe('jsonp');
    });

    it('$.ig.JSONDataSource binds the records of a JSON object under its responseDataKey', () => {
        const dataSource = new $.ig.JSONDataSource({ dataSource: { Records: products() }, responseDataKey: 'Records' }).dataBind();

        expect(dataSource.dataView()).toEqual(products());
    });

    it('$.ig.JSONPDataSource binds the records of a JSONP response', async () => {
        const requests = await service('/api/products', {
            respond: (request) => jsonp(request, { d: products() }, { callbackParam: '$callback' }),
        });
        const dataSource = new $.ig.JSONPDataSource({ dataSource: '/api/products?$format=json&$callback=?', responseDataKey: 'd' });

        await dataBound(dataSource);

        expect(requests).toHaveLength(1);
        // jQuery names the function the response calls in place of the "?".
        expect(requests[0].searchParams.get('$callback')).toMatch(/^jQuery\d+_\d+$/);
        expect(dataSource.dataView()).toEqual(products());
    });

    it('$.ig.XmlDataSource binds the records of an XML string through its schema', () => {
        const xml = `<Products>${products().map(({ ID, Name }) => `<Product><ID>${ID}</ID><Name>${Name}</Name></Product>`).join('')}</Products>`;
        const dataSource = new $.ig.XmlDataSource({
            dataSource: xml,
            schema: { fields: [{ name: 'ID', xpath: 'ID', type: 'number' }, { name: 'Name', xpath: 'Name' }], searchField: '//Product' },
        }).dataBind();

        expect(dataSource.dataView()).toEqual(products().map(({ ID, Name }) => ({ ID, Name })));
    });

    it('$.ig.ArrayDataSource binds an array', () => {
        expect(ids(new $.ig.ArrayDataSource({ dataSource: products() }).dataBind().dataView())).toEqual([0, 1, 2]);
    });

    it('$.ig.FunctionDataSource binds the records its function returns', () => {
        const dataSource = new $.ig.FunctionDataSource({ dataSource: products }).dataBind();

        expect(dataSource.dataView()).toEqual(products());
    });

    it('$.ig.HtmlTableDataSource binds the rows of a table', () => {
        const dataSource = new $.ig.HtmlTableDataSource({ dataSource: productTable() }).dataBind();

        expect(dataSource.dataView()).toHaveLength(11);
        // Without a schema, a record is the texts of the row's cells.
        expect(dataSource.dataView()[1]).toEqual(['2', '15', 'Hamburger', '$ 33 ', ' 10/29/2010 ', '0']);
    });

    it('$.ig.RemoteDataSource binds the records its URL answers with', async () => {
        const requests = await service('/api/products', { respond: () => HttpResponse.json(products()) });

        const dataSource = await dataBound(new $.ig.RemoteDataSource({ dataSource: '/api/products' }));

        expect(requests).toHaveLength(1);
        expect(dataSource.dataView()).toEqual(products());
    });
});
