// $.ig.DataSource pending and accumulated transactions: a change stays pending, and the record as it
// was, until it is committed; commit applies the pending changes, rollback drops them, and
// saveChanges posts every change since the last save, committed or not, and then commits them.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { changesSaved, saveService } from '../dates/events.js';
import { ids, logs, newProduct, product, productsDataSource, withoutIds } from './products.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource commit and rollback', () => {
    it('keeps a change pending, and the record as it was, until the change is committed', () => {
        const dataSource = productsDataSource();

        dataSource.setCellValue(1, 'Name', 'changed');

        const expected = [{ type: 'cell', rowId: 1, col: 'Name', value: 'changed' }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
        expect(dataSource.findRecordByKey(1)).toEqual(product(1));

        dataSource.commit();

        expect(logs(dataSource)).toEqual({ pending: [], all: expected });
        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), Name: 'changed' });
    });

    it('commits the pending new, updated and deleted records', () => {
        const dataSource = productsDataSource();
        dataSource.addRow(5, newProduct());
        dataSource.setCellValue(5, 'Name', 'changed');
        dataSource.updateRow(2, { ProductNumber: 'BA-0001' });
        dataSource.deleteRow(3);

        dataSource.commit();

        expect(dataSource.pendingTransactions()).toEqual([]);
        expect(dataSource.data()).toEqual([product(1), { ...product(2), ProductNumber: 'BA-0001' }, product(4), { ...newProduct(), Name: 'changed' }]);
    });

    // #2362: until it was fixed, committing a transaction removed it from the pending log while
    // commit walked that log forwards, so the next transaction of the record was skipped.
    it('commits every pending change of a record, and only of that record, when commit is given its key', () => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(1, 'ProductNumber', 'AR-0001');
        dataSource.setCellValue(2, 'Name', 'changed');

        dataSource.commit(1);

        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), Name: 'changed', ProductNumber: 'AR-0001' });
        expect(dataSource.findRecordByKey(2)).toEqual(product(2));
        expect(withoutIds(dataSource.pendingTransactions())).toEqual([{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }]);
    });

    // #2362: until it was fixed, deleteRow committed the record's pending transactions with
    // commit(key), which skipped the deletion after the change.
    it('deletes a record with a pending change when deleteRow is told to commit', () => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(1, 'Name', 'changed');

        dataSource.deleteRow(1, true);

        expect(ids(dataSource.data())).toEqual([2, 3, 4]);
        expect(dataSource.pendingTransactions()).toEqual([]);
    });

    // #2362, as above for setCellValue and updateRow: until the fix, the earlier change was
    // committed and the one made with autoCommit stayed pending.
    it.each([
        ['setCellValue', (dataSource) => dataSource.setCellValue(1, 'ProductNumber', 'AR-0001', true)],
        ['updateRow', (dataSource) => dataSource.updateRow(1, { ProductNumber: 'AR-0001' }, true)],
    ])('commits a pending change of a record together with the change %s is told to commit', (_, change) => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(2, 'Name', 'changed');
        dataSource.setCellValue(1, 'Name', 'changed');

        change(dataSource);

        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), Name: 'changed', ProductNumber: 'AR-0001' });
        expect(withoutIds(dataSource.pendingTransactions())).toEqual([{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }]);
    });

    // #2362: the transactions of the record are committed in the order they were made.
    it('adds and then removes a new record that was deleted before commit was given its key', () => {
        const dataSource = productsDataSource();
        dataSource.addRow(5, newProduct());
        dataSource.deleteRow(5);

        dataSource.commit(5);

        expect(ids(dataSource.data())).toEqual([1, 2, 3, 4]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [{ type: 'newrow', rowId: 5, row: newProduct() }, { type: 'deleterow', rowId: 5 }] });
    });

    it('drops the pending changes on rollback, and keeps the committed ones', () => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(1, 'Name', 'changed', true);
        dataSource.addRow(5, newProduct());
        dataSource.setCellValue(2, 'Name', 'changed');
        dataSource.deleteRow(3);

        dataSource.rollback();

        const committed = [{ type: 'cell', rowId: 1, col: 'Name', value: 'changed' }];
        expect(logs(dataSource)).toEqual({ pending: [], all: committed });
        expect(dataSource.data()).toEqual([{ ...product(1), Name: 'changed' }, product(2), product(3), product(4)]);
    });

    it('drops only the pending changes of a record when rollback is given its key, and returns them', () => {
        const dataSource = productsDataSource();
        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(2, 'Name', 'changed');
        dataSource.setCellValue(1, 'ProductNumber', 'AR-0001');

        const rolledBack = dataSource.rollback(1);

        expect(withoutIds(rolledBack)).toEqual(expect.arrayContaining([
            { type: 'cell', rowId: 1, col: 'Name', value: 'changed' },
            { type: 'cell', rowId: 1, col: 'ProductNumber', value: 'AR-0001' },
        ]));
        expect(rolledBack).toHaveLength(2);
        const left = [{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }];
        expect(logs(dataSource)).toEqual({ pending: left, all: left });
    });
});

describe('$.ig.DataSource saveChanges', () => {
    it('posts the committed and the pending changes in the order they were made, then commits them and empties both logs', async () => {
        const posts = await saveService();
        const dataSource = productsDataSource({ updateUrl: '/api/save' });
        dataSource.setCellValue(1, 'Name', 'changed', true);
        dataSource.addRow(5, newProduct());
        dataSource.updateRow(2, { ProductNumber: 'BA-0001' });
        dataSource.deleteRow(3);

        await changesSaved(dataSource);

        expect(posts.map(withoutIds)).toEqual([[
            { type: 'cell', rowId: 1, col: 'Name', value: 'changed' },
            { type: 'newrow', rowId: 5, row: newProduct() },
            { type: 'row', rowId: 2, row: { ProductNumber: 'BA-0001' } },
            { type: 'deleterow', rowId: 3 },
        ]]);
        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
        expect(dataSource.data()).toEqual([{ ...product(1), Name: 'changed' }, { ...product(2), ProductNumber: 'BA-0001' }, product(4), newProduct()]);
    });

    it('posts only the changes made since the last save', async () => {
        const posts = await saveService();
        const dataSource = productsDataSource({ updateUrl: '/api/save' });
        dataSource.setCellValue(1, 'Name', 'changed');
        await changesSaved(dataSource);

        dataSource.setCellValue(2, 'Name', 'changed');
        await changesSaved(dataSource);

        expect(posts.map(withoutIds)).toEqual([
            [{ type: 'cell', rowId: 1, col: 'Name', value: 'changed' }],
            [{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }],
        ]);
    });
});
