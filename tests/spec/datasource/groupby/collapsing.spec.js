// Collapsing and expanding the groups of $.ig.DataSource with toggleGroupByRecord: a collapsed group
// keeps its group record in the view and hides what it holds; groupByData() keeps everything.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { groupedBy, groupId, layout, productsDataSource } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource group-by: collapsing groups', () => {
    it('hides the records of a group that toggleGroupByRecord collapses from the group-by view, and shows them again when it expands it', () => {
        const dataSource = productsDataSource().dataBind();
        // Every product has the Price 1: one group of the four.
        dataSource.sort(groupedBy(['Price']));
        expect(layout(dataSource.groupByDataView())).toEqual(['Price: 1', 0, 1, 2, 3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2, 3]);
        const group = dataSource.groupByDataView()[0];
        expect(dataSource.isGroupByRecordCollapsed(group.id)).toBe(false);

        dataSource.toggleGroupByRecord(group.id, true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Price: 1']);
        expect(layout(dataSource.visibleGroupByData())).toEqual(['Price: 1']);
        expect(layout(dataSource.groupByData())).toEqual(['Price: 1', 0, 1, 2, 3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2, 3]);
        expect(dataSource.groupByDataView()[0]).toBe(group);
        expect(group.collapsed).toBe(true);
        expect(dataSource.isGroupByRecordCollapsed(group.id)).toBe(true);
        expect(dataSource.isGroupByRecordCollapsed(group)).toBe(true);

        dataSource.toggleGroupByRecord(group.id, false);

        expect(layout(dataSource.groupByDataView())).toEqual(['Price: 1', 0, 1, 2, 3]);
        expect(layout(dataSource.visibleGroupByData())).toEqual(['Price: 1', 0, 1, 2, 3]);
        expect(group.collapsed).toBe(false);
        expect(dataSource.isGroupByRecordCollapsed(group.id)).toBe(false);
    });

    it('calls recordToggledCallback with the id and the state toggleGroupByRecord is given', () => {
        // The old page toggled with local paging and a filter, as here.
        const recordToggledCallback = vi.fn();
        const dataSource = productsDataSource({
            paging: { enabled: true, type: 'local', pageSize: 5 },
            sorting: { type: 'local', enabled: true },
            grouped: groupedBy(['Id']),
            filtering: { type: 'local', defaultFields: [{ fieldName: 'Id', cond: 'greaterThan', expr: 0 }] },
            groupby: { recordToggledCallback },
        }).dataBind();
        const id = groupId(dataSource, 'Id', 3);

        dataSource.toggleGroupByRecord(id, true);
        dataSource.toggleGroupByRecord(id, false);

        expect(recordToggledCallback.mock.calls).toEqual([[id, true], [id, false]]);
    });
});
