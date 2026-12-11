// How the filter of $.ig.DataSource is given: several expressions joined with AND or OR, as objects
// or as a string; a field by its index; expressions that compare a field's text; fields with a mapper,
// in a flat and in a tree data source; and what filtering needs: a schema, but not $.trim.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employees, odataProducts } from '../data.js';
import { values } from '../datasource.js';
import { TABLE_NAMES, products, productsDataSource, tableDataSource } from './filtering.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Filters the products table by `filter` and returns the names (col3) of the records it keeps. */
function filterTable(filter) {
    const dataSource = tableDataSource();
    dataSource.filter(filter);
    return values(dataSource, 'col3');
}

describe('$.ig.DataSource local filtering by several expressions', () => {
    // More than 100 units (col2): mobile phone, BMW 323 CI, mouse, keyboard. Starting with m: mobile
    // phone, mouse.
    it.each([
        ['expressions', [
            { fieldName: 'col2', expr: 100, cond: 'greaterThan', logic: 'AND' },
            { fieldName: 'col3', expr: 'm', cond: 'startsWith', logic: 'AND' },
        ]],
        ['a string', 'col2 > 100 AND col3 LIKE m%'],
    ])('keeps the records that match all of them with AND, given as %s', (_, filter) => {
        expect(filterTable(filter)).toEqual(['mobile phone', 'mouse']);
    });

    it.each([
        ['expressions', [
            { fieldName: 'col2', expr: 100, cond: 'greaterThan', logic: 'OR' },
            { fieldName: 'col3', expr: 'm', cond: 'startsWith', logic: 'OR' },
        ]],
        ['a string', 'col2 > 100 OR col3 LIKE m%'],
    ])('keeps the records that match any of them with OR, given as %s', (_, filter) => {
        expect(filterTable(filter)).toEqual(['mobile phone', 'BMW 323 CI', 'mouse', 'keyboard']);
    });
});

describe('$.ig.DataSource local filtering by an expression string', () => {
    // The units (col2): Laptop 100 (twice), Hamburger 15, mobile phone 2000, Beer 45, trainers 78,
    // coffee cup 32, BMW 323 CI 987, mouse 434343, keyboard 2356, fish 33.
    it.each([
        ['col2 <> 100', TABLE_NAMES.filter((name) => name !== 'Laptop')],
        ['col2 >= 100', ['Laptop', 'mobile phone', 'BMW 323 CI', 'mouse', 'keyboard', 'Laptop']],
        ['col2 <= 100', ['Laptop', 'Hamburger', 'Beer', 'trainers', 'coffee cup', 'fish', 'Laptop']],
    ])('keeps the records that match "%s"', (filter, expected) => {
        expect(filterTable(filter)).toEqual(expected);
    });

    it('keeps every record for an empty string, after a string that kept fewer', () => {
        const dataSource = tableDataSource();
        dataSource.filter('col2 > 100 AND col3 LIKE m%');
        expect(dataSource.dataView()).toHaveLength(2);

        dataSource.filter('');

        expect(values(dataSource, 'col3')).toEqual(TABLE_NAMES);
    });
});

describe('$.ig.DataSource local filtering by other kinds of expressions', () => {
    it('finds the field of an expression by its index in the schema', () => {
        const dataSource = productsDataSource();

        // The first field: ID, a number.
        dataSource.filter([{ fieldIndex: 0, expr: 7, cond: 'greaterThanOrEqualTo' }]);

        expect(values(dataSource, 'ID')).toEqual([7, 8]);
    });

    it('compares the text of the fields in the expressions given as the fourth argument', () => {
        const dataSource = productsDataSource();

        // ID is a number field, which has no "contains" condition.
        dataSource.filter([], null, null, 'ID LIKE %1% OR ID LIKE %3%');

        expect(values(dataSource, 'Name')).toEqual(['Milk', 'Havina Cola']);
    });

    it('throws for a data source without a schema', () => {
        const dataSource = new $.ig.DataSource({ filtering: { type: 'local' }, dataSource: products() }).dataBind();

        expect(() => dataSource.filter([{ fieldName: 'ID', expr: 100, cond: 'greaterThan' }]))
            .toThrow($.ig.locale.en.DataSourceLocale.filteringNoSchema);
    });
});

