// $.ig.TreeHierarchicalDataSource local filtering: the records that match keep their ancestors in the
// view, marked apart from them; the counts of the matches; clearing the filter and the marks; and
// filtering only some levels (treeDS.filtering fromLevel and toLevel).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, datedEmployees, EMPLOYEES_SHOWN, employeeFields, employeesDataSource, ids } from './tree.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const LAURA = [{ fieldName: 'firstName', expr: 'Laura', cond: 'equals' }];

/** The employees with local filtering. */
const filterable = (options = {}) => bound(employeesDataSource({ filtering: { type: 'local' }, ...options }));

/** The IDs of the records of `records` that the filter marked as matches. */
const matches = (records) => ids(records.filter((record) => record.__matchFiltering === true));

describe('$.ig.TreeHierarchicalDataSource local filtering', () => {
    it('shows the records that match with their ancestors, and marks the ones that match', () => {
        const dataSource = filterable();

        dataSource.filter(LAURA);

        expect(ids(dataSource.flatDataView())).toEqual([0, 5]);
        expect(matches(dataSource.flatDataView())).toEqual([5]);
    });

    it('getFilteredRecordsCountFromDataView() counts the records of the flat view that match, not their ancestors', () => {
        const dataSource = filterable();

        dataSource.filter(LAURA);

        expect(dataSource.getFilteredRecordsCountFromDataView()).toBe(1);
    });

    it('getFilteredRecordsCount() counts the records that match while a filter is applied, and returns 0 without one', () => {
        const dataSource = filterable();
        expect(dataSource.getFilteredRecordsCount()).toBe(0);

        dataSource.filter([{ fieldName: 'firstName', expr: 'a', cond: 'startsWith' }]);

        // Andrew, Anne, Armand.
        expect(dataSource.getFilteredRecordsCount()).toBe(3);

        dataSource.clearLocalFilter();

        expect(dataSource.getFilteredRecordsCount()).toBe(0);
    });

    it('clearLocalFilter() shows every record again', () => {
        const dataSource = filterable();
        dataSource.filter(LAURA);

        dataSource.clearLocalFilter();

        expect(ids(dataSource.flatDataView())).toEqual(EMPLOYEES_SHOWN);
    });

    it('clearMatchFiltering() removes the marks of the records that match', () => {
        const dataSource = filterable();
        dataSource.filter(LAURA);
        expect(dataSource.flatDataView()[1].__matchFiltering).toBe(true);

        dataSource.clearMatchFiltering();

        expect(dataSource.flatDataView().filter((record) => '__matchFiltering' in record)).toEqual([]);
        expect(ids(dataSource.flatDataView())).toEqual([0, 5]);
    });
});

describe('$.ig.TreeHierarchicalDataSource local filtering of levels 1 to 5', () => {
    /** The dated employees, filtered locally from level 1 to 5: the root records are not filtered. */
    const levelFiltered = () => filterable({
        dataSource: datedEmployees(),
        schema: { fields: employeeFields({ dates: true }) },
        treeDS: { filtering: { fromLevel: 1, toLevel: 5 } },
    });

    it('keeps the ancestors of the records that match', () => {
        const dataSource = levelFiltered();

        // Only Jeremy Donaldson (21), under Bernard Jarvis, who is collapsed, has a later date.
        dataSource.filter([{ fieldName: 'Date', expr: new Date(2011, 0, 21), cond: 'after' }], 'AND', true);

        expect(ids(dataSource.flatDataView())).toEqual([3, 15, 18, 20, 21]);
        expect(matches(dataSource.flatDataView())).toEqual([21]);
    });

    it('shows a root record that matches only as the ancestor of a record that matches, and does not mark it', () => {
        const dataSource = levelFiltered();

        // Andrew (0) and Nancy (2) are root records, Janet (4) is one of Andrew's reports.
        dataSource.filter(['Andrew', 'Nancy', 'Janet'].map((expr) => ({ fieldName: 'firstName', expr, cond: 'equals' })), 'OR', true);

        expect(ids(dataSource.flatDataView())).toEqual([0, 4]);
        expect(matches(dataSource.flatDataView())).toEqual([4]);
    });

    it('does not mark a root record, which it does not filter, and marks its child that matches', () => {
        const dataSource = levelFiltered();

        dataSource.filter([{ fieldName: 'firstName', expr: 'Janet', cond: 'equals' }], 'OR', true, 'employeeID = 4');

        const filtered = dataSource.filteredData();
        expect(ids(filtered)).toEqual([0]);
        expect(filtered[0].__matchFiltering).toBeUndefined();
        expect(ids(filtered[0].childData)).toEqual([4]);
        expect(filtered[0].childData[0].__matchFiltering).toBe(true);
    });

    it('also applies the expressions on the values as text, the fourth argument', () => {
        const dataSource = levelFiltered();

        dataSource.filter([{ fieldName: 'firstName', expr: 'Janet', cond: 'equals' }], 'OR', true, 'employeeID = 5');

        expect(dataSource.filteredData()).toEqual([]);
    });
});
