// What $.ig.DataSource sorts by: several fields, each in its own direction, given as expressions or
// as a string; the value a field's mapper returns, in a flat and in a tree data source; and the order
// after the sorting is cleared.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employees, odataProducts, productTable, productTableFields } from '../data.js';
import { values } from '../datasource.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The flag (col6) and the name (col3) of each product of the products table, in the view's order. */
function flagsAndNames(dataSource) {
    return dataSource.dataView().map((record) => [record.col6, record.col3]);
}

describe('$.ig.DataSource sorting by several fields', () => {
    const tableDataSource = () => new $.ig.DataSource({
        schema: { fields: productTableFields() },
        sorting: { type: 'local' },
        dataSource: productTable(),
    }).dataBind();

    // The old page sorted by the units (col2) first, whose only equal values are those of the two
    // identical Laptop rows, so the second field never decided anything. Sorted by the flag (col6)
    // first, eight products share one value and three the other, and the name orders each group.
    it.each([
        ['expressions', [{ fieldName: 'col6', dir: 'asc' }, { fieldName: 'col3', dir: 'desc' }]],
        ['a string', 'col6 asc, col3 desc'],
    ])('sorts by the first field, then by the second, each in its own direction, given as %s', (_, fields) => {
        const dataSource = tableDataSource();

        dataSource.sort(fields);

        expect(flagsAndNames(dataSource)).toEqual([
            [false, 'trainers'], [false, 'mouse'], [false, 'mobile phone'], [false, 'Laptop'],
            [false, 'keyboard'], [false, 'Hamburger'], [false, 'fish'], [false, 'Beer'],
            [true, 'Laptop'], [true, 'coffee cup'], [true, 'BMW 323 CI'],
        ]);
    });

    it.each([
        ['expressions', [{ fieldName: 'col6', dir: 'desc' }, { fieldName: 'col3', dir: 'asc' }]],
        ['a string', 'col6 desc, col3 asc'],
    ])('sorts again by both fields in the other directions, given as %s', (_, fields) => {
        const dataSource = tableDataSource();
        dataSource.sort([{ fieldName: 'col6', dir: 'asc' }, { fieldName: 'col3', dir: 'desc' }]);

        dataSource.sort(fields);

        expect(flagsAndNames(dataSource)).toEqual([
            [true, 'BMW 323 CI'], [true, 'coffee cup'], [true, 'Laptop'],
            [false, 'Beer'], [false, 'fish'], [false, 'Hamburger'], [false, 'keyboard'],
            [false, 'Laptop'], [false, 'mobile phone'], [false, 'mouse'], [false, 'trainers'],
        ]);
    });
});

describe('$.ig.DataSource sorting by a field with a mapper', () => {
    it('sorts the records by the value the mapper returns', () => {
        const dataSource = new $.ig.DataSource({
            sorting: { type: 'local' },
            dataSource: odataProducts(),
            schema: {
                fields: [
                    { name: 'ID', type: 'number' },
                    { name: 'Name', type: 'string' },
                    { name: 'Category', type: 'object', mapper: (record) => record.Category.Name },
                ],
            },
        }).dataBind();

        dataSource.sort([{ fieldName: 'Category' }], 'desc');

        expect(dataSource.dataView().map((record) => record.Category.Name)).toEqual([
            'Food', 'Electronics', 'Electronics', 'Beverages', 'Beverages', 'Beverages', 'Beverages', 'Beverages', 'Beverages',
        ]);
    });

    it('sorts every level of a TreeHierarchicalDataSource by the value the mapper returns', () => {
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
        const level = (records) => records.map((record) => [record.firstName, record.Category.ID]);

        dataSource.sort([{ fieldName: 'Category' }], 'desc');

        const roots = dataSource.dataView();
        expect(level(roots)).toEqual([['Nancy', 2], ['Jonathan', 1], ['Andrew', 0], ['Steven', 0]]);
        expect(level(roots[0].childData)).toEqual([['Peter', 1], ['Wang', 1], ['Ryder', 0]]);
        // Lacota Mufutau, under Steven Buchanan: a level below the two that are expanded at first.
        expect(level(roots[3].childData[1].childData)).toEqual([['Dane', 1], ['Jin', 0], ['Armand', 0]]);
    });
});

describe('$.ig.DataSource clearLocalSorting', () => {
    it('shows the records in their original order after clearing the filter and the sorting', () => {
        const dataSource = new $.ig.DataSource({
            sorting: { type: 'local', defaultDirection: 'asc' },
            dataSource: odataProducts(),
            schema: { fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }] },
        }).dataBind();
        dataSource.filter([{ fieldName: 'ID', expr: '', cond: 'notEmpty' }]).sort([{ fieldName: 'Name' }], 'desc');
        expect(values(dataSource, 'Name')).toEqual([
            'Vint Soda', 'Pink Lemonade', 'Milk', 'LCD HDTV', 'Havina Cola', 'Fruit Punch', 'DVD Player', 'Cranberry Juice', 'Bread',
        ]);

        dataSource.clearLocalFilter();
        dataSource.clearLocalSorting();

        expect(values(dataSource, 'ID')).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    });
});
