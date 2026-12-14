// $.ig.TreeHierarchicalDataSource local paging in the mode allLevels: the pages hold the records the
// tree shows, of every level, depth first. (The default mode, rootLevelOnly, is in
// ../paging/tree.spec.js.)
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, EMPLOYEES_SHOWN, employeesDataSource, ids } from './tree.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The employees with local paging of all levels, three records to a page, and `options`. */
const paged = (options = {}) => bound(employeesDataSource({
    paging: { enabled: true, type: 'local', pageSize: 3 },
    treeDS: { paging: { mode: 'allLevels' } },
    ...options,
}));

describe('$.ig.TreeHierarchicalDataSource local paging of all levels', () => {
    it('counts the records the tree shows, of every level, and pages them', () => {
        const dataSource = paged();

        expect(dataSource.totalLocalRecordsCount()).toBe(21);
        expect(dataSource.pageCount()).toBe(7);
        expect(ids(dataSource.flatDataView())).toEqual([0, 4, 8]);

        dataSource.toggleRow(0);

        // Andrew's seven reports are hidden.
        expect(dataSource.totalLocalRecordsCount()).toBe(14);
        expect(dataSource.pageCount()).toBe(5);
        expect(ids(dataSource.flatDataView())).toEqual([0, 1, 2]);
    });

    it('getVisibleFlatData() returns the records the tree shows, of every page', () => {
        expect(ids(paged().getVisibleFlatData())).toEqual(EMPLOYEES_SHOWN);
    });

    // Bug 229997: after a value was set, the flat view held every record instead of the page.
    it('stays on the page of a record that is updated, and shows the new value', () => {
        const dataSource = paged();
        dataSource.pageIndex(1);
        expect(ids(dataSource.flatDataView())).toEqual([9, 10, 5]);

        dataSource.setCellValue(9, 'firstName', 'Dani', true);

        expect(dataSource.pageIndex()).toBe(1);
        expect(ids(dataSource.flatDataView())).toEqual([9, 10, 5]);
        expect(dataSource.flatDataView()[0].firstName).toBe('Dani');
    });

    it('goes back to the first page when the records are filtered', () => {
        const dataSource = paged({ filtering: { type: 'local' } });
        dataSource.pageIndex(1);
        expect(dataSource.pageIndex()).toBe(1);

        dataSource.filter([{ fieldName: 'employeeID', expr: 2, cond: 'equals' }]);

        expect(dataSource.pageIndex()).toBe(0);
        expect(ids(dataSource.flatDataView())).toEqual([2]);
    });

    // Bug 186504: a record added while a filter was applied and local paging enabled was not shown.
    it('shows a record inserted under a record of the filtered view', () => {
        const dataSource = paged({ filtering: { type: 'local' }, paging: { enabled: true, type: 'local' } });
        dataSource.filter([{ fieldName: 'firstName', expr: 'Janet', cond: 'equals' }]);
        expect(ids(dataSource.flatDataView())).toEqual([0, 4]);

        dataSource.insertRow(3001, { employeeID: 3001, PID: 0, firstName: 'Paul', lastName: 'Newman' }, 2, true, 0);

        expect(ids(dataSource.flatDataView())).toEqual([0, 4, 3001]);
        expect(ids(dataSource.findRecordByKey(0).childData)).toEqual([4, 5, 3001, 6, 7]);
    });
});
