// $.ig.DataSource changes and their transactions: commit and rollback, the transaction of a new record
// that is changed again, records that are arrays, new records of a data source with child layouts,
// and the methods that read or remove transactions and records.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { ids, productFields, productRows, products, productsDataSource } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource transactions', () => {
    it('commit() applies every pending change to the data and leaves none pending', () => {
        const dataSource = productsDataSource();
        dataSource.insertRow(5, { ID: 5, Name: 'Tea', Price: 1 }, 1, false);
        dataSource.updateRow(2, { Name: 'Soda' }, false);
        expect(dataSource.pendingTransactions()).toHaveLength(2);
        expect(ids(dataSource.data())).toEqual([0, 1, 2]);

        dataSource.commit();

        expect(dataSource.pendingTransactions()).toEqual([]);
        expect(ids(dataSource.data())).toEqual([0, 5, 1, 2]);
        expect(dataSource.findRecordByKey(2).Name).toBe('Soda');
    });

    it('with aggregateTransactions, keeps one transaction for a new record that is changed again', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });

        dataSource.addRow(123, { ID: 123, Name: 'New', Price: 2.5 }, false);
        dataSource.updateRow(123, { ID: 123, Name: 'New + Update', Price: 2.5 }, false);
        dataSource.setCellValue(123, 'Name', 'New + Update 2', false);

        expect(dataSource.pendingTransactions()).toHaveLength(1);
        expect(dataSource.pendingTransactions()[0]).toMatchObject({ type: 'newrow', rowId: 123, row: { ID: 123, Name: 'New + Update 2', Price: 2.5 } });
    });

    it('updates a record that is an array, by its index', () => {
        const dataSource = new $.ig.DataSource({
            localSchemaTransform: false,
            dataSource: [[1, 'Name1'], [2, 'Name2']],
            schema: { fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }] },
        }).dataBind();

        dataSource.updateRow(1, [2, 'Updated name'], false);
        dataSource.commit();

        expect(dataSource.dataView()).toEqual([[1, 'Name1'], [2, 'Updated name']]);
    });

    it('gives a new record empty collections for the child layouts of its schema', () => {
        const dataSource = new $.ig.DataSource({
            dataSource: [{ ID: 0, Name: 'Food', Category: { d: [{ ID: 0, Name: 'Food' }] }, Products: [{ ID: 0, Name: 'Bread' }] }],
            primaryKey: 'ID',
            schema: {
                fields: [{ name: 'ID' }, { name: 'Name' }],
                layouts: {
                    '/Products': { key: 'Products', fields: [{ name: 'ID' }, { name: 'Name' }] },
                    '/Category': { key: 'Category', responseDataKey: 'd', fields: [{ name: 'ID' }, { name: 'Name' }] },
                },
            },
        }).dataBind();

        dataSource.addRow(200, { ID: 200, Name: 'Food200' }, true);

        expect(dataSource.findRecordByKey(200)).toEqual({ ID: 200, Name: 'Food200', Products: [], Category: { d: [] } });
    });

    it('rollback(rowId) discards the transactions of that record', () => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(1, 'Name', 'Tea', false);
        const transaction = dataSource.addRow(999, { ID: 999, Name: 'Bread', Price: 2.5 }, false);

        dataSource.rollback(transaction.rowId);

        expect(dataSource.pendingTransactions().map((t) => t.rowId)).toEqual([1]);
        expect(dataSource.allTransactions().map((t) => t.rowId)).toEqual([1]);
        expect(ids(dataSource.data())).toEqual([0, 1, 2]);
    });

    it('_removeTransactionsByRecordId(rowId) removes the pending transaction of that record', () => {
        const dataSource = productsDataSource();
        dataSource.addRow(998, { ID: 998, Name: 'Bread', Price: 2.5 }, false);
        dataSource.addRow(999, { ID: 999, Name: 'Bread', Price: 2.5 }, false);

        dataSource._removeTransactionsByRecordId(999);

        expect(dataSource.pendingTransactions().map((t) => t.rowId)).toEqual([998]);

        dataSource._removeTransactionsByRecordId(998);

        expect(dataSource.pendingTransactions()).toEqual([]);
    });

    it('transactionsAsString() returns the transactions as JSON', () => {
        const dataSource = productsDataSource();
        const transaction = dataSource.addRow(999, { ID: 999, Name: 'Bread', Price: 2.5 }, false);

        expect(dataSource.transactionsAsString())
            .toBe(`[{"type":"newrow","tid":"${transaction.tid}","row":{"ID":999,"Name":"Bread","Price":2.5},"rowId":999}]`);
    });

    describe('removeRecordByIndex', () => {
        it('removes the record at the index from the data and the view, and from the array given', () => {
            const dataSource = productsDataSource();
            const original = products();

            dataSource.removeRecordByIndex(1, original);

            expect(ids(dataSource.data())).toEqual([0, 2]);
            expect(ids(dataSource.dataView())).toEqual([0, 2]);
            expect(ids(original)).toEqual([0, 2]);
        });

        it('removes the record from a paged view too', () => {
            const dataSource = productsDataSource({ paging: { type: 'local', enabled: true, pageSize: 2 } });
            expect(ids(dataSource.dataView())).toEqual([0, 1]);

            dataSource.removeRecordByIndex(1);

            expect(ids(dataSource.data())).toEqual([0, 2]);
            expect(ids(dataSource.dataView())).toEqual([0]);
        });

        it.each([[3], [-1]])('removes nothing for the index %i, which is out of range, and throws nothing', (index) => {
            const dataSource = productsDataSource();
            const original = products();

            dataSource.removeRecordByIndex(index, original);
            dataSource.removeRecordByIndex(index);

            expect(ids(dataSource.data())).toEqual([0, 1, 2]);
            expect(ids(original)).toEqual([0, 1, 2]);
        });
    });

    describe('getDetachedRecord', () => {
        it('returns a copy of the record with the value of a cell transaction, which later changes leave alone', () => {
            const dataSource = productsDataSource({ primaryKey: null });

            const transaction = dataSource.setCellValue(0, 'Name', 'NewVal', false);
            const record = dataSource.getDetachedRecord(transaction);

            expect(record).toEqual({ ID: 0, Name: 'NewVal', Price: 2.5 });
            expect(dataSource.data()[0].Name).toBe('Bread');

            dataSource.setCellValue(0, 'Name', 'NewVal123', true);

            expect(record.Name).toBe('NewVal');
            expect(dataSource.data()[0].Name).toBe('NewVal123');
        });

        it('returns a copy of a record that is an array with the values of a row transaction', () => {
            const dataSource = new $.ig.DataSource({
                localSchemaTransform: false,
                dataSource: productRows(),
                primaryKey: 'ID',
                schema: { fields: productFields() },
            }).dataBind();

            const transaction = dataSource.updateRow(1, [1, 'Tea', 3.5], false);

            expect(dataSource.getDetachedRecord(transaction)).toEqual([1, 'Tea', 3.5]);
            expect(dataSource.data()[1]).toEqual([1, 'Milk', 3.5]);
        });

        it('returns a copy of a new record that is an array', () => {
            const dataSource = new $.ig.DataSource({
                localSchemaTransform: false,
                dataSource: productRows(),
                primaryKey: 'ID',
                schema: { fields: productFields() },
            }).dataBind();

            const transaction = dataSource.addRow(3, [3, 'New Rec', 20.9], true);
            const record = dataSource.getDetachedRecord(transaction);

            expect(record).toEqual([3, 'New Rec', 20.9]);
            expect(record).not.toBe(dataSource.data()[3]);
        });
    });
});
