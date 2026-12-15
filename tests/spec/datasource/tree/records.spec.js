// $.ig.TreeHierarchicalDataSource finding records in its tree: the ancestors of a record, its path,
// its children, and the place of a child in the flat records.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, employees, employeesDataSource, products, productsDataSource } from './tree.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The rows getParentRowsForRow returns as `[key, level]` pairs. */
const keysAndLevels = (rows, key) => rows.map(({ row, level }) => [row[key], level]);

describe('$.ig.TreeHierarchicalDataSource getParentRowsForRow', () => {
    it('returns the ancestors of a record of nested data and the record, from the root down, with their levels', () => {
        const data = products();
        const dataSource = bound(productsDataSource({ dataSource: data }));

        expect(keysAndLevels(dataSource.getParentRowsForRow({ ID: 16, Name: 'Club sandwich' }), 'ID')).toEqual([[0, 0], [15, 1], [16, 2]]);
        // The old test named the records to search in: the array the data source was bound to.
        expect(keysAndLevels(dataSource.getParentRowsForRow({ ID: 16, Name: 'Club sandwich' }, data), 'ID')).toEqual([[0, 0], [15, 1], [16, 2]]);
    });

    it('returns the ancestors of a record of flat data and the record, from the root down, with their levels', () => {
        const dataSource = bound(employeesDataSource());

        expect(keysAndLevels(dataSource.getParentRowsForRow({ employeeID: 21, PID: 20, firstName: 'Jeremy' }), 'employeeID'))
            .toEqual([[3, 0], [15, 1], [18, 2], [20, 3], [21, 4]]);
    });

    it.each([
        { label: 'null', row: null },
        { label: 'a record that is not in the data', row: { ID: 99 } },
        { label: 'a record without a primary key', row: { Name: 'Club sandwich' } },
    ])('returns no rows for $label', ({ row }) => {
        expect(bound(productsDataSource()).getParentRowsForRow(row)).toEqual([]);
    });

    it('returns no rows on a data source without data', () => {
        const dataSource = new $.ig.TreeHierarchicalDataSource();

        expect(dataSource.getParentRowsForRow({ employeeID: 21, PID: 20 })).toEqual([]);
        expect(dataSource.getParentRowsForRow([])).toEqual([]);
    });
});

describe('$.ig.TreeHierarchicalDataSource getPathBy', () => {
    it('returns the keys from the root down to a record, by the record or by its key', () => {
        const dataSource = bound(employeesDataSource());

        expect(dataSource.getPathBy(21)).toBe('3/15/18/20/21');
        expect(dataSource.getPathBy({ employeeID: 21, PID: 20, firstName: 'Jeremy' })).toBe('3/15/18/20/21');
        expect(dataSource.getPathBy(0)).toBe('0');
    });

    it.each([
        { label: 'null', record: null },
        { label: 'a key that is not in the data', record: 99 },
    ])('returns null for $label', ({ record }) => {
        expect(bound(employeesDataSource()).getPathBy(record)).toBeNull();
    });
});

describe('$.ig.TreeHierarchicalDataSource getChildrenByKey', () => {
    it('returns the children of a record, not their children', () => {
        const children = bound(employeesDataSource()).getChildrenByKey(0);

        expect(children.map((record) => record.employeeID)).toEqual([4, 5, 6, 7]);
    });

    it.each([
        { label: 'a key that is not in the data', key: 10000 },
        { label: 'a record without children', key: 21 },
    ])('returns null for $label', ({ key }) => {
        expect(bound(employeesDataSource()).getChildrenByKey(key)).toBeNull();
    });
});

// Nothing in the product calls _findIndexInFlatDS, so the old test's direct call is kept. Janet
// Leverling (4) has three reports, Anne, Danielle and Robert, at the indexes 8, 9 and 10 of the
// flat employees.
describe('$.ig.TreeHierarchicalDataSource _findIndexInFlatDS', () => {
    it.each([
        { label: 'the index of the child at that place among its siblings', parent: 4, child: 2, index: 10 },
        { label: 'the index of the first child for the place 0', parent: 4, child: 0, index: 8 },
        { label: 'the index after the last child for a place past the children', parent: 4, child: 100, index: 11 },
        { label: '-1 for a parent without children', parent: 100, child: 100, index: -1 },
    ])('returns $label', ({ parent, child, index }) => {
        const dataSource = bound(employeesDataSource());

        expect(dataSource._findIndexInFlatDS(employees(), parent, child)).toBe(index);
    });
});
