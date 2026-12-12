// $.ig.DataSchema on its own: transform() reads the kind of source its type names (an array, JSON,
// an XML document, an HTML table or list, a single record) into records that have the schema's
// fields, typed as the fields say.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { productTable, productTableFields } from '../data.js';
import {
    carRows, cars, expectTypedProducts, listElement, listItems, listSchema, productTableHtml, SCHEDULE_PATH,
    trackFields, tracks, tracksXml, weeklySchedule, workout, xmlDocument,
} from './sources.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSchema reading arrays', () => {
    it('reads an array of records into the property outputResultsName names, typed', () => {
        const schema = new $.ig.DataSchema('array', {
            outputResultsName: 'res_data',
            fields: [{ name: 'make', type: 'string' }, { name: 'model', type: 'string' }, { name: 'year', type: 'number' }],
        });

        const result = schema.transform(cars().map((car) => ({ ...car, year: String(car.year) })));

        expect(result).toEqual({ res_data: cars() });
    });

    it('names the values of an array of arrays after the fields, by position', () => {
        const schema = new $.ig.DataSchema('array', { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year' }] });

        expect(schema.transform(carRows())).toEqual(cars());
    });

    // Bug #112518: the grid could not bind to an array with holes. The old page kept a test that
    // expected an error for one, commented out since the fix.
    it('skips the items of an array that are undefined', () => {
        const schema = new $.ig.DataSchema('array', { fields: [{ name: 'make' }, { name: 'model' }, { name: 'year' }] });
        const [chevrolet, , ford] = carRows();

        expect(schema.transform([chevrolet, undefined, ford])).toEqual([cars()[0], cars()[2]]);
    });
});

describe('$.ig.DataSchema reading JSON', () => {
    it('reads the records at the path searchField gives, through indexes and quoted keys', () => {
        const schema = new $.ig.DataSchema('json', { fields: [{ name: 'day' }, { name: 'activity' }], searchField: SCHEDULE_PATH });

        expect(schema.transform(workout())).toEqual(weeklySchedule());
    });

    it('keeps only the fields of the schema', () => {
        const schema = new $.ig.DataSchema('json', { fields: [{ name: 'activity' }], searchField: SCHEDULE_PATH });

        expect(schema.transform(workout())).toEqual(weeklySchedule().map(({ activity }) => ({ activity })));
    });
});

describe('$.ig.DataSchema reading XML', () => {
    it('reads the nodes searchField selects, each field from its XPath in the node, typed', () => {
        const schema = new $.ig.DataSchema('xml', { fields: trackFields(), searchField: '//Track' });

        expect(schema.transform(xmlDocument(tracksXml()))).toEqual(tracks());
    });

    it('leaves a field empty when its XPath finds nothing in the node', () => {
        const schema = new $.ig.DataSchema('xml', {
            fields: [{ name: 'song', xpath: '@title' }, { name: 'album', xpath: 'Album' }],
            searchField: '//Track',
        });

        expect(schema.transform(xmlDocument(tracksXml()))).toEqual(tracks().map(({ song }) => ({ song, album: '' })));
    });
});

describe('$.ig.DataSchema reading HTML', () => {
    it.each([
        ['an element', () => productTable()],
        ['HTML text', () => productTableHtml()],
    ])('reads the rows of a table given as %s, each field from the cell at its position, typed', (_, table) => {
        const schema = new $.ig.DataSchema('htmlTableDom', { fields: productTableFields() });

        expectTypedProducts(schema.transform(table()));
    });

    it('reads the parts of each item of a list into the fields its keys name', () => {
        const schema = new $.ig.DataSchema('htmlListDom', listSchema());

        expect(schema.transform(listElement())).toEqual(listItems());
    });
});

describe('$.ig.DataSchema reading a single record', () => {
    it('types the fields it names and puts a field without a name at its position', () => {
        const schema = new $.ig.DataSchema('singleRow', {
            fields: [{ name: 'ID', type: 'number' }, { name: 'Name' }, { type: 'string' }, {}],
        });

        const record = schema.transform({ ID: '1', Name: 'Adjustable Race', EmptyValue: '' });

        // A field without a name reads no value: the one typed as a string gets the empty string.
        expect(record).toStrictEqual({ ID: 1, Name: 'Adjustable Race', 2: '', 3: undefined });
    });
});

describe('$.ig.DataSchema isObjEmpty', () => {
    it.each([
        { what: 'an object without properties', object: {}, empty: true },
        { what: 'an object with a property', object: { CustomProp: 'Test' }, empty: false },
        { what: 'an object that only inherits properties', object: Object.create({ inherited: 'Test' }), empty: true },
    ])('says whether $what is empty ($empty)', ({ object, empty }) => {
        const schema = new $.ig.DataSchema('array', { fields: [] });

        expect(schema.isObjEmpty(object)).toBe(empty);
    });
});
