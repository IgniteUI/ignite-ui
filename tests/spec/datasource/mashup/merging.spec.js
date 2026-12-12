// $.ig.MashupDataSource merging local sources: by primary key when every source has one, record by
// record otherwise, for records that are objects and for records that are arrays.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { customerRows, customers, customerSchema, orderRows, orders } from './mashup.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/**
 * customers() with the first three in reverse order (Jason, John, Angel, Alex, Taz), so that merging
 * by primary key and merging by position give different records.
 */
const customersOutOfOrder = () => {
    const all = customers();
    return [...all.slice(0, 3).reverse(), ...all.slice(3)];
};

const ANGEL = { ProductID: 0, OrderedBy: 'Angel', NutritionRank: '1' };
const JOHN = { ProductID: 1, OrderedBy: 'John', NutritionRank: '10' };
const JASON = { ProductID: 2, OrderedBy: 'Jason', NutritionRank: '5' };

/** The orders merged with the customers of the same ID, then Alex and Taz, who have no order. */
const MERGED_BY_KEY = [
    { ...ANGEL, ID: 0, Name: 'Angel', Price: 1 },
    { ...JOHN, ID: 1, Name: 'John', Price: 10 },
    { ...JASON, ID: 2, Name: 'Jason', Price: 5 },
    { ID: 3, Name: 'Alex', Price: 6.5 },
    { ID: 4, Name: 'Taz', Price: 10.123 },
];

describe('$.ig.MashupDataSource merging by primary key', () => {
    it('merges the records whose primary keys are equal and keeps the records only one source has', () => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                { dataSource: orders(), primaryKey: 'ProductID' },
                { dataSource: customersOutOfOrder(), primaryKey: 'ID', schema: customerSchema() },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual(MERGED_BY_KEY);
    });

    // Bug #83399: a source can also be given as `{ dataSource: <instance> }`.
    it.each([
        ['as they are', (dataSource) => dataSource],
        ['in the dataSource property of a source', (dataSource) => ({ dataSource })],
    ])('merges $.ig.DataSource instances given %s', (_, source) => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                source(new $.ig.DataSource({ dataSource: orders(), primaryKey: 'ProductID' })),
                source(new $.ig.DataSource({ dataSource: customersOutOfOrder(), primaryKey: 'ID', schema: customerSchema() })),
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual(MERGED_BY_KEY);
    });

    it('leaves out the records that are not in every source with ignorePartialRecords', () => {
        const mashup = new $.ig.MashupDataSource({
            ignorePartialRecords: true,
            dataSource: [
                { dataSource: orders(), primaryKey: 'ProductID' },
                { dataSource: customersOutOfOrder(), primaryKey: 'ID' },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual(MERGED_BY_KEY.slice(0, 3));
    });
});

describe('$.ig.MashupDataSource merging by position', () => {
    it('merges the records at the same position when the sources have no primary keys', () => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                { dataSource: orders() },
                { dataSource: customersOutOfOrder(), schema: customerSchema() },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual([
            { ...ANGEL, ID: 2, Name: 'Jason', Price: 5 },
            { ...JOHN, ID: 1, Name: 'John', Price: 10 },
            { ...JASON, ID: 0, Name: 'Angel', Price: 1 },
            { ID: 3, Name: 'Alex', Price: 6.5 },
            { ID: 4, Name: 'Taz', Price: 10.123 },
        ]);
    });

    it('keeps as many records as the shortest source has with ignorePartialRecords', () => {
        const mashup = new $.ig.MashupDataSource({
            ignorePartialRecords: true,
            dataSource: [{ dataSource: orders() }, { dataSource: customers() }],
        }).dataBind();

        expect(mashup.dataView()).toEqual(MERGED_BY_KEY.slice(0, 3));
    });

    it('merges arrays into records of numbered fields, with empty text where a source has no more records', () => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [{ dataSource: orderRows() }, { dataSource: customerRows() }],
        }).dataBind();

        expect(mashup.dataView()).toEqual([
            { 0: 0, 1: 'Angel', 2: '1', 3: 0, 4: 'Angel', 5: 1 },
            { 0: 1, 1: 'John', 2: '10', 3: 1, 4: 'John', 5: 10 },
            { 0: 2, 1: 'Jason', 2: '5', 3: 2, 4: 'Jason', 5: 5 },
            { 0: '', 1: '', 2: '', 3: 3, 4: 'Alex', 5: 6.5 },
            { 0: '', 1: '', 2: '', 3: 4, 4: 'Taz', 5: 10.123 },
        ]);
    });

    // A schema turns the arrays into records of its fields, typed, and reads the columns in the
    // order of its fields: the customers' only field, named 2, is their first column, the ID.
    it('merges arrays read through schemas as records of the schemas\' fields', () => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                { dataSource: orderRows(), schema: { fields: [{ name: 0, type: 'number' }, { name: 1, type: 'string' }] } },
                { dataSource: customerRows(), schema: { fields: [{ name: 2, type: 'number' }] } },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual([
            { 0: 0, 1: 'Angel', 2: 0 },
            { 0: 1, 1: 'John', 2: 1 },
            { 0: 2, 1: 'Jason', 2: 2 },
            { 2: 3 },
            { 2: 4 },
        ]);
    });
});
