// igGridAppendRowsOnDemand with igGridUpdating: deleting and adding rows keeps the loaded chunks
// full and the transactions right, with and without autoCommit.
import { describe, expect, it } from 'vitest';
import { columnTexts, loadIgnite } from '#harness';
import { chunkIndex, ids, loadMore, localGrid } from './load-more.js';

await loadIgnite({ modules: ['igGridAppendRowsOnDemand', 'igGridUpdating'] });

function editableGrid(autoCommit) {
    return localGrid({ primaryKey: 'ID', autoCommit, features: [{ name: 'Updating' }] });
}

const product = (ID) => ({ ID, ProductName: `New ${ID}`, UnitPrice: 10, Discontinued: false, QuantityPerUnit: '1 boxes' });

/** Rendered rows, records in the data view, all transactions and pending transactions. */
function state($grid) {
    return {
        rows: $grid.igGrid('allRows').length,
        dataView: $grid.data('igGrid').dataSource.dataView().length,
        transactions: $grid.igGrid('allTransactions').length,
        pending: $grid.igGrid('pendingTransactions').length,
    };
}

const lastRecordId = ($grid) => $grid.data('igGrid').dataSource.data().at(-1).ID;

describe('igGridAppendRowsOnDemand with igGridUpdating', () => {
    describe('deleting rows', () => {
        it('pulls the next record into the loaded chunk with autoCommit', async () => {
            const $grid = await editableGrid(true);

            $grid.igGridUpdating('deleteRow', 1);

            expect(columnTexts($grid)).toEqual(ids(2, 6));
            expect(state($grid)).toEqual({ rows: 5, dataView: 5, transactions: 1, pending: 0 });

            $grid.igGridUpdating('deleteRow', 4);

            expect(columnTexts($grid)).toEqual(['2', '3', '5', '6', '7']);
            expect(state($grid)).toEqual({ rows: 5, dataView: 5, transactions: 2, pending: 0 });

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(['2', '3', ...ids(5, 12)]);
            expect(state($grid)).toEqual({ rows: 10, dataView: 10, transactions: 2, pending: 0 });
        });

        it('keeps the deleted rows until commit without autoCommit', async () => {
            const $grid = await editableGrid(false);

            $grid.igGridUpdating('deleteRow', 1);

            expect(state($grid)).toEqual({ rows: 5, dataView: 5, transactions: 1, pending: 1 });

            $grid.igGridUpdating('deleteRow', 4);
            expect(state($grid).rows).toBe(5);

            await loadMore($grid);

            expect(chunkIndex($grid)).toBe(1);
            expect(state($grid).dataView).toBe(10);

            $grid.igGrid('commit');

            expect(columnTexts($grid)).toEqual(['2', '3', ...ids(5, 12)]);
            expect(state($grid)).toMatchObject({ rows: 10, dataView: 10 });
            expect(chunkIndex($grid)).toBe(1);
        });
    });

    describe('adding rows', () => {
        it('adds the record at the end of the data, out of view, with autoCommit', async () => {
            const $grid = await editableGrid(true);

            $grid.igGridUpdating('addRow', product(1000));

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(state($grid)).toEqual({ rows: 5, dataView: 5, transactions: 1, pending: 0 });
            expect(lastRecordId($grid)).toBe(1000);
        });

        it('shows the pending row and moves it out of view on commit without autoCommit', async () => {
            const $grid = await editableGrid(false);

            $grid.igGridUpdating('addRow', product(1000));

            expect(state($grid)).toEqual({ rows: 6, dataView: 5, transactions: 1, pending: 1 });

            $grid.igGrid('commit');

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(state($grid)).toEqual({ rows: 5, dataView: 5, transactions: 1, pending: 0 });
            expect(lastRecordId($grid)).toBe(1000);
        });

        it('appends the next chunk after a pending row without autoCommit', async () => {
            const $grid = await editableGrid(false);
            $grid.igGridUpdating('addRow', product(1000));
            expect(state($grid)).toEqual({ rows: 6, dataView: 5, transactions: 1, pending: 1 });

            await loadMore($grid);

            expect(state($grid)).toEqual({ rows: 11, dataView: 10, transactions: 1, pending: 1 });
            expect($grid.igGrid('allRows')[6].cells[0].textContent).toBe('6');

            $grid.igGrid('commit');

            expect(columnTexts($grid)).toEqual(ids(1, 10));
            expect(state($grid).rows).toBe(10);
        });

        it('fills and empties chunks of an empty data source with autoCommit', async () => {
            const $grid = await editableGrid(true);
            await loadMore($grid);
            expect(chunkIndex($grid)).toBe(1);

            $grid.igGrid('option', 'dataSource', []);

            expect(chunkIndex($grid)).toBe(0);

            $grid.igGridAppendRowsOnDemand('option', 'chunkSize', 2);
            $grid.igGridUpdating('addRow', product(1000));
            expect(state($grid).dataView).toBe(1);
            $grid.igGridUpdating('addRow', product(1001));
            expect(state($grid).dataView).toBe(2);

            // The first chunk is full: the third record waits for the next one.
            $grid.igGridUpdating('addRow', product(1002));
            expect(chunkIndex($grid)).toBe(0);
            expect(state($grid).dataView).toBe(2);
            expect(columnTexts($grid)).toEqual(['1000', '1001']);

            await loadMore($grid);
            expect(chunkIndex($grid)).toBe(1);
            expect(state($grid).dataView).toBe(3);

            $grid.igGridUpdating('addRow', product(1003));
            expect(state($grid).dataView).toBe(4);
            expect(chunkIndex($grid)).toBe(1);
            expect(columnTexts($grid)).toEqual(ids(1000, 1003));

            $grid.igGridUpdating('deleteRow', 1000);
            $grid.igGridUpdating('deleteRow', 1001);
            expect(chunkIndex($grid)).toBe(0);

            $grid.igGridUpdating('deleteRow', 1002);
            $grid.igGridUpdating('deleteRow', 1003);
            expect(chunkIndex($grid)).toBe(0);
        });
    });
});
