// $.ig.DataSource reading each kind of source through a schema, and HTML tables without one: what
// dataBind() puts in the view.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite, uniqueId } from '#harness';
import { dataBound } from '../datasource.js';
import { productTable, productTableFields } from '../data.js';
import {
    carRows, cars, expectTypedProducts, FIRST_PRODUCT_CELLS, listElement, listItems, listSchema, productTableHtml,
    SCHEDULE_PATH, trackFields, tracks, tracksXml, weeklySchedule, workout, xmlDocument,
} from './sources.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The products table of ../data.js given the three ways a data source takes a table. */
const TABLES = [
    ['an element', () => productTable()],
    ['the id of an element', () => {
        const table = productTable();
        table.id = uniqueId('table');
        return table.id;
    }],
    ['HTML text', () => productTableHtml()],
];

const tableSchema = () => new $.ig.DataSchema('htmlTableDom', { fields: productTableFields() });

describe('$.ig.DataSource with a $.ig.DataSchema', () => {
    it('reads an array of records, typed', () => {
        const schema = new $.ig.DataSchema('array', {
            fields: [{ name: 'make', type: 'string' }, { name: 'model', type: 'string' }, { name: 'year', type: 'number' }],
        });
        const dataSource = new $.ig.DataSource({
            dataSource: cars().map((car) => ({ ...car, year: String(car.year) })),
            schema,
        }).dataBind();

        expect(dataSource.dataView()).toEqual(cars());
    });

    it('reads an array of arrays into records', () => {
        const schema = new $.ig.DataSchema('array', { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year' }] });

        expect(new $.ig.DataSource({ dataSource: carRows(), schema }).dataBind().dataView()).toEqual(cars());
    });

    it('reads JSON records from the path of the search field', () => {
        const schema = new $.ig.DataSchema('json', { fields: [{ name: 'day' }, { name: 'activity' }], searchField: SCHEDULE_PATH });

        const dataSource = new $.ig.DataSource({ type: 'json', dataSource: workout(), schema }).dataBind();

        expect(dataSource.dataView()).toEqual(weeklySchedule());
    });

    it('parses XML text and reads its nodes, typed', () => {
        const schema = new $.ig.DataSchema('xml', { fields: trackFields(), searchField: '//Track' });

        const dataSource = new $.ig.DataSource({ type: 'xml', dataSource: tracksXml(), schema }).dataBind();

        expect(dataSource.dataView()).toEqual(tracks());
    });

    it.each(TABLES)('reads a table given as %s, typed', (_, table) => {
        expectTypedProducts(new $.ig.DataSource({ dataSource: table(), schema: tableSchema() }).dataBind().dataView());
    });

    it('reads the records a function returns ($.ig.FunctionDataSource)', () => {
        const schema = new $.ig.DataSchema('json', { fields: [{ name: 'day' }, { name: 'activity' }], searchField: SCHEDULE_PATH });

        const dataSource = new $.ig.FunctionDataSource({ dataSource: () => workout(), schema }).dataBind();

        expect(dataSource.dataView()).toEqual(weeklySchedule());
    });
});

describe('$.ig.DataSource with a schema given as options', () => {
    it('reads a list element through the keys of the schema', () => {
        const dataSource = new $.ig.DataSource({ dataSource: listElement(), schema: listSchema() }).dataBind();

        expect(dataSource.dataView()).toEqual(listItems());
    });

    // #2353: until it was fixed, the data source made its schema with its own type (htmlTableId,
    // htmlTableString, function), which is not a type a schema reads, so dataBind() threw "unknown data
    // source type". A table element, an array, JSON and XML worked, and so did a $.ig.DataSchema made
    // with the type of what the source holds (the tests above).
    it.each(TABLES.slice(1))('reads a table given as %s, typed', (_, table) => { // the id and the HTML text
        const dataSource = new $.ig.DataSource({ dataSource: table(), schema: { fields: productTableFields() } });

        expectTypedProducts(dataSource.dataBind().dataView());
    });

    // #2353: see above.
    it('reads the records a function returns, typed', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: () => cars().map((car) => ({ ...car, year: String(car.year) })),
            schema: { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year', type: 'number' }] },
        });

        expect(dataSource.dataBind().dataView()).toEqual(cars());
    });

    // #2353: a table given by its id or as HTML text is read as the table element it names.
    it.each(TABLES.slice(1))('reads a table given as %s, untyped, into the records of the table element', (_, table) => {
        const dataSource = new $.ig.DataSource({ dataSource: table(), schema: { fields: untypedProductFields() } });
        const records = dataSource.dataBind().dataView();

        expect(records).toEqual(new $.ig.DataSource({ dataSource: productTable(), schema: { fields: untypedProductFields() } })
            .dataBind().dataView());
        expect(records[0]).toEqual({ col1: '1', col2: '100', col3: 'Laptop', col4: '$ 1000 ', col5: ' 7/23/2010 ', col6: '1' });
    });

    // #2353: igGrid passes its dataSourceType option as the type.
    it.each([
        ['htmlTableId', TABLES[1][1]],
        ['htmlTableString', TABLES[2][1]],
    ])('reads a table given with the type %s, typed, and keeps that type', (type, table) => {
        const dataSource = new $.ig.DataSource({ type, dataSource: table(), schema: { fields: productTableFields() } });

        expectTypedProducts(dataSource.dataBind().dataView());
        expect(dataSource.type()).toBe(type);
    });
});

