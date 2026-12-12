// $.ig.TreeHierarchicalDataSource binding: the tree it makes of flat records (by their parent's key)
// or of nested ones, the level and expansion it gives each record, the depth of the tree, its
// records flattened, and data that is a flat view already (initialFlatDataView).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, EMPLOYEES_SHOWN, employees, employeesDataSource, ids, productsDataSource } from './tree.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const levels = (records, key = 'employeeID') => records.map((record) => [record[key], record.dataLevel, record.expanded]);

describe('$.ig.TreeHierarchicalDataSource binding', () => {
    it.each([
        { label: 'with a schema', options: {} },
        { label: 'without a schema', options: { schema: null } },
    ])('makes a tree of flat records by the key of their parent, with the level and expansion of each, $label', ({ options }) => {
        const dataSource = bound(employeesDataSource(options));

        expect(ids(dataSource.data())).toEqual([0, 1, 2, 3]);
        expect(ids(dataSource.findRecordByKey(0).childData)).toEqual([4, 5, 6, 7]);
        expect(ids(dataSource.findRecordByKey(18).childData)).toEqual([19, 20]);
        // initialExpandDepth 3: the records of levels 0 to 2 are expanded.
        expect(levels([0, 4, 8, 18, 20, 21].map((id) => dataSource.findRecordByKey(id)))).toEqual([
            [0, 0, true], [4, 1, true], [8, 2, true], [18, 2, true], [20, 3, false], [21, 4, false],
        ]);
    });

    it('shows the records depth first in its flat view, without the records under collapsed ones', () => {
        expect(ids(bound(employeesDataSource()).flatDataView())).toEqual(EMPLOYEES_SHOWN);
    });

    // The old test called the private _hasRecordParent with foreignKeyRootValue false; binding is
    // what uses it.
    it('with foreignKeyRootValue false, puts at the root the records whose parent is not in the data', () => {
        const data = [
            ...employees(),
            { employeeID: 22, PID: null, firstName: 'Ann', lastName: 'Without' },
            { employeeID: 23, PID: 99, firstName: 'Bob', lastName: 'Elsewhere' },
        ];

        const dataSource = bound(employeesDataSource({ dataSource: data, treeDS: { foreignKeyRootValue: false } }));

        expect(ids(dataSource.data())).toEqual([0, 1, 2, 3, 22, 23]);
        expect(ids(dataSource.findRecordByKey(0).childData)).toEqual([4, 5, 6, 7]);
    });

    it('getDataBoundDepth() returns the level of the deepest records', () => {
        expect(bound(employeesDataSource()).getDataBoundDepth()).toBe(4);
        expect(bound(productsDataSource()).getDataBoundDepth()).toBe(2);
    });
});

describe('$.ig.TreeHierarchicalDataSource flat data', () => {
    it('getFlatData() returns every record, depth first, also the children of collapsed records', () => {
        const dataSource = bound(productsDataSource());

        expect(ids(dataSource.getFlatData(), 'ID')).toEqual([0, 15, 16, 17, 19, 20]);

        dataSource.toggleRow(0);

        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 17, 19, 20]);
        expect(ids(dataSource.getFlatData(), 'ID')).toEqual([0, 15, 16, 17, 19, 20]);
    });

    it('getFlatDataCount() returns the number of records of every level', () => {
        expect(bound(productsDataSource()).getFlatDataCount()).toBe(6);
        expect(bound(employeesDataSource()).getFlatDataCount()).toBe(22);
    });

    it('getFlatDataForRecord(record) returns the records under the record, flattened, and their number', () => {
        const dataSource = bound(productsDataSource());

        const flat = dataSource.getFlatDataForRecord(dataSource.findRecordByKey(0));

        expect(ids(flat.flatData, 'ID')).toEqual([15, 16]);
        expect(flat.recordsCount).toBe(2);
    });

    it('getFlatDataForRecord(null) returns nothing', () => {
        expect(bound(employeesDataSource()).getFlatDataForRecord(null)).toBeUndefined();
    });
});

describe('$.ig.TreeHierarchicalDataSource with initialFlatDataView', () => {
    it('uses its records as its flat view, as they are, without flattening their children', () => {
        const dataSource = bound(productsDataSource({ treeDS: { initialFlatDataView: true } }));

        dataSource.generateFlatDataView();

        expect(dataSource.flatDataView()).toBe(dataSource.data());
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 17, 19]);
        expect(ids(dataSource.data()[0].Products, 'ID')).toEqual([15]);
    });

    /** A bound data source of the flat `records` with initialFlatDataView and a schema of three untyped fields. */
    const flatView = (records) => bound(new $.ig.TreeHierarchicalDataSource({
        dataSource: records,
        primaryKey: 'employeeID',
        schema: { fields: [{ name: 'employeeID' }, { name: 'PID' }, { name: 'firstName' }] },
        treeDS: {
            initialFlatDataView: true, foreignKey: 'PID', foreignKeyRootValue: -1, childDataKey: 'childData',
            propertyDataLevel: 'dataLevel', propertyExpanded: 'expanded', initialExpandDepth: 3,
        },
    }));

    // A service sends such a flat view with the level and expansion of each record already set.
    it('applies only the schema to flat records, with the level and expansion fields added to it', () => {
        const dataSource = flatView([
            { employeeID: 0, PID: -1, firstName: 'Andrew', lastName: 'Fuller', dataLevel: 0, expanded: true },
            { employeeID: 4, PID: 0, firstName: 'Janet', lastName: 'Leverling', dataLevel: 1, expanded: false },
        ]);

        expect(dataSource.data()).toEqual([
            { employeeID: 0, PID: -1, firstName: 'Andrew', dataLevel: 0, expanded: true },
            { employeeID: 4, PID: 0, firstName: 'Janet', dataLevel: 1, expanded: false },
        ]);
        expect(dataSource.flatDataView()).toBe(dataSource.data());
    });

    // The old test's record: the schema's expansion field, a boolean, makes the missing value false,
    // and its level field, a number, makes it null. (toEqual, like the old comparison of the JSON
    // text, leaves out the child data property, which is undefined.)
    it('gives a flat record without a level and an expansion of its own the expansion false and the level null', () => {
        const dataSource = flatView([
            { employeeID: 0, PID: -1, firstName: 'Andrew', lastName: 'Fuller', reportsTo: '-', Date: new Date(2011, 0, 1) },
        ]);

        expect(dataSource.data()).toEqual([{ employeeID: 0, PID: -1, firstName: 'Andrew', expanded: false, dataLevel: null }]);
    });
});
