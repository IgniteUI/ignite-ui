// $.ig.DataSource group-by with updating: what the group-by data holds after rows are added, deleted
// and updated, and the summaries after the data source is bound again.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { boundGrouped, groupedBy, layout, product, productsDataSource, summarizedProducts, summaryValues } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource group-by with updating', () => {
    it('adds a committed new record at the end of the group-by view, and groups again when a record is deleted', () => {
        const dataSource = productsDataSource({
            primaryKey: 'Id',
            sorting: { type: 'local', enabled: true },
            grouped: groupedBy(['Date']),
        }).dataBind();

        dataSource.addRow(100, product(100));
        dataSource.commit();

        expect(layout(dataSource.groupByDataView())).toEqual(['Date: 0', 0, 'Date: 1', 1, 'Date: 2', 2, 'Date: 3', 3, 100]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2, 3, 100]);

        dataSource.deleteRow(0);
        dataSource.commit();

        expect(layout(dataSource.groupByDataView())).toEqual(['Date: 1', 1, 'Date: 2', 2, 'Date: 3', 3, 'Date: 100', 100]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([1, 2, 3, 100]);

        dataSource.updateRow(100, { Id: 100, ProductName: 'product name 1' });
        dataSource.commit();

        expect(layout(dataSource.groupByDataView())).toEqual(['Date: 1', 1, 'Date: 2', 2, 'Date: 3', 3, 'Date: 100', 100]);
        expect(dataSource.groupByDataView()[7].ProductName).toBe('product name 1');
        expect(ids(dataSource.dataView(), 'Id')).toEqual([1, 2, 3, 100]);
    });

    it('summarizes the updated, added and deleted records when it is bound again', () => {
        // The old page gave these records no primary key: their ids were indexes, see the pull request.
        const dataSource = summarizedProducts({
            primaryKey: 'Id',
            autoCommit: true,
            sorting: boundGrouped(groupedBy(['Promotion'])),
        }).dataBind();
        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 'summary: true']);

        dataSource.setCellValue(0, 'Price', 100, true);
        dataSource.updateRow(1, { Price: 200, Date: new Date(200) }, true);
        dataSource.dataBind();

        // allSummaries(): the count, the lowest, the highest, the sum and the average of the Price, the
        // count of the name and of the Promotion, and the count, the earliest and the latest Date.
        // Product 0 now costs 100, product 1 costs 200 and has the Date 200.
        expect(summaryValues(dataSource.groupByDataView())).toEqual([
            { Price: [3, 1, 100, 102, 34], ProductName: [3], Promotion: [3], Date: [3, 0, 4] },
            { Price: [2, 1, 200, 201, 100.5], ProductName: [2], Promotion: [2], Date: [2, 3, 200] },
        ]);

        dataSource.addRow(100, {
            Id: 100, ProductName: 'product name 100', ProductDescription: 'description 1', Price: 102, Promotion: true, Date: new Date(100),
        }, true);
        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 100, 'summary: true']);
        expect(summaryValues(dataSource.groupByDataView())[1]).toEqual({ Price: [3, 1, 200, 303, 101], ProductName: [3], Promotion: [3], Date: [3, 3, 200] });

        dataSource.deleteRow(1, true);
        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 3, 100, 'summary: true']);
        expect(summaryValues(dataSource.groupByDataView())[1]).toEqual({ Price: [2, 1, 102, 103, 51.5], ProductName: [2], Promotion: [2], Date: [2, 3, 100] });
    });
});
