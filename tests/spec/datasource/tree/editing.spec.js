// $.ig.TreeHierarchicalDataSource changing its records: removing a record with the records under it,
// inserting records at the root and under a record, in flat and in nested data, the rowInserted
// option, and updating a record of a filtered view.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, employees, employeesDataSource, ids, productsDataSource } from './tree.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.TreeHierarchicalDataSource removing records', () => {
    // Bug 220126: the children of a removed record stayed in the flat records the tree was made of.
    it('removeRecordByKey removes the record and the records under it, also from the flat records given', () => {
        const dataSource = bound(employeesDataSource());
        const flat = employees();

        dataSource.removeRecordByKey(20, flat);

        expect(dataSource.findRecordByKey(20)).toBeNull();
        expect(dataSource.findRecordByKey(21)).toBeNull();
        expect(ids(dataSource.findRecordByKey(18).childData)).toEqual([19]);
        expect(ids(flat)).toEqual(employees().map((record) => record.employeeID).filter((id) => id !== 20 && id !== 21));
    });

    it('deleteRow removes the record and the records under it, and the depth of the tree with them', () => {
        const dataSource = bound(productsDataSource());

        dataSource.deleteRow(15, true);

        expect(dataSource.findRecordByKey(15)).toBeNull();
        expect(dataSource.findRecordByKey(16)).toBeNull();
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 17, 19, 20]);
        expect(dataSource.getDataBoundDepth()).toBe(1);
    });
});

describe('$.ig.TreeHierarchicalDataSource inserting records', () => {
    it('inserts a record at the root and a record under it', () => {
        const dataSource = bound(employeesDataSource());

        dataSource.insertRow(100, { employeeID: 100, PID: -1, firstName: 'Test', lastName: 'Test' }, 0, true);
        dataSource.insertRow(101, { employeeID: 101, PID: 100, firstName: 'Test', lastName: 'Test' }, 0, true, 100);

        expect(ids(dataSource.dataView())).toEqual([100, 0, 1, 2, 3]);
        expect(ids(dataSource.dataView()[0].childData)).toEqual([101]);
        expect(ids(dataSource.flatDataView()).slice(0, 3)).toEqual([100, 101, 0]);
        expect(dataSource.findRecordByKey(101).dataLevel).toBe(1);
    });

    // A record of flat data with one child already. The new record's own PID (-1) does not count: it
    // goes under the record whose key insertRow is given, and the copy added to the flat records gets
    // that key. The data source keeps the flat records (to add to them) with localSchemaTransform,
    // the default, which the old test set.
    it('inserts a record before the child of a record of flat data, and adds it to the flat records with the key of its parent', () => {
        const flat = [
            { employeeID: 0, PID: -1, firstName: 'Andrew', lastName: 'Fuller', reportsTo: '-' },
            { employeeID: 1, PID: 0, firstName: 'Jonathan', lastName: 'Smith', reportsTo: '0' },
        ];
        const dataSource = bound(employeesDataSource({ dataSource: flat, localSchemaTransform: true }));

        dataSource.insertRow(10000, { employeeID: 10000, PID: -1, firstName: 'Nancy', lastName: 'Davolio', reportsTo: '-' }, 0, true, 0);

        expect(ids(dataSource.data()[0].childData)).toEqual([10000, 1]);
        expect(flat.map(({ employeeID, PID }) => [employeeID, PID])).toEqual([[0, -1], [1, 0], [10000, 0]]);

        dataSource.dataBind();

        expect(ids(dataSource.data())).toEqual([0]);
        expect(ids(dataSource.data()[0].childData)).toContain(10000);
    });

    it('inserts a record under a record of nested data and under the new record, and keeps them when bound again', () => {
        const dataSource = bound(productsDataSource());

        dataSource.insertRow(10000, { ID: 10000, Name: 'Fruit', Price: '-' }, -1, true, 0);

        expect(ids(dataSource.dataView()[0].Products, 'ID')).toEqual([15, 10000]);
        expect(ids(dataSource.data()[0].Products, 'ID')).toEqual([15, 10000]);

        dataSource.insertRow(10001, { ID: 10001, Name: 'Apple', Price: '1' }, -1, true, 10000);

        expect(ids(dataSource.data(), 'ID')).toEqual([0, 17, 19]);
        expect(ids(dataSource.findRecordByKey(10000).Products, 'ID')).toEqual([10001]);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 15, 16, 10000, 10001, 17, 19, 20]);

        dataSource.dataBind();

        expect(ids(dataSource.data()[0].Products, 'ID')).toEqual([15, 10000]);
        expect(ids(dataSource.data()[0].Products[1].Products, 'ID')).toEqual([10001]);
    });

    describe('rowInserted', () => {
        it('is called after a record is inserted under another, with the change and the data source', () => {
            const rowInserted = vi.fn();
            const dataSource = bound(employeesDataSource({ rowInserted }));
            const row = { employeeID: 1001, PID: 0, firstName: 'Test' };

            dataSource.insertRow(1001, row, 2, false, 0);

            expect(rowInserted).toHaveBeenCalledTimes(1);
            expect(rowInserted).toHaveBeenCalledWith({ rowId: 1001, row, parentRowId: 0, rowIndex: 2 }, dataSource);
        });

        it('is called on the callee option when one is set', () => {
            const rowInserted = vi.fn();
            const callee = {};
            const dataSource = bound(employeesDataSource({ rowInserted, callee }));

            dataSource.insertRow(1001, { employeeID: 1001, PID: 0, firstName: 'Test' }, 2, false, 0);

            expect(rowInserted).toHaveBeenCalledTimes(1);
            expect(rowInserted.mock.contexts[0]).toBe(callee);
            expect(rowInserted.mock.calls[0][0]).toMatchObject({ rowId: 1001, parentRowId: 0, rowIndex: 2 });
        });
    });
});

describe('$.ig.TreeHierarchicalDataSource updating records', () => {
    // Bug 202987: the records of a filtered view are copies, and an update did not reach them.
    it('shows a value set in a record of the filtered view', () => {
        const dataSource = bound(employeesDataSource({ filtering: { type: 'local' } }));
        dataSource.filter([{ fieldName: 'employeeID', expr: 0, cond: 'equals' }]);

        dataSource.setCellValue(0, 'firstName', 'Andy', true);

        expect(dataSource.dataView()[0].firstName).toBe('Andy');
        expect(dataSource.flatDataView()[0].firstName).toBe('Andy');
        expect(dataSource.findRecordByKey(0).firstName).toBe('Andy');
    });
});