/** productTableFields() without their types. */
function untypedProductFields() {
    return productTableFields().map(({ name }) => ({ name }));
}

/** The rows of the products table (../data.js) as records of the texts of their cells, `col1` to `col6`. */
function productRecords() {
    const table = productTable();
    table.remove();
    return [...table.tBodies[0].rows].map((row) => Object.fromEntries([...row.cells].map((cell, i) => [`col${i + 1}`, cell.textContent])));
}

// #2353: until it was fixed, a function with a schema given as options threw "unknown data source
// type: function". The schema now reads what the function returns by its own type, as a $.ig.DataSchema
// of that type does (the errors of what it cannot read are in errors.spec.js).
describe('$.ig.DataSource with a function and a schema given as options', () => {
    // The ways to give a data source a function.
    const FUNCTION_SOURCES = [
        ['$.ig.DataSource', (fn, schema) => new $.ig.DataSource({ dataSource: fn, schema })],
        ['$.ig.DataSource with the type function', (fn, schema) => new $.ig.DataSource({ type: 'function', dataSource: fn, schema })],
        ['$.ig.FunctionDataSource', (fn, schema) => new $.ig.FunctionDataSource({ dataSource: fn, schema })],
    ];

    it.each(FUNCTION_SOURCES)('%s reads the records a function returns, typed, and keeps the type function', (_, create) => {
        const dataSource = create(() => productRecords(), { fields: productTableFields() });

        expectTypedProducts(dataSource.dataBind().dataView());
        expect(dataSource.type()).toBe('function');
    });

    it('reads the records a function returns, untyped, as they are', () => {
        const dataSource = new $.ig.DataSource({ dataSource: () => productRecords(), schema: { fields: untypedProductFields() } });

        expect(dataSource.dataBind().dataView()).toEqual(productRecords());
    });

    it('reads the arrays a function returns into records, by position', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: () => carRows().map(([make, model, year]) => [make, model, String(year)]),
            schema: { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year', type: 'number' }] },
        });

        expect(dataSource.dataBind().dataView()).toEqual(cars());
    });

    it('reads the JSON a function returns from the path of the search field, typed', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: () => ({ d: { results: productRecords() } }),
            schema: { fields: productTableFields(), searchField: 'd.results' },
        });

        expectTypedProducts(dataSource.dataBind().dataView());
    });

    it('reads the JSON a function returns as the same JSON given with the type json', () => {
        const schema = () => ({ fields: [{ name: 'day' }, { name: 'activity' }], searchField: SCHEDULE_PATH });
        const records = new $.ig.DataSource({ dataSource: () => workout(), schema: schema() }).dataBind().dataView();

        expect(records).toEqual(weeklySchedule());
        expect(records).toEqual(new $.ig.DataSource({ type: 'json', dataSource: workout(), schema: schema() }).dataBind().dataView());
    });

    it('reads the XML document a function returns through the XPaths of the fields, typed', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: () => xmlDocument(tracksXml()),
            schema: { fields: trackFields(), searchField: '//Track' },
        });

        expect(dataSource.dataBind().dataView()).toEqual(tracks());
    });

    it('reads the table element a function returns, typed', () => {
        const dataSource = new $.ig.DataSource({ dataSource: () => productTable(), schema: { fields: productTableFields() } });

        expectTypedProducts(dataSource.dataBind().dataView());
    });

    it('reads the list element a function returns through the keys of the schema', () => {
        const dataSource = new $.ig.DataSource({ dataSource: () => listElement(), schema: listSchema() });

        expect(dataSource.dataBind().dataView()).toEqual(listItems());
    });

    it('reads the options of the select element a function returns into their values and texts', () => {
        const select = () => new DOMParser()
            .parseFromString('<select><option value="1">One</option><option value="2">Two</option></select>', 'text/html').body.firstElementChild;
        const dataSource = new $.ig.DataSource({
            dataSource: select,
            schema: { fields: [{ name: 'value', type: 'number' }, { name: 'text' }] },
        });

        expect(dataSource.dataBind().dataView()).toEqual([{ value: 1, text: 'One' }, { value: 2, text: 'Two' }]);
    });

    it.each([['null', null], ['undefined', undefined]])('has no records when a function returns %s', (_, value) => {
        const dataSource = new $.ig.DataSource({ dataSource: () => value, schema: { fields: productTableFields() } });

        expect(dataSource.dataBind().dataView()).toEqual([]);
    });

    it('reads the records the function returns each time it binds', () => {
        let products = productRecords();
        const dataSource = new $.ig.DataSource({ dataSource: () => products, schema: { fields: productTableFields() } });
        expectTypedProducts(dataSource.dataBind().dataView());

        products = productRecords().slice(1, 3);
        dataSource.dataBind();

        expect(dataSource.dataView().map((record) => record.col2)).toEqual([15, 2000]);
    });

    it('reads what a function returns with the type of a $.ig.DataSchema the page made, and leaves that schema as it was', () => {
        // An htmlTableDom schema reads table HTML text, which a schema given as options does not.
        const schema = new $.ig.DataSchema('htmlTableDom', { fields: productTableFields() });
        expectTypedProducts(new $.ig.DataSource({ dataSource: () => productTableHtml(), schema }).dataBind().dataView());

        expectTypedProducts(new $.ig.DataSource({ dataSource: productTable(), schema }).dataBind().dataView());
    });

    it('leaves a $.ig.DataSchema the page made with the type function as it was, which no schema reads', () => {
        const schema = new $.ig.DataSchema('function', { fields: productTableFields() });
        const dataSource = new $.ig.DataSource({ dataSource: () => productRecords(), schema });

        expect(() => dataSource.dataBind()).toThrow(new Error('unknown data source type: function'));
        expect(() => schema.transform(productRecords())).toThrow(new Error('unknown data source type: function'));
    });
});

