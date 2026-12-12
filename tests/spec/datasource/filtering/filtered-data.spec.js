// What $.ig.DataSource reports after local filtering: the data before and after the filter and the
// paging, and the counts of records and pages.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { products, productsDataSource } from './filtering.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const ids = (records) => records.map((record) => record.ID);

describe('$.ig.DataSource after local filtering', () => {
    it('gives the data before the filter, after it, and after it and the paging', () => {
        const dataSource = productsDataSource({ paging: { enabled: true, type: 'local', pageSize: 5 } });

        dataSource.filter([{ fieldName: 'ID', expr: 0, cond: 'greaterThan' }]);

        expect(ids(dataSource.transformedData('priortofilteringandpaging'))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
        expect(ids(dataSource.transformedData('afterfilteringbeforepaging'))).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
        expect(ids(dataSource.transformedData('afterfilteringandpaging'))).toEqual([1, 2, 3, 4, 5]);
        expect(ids(dataSource.transformedData(''))).toEqual([1, 2, 3, 4, 5]);
    });

    it('gives the records that match from filteredData: those of the view, and all pages of them with paging', () => {
        const dataSource = productsDataSource();
        dataSource.filter([{ fieldName: 'Name', expr: 'Milk', cond: 'equals' }]);
        expect(ids(dataSource.filteredData())).toEqual([1]);
        expect(dataSource.filteredData()).toEqual(dataSource.dataView());

        const paged = productsDataSource({ paging: { enabled: true, type: 'local', pageSize: 5 } });
        paged.filter([{ fieldName: 'ID', expr: 0, cond: 'greaterThan' }]);
        expect(ids(paged.filteredData())).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
        expect(ids(paged.dataView())).toEqual([1, 2, 3, 4, 5]);
    });

    it('counts only the records that match in totalLocalRecordsCount and pageCount', () => {
        // pageCount divides by the page size (5 by default) even when paging is not enabled.
        const dataSource = productsDataSource();
        expect([dataSource.totalLocalRecordsCount(), dataSource.pageCount()]).toEqual([9, 2]);

        dataSource.filter([{ fieldName: 'ReleaseDate', expr: new Date(products()[0].ReleaseDate), cond: 'notOn' }]);
        expect([dataSource.totalLocalRecordsCount(), dataSource.pageCount()]).toEqual([8, 2]);

        dataSource.filter([{ fieldName: 'ReleaseDate', expr: new Date(products()[0].ReleaseDate), cond: 'on' }]);
        expect([dataSource.totalLocalRecordsCount(), dataSource.pageCount()]).toEqual([1, 1]);
    });
});
