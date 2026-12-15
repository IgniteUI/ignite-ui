// $.ig.DataSource group-by with local paging. By default (groupby.pagingMode "allRecords") a page
// holds pageSize records of the visible group-by data, group and summary records included; with
// "dataRecordsOnly" it holds pageSize data records, with the group records of the groups they are in.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { boundGrouped, groupedBy, groupId, kinds, layout, products, productsDataSource, summarizedProducts } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** productsDataSource() grouped by `fields` when bound, with local paging of `pageSize` and `options`. */
function pagedGroups(fields, pageSize, options = {}) {
    return productsDataSource({
        paging: { enabled: true, type: 'local', pageSize },
        sorting: { type: 'local', enabled: true },
        grouped: groupedBy(fields),
        ...options,
    });
}

describe('$.ig.DataSource group-by with local paging of all records (the default pagingMode)', () => {
    it('pages the group records with the data records of the filtered data', () => {
        const dataSource = pagedGroups(['Id'], 5, {
            filtering: { type: 'local', defaultFields: [{ fieldName: 'Id', cond: 'greaterThan', expr: 0 }] },
        });

        dataSource.dataBind();

        // The products 1 to 3 pass the filter: three groups of one, six records on two pages.
        expect(layout(dataSource.groupByData())).toEqual(['Id: 1', 1, 'Id: 2', 2, 'Id: 3', 3]);
        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 1', 1, 'Id: 2', 2, 'Id: 3']);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([1, 2]);
        expect(dataSource.pageCount()).toBe(2);

        dataSource.pageIndex(1);

        expect(layout(dataSource.groupByDataView())).toEqual([3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([3]);
    });

    it('pages the summary records too, and keeps the collapsed groups when the grouping changes', () => {
        // 20 products, grouped by the Promotion (the even Ids, then the odd ones) and by the name, as
        // text: "product name 0", "product name 10", …, "product name 18", "product name 2", ….
        const dataSource = summarizedProducts({
            dataSource: products(20),
            paging: { enabled: true, type: 'local', pageSize: 5 },
            sorting: boundGrouped(groupedBy(['Promotion', 'ProductName'])),
        });

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual([
            'Promotion: false', 'ProductName: product name 0', 0, 'summary: product name 0', 'ProductName: product name 10',
        ]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0]);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', false), true);
        dataSource.toggleGroupByRecord(groupId(dataSource, 'ProductName', 'product name 1'), true);

        expect(layout(dataSource.groupByDataView())).toEqual([
            'Promotion: false', 'Promotion: true', 'ProductName: product name 1', 'ProductName: product name 11', 11,
        ]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([11]);

        dataSource.pageIndex(1);

        // The page starts with the summary of the group the previous page ended in.
        expect(layout(dataSource.groupByDataView())).toEqual([
            'summary: product name 11', 'ProductName: product name 13', 13, 'summary: product name 13', 'ProductName: product name 15',
        ]);
        expect(kinds(dataSource.groupByDataView()).summaries[0].id).toBe(groupId(dataSource, 'ProductName', 'product name 11'));
        expect(ids(dataSource.dataView(), 'Id')).toEqual([13]);

        dataSource.pageSize(10);

        // The second page of ten.
        expect(layout(dataSource.groupByDataView())).toEqual([
            15, 'summary: product name 15',
            'ProductName: product name 17', 17, 'summary: product name 17',
            'ProductName: product name 19', 19, 'summary: product name 19',
            'ProductName: product name 3', 3,
        ]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([15, 17, 19, 3]);

        dataSource.sort(groupedBy(['Promotion']), 'asc');
        dataSource.pageIndex(0);

        // The group of the even Ids stays collapsed. The sort keeps the order of records with the
        // same Promotion, so the odd Ids stay in the order of their names.
        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 'Promotion: true', 1, 11, 13, 15, 17, 19, 3, 5]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([1, 11, 13, 15, 17, 19, 3, 5]);
    });
});

describe('$.ig.DataSource group-by with local paging of the data records only (pagingMode dataRecordsOnly)', () => {
    const recordsPaged = (fields, pageSize) => pagedGroups(fields, pageSize, { groupby: { pagingMode: 'dataRecordsOnly' } });

    it('puts pageSize data records on a page, with the group records of their groups', () => {
        const dataSource = recordsPaged(['Id'], 5);

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 0', 0, 'Id: 1', 1, 'Id: 2', 2, 'Id: 3', 3]);

        dataSource.settings.paging.pageSize = 3;
        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 0', 0, 'Id: 1', 1, 'Id: 2', 2]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2]);
    });

    it('counts the records of a collapsed group on its page, but shows only its group record', () => {
        const dataSource = recordsPaged(['Id'], 3).dataBind();

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Id', 0), true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 0', 'Id: 1', 1, 'Id: 2', 2]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2]);

        dataSource.pageIndex(1);

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 3', 3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([3]);
    });

    it('starts a page with the group records of each level above its first record, or with the collapsed one', () => {
        // Grouped by the Promotion, the Id and the Price: the even Ids 0 and 2, then the odd 1 and 3.
        const dataSource = recordsPaged(['Promotion', 'Id', 'Price'], 3).dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual([
            'Promotion: false', 'Id: 0', 'Price: 1', 0, 'Id: 2', 'Price: 1', 2,
            'Promotion: true', 'Id: 1', 'Price: 1', 1,
        ]);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', true), true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 'Id: 0', 'Price: 1', 0, 'Id: 2', 'Price: 1', 2, 'Promotion: true']);

        dataSource.pageIndex(1);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: true']);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([3]);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', true), false);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: true', 'Id: 3', 'Price: 1', 3]);
    });
});