describe('$.ig.DataSource with a URL and a schema', () => {
    // A schema given as options and a $.ig.DataSchema read a response the same way.
    const SCHEMAS = [
        ['given as options', (type, options) => options],
        ['made as a $.ig.DataSchema', (type, options) => new $.ig.DataSchema(type, options)],
    ];

    it.each(SCHEMAS)('reads the JSON a URL returns from the path of the search field, typed, with a schema %s', async (_, schema) => {
        await fakeRemote(http.get('/api/products', () => HttpResponse.json({ d: { results: productRecords() } })));
        const dataSource = new $.ig.DataSource({
            dataSource: '/api/products',
            schema: schema('json', { fields: productTableFields(), searchField: 'd.results' }),
        });

        expectTypedProducts((await dataBound(dataSource)).dataView());
        expect(dataSource.type()).toBe('remoteUrl');
    });

    // The schema finds the records through its search field; responseDataKey names the same path, as
    // the documentation's examples give both (igGrid makes its search field from its responseDataKey).
    it.each(SCHEMAS)('reads the JSON a URL returns with responseDataKey, typed, with a schema %s', async (_, schema) => {
        await fakeRemote(http.get('/api/products', () => HttpResponse.json({ d: { results: productRecords() } })));
        const dataSource = new $.ig.DataSource({
            dataSource: '/api/products',
            responseDataKey: 'd.results',
            schema: schema('json', { fields: productTableFields(), searchField: 'd.results' }),
        });

        expectTypedProducts((await dataBound(dataSource)).dataView());
    });

    it.each(SCHEMAS)('reads the XML a URL returns through the XPaths of the fields, typed, with a schema %s', async (_, schema) => {
        await fakeRemote(http.get('/api/tracks', () => new HttpResponse(tracksXml(), { headers: { 'Content-Type': 'application/xml' } })));
        const dataSource = new $.ig.DataSource({
            dataSource: '/api/tracks',
            schema: schema('xml', { fields: trackFields(), searchField: '//Track' }),
        });

        expect((await dataBound(dataSource)).dataView()).toEqual(tracks());
    });
});

describe('$.ig.DataSource without a schema', () => {
    it.each(TABLES)('reads a table given as %s into arrays of the texts of its cells', (_, table) => {
        const records = new $.ig.DataSource({ dataSource: table() }).dataBind().dataView();

        expect(records).toHaveLength(11);
        expect(records[0]).toEqual(FIRST_PRODUCT_CELLS);
        expect(records.map((cells) => cells[2])).toEqual([
            'Laptop', 'Hamburger', 'mobile phone', 'Beer', 'trainers', 'coffee cup', 'BMW 323 CI', 'mouse', 'keyboard', 'fish', 'Laptop',
        ]);
    });
});
