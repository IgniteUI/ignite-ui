// $.ig.DataSource local sorting by the type of the values: strings without and with regard to case,
// numbers, dates, booleans and times of day, and records without a schema.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { odataProducts, people, productTable, productTableFields } from '../data.js';
import { values } from '../datasource.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A data source bound to the products table (data.js), with a schema that types its columns. */
function tableDataSource(sorting = {}) {
    return new $.ig.DataSource({
        schema: { fields: productTableFields() },
        sorting: { type: 'local', ...sorting },
        dataSource: productTable(),
    }).dataBind();
}

/** Sorts `dataSource` by `field` in `direction` and returns the field's values in the new order. */
function sortBy(dataSource, field, direction) {
    dataSource.sort([{ fieldName: field }], direction);
    return values(dataSource, field);
}

const day = (year, month, date) => new Date(year, month - 1, date);

describe('$.ig.DataSource local sorting of strings', () => {
    it.each([
        ['asc', ['Beer', 'BMW 323 CI', 'coffee cup', 'fish', 'Hamburger', 'keyboard', 'Laptop', 'Laptop', 'mobile phone', 'mouse', 'trainers']],
        ['desc', ['trainers', 'mouse', 'mobile phone', 'Laptop', 'Laptop', 'keyboard', 'Hamburger', 'fish', 'coffee cup', 'BMW 323 CI', 'Beer']],
    ])('sorts strings %s without regard to case by default', (direction, expected) => {
        expect(sortBy(tableDataSource(), 'col3', direction)).toEqual(expected);
    });

    it('sorts capitals before small letters when sorting.caseSensitive is true', () => {
        expect(sortBy(tableDataSource({ caseSensitive: true }), 'col3', 'asc')).toEqual([
            'BMW 323 CI', 'Beer', 'Hamburger', 'Laptop', 'Laptop', 'coffee cup', 'fish', 'keyboard', 'mobile phone', 'mouse', 'trainers',
        ]);
    });

    it.each([
        ['asc', ['Alex', 'Angel', 'Boris', 'Boris', 'Dave', 'John', 'Lubo', 'Murtaza']],
        ['desc', ['Murtaza', 'Lubo', 'John', 'Dave', 'Boris', 'Boris', 'Angel', 'Alex']],
    ])('sorts the records of an array without a schema %s', (direction, expected) => {
        const dataSource = new $.ig.DataSource({ sorting: { type: 'local' }, dataSource: people() }).dataBind();

        expect(sortBy(dataSource, 'firstName', direction)).toEqual(expected);
    });
});

describe('$.ig.DataSource local sorting of other types', () => {
    it.each([
        ['asc', [15, 32, 33, 45, 78, 100, 100, 987, 2000, 2356, 434343]],
        ['desc', [434343, 2356, 2000, 987, 100, 100, 78, 45, 33, 32, 15]],
    ])('sorts numbers %s by value', (direction, expected) => {
        expect(sortBy(tableDataSource(), 'col2', direction)).toEqual(expected);
    });

    it.each([
        ['asc', [
            day(2009, 7, 23), day(2010, 5, 20), day(2010, 7, 23), day(2010, 7, 23), day(2010, 8, 10), day(2010, 9, 20),
            day(2010, 10, 28), day(2010, 10, 29), day(2010, 11, 1), day(2010, 11, 10), day(2011, 7, 23),
        ]],
        ['desc', [
            day(2011, 7, 23), day(2010, 11, 10), day(2010, 11, 1), day(2010, 10, 29), day(2010, 10, 28), day(2010, 9, 20),
            day(2010, 8, 10), day(2010, 7, 23), day(2010, 7, 23), day(2010, 5, 20), day(2009, 7, 23),
        ]],
    ])('sorts dates %s by time', (direction, expected) => {
        expect(sortBy(tableDataSource(), 'col5', direction)).toEqual(expected);
    });

    it.each([
        ['asc', [false, false, false, false, false, false, false, false, true, true, true]],
        ['desc', [true, true, true, false, false, false, false, false, false, false, false]],
    ])('sorts booleans %s, false before true', (direction, expected) => {
        expect(sortBy(tableDataSource(), 'col6', direction)).toEqual(expected);
    });

    // The release times are on different days, and in a different order by day. They are local
    // times; the old page's were UTC, which made the order depend on the time zone of the machine.
    const RELEASE_TIMES = {
        'Bread': '2006-12-25T14:30:47.108',
        'Milk': '2004-12-25T13:30:47.108',
        'Vint Soda': '2007-12-25T11:30:47.108',
        'Havina Cola': '2004-12-25T09:30:47.108',
        'Fruit Punch': '2006-12-25T15:30:47.108',
        'Cranberry Juice': '2006-12-25T19:30:47.108',
        'Pink Lemonade': '2006-12-25T00:04:47.108',
        'DVD Player': '2001-12-25T15:30:47.108',
        'LCD HDTV': '2007-12-25T17:17:47.108',
    };

    it.each([
        ['asc', ['Pink Lemonade', 'Havina Cola', 'Vint Soda', 'Milk', 'Bread', 'Fruit Punch', 'DVD Player', 'LCD HDTV', 'Cranberry Juice']],
        ['desc', ['Cranberry Juice', 'LCD HDTV', 'Fruit Punch', 'DVD Player', 'Bread', 'Milk', 'Vint Soda', 'Havina Cola', 'Pink Lemonade']],
    ])('sorts the values of a time field %s by the time of day, whatever the date', (direction, expected) => {
        const dataSource = new $.ig.DataSource({
            dataSource: odataProducts().map((product) => ({ ...product, ReleaseHour: RELEASE_TIMES[product.Name] })),
            schema: {
                fields: [
                    { name: 'ID', type: 'number' },
                    { name: 'Name', type: 'string' },
                    { name: 'ReleaseHour', type: 'time' },
                ],
            },
        }).dataBind();

        dataSource.sort([{ fieldName: 'ReleaseHour' }], direction);

        expect(values(dataSource, 'Name')).toEqual(expected);
    });
});
