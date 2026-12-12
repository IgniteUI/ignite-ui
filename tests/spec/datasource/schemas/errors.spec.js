// The errors of $.ig.DataSchema when it cannot read a source, and of $.ig.DataSource when it cannot
// bind one. A schema's error starts with what it was reading (the localized messages of
// infragistics.datasource-en.js) and ends with the cause.
import { describe, expect, it } from 'vitest';
import { loadIgnite, uniqueId } from '#harness';
import { productTable } from '../data.js';
import { productTableHtml, trackFields, tracksXml, xmlDocument } from './sources.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const PRODUCT_FIELDS = [
    { name: 'ProductID', type: 'number' },
    { name: 'Name', type: 'string' },
    { name: 'ProductNumber', type: 'number' },
];

describe('$.ig.DataSchema errors', () => {
    it('throws for a type it does not know', () => {
        const schema = new $.ig.DataSchema(-1, { fields: [] });

        expect(() => schema.transform([])).toThrow(new Error('unknown data source type: -1'));
    });

    it('throws when a table is neither a table nor has a tbody', () => {
        const schema = new $.ig.DataSchema('htmlTableDom', { fields: PRODUCT_FIELDS });

        expect(() => schema.transform('<div><div>')).toThrow(new Error(
            'There was an error extracting the data from the HTML Table and applying the schema : ' +
            'Expected a tbody or a table as a parameter.',
        ));
    });

    it('throws when a row of a table has fewer cells than the schema has fields', () => {
        const schema = new $.ig.DataSchema('htmlTableDom', { fields: PRODUCT_FIELDS });

        expect(() => schema.transform('<div><table><tbody><tr><td>1</td></tr></tbody></table></div>'))
            .toThrow(/^There was an error extracting the data from the HTML Table and applying the schema : \S/);
    });

    it('throws when a JSON record has no value for the primary key', () => {
        const dataSource = new $.ig.DataSource({
            type: 'json',
            primaryKey: 'ProductID',
            schema: { fields: PRODUCT_FIELDS, searchField: 'Records' },
            dataSource: { Records: [{ ProductID: undefined, Name: 'Adjustable Race', ProductNumber: 'AR-5381' }] },
        });

        expect(() => dataSource.dataBind()).toThrow(new Error(
            'There was an error parsing the JSON data and applying the defined data schema: ' +
            "The input data doesn't match the schema, the following field couldn't be mapped: ProductID",
        ));
    });

    it('throws when a JSON schema has no fields', () => {
        const schema = new $.ig.DataSchema('json', { fields: null, searchField: 'Records' });

        expect(() => schema.transform({ Records: [{ ProductID: 1 }] }))
            .toThrow(/^There was an error parsing the JSON data and applying the defined data schema: \S/);
    });

    // #2354: from 17.2 until it was fixed, the error of an XML schema had only the cause, without the
    // message that says the XML could not be read (a stray dot in its localization key).
    it.each([
        ['XML text, not a parsed document', () => tracksXml(), '//Track'],
        ['a search field that is not an XPath expression', () => xmlDocument(tracksXml()), '//['],
    ])('throws when it cannot read the XML: %s', (_, xml, searchField) => {
        const schema = new $.ig.DataSchema('xml', { fields: trackFields(), searchField });

        expect(() => schema.transform(xml()))
            .toThrow(/^There was an error parsing the XML data and applying the defined data schema: \S/);
    });
});

describe('$.ig.DataSource errors', () => {
    it.each([
        ['a date', new Date(2024, 0, 1)],
        ['a number', 5],
        ['a boolean', true],
    ])('throws when the data source is %s', (_, value) => {
        const dataSource = new $.ig.DataSource({ dataSource: value });

        expect(() => dataSource.dataBind()).toThrow(new Error('The supplied data source is invalid. It happens to be a scalar.'));
    });

    it('throws when XML has no schema', () => {
        const dataSource = new $.ig.DataSource({ type: 'xml', dataSource: tracksXml() });

        expect(() => dataSource.dataBind()).toThrow(new Error(
            'The supplied data source is an xml document, but there is no defined data schema ($.IgDataSchema) ',
        ));
    });

    // #2353: a schema given as options reads what a function returns by its own type. Text is not
    // parsed and an id is not looked up: the data source cannot tell what they are, as it cannot for
    // such a source without a type, and a scalar is invalid, as it is as a source.
    it.each([
        ['JSON text', () => JSON.stringify([{ ProductID: 1 }])],
        ['XML text', () => tracksXml()],
        ['the id of a table', () => {
            const table = productTable();
            table.id = uniqueId('table');
            return table.id;
        }],
        ['a table as HTML text', () => productTableHtml()],
        ['a jQuery object', () => $(productTable())],
        ['an HTML document', () => document],
        ['an XML element, not a document', () => xmlDocument(tracksXml()).documentElement],
        ['a function', () => () => [{ ProductID: 1 }]],
    ])('throws that it cannot tell what a function returns with a schema given as options: %s', (_, value) => {
        const dataSource = new $.ig.DataSource({ dataSource: () => value(), schema: { fields: PRODUCT_FIELDS } });

        expect(() => dataSource.dataBind())
            .toThrow(new Error('Cannot determine the data source type. Please specify if it is JSON or XML data.'));
    });

    it.each([
        ['a date', new Date(2024, 0, 1)],
        ['a number', 5],
        ['a boolean', true],
    ])('throws when a function with a schema given as options returns %s', (_, value) => {
        const dataSource = new $.ig.DataSource({ dataSource: () => value, schema: { fields: PRODUCT_FIELDS } });

        expect(() => dataSource.dataBind()).toThrow(new Error('The supplied data source is invalid. It happens to be a scalar.'));
    });
});
