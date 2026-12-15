// $.ig.DataSource local paging: the page size and the number of pages, and moving between pages with
// the API. The data source is bound to the products table of the old page (data.js), eleven records.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { productTable, productTableFields } from '../data.js';
import { values } from '../datasource.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The names (col3) of the eleven products of the products table, in the table's order. */
const NAMES = ['Laptop', 'Hamburger', 'mobile phone', 'Beer', 'trainers', 'coffee cup', 'BMW 323 CI', 'mouse', 'keyboard', 'fish', 'Laptop'];

/** An HtmlTableDataSource bound to the four-column products table, with local paging by `pageSize`. */
function pagedProducts(pageSize) {
    return new $.ig.HtmlTableDataSource({
        schema: { fields: productTableFields().slice(0, 4) },
        paging: { enabled: true, type: 'local', pageSize },
        dataSource: productTable({ columns: 4 }),
    }).dataBind();
}

const names = (dataSource) => values(dataSource, 'col3');

describe('$.ig.DataSource local paging: page size', () => {
    it('shows the first page of pageSize records and keeps all records in data()', () => {
        const dataSource = pagedProducts(3);

        expect(names(dataSource)).toEqual(NAMES.slice(0, 3));
        expect(dataSource.data().map((record) => record.col3)).toEqual(NAMES);
        expect(dataSource.pageCount()).toBe(4);
        expect(dataSource.pageIndex()).toBe(0);
    });

    it('pages again by the size pageSize sets', () => {
        const dataSource = pagedProducts(3);

        dataSource.pageSize(4);

        expect(dataSource.pageSize()).toBe(4);
        expect(names(dataSource)).toEqual(NAMES.slice(0, 4));
        expect(dataSource.data()).toHaveLength(11);
        expect(dataSource.pageCount()).toBe(3);
        expect(dataSource.pageIndex()).toBe(0);
    });

    it('returns the records of any page from recordsForPage, the last one with what is left, without moving there', () => {
        const dataSource = pagedProducts(4);

        expect(dataSource.recordsForPage(2).map((record) => record.col3)).toEqual(['keyboard', 'fish', 'Laptop']);
        expect(dataSource.pageIndex()).toBe(0);
        expect(names(dataSource)).toEqual(NAMES.slice(0, 4));
    });
});

describe('$.ig.DataSource local paging: moving between pages', () => {
    it('shows the next page on nextPage', () => {
        const dataSource = pagedProducts(4);

        dataSource.nextPage();

        expect(dataSource.pageIndex()).toBe(1);
        expect(names(dataSource)).toEqual(['trainers', 'coffee cup', 'BMW 323 CI', 'mouse']);
    });

    it('shows the page pageIndex sets, and the previous one on prevPage', () => {
        const dataSource = pagedProducts(4);

        dataSource.pageIndex(1);
        expect(dataSource.pageIndex()).toBe(1);
        expect(names(dataSource)).toEqual(NAMES.slice(4, 8));

        dataSource.prevPage();
        expect(dataSource.pageIndex()).toBe(0);
        expect(names(dataSource)).toEqual(NAMES.slice(0, 4));
    });

    it('stays on the first page on prevPage there', () => {
        const dataSource = pagedProducts(4);

        dataSource.prevPage();

        expect(dataSource.pageIndex()).toBe(0);
        expect(names(dataSource)).toEqual(NAMES.slice(0, 4));
    });

    it('shows what is left on the last page, and stays there on nextPage', () => {
        const dataSource = pagedProducts(4);
        dataSource.pageIndex(2);
        expect(names(dataSource)).toEqual(['keyboard', 'fish', 'Laptop']);

        dataSource.nextPage();

        expect(dataSource.pageIndex()).toBe(2);
        expect(names(dataSource)).toEqual(['keyboard', 'fish', 'Laptop']);
    });
});
