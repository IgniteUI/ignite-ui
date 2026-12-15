// How a schema types the values of its fields: dates with the server's offsets from the response's
// metadata, fields the records do not have, and a schema that changes after the data is bound.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSchema field types', () => {
    it('reads a date field into dates and gives each record its offset from the metadata of the response', () => {
        const dataSource = new $.ig.DataSource({
            type: 'json',
            primaryKey: 'ProductID',
            schema: {
                fields: [
                    { name: 'ProductID', type: 'number' },
                    { name: 'Name', type: 'string' },
                    { name: 'Date', type: 'date' },
                ],
                searchField: 'Records',
            },
            dataSource: {
                Records: [
                    { ProductID: 1, Name: 'Adjustable Race', Date: new Date(2011, 0, 1) },
                    { ProductID: 2, Name: 'Bearing Ball', Date: '2011-01-02T00:00:00' },
                ],
                // The time zone of the server, and of each date, by the record's primary key.
                Metadata: { timezoneOffset: -14400000, timezoneOffsets: { 1: { Date: -14400000 }, 2: { Date: -10800000 } } },
            },
        }).dataBind();

        expect(dataSource.dataView()).toEqual([
            { ProductID: 1, Name: 'Adjustable Race', Date: new Date(2011, 0, 1), igoffset_Date: -14400000 },
            { ProductID: 2, Name: 'Bearing Ball', Date: new Date(2011, 0, 2), igoffset_Date: -10800000 },
        ]);
    });

    // Bug #178135: a record without a field of the schema no longer throws (the old page kept a test
    // that expected an error, commented out since the fix). The missing value is typed as null.
    it('gives a field the record does not have the value null takes in its type', () => {
        const schema = new $.ig.DataSchema('json', {
            fields: [
                { name: 'ID', type: 'number' },
                { name: 'Price', type: 'number' },
                { name: 'Name', type: 'string' },
                { name: 'Released', type: 'date' },
                { name: 'Discontinued', type: 'boolean' },
            ],
        });

        expect(schema.transform([{ ID: 1 }])).toEqual([{ ID: 1, Price: null, Name: '', Released: null, Discontinued: false }]);
    });

    // Bug 236389: igGrid generates a schema from its columns after the data source is bound (with
    // autoGenerateColumns and remote data), sets it, and applies it with _initSchema() and
    // _applySchema(); the test does the same. The records have to be typed by the new schema, and
    // the view has to apply the local sorting, filtering and paging again.
    it('types the bound records by a schema set after binding, and applies sorting, filtering and paging again', () => {
        const day = (month, date) => new Date(2024, month - 1, date);
        const records = Array.from({ length: 10 }, (_, i) => ({
            NumericCol1: i, DateCol1: day(1, i + 1), BoolCol1: i % 2 === 0, StringCol1: 'String',
            NumericCol2: String(i), DateCol2: day(2, i + 1).toDateString(), BoolCol2: i % 2, StringCol2: 'String 2',
        }));
        const fields = [
            { name: 'NumericCol1', type: 'number' },
            { name: 'DateCol1', type: 'date' },
            { name: 'BoolCol1', type: 'boolean' },
            { name: 'StringCol1', type: 'string' },
        ];
        const dataSource = new $.ig.DataSource({
            type: 'json',
            localSchemaTransform: false,
            dataSource: records,
            schema: new $.ig.DataSchema('json', { fields }),
        }).dataBind();
        expect(dataSource.data()[3].NumericCol2).toBe('3');

        dataSource.settings.schema = new $.ig.DataSchema('json', {
            fields: [
                ...fields,
                { name: 'NumericCol2', type: 'number' },
                { name: 'DateCol2', type: 'date' },
                { name: 'BoolCol2', type: 'boolean' },
                { name: 'StringCol2', type: 'string' },
            ],
        });
        dataSource.settings.paging = { enabled: true, pageSize: 1, type: 'local' };
        dataSource.settings.sorting = { type: 'local', defaultFields: [{ fieldName: 'NumericCol2', dir: 'desc' }] };
        dataSource.settings.filtering = { type: 'local', defaultFields: [{ fieldName: 'NumericCol2', cond: 'lessThan', expr: 5 }] };
        dataSource._initSchema();
        dataSource._applySchema(true);

        const typed = (i) => ({
            NumericCol1: i, DateCol1: day(1, i + 1), BoolCol1: i % 2 === 0, StringCol1: 'String',
            NumericCol2: i, DateCol2: day(2, i + 1), BoolCol2: i % 2 === 1, StringCol2: 'String 2',
        });
        const byNumber = (a, b) => a.NumericCol1 - b.NumericCol1;
        expect([...dataSource.data()].sort(byNumber)).toEqual(Array.from({ length: 10 }, (_, i) => typed(i)));
        // The first page of the records under 5, from the highest down.
        expect(dataSource.dataView()).toEqual([typed(4)]);
    });
});
