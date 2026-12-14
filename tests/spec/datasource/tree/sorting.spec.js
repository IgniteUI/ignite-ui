// $.ig.TreeHierarchicalDataSource local sorting: the records are sorted among their siblings, on the
// levels treeDS.sorting names, and sortData, which sorts the records it is given.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, datedEmployees, employeeFields, employees, employeesDataSource, ids } from './tree.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.TreeHierarchicalDataSource local sorting of levels 1 to 5', () => {
    it('sorts the children of each record and leaves the root records in their order', () => {
        const dataSource = bound(employeesDataSource({
            dataSource: datedEmployees(),
            schema: { fields: employeeFields({ dates: true }) },
            sorting: { type: 'local' },
            treeDS: { sorting: { fromLevel: 1, toLevel: 5 } },
        }));
        expect(ids(dataSource.dataView()[0].childData)).toEqual([4, 5, 6, 7]);

        dataSource.sort([{ fieldName: 'Date' }], 'desc');

        expect(ids(dataSource.dataView())).toEqual([0, 1, 2, 3]);
        expect(ids(dataSource.dataView()[0].childData)).toEqual([7, 6, 5, 4]);
        expect(ids(dataSource.flatDataView())).toEqual([0, 7, 6, 5, 4, 10, 9, 8, 1, 2, 13, 12, 11, 3, 15, 18, 20, 19, 17, 16, 14]);
    });
});

describe('$.ig.TreeHierarchicalDataSource sortData', () => {
    it('sorts the records it is given by a field and returns them', () => {
        const data = employees();

        const sorted = bound(employeesDataSource()).sortData(data, [{ fieldName: 'employeeID' }], 'desc');

        expect(sorted).toBe(data);
        expect(ids(sorted)).toEqual(employees().map((record) => record.employeeID).reverse());
    });

    it('sorts by the next field the records that have the same value in a field', () => {
        const dataSource = bound(employeesDataSource());
        const records = [
            { employeeID: 0, firstName: 'Anne', PID: 4 },
            { employeeID: 1, firstName: 'Anne', PID: 0 },
            { employeeID: 2, firstName: 'Bob', PID: 1 },
            { employeeID: 3, firstName: 'Anne', PID: 7 },
        ];

        expect(ids(dataSource.sortData(records, [{ fieldName: 'firstName' }, { fieldName: 'PID' }], 'desc'))).toEqual([2, 3, 0, 1]);
        // The employees' first names are all different: Wang (13) … Andrew (0).
        const byFirstName = employees().sort((x, y) => (x.firstName < y.firstName ? 1 : -1));
        expect(ids(dataSource.sortData(employees(), [{ fieldName: 'firstName' }, { fieldName: 'PID' }], 'desc'))).toEqual(ids(byFirstName));
    });

    it('compares the values the sorting.customConvertFunc returns', () => {
        const dataSource = bound(employeesDataSource({ sorting: { customConvertFunc: (value) => Math.round(value) } }));
        const records = [
            { employeeID: 0, NumValue: 1.1 },
            { employeeID: 1, NumValue: 1.5 },
            { employeeID: 2, NumValue: 1.7 },
            { employeeID: 3, NumValue: 1.4 },
        ];

        // 1, 2, 2 and 1 after rounding; records with the same value keep their order.
        expect(ids(dataSource.sortData(records, [{ fieldName: 'NumValue' }], 'desc'))).toEqual([1, 2, 0, 3]);
    });

    it('puts null and undefined values first in ascending order', () => {
        const records = [
            { employeeID: 0, NumValue: 1 },
            { employeeID: 1, NumValue: undefined },
            { employeeID: 2, NumValue: 2 },
            { employeeID: 3, NumValue: null },
        ];

        expect(ids(bound(employeesDataSource()).sortData(records, [{ fieldName: 'NumValue' }], 'asc'))).toEqual([1, 3, 0, 2]);
    });
});