describe('$.ig.DataSource local filtering by a field with a mapper', () => {
    it('filters by the value the mapper returns and keeps the records as they are', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: odataProducts(),
            schema: {
                fields: [
                    { name: 'ID', type: 'number' },
                    { name: 'Name', type: 'string' },
                    { name: 'Category', type: 'object', mapper: (record) => record.Category.Name },
                ],
            },
        }).dataBind();

        dataSource.filter([{ fieldName: 'Category', expr: 'Electronics', cond: 'contains' }], 'AND', true);

        expect(dataSource.dataView()).toEqual([
            { ID: 7, Name: 'DVD Player', Category: { ID: 2, Name: 'Electronics' } },
            { ID: 8, Name: 'LCD HDTV', Category: { ID: 2, Name: 'Electronics' } },
        ]);
    });

    // The old page configured the tree with `treeDS.key`, which is not an option, so without a
    // primaryKey it built no hierarchy and checked only the four root records.
    it('marks the records of a TreeHierarchicalDataSource that match by the value the mapper returns', () => {
        const dataSource = new $.ig.TreeHierarchicalDataSource({
            dataSource: employees(),
            primaryKey: 'employeeId',
            treeDS: { foreignKey: 'supervisorId', foreignKeyRootValue: -1, initialExpandDepth: 2, childDataKey: 'childData' },
            schema: {
                fields: [
                    { name: 'employeeId', type: 'number' },
                    { name: 'supervisorId', type: 'number' },
                    { name: 'firstName', type: 'string' },
                    { name: 'lastName', type: 'string' },
                    { name: 'Category', type: 'object', mapper: (record) => record.Category.ID },
                ],
            },
        });
        dataSource.dataBind();

        dataSource.filter([{ fieldName: 'Category', expr: 1, cond: 'lessThan' }], 'AND', true);

        // The employees of category 0 match, on every level. Nancy Davolio (category 2) is shown as
        // the supervisor of Ryder Zenaida, without the mark.
        expect(dataSource.flatDataView().map((record) => [record.firstName, record.Category.ID, record.__matchFiltering === true])).toEqual([
            ['Andrew', 0, true],
            ['Margaret', 0, true],
            ['Nancy', 2, false],
            ['Ryder', 0, true],
            ['Steven', 0, true],
            ['Lacota', 0, true],
            ['Jin', 0, true],
            ['Armand', 0, true],
        ]);
    });
});

// jQuery 4 removed $.trim (https://github.com/IgniteUI/ignite-ui/issues/2302). On the jQuery 4 line
// every spec runs without it; these take it away on the other lines too.
describe('$.ig.DataSource local filtering without $.trim', () => {
    let trim;
    beforeEach(() => {
        trim = $.trim;
        delete $.trim;
    });
    afterEach(() => {
        if (trim) {
            $.trim = trim;
        }
    });

    const numbers = () => new $.ig.DataSource({
        dataSource: [{ ID: 1 }, { ID: 2 }, { ID: 3 }],
        schema: { fields: [{ name: 'ID', type: 'number' }] },
    }).dataBind();

    it('filters by expressions', () => {
        const dataSource = numbers();

        dataSource.filter([{ fieldName: 'ID', expr: 2, cond: 'greaterThan' }], 'AND', true);

        expect(dataSource.dataView()).toEqual([{ ID: 3 }]);
    });

    it('filters by an expression string with spaces around it', () => {
        const dataSource = numbers();

        dataSource.filter(' ID > 1 AND ID < 3 ');

        expect(dataSource.dataView()).toEqual([{ ID: 2 }]);
    });
});
