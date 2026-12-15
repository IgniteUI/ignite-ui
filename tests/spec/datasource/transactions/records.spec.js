// $.ig.DataSource records changed by transactions committed at once (the autoCommit argument of
// addRow, insertRow, updateRow, setCellValue and deleteRow), records removed directly by key or
// index, and the copies getDetachedRecord makes of records with their changes.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { ids, logs, newProduct, product, productFields, products, productsDataSource } from './products.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A data source of the products with a schema that types their fields, as on the old page. */
const typedDataSource = (options = {}) => productsDataSource({ schema: { fields: productFields() }, ...options });

describe('$.ig.DataSource changes committed at once', () => {
    it('adds a record at the end with addRow', () => {
        const dataSource = typedDataSource();

        dataSource.addRow(5, newProduct(), true);

        expect(dataSource.data()).toEqual([...products(), newProduct()]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'newrow', rowId: 5, row: newProduct() }] });
    });

    it('inserts a record at an index with insertRow', () => {
        const dataSource = typedDataSource();

        dataSource.insertRow(5, newProduct(), 2, true);

        expect(ids(dataSource.data())).toEqual([1, 2, 5, 3, 4]);
        expect(dataSource.data()[2]).toEqual(newProduct());
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'insertrow', rowId: 5, rowIndex: 2, row: newProduct() }] });
    });

    it('updates the values of a record with updateRow', () => {
        const dataSource = typedDataSource();

        dataSource.updateRow(2, { Name: 'changed' }, true);

        expect(dataSource.data()).toEqual([product(1), { ...product(2), Name: 'changed' }, product(3), product(4)]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'row', rowId: 2, row: { Name: 'changed' } }] });
    });

    it('changes a value of a record with setCellValue', () => {
        const dataSource = typedDataSource();

        dataSource.setCellValue(2, 'Name', 'changed', true);

        expect(dataSource.data()).toEqual([product(1), { ...product(2), Name: 'changed' }, product(3), product(4)]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }] });
    });

    it('removes a record with deleteRow', () => {
        const dataSource = typedDataSource();

        dataSource.deleteRow(2, true);

        expect(ids(dataSource.data())).toEqual([1, 3, 4]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'deleterow', rowId: 2 }] });
    });

    // Issue #853 (IgniteUI/ignite-ui): without a schema the records are not transformed, so the
    // data source holds the objects it was given.
    it('holds the objects of an array without a schema, and the object given to addRow', () => {
        const first = { a: 1, b: 2 };
        const added = { a: 2, b: 3 };
        const dataSource = new $.ig.DataSource({ type: 'json', dataSource: [first] }).dataBind();

        dataSource.addRow(1, added, true);

        expect(dataSource.data()).toHaveLength(2);
        expect(dataSource.data()[0]).toBe(first);
        expect(dataSource.data()[1]).toBe(added);
    });

    // Bug 223515: after a local filter was cleared, with local paging, the filtered data was the data
    // itself, and a new record was added to it twice.
    it('adds a record once after a local filter is cleared with local paging', () => {
        const dataSource = typedDataSource({ paging: { enabled: true, type: 'local' }, filtering: { type: 'local' } });
        dataSource.filter([{ fieldName: 'Name', expr: 'ZZ', cond: 'contains' }], 'and');
        expect(dataSource.dataView()).toEqual([]);
        dataSource.clearLocalFilter();
        expect(ids(dataSource.dataView())).toEqual([1, 2, 3, 4]);

        dataSource.addRow(5, newProduct(), true);

        expect(ids(dataSource.data())).toEqual([1, 2, 3, 4, 5]);
        expect(ids(dataSource.dataView())).toEqual([1, 2, 3, 4, 5]);
    });
});

describe('$.ig.DataSource records removed by key or index', () => {
    /** A typed data source of the products, filtered locally to the ProductIDs greater than 1. */
    function filteredDataSource() {
        const dataSource = typedDataSource({ filtering: { type: 'local' } });
        dataSource.filter([{ fieldName: 'ProductID', expr: 1, cond: 'greaterThan' }]);
        expect(ids(dataSource.dataView())).toEqual([2, 3, 4]);
        return dataSource;
    }

    it('removes the record with a key from the data and from the filtered data', () => {
        const dataSource = filteredDataSource();

        dataSource.removeRecordByKey(4);

        expect(ids(dataSource.data())).toEqual([1, 2, 3]);
        expect(ids(dataSource.filteredData())).toEqual([2, 3]);
        expect(ids(dataSource.dataView())).toEqual([2, 3]);
    });

    it.each([
        ['a record the filter shows', 1, [1, 3, 4], [3, 4]],
        ['a record the filter hides', 0, [2, 3, 4], [2, 3, 4]],
    ])('removes the record at an index of the data from the data and from the filtered data: %s', (_, index, data, filtered) => {
        const dataSource = filteredDataSource();

        dataSource.removeRecordByIndex(index);

        expect(ids(dataSource.data())).toEqual(data);
        expect(ids(dataSource.filteredData())).toEqual(filtered);
        expect(ids(dataSource.dataView())).toEqual(filtered);
    });
});

describe('$.ig.DataSource getDetachedRecord', () => {
    it.each([
        ['a cell', (dataSource) => dataSource.setCellValue(3, 'Name', 'changed')],
        ['a row', (dataSource) => dataSource.updateRow(3, { Name: 'changed' })],
    ])('returns a copy of the record with the change of a pending transaction of %s', (_, change) => {
        const dataSource = typedDataSource();

        const detached = dataSource.getDetachedRecord(change(dataSource));

        expect(detached).toEqual({ ...product(3), Name: 'changed' });
        expect(dataSource.findRecordByKey(3)).toEqual(product(3));
    });

    it('returns a copy of a record that a committed transaction inserted', () => {
        const dataSource = typedDataSource();
        const transaction = dataSource.insertRow(5, newProduct(), 2, true);

        const detached = dataSource.getDetachedRecord(transaction);

        expect(detached).toEqual(newProduct());
        expect(detached).not.toBe(dataSource.findRecordByKey(5));
    });
});
