// $.ig.DataSource reading each kind of source through a schema, and HTML tables without one: what
// dataBind() puts in the view.
import { describe, expect, it } from 'vitest';
import { loadIgnite, uniqueId } from '#harness';
import { productTable, productTableFields } from '../data.js';
import {
    carRows, cars, expectTypedProducts, FIRST_PRODUCT_CELLS, listElement, listItems, listSchema, productTableHtml,
    SCHEDULE_PATH, trackFields, tracks, tracksXml, weeklySchedule, workout,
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

    // Known bug DATASOURCE-SCHEMA-OPTIONS, #2353 (tests/README.md): the data source makes its schema
    // with its own type (htmlTableId, htmlTableString, function), which is not a type a schema reads,
    // so dataBind() throws "unknown data source type". A table element, an array, JSON and XML work,
    // and so does a $.ig.DataSchema made with the type of what the source holds (the tests above).
    it.each(TABLES.slice(1))('reads a table given as %s, typed', (_, table) => { // the id and the HTML text
        const dataSource = new $.ig.DataSource({ dataSource: table(), schema: { fields: productTableFields() } });

        expectTypedProducts(dataSource.dataBind().dataView());
    });

    // Known bug DATASOURCE-SCHEMA-OPTIONS, #2353 (tests/README.md): see above.
    it('reads the records a function returns, typed', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: () => cars().map((car) => ({ ...car, year: String(car.year) })),
            schema: { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year', type: 'number' }] },
        });

        expect(dataSource.dataBind().dataView()).toEqual(cars());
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
