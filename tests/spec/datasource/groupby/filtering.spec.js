// $.ig.DataSource group-by with local filtering: the data source groups the records the filter
// leaves, when it is bound with a filter and each time it filters again.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { boundGrouped, groupedBy, kinds, layout, productsDataSource, summarizedProducts, summaryValues } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const ID_ABOVE_0 = [{ fieldName: 'Id', cond: 'greaterThan', expr: 0 }];

describe('$.ig.DataSource group-by with local filtering', () => {
    it('groups the records the filter leaves when it is bound with a filter', () => {
        const dataSource = productsDataSource({
            sorting: { type: 'local', enabled: true },
            grouped: groupedBy(['Price']),
            filtering: { type: 'local', defaultFields: ID_ABOVE_0 },
        });

        dataSource.dataBind();

        // Every product has the Price 1: one group, of the products 1 to 3.
        expect(layout(dataSource.groupByDataView())).toEqual(['Price: 1', 1, 2, 3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([1, 2, 3]);
    });

    it('calls dataGeneratedCallback each time it groups the data: when it is bound, and when it filters', () => {
        // The old page called it with local paging, as here.
        const dataGeneratedCallback = vi.fn();
        const dataSource = productsDataSource({
            paging: { enabled: true, type: 'local', pageSize: 5 },
            sorting: { type: 'local', enabled: true },
            grouped: groupedBy(['Id']),
            filtering: { type: 'local', defaultFields: ID_ABOVE_0 },
            groupby: { dataGeneratedCallback },
        });

        dataSource.dataBind();

        expect(dataGeneratedCallback).toHaveBeenCalled();
        expect(layout(dataSource.groupByData())).toEqual(['Id: 1', 1, 'Id: 2', 2, 'Id: 3', 3]);
        dataGeneratedCallback.mockClear();

        // The new filter replaces the default one, and every product passes it.
        dataSource.filter([{ fieldName: 'Id', cond: 'lessThan', expr: 5 }]);

        expect(dataGeneratedCallback).toHaveBeenCalled();
        expect(layout(dataSource.groupByData())).toEqual(['Id: 0', 0, 'Id: 1', 1, 'Id: 2', 2, 'Id: 3', 3]);
    });

    it('summarizes the records the filter leaves in each group', () => {
        const dataSource = summarizedProducts({ autoCommit: true, sorting: boundGrouped(groupedBy(['Promotion'])) }).dataBind();
        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 'summary: true']);

        dataSource.filter([{ fieldName: 'Id', expr: 2, cond: 'greaterThan' }], 'AND', true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 4, 'summary: false', 'Promotion: true', 3, 'summary: true']);
        expect(kinds(dataSource.groupByDataView()).records).toHaveLength(2);
        // allSummaries() of one product in each group (the Date of the product n is n milliseconds
        // after the epoch).
        expect(summaryValues(dataSource.groupByDataView())).toEqual([
            { Price: [1, 1, 1, 1, 1], ProductName: [1], Promotion: [1], Date: [1, 4, 4] },
            { Price: [1, 1, 1, 1, 1], ProductName: [1], Promotion: [1], Date: [1, 3, 3] },
        ]);
    });
});
