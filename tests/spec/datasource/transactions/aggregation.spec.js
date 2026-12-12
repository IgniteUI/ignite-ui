// $.ig.DataSource transactions of several changes to the same record. Without aggregateTransactions
// every change stays in the logs, and changes of the same cell or row are merged into one
// transaction. With it (and autoCommit false), a change that is undone leaves no transaction: a new
// row deleted again, a value set back to the one the record has.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { changesSaved, saveService } from '../dates/events.js';
import { logs, newProduct, product, productsDataSource, withoutIds } from './products.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource transactions without aggregateTransactions', () => {
    it('keeps a new row and its deletion as two transactions', () => {
        const dataSource = productsDataSource();

        dataSource.addRow(5, newProduct());
        dataSource.deleteRow(5);

        const expected = [{ type: 'newrow', rowId: 5, row: newProduct() }, { type: 'deleterow', rowId: 5 }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
    });

    it('merges two edits of a cell into one transaction with the last value, also when it is the original value', () => {
        const dataSource = productsDataSource();

        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(1, 'Name', 'Adjustable Race');

        const expected = [{ type: 'cell', rowId: 1, col: 'Name', value: 'Adjustable Race' }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
    });

    it('merges two updates of a row into one transaction with the last values, also when they are the original values', () => {
        const dataSource = productsDataSource();

        dataSource.updateRow(1, { Name: 'changed', ProductNumber: 'AR-0001' });
        dataSource.updateRow(1, { Name: 'Adjustable Race', ProductNumber: 'AR-5381' });

        const expected = [{ type: 'row', rowId: 1, row: { Name: 'Adjustable Race', ProductNumber: 'AR-5381' } }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
    });

    // Known bug UPDATE-ROW-REPLACE, #2363 (tests/README.md): the second update replaces the
    // pending row instead of adding its values to it, so commit applies only the second one.
    it('merges updates of different values of a record into one transaction that commits them all', () => {
        const dataSource = productsDataSource();

        dataSource.updateRow(1, { Name: 'changed' });
        dataSource.updateRow(1, { ProductNumber: 'AR-0001' });

        const expected = [{ type: 'row', rowId: 1, row: { Name: 'changed', ProductNumber: 'AR-0001' } }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
        dataSource.commit();
        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), Name: 'changed', ProductNumber: 'AR-0001' });
    });

    // Known bug UPDATE-ROW-REPLACE, #2363 (tests/README.md): the update replaces the row of
    // the pending new row, so commit adds a record with only the updated value, without its key.
    it('adds the values of an update to a new row that is not committed yet', () => {
        const dataSource = productsDataSource();

        dataSource.addRow(5, newProduct());
        dataSource.updateRow(5, { Name: 'changed' });

        const expected = [{ type: 'newrow', rowId: 5, row: { ...newProduct(), Name: 'changed' } }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
        dataSource.commit();
        expect(dataSource.findRecordByKey(5)).toEqual({ ...newProduct(), Name: 'changed' });
    });
});

describe('$.ig.DataSource transactions with aggregateTransactions', () => {
    it('leaves no transaction for a new row that is deleted again', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });

        dataSource.addRow(5, newProduct());
        dataSource.deleteRow(5);

        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
    });

    it('leaves no transaction for a cell set back to its original value', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });

        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(1, 'Name', 'Adjustable Race');

        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
    });

    it('leaves no transaction for a row updated back to its original values', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });

        dataSource.updateRow(1, { Name: 'changed', ProductNumber: 'AR-0001' });
        dataSource.updateRow(1, { Name: 'Adjustable Race', ProductNumber: 'AR-5381' });

        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
    });

    // The change of product 1 comes first, as on the old page: while no transaction is pending, a
    // cell set to the value it has does get one, even with aggregateTransactions (a defect that is
    // not logged; the pull request of this spec lists it).
    it('adds no transaction for cells set to the values the records have', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });

        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(2, 'Name', 'Bearing Ball');
        dataSource.setCellValue(3, 'Name', 'BB Ball Bearing');

        const expected = [{ type: 'cell', rowId: 1, col: 'Name', value: 'changed' }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
    });

    it('keeps the update of a row while one of its values differs from the record, and drops it once all are back', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true });
        const update = (values) => dataSource.updateRow(2, { ...product(2), ...values });

        update({ Name: 'changed', ProductNumber: 'BA-0001' });
        let expected = [{ type: 'row', rowId: 2, row: { ...product(2), Name: 'changed', ProductNumber: 'BA-0001' } }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });

        update({ Name: 'changed' });
        expected = [{ type: 'row', rowId: 2, row: { ...product(2), Name: 'changed' } }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });

        update({});
        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
    });

    it('posts only the changes that are left', async () => {
        const posts = await saveService();
        const dataSource = productsDataSource({ aggregateTransactions: true, updateUrl: '/api/save' });
        dataSource.addRow(5, newProduct());
        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(2, 'Name', 'changed');
        dataSource.deleteRow(5);
        dataSource.setCellValue(1, 'Name', 'Adjustable Race');

        await changesSaved(dataSource);

        expect(posts.map(withoutIds)).toEqual([[{ type: 'cell', rowId: 2, col: 'Name', value: 'changed' }]]);
    });

    // #2361: until it was fixed, the value set back removed the first transaction of the record from
    // the accumulated log, the one saveChanges posts, instead of its own, so the server got the
    // change that was undone and not the one that was made.
    it.each([
        ['a cell', (dataSource) => dataSource.setCellValue(1, 'Name', 'changed'), (dataSource) => dataSource.setCellValue(1, 'Name', 'Adjustable Race')],
        ['a row update', (dataSource) => dataSource.updateRow(1, { Name: 'changed' }), (dataSource) => dataSource.updateRow(1, { Name: 'Adjustable Race' })],
    ])('posts the change of another cell of the record when %s is set back to the original value', async (_, change, changeBack) => {
        const posts = await saveService();
        const dataSource = productsDataSource({ aggregateTransactions: true, updateUrl: '/api/save' });
        dataSource.setCellValue(1, 'ProductNumber', 'AR-0001');
        change(dataSource);
        changeBack(dataSource);

        await changesSaved(dataSource);

        expect(posts.map(withoutIds)).toEqual([[{ type: 'cell', rowId: 1, col: 'ProductNumber', value: 'AR-0001' }]]);
        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), ProductNumber: 'AR-0001' });
    });

    // #2361: the accumulated log keeps the changes committed before; until the fix, the change set
    // back to the committed value removed the committed change from it and kept its own.
    it.each([
        ['a cell', (dataSource, value, commit) => dataSource.setCellValue(1, 'Name', value, commit), { type: 'cell', rowId: 1, col: 'Name', value: 'committed' }],
        ['a row', (dataSource, value, commit) => dataSource.updateRow(1, { Name: value }, commit), { type: 'row', rowId: 1, row: { Name: 'committed' } }],
    ])('posts the committed change of %s when a later change is set back to the committed value', async (_, change, committed) => {
        const posts = await saveService();
        const dataSource = productsDataSource({ aggregateTransactions: true, updateUrl: '/api/save' });
        change(dataSource, 'committed', true);
        change(dataSource, 'changed');
        change(dataSource, 'committed');

        expect(logs(dataSource)).toEqual({ pending: [], all: [committed] });
        await changesSaved(dataSource);

        expect(posts.map(withoutIds)).toEqual([[committed]]);
        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), Name: 'committed' });
    });

    it('keeps both logs when a save fails, so that the changes can be sent again or rolled back', async () => {
        const posts = [];
        let accept = false;
        await fakeRemote(http.post('/api/save', async ({ request }) => {
            posts.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
            return accept ? HttpResponse.json({ Success: true }) : new HttpResponse('refused', { status: 500 });
        }));
        const dataSource = productsDataSource({ aggregateTransactions: true, updateUrl: '/api/save' });
        dataSource.setCellValue(1, 'ProductNumber', 'AR-0001');
        dataSource.updateRow(2, { Name: 'changed' });
        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(1, 'Name', 'Adjustable Race');
        const left = [{ type: 'cell', rowId: 1, col: 'ProductNumber', value: 'AR-0001' }, { type: 'row', rowId: 2, row: { Name: 'changed' } }];

        await expect(changesSaved(dataSource)).rejects.toThrow('saveChanges failed');

        expect(logs(dataSource)).toEqual({ pending: left, all: left });
        expect(dataSource.findRecordByKey(1)).toEqual(product(1));
        accept = true;
        await changesSaved(dataSource);
        expect(posts.map(withoutIds)).toEqual([left, left]);
        expect(dataSource.findRecordByKey(1)).toEqual({ ...product(1), ProductNumber: 'AR-0001' });
        expect(dataSource.findRecordByKey(2)).toEqual({ ...product(2), Name: 'changed' });
        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
    });

    it('drops the changes left after a value was set back when a failed save is rolled back', async () => {
        await fakeRemote(http.post('/api/save', () => new HttpResponse('refused', { status: 500 })));
        const dataSource = productsDataSource({ aggregateTransactions: true, updateUrl: '/api/save' });
        dataSource.setCellValue(1, 'ProductNumber', 'AR-0001');
        dataSource.updateRow(1, { Name: 'changed' });
        dataSource.updateRow(1, { Name: 'Adjustable Race' });
        await expect(changesSaved(dataSource)).rejects.toThrow('saveChanges failed');

        dataSource.rollback(1);

        expect(logs(dataSource)).toEqual({ pending: [], all: [] });
        expect(dataSource.findRecordByKey(1)).toEqual(product(1));
    });

    it('does not aggregate the changes when autoCommit is true', () => {
        const dataSource = productsDataSource({ aggregateTransactions: true, autoCommit: true });

        dataSource.setCellValue(1, 'Name', 'changed');
        dataSource.setCellValue(1, 'Name', 'Adjustable Race');

        const expected = [{ type: 'cell', rowId: 1, col: 'Name', value: 'Adjustable Race' }];
        expect(logs(dataSource)).toEqual({ pending: expected, all: expected });
    });
});
