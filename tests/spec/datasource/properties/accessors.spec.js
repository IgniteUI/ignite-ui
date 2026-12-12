// $.ig.DataSource accessors: the methods that get and set its options (the paging, filtering, sorting
// and summaries settings, fields, schema, dataSource, type), its paging state, and the helpers that
// analyse a data source or parse a JSON string.
import { afterEach, describe, expect, it } from 'vitest';
import { fixture, HttpResponse, loadIgnite, uniqueId } from '#harness';
import { productTable } from '../data.js';
import { dataBound } from '../datasource.js';
import { ids, productFields, products, productsDataSource, service } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const locale = (key) => $.ig.util.getLocaleValue('DataSourceLocale', key);

describe('$.ig.DataSource accessors', () => {
    describe('of the settings of a feature', () => {
        it.each([
            ['pagingSettings', 'paging', { enabled: true, pageSize: 2 }, { appendPage: false }],
            ['filterSettings', 'filtering', { filterExprUrlKey: 'f' }, { filterLogicUrlKey: 'filterLogic' }],
            ['sortSettings', 'sorting', { exprString: 'Name asc' }, { defaultDirection: 'none' }],
            ['summariesSettings', 'summaries', { type: 'local' }, { summaryExprUrlKey: 'summaries' }],
        ])('%s() returns the %s option merged with its defaults', (method, option, given, defaults) => {
            const dataSource = new $.ig.DataSource({ [option]: given });

            expect(dataSource[method]()).toMatchObject({ ...given, ...defaults });
        });

        it.each([
            ['pagingSettings'],
            ['filterSettings'],
            ['sortSettings'],
            ['summariesSettings'],
        ])('%s(settings) replaces them and returns the data source', (method) => {
            const dataSource = new $.ig.DataSource({ dataSource: products() });
            const settings = { type: 'local' };

            expect(dataSource[method](settings)).toBe(dataSource);
            expect(dataSource[method]()).toBe(settings);
        });

        it('pages the data by the paging settings set with pagingSettings()', () => {
            const dataSource = new $.ig.DataSource({ dataSource: products() });

            dataSource.pagingSettings({ enabled: true, type: 'local', pageSize: 2 }).dataBind();

            expect(ids(dataSource.dataView())).toEqual([0, 1]);
        });
    });

    describe('fields', () => {
        it('has no fields by default', () => {
            expect(new $.ig.DataSource({}).fields()).toEqual([]);
        });

        it('fields(list) sets the list that fields() returns, and returns the data source', () => {
            const dataSource = new $.ig.DataSource({});
            const fields = [{ key: 'Name', dataType: 'string' }, { key: 'Price', dataType: 'number' }];

            expect(dataSource.fields(fields)).toBe(dataSource);
            expect(dataSource.fields()).toBe(fields);
        });
    });

    describe('schema', () => {
        it('schema(options) creates a schema of the type the options name', () => {
            const dataSource = new $.ig.DataSource({});

            expect(dataSource.schema({ type: 'unknown' })).toBe(dataSource);

            const schema = dataSource.schema();
            expect(schema).toBeInstanceOf($.ig.DataSchema);
            // A schema has no accessor of its type: what its transform does shows it.
            expect(() => schema.transform([])).toThrow('unknown data source type: unknown');
        });

        it('schema(options, type) creates a schema of that type with the fields of the options', () => {
            const dataSource = new $.ig.DataSource({});
            const fields = [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }];

            dataSource.schema({ fields }, 'json');

            expect(dataSource.schema().fields()).toEqual(fields);
            expect(dataSource.schema().transform([{ ID: '7', Name: 'Bread', Price: 2.5 }])).toEqual([{ ID: 7, Name: 'Bread' }]);
        });

        it('schema(dataSchema) keeps that schema', () => {
            const dataSource = new $.ig.DataSource({});
            const schema = new $.ig.DataSchema('array', { fields: productFields() });

            dataSource.schema(schema);

            expect(dataSource.schema()).toBe(schema);
        });
    });

    describe('dataSource', () => {
        it('dataSource(value) sets the value that dataSource() returns, and returns the data source', () => {
            const dataSource = new $.ig.DataSource({});

            expect(dataSource.dataSource('/api/products')).toBe(dataSource);
            expect(dataSource.dataSource()).toBe('/api/products');
        });

        it('binds another array set with dataSource()', () => {
            const dataSource = productsDataSource();

            dataSource.dataSource([{ ID: 9, Name: 'Tea', Price: 1 }]).dataBind();

            expect(ids(dataSource.dataView())).toEqual([9]);
        });

        // Not planned, #2473: dataBind reads the data source
        // as the kind it was when the data source was created (none, an array, a URL …), and
        // dataSource(value) does not change that kind. So an array set on a data source created
        // without one binds no records, and a URL set on one sends no request: the data source
        // reports success with no records, or with the URL's text as its view.
        it.skip.each([
            ['an array set with dataSource() on a data source created without one', {}, products],
            ['a URL set with dataSource() on a data source created without one', {}, () => '/api/products'],
            ['a URL set with dataSource() on a data source created with an array', { dataSource: [{ ID: 9 }] }, () => '/api/products'],
        ])('binds %s', async (_, options, value) => {
            const requests = await service('/api/products', { respond: () => HttpResponse.json(products()) });
            const dataSource = new $.ig.DataSource({ schema: { fields: productFields() }, ...options });

            dataSource.dataSource(value());
            await dataBound(dataSource);

            expect(dataSource.dataView()).toEqual(products());
            expect(requests).toHaveLength(typeof value() === 'string' ? 1 : 0);
        });
    });

    describe('type', () => {
        it.each([
            ['array', 'an array', { dataSource: products() }],
            ['remoteUrl', 'a URL', { dataSource: '/api/products' }],
            ['empty', 'no data source', {}],
            ['json', 'the type option json', { dataSource: '[]', type: 'json' }],
        ])('type() returns %s for a data source created with %s', (type, _, options) => {
            expect(new $.ig.DataSource(options).type()).toBe(type);
        });

        it('type(type) sets the type dataBind reads a string as', () => {
            const dataSource = new $.ig.DataSource({ dataSource: JSON.stringify(products()) });
            expect(() => dataSource.dataBind()).toThrow(locale('unknownDataSource'));

            expect(dataSource.type('json')).toBe(dataSource);
            dataSource.dataBind();

            expect(dataSource.dataView()).toEqual(products());
        });
    });

    describe('paging state', () => {
        it('is on the first page after binding, and pageIndex(index) shows that page', () => {
            const dataSource = productsDataSource({ paging: { enabled: true, type: 'local', pageSize: 2 } });

            expect(dataSource.pageIndex()).toBe(0);

            dataSource.pageIndex(1);

            expect(dataSource.pageIndex()).toBe(1);
            expect(ids(dataSource.dataView())).toEqual([2]);
        });

        it.each([
            ['no records', [], 1],
            ['three records', products(), 2],
        ])('has as many pages as the page size makes of its records, at least one: %s', (_, records, count) => {
            const dataSource = productsDataSource({ dataSource: records, paging: { enabled: true, type: 'local', pageSize: 2 } });

            expect(dataSource.pageCount()).toBe(count);
        });

        it('hasTotalRecordsCount() is false until hasTotalRecordsCount(true) sets it', () => {
            const dataSource = productsDataSource();
            expect(dataSource.hasTotalRecordsCount()).toBe(false);

            dataSource.hasTotalRecordsCount(true);

            expect(dataSource.hasTotalRecordsCount()).toBe(true);
        });
    });

    describe('analyzeDataSource', () => {
        const list = (tag) => () => fixture().appendChild(document.createElement(tag));

        it.each([
            ['function', 'a function', () => () => products()],
            ['array', 'an array', () => products()],
            ['remoteUrl', 'a URL', () => '/api/products'],
            ['remoteUrl', 'a URL without a leading slash', () => 'filteringUrl'],
            ['remoteUrl', 'a URL with a path, without a leading slash', () => 'api/products?page=1'],
            ['remoteUrl', 'an absolute http URL', () => 'http://localhost/api/products'],
            ['remoteUrl', 'an absolute https URL', () => 'https://localhost/api/products'],
            ['unknown', 'a string that starts like JSON', () => '[invalid]'],
            ['empty', 'nothing', () => null],
            ['invalid', 'a number', () => 5],
            ['htmlTableDom', 'a table', () => productTable()],
            ['htmlTableId', 'the id of a table', () => Object.assign(productTable(), { id: uniqueId('table') }).id],
            ['htmlTableString', 'the HTML of a table', () => '<table><tbody><tr><td>1</td></tr></tbody></table>'],
            ['htmlListDom', 'a list', list('ul')],
            ['htmlSelectDom', 'a select', list('select')],
        ])('returns %s for %s', (type, _, dataSource) => {
            expect(new $.ig.DataSource({ dataSource: dataSource() }).analyzeDataSource()).toBe(type);
        });
    });

    describe('stringToJSONObject', () => {
        it('parses a JSON string', () => {
            expect(productsDataSource().stringToJSONObject('{"p": 5}')).toEqual({ p: 5 });
        });

        it('throws its own error, with the parser\'s message, for a string that is not JSON', () => {
            let error;
            try {
                productsDataSource().stringToJSONObject('{"p": 5');
            } catch (e) {
                error = e;
            }

            expect(error).toBeInstanceOf(Error);
            expect(error.message.startsWith(locale('errorParsingJsonNoSchema'))).toBe(true);
            expect(error.message.length).toBeGreaterThan(locale('errorParsingJsonNoSchema').length);
        });
    });

    // Not planned, #2472: a data source created without
    // options takes the settings object of $.ig.DataSource.prototype as its own, so what is set on it
    // becomes a default of every data source created after it. The prototype's settings are put back
    // after each test.
    describe.skip('created without options', () => {
        const shipped = $.extend(true, {}, $.ig.DataSource.prototype.settings);
        afterEach(() => {
            $.ig.DataSource.prototype.settings = $.extend(true, {}, shipped);
        });

        it('keeps a data source set with dataSource() to itself', () => {
            new $.ig.DataSource().dataSource(products());

            const other = new $.ig.DataSource({ schema: { fields: productFields() } }).dataBind();

            expect(other.dataSource()).toBeNull();
            expect(other.dataView()).toEqual([]);
        });

        it('keeps paging settings set with pagingSettings() to itself', () => {
            new $.ig.DataSource().pagingSettings({ enabled: true, type: 'local', pageSize: 1 });

            const other = new $.ig.DataSource({ dataSource: products() }).dataBind();

            expect(ids(other.dataView())).toEqual([0, 1, 2]);
        });
    });
});
