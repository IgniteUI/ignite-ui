// igGridUpdating's transactions. Without autoCommit, updateRow, setCellValue, addRow and deleteRow log
// pending transactions and change the rows but not the records, commit writes them to the records,
// dataBind clears the log, and with aggregateTransactions the changes of an added record go into its
// newrow transaction. With autoCommit, each change goes to the records at once and is logged in all
// transactions only, in cell, row and dialog edit mode. In cell edit mode: one transaction per changed
// cell, which a later change of the cell replaces; updateRow in an editCellEnded handler keeps the
// edited value; and a record added with addRow is committed as given.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, renderedRecordIds, rowTexts } from '#harness';
import { products, productsGrid } from './data.js';
import { cell } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** The type, record, column and value of each pending transaction. */
const pending = ($grid) => $grid.igGrid('pendingTransactions').map(({ type, rowId, col, value }) => ({ type, rowId, col, value }));

/** A record for `products()`, with an ID none of them has. */
const orange = () => ({ ID: 6, Units: 213, Description: 'Orange', Date: null, Price: 0.6 });

/** The type and record id of each transaction, pending (the default) or all. */
const logged = ($grid, which = 'pendingTransactions') => $grid.igGrid(which).map(({ type, rowId }) => [type, rowId]);

/** The records of the grid's data source. */
const records = ($grid) => $grid.igGrid('option', 'dataSource');

/** The record ids of the rows styled as changed and as deleted, not committed. */
const styled = ($grid) => {
    const ids = (css) => dataRows($grid).filter(css).map((_, tr) => tr.getAttribute('data-id')).get();
    return { modified: ids('.ui-iggrid-modifiedrecord'), deleted: ids('.ui-iggrid-deletedrecord') };
};

describe('igGridUpdating transactions without autoCommit', () => {
    it.each([
        ['row', 'updateRow', ($grid) => $grid.igGridUpdating('updateRow', 2, { Units: 200, Description: 'Burger', Price: 10 }),
            { type: 'row', rowId: 2, row: { ID: 2, Units: 200, Description: 'Burger', Price: 10 } }],
        ['cell', 'setCellValue', ($grid) => $grid.igGridUpdating('setCellValue', 2, 'Units', 200),
            { type: 'cell', rowId: 2, col: 'Units', value: 200 }],
    ])('logs a pending transaction for %s mode\'s %s, addRow and deleteRow, and changes the rows but not the records', async (editMode, _, change, changed) => {
        const $grid = await productsGrid({ editMode });
        expect($grid.igGrid('pendingTransactions')).toEqual([]);
        expect($grid.igGrid('allTransactions')).toEqual([]);

        change($grid);
        $grid.igGridUpdating('addRow', orange());
        $grid.igGridUpdating('deleteRow', 3);

        const transactions = $grid.igGrid('pendingTransactions');
        expect(transactions).toMatchObject([changed, { type: 'newrow', rowId: 6, row: orange() }, { type: 'deleterow', rowId: 3 }]);
        expect(transactions).toHaveLength(3);
        expect($grid.igGrid('allTransactions')).toEqual(transactions);
        expect(JSON.parse($grid.igGrid('transactionsAsString'))).toEqual(JSON.parse(JSON.stringify(transactions)));
        expect(records($grid)).toEqual(products());
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
        expect(cell($grid, 2, 'Units').text()).toBe('200');
        expect(styled($grid)).toEqual({ modified: ['2', '6'], deleted: ['3'] });
    });

    it.each(['row', 'cell'])('writes every pending transaction to the records and the rows with commit, and keeps them in all transactions, in %s mode', async (editMode) => {
        const $grid = await productsGrid({ editMode });
        $grid.igGridUpdating('setCellValue', 1, 'Units', 101);
        $grid.igGridUpdating('addRow', orange());
        $grid.igGridUpdating('deleteRow', 3);

        $grid.igGrid('commit');

        expect(logged($grid)).toEqual([]);
        expect(logged($grid, 'allTransactions')).toEqual([['cell', 1], ['newrow', 6], ['deleterow', 3]]);
        expect(records($grid).map(({ ID, Units }) => [ID, Units])).toEqual([[1, 101], [2, 15], [4, null], [5, 65], [6, 213]]);
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '4', '5', '6']);
        expect(cell($grid, 1, 'Units').text()).toBe('101');
        expect(styled($grid)).toEqual({ modified: [], deleted: [] });
    });

    it('clears all transactions on dataBind after commit, and keeps the committed record', async () => {
        const $grid = await productsGrid();
        $grid.igGridUpdating('addRow', orange());
        $grid.igGrid('commit');
        expect(logged($grid)).toEqual([]);
        expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'newrow', rowId: 6, row: orange() }]);

        $grid.igGrid('dataBind');

        expect(logged($grid)).toEqual([]);
        expect(logged($grid, 'allTransactions')).toEqual([]);
        expect(records($grid)).toEqual([...products(), orange()]);
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
    });

    // Bug 158760: with aggregateTransactions, updating and deleting a record added with addRow.
    it('changes the newrow transaction of an added record on updateRow and drops it on deleteRow, with aggregateTransactions', async () => {
        const $grid = await productsGrid({}, { aggregateTransactions: true });
        $grid.igGridUpdating('addRow', orange());
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'newrow', rowId: 6, row: orange() }]);

        $grid.igGridUpdating('updateRow', 6, { Units: 1 });

        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'newrow', rowId: 6, row: { ...orange(), Units: 1 } }]);
        expect($grid.igGrid('pendingTransactions')).toHaveLength(1);
        expect(cell($grid, 6, 'Units').text()).toBe('1');

        $grid.igGridUpdating('deleteRow', 6);

        expect(logged($grid)).toEqual([]);
        expect(logged($grid, 'allTransactions')).toEqual([]);
        expect(styled($grid).deleted).toEqual(['6']);

        $grid.igGrid('commit');

        expect(records($grid)).toEqual(products());
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
    });
});

describe('igGridUpdating transactions with autoCommit', () => {
    it.each(['cell', 'row', 'dialog'])('writes each change to the records and the rows at once and logs it in all transactions only, in %s mode', async (editMode) => {
        const $grid = await productsGrid({ editMode }, { autoCommit: true });

        for (const change of [
            () => $grid.igGridUpdating('addRow', orange()),
            () => $grid.igGridUpdating('setCellValue', 1, 'Units', 101),
            () => $grid.igGridUpdating('updateRow', 2, { Units: 200, Description: 'Kiwi' }),
            () => $grid.igGridUpdating('deleteRow', 3),
        ]) {
            change();
            expect(logged($grid)).toEqual([]);
        }

        expect(logged($grid, 'allTransactions')).toEqual([['newrow', 6], ['cell', 1], ['row', 2], ['deleterow', 3]]);
        expect(records($grid).map(({ ID, Units, Description }) => [ID, Units, Description])).toEqual([
            [1, 101, 'Laptop'], [2, 200, 'Kiwi'], [4, null, null], [5, 65, 'Trainers'], [6, 213, 'Orange'],
        ]);
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '4', '5', '6']);
        expect([cell($grid, 1, 'Units').text(), cell($grid, 2, 'Units').text(), cell($grid, 2, 'Description').text()]).toEqual(['101', '200', 'Kiwi']);
        expect(styled($grid)).toEqual({ modified: [], deleted: [] });
    });
});

describe('igGridUpdating transactions in cell edit mode', () => {
    // Bug 208214: changing a cell again added a transaction instead of replacing the cell's.
    it('keeps one transaction per changed cell, with the last value set', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });

        $grid.igGridUpdating('setCellValue', 1, 'Units', 1);
        $grid.igGridUpdating('setCellValue', 1, 'Price', 2);
        $grid.igGridUpdating('setCellValue', 1, 'Units', 3);
        $grid.igGridUpdating('setCellValue', 1, 'Price', 4);

        expect(pending($grid)).toEqual([
            { type: 'cell', rowId: 1, col: 'Units', value: 3 },
            { type: 'cell', rowId: 1, col: 'Price', value: 4 },
        ]);
        expect(rowTexts($grid.igGrid('rowById', 1)).slice(0, 2)).toEqual(['1', '3']);
        expect(cell($grid, 1, 'Price').text()).toBe('4');
    });

    // Bug 248479: updateRow in an editCellEnded handler reverted the edited cell to its old value.
    it('keeps the edited value when an editCellEnded handler changes the other cells of the record with updateRow', async () => {
        const keys = ['VAL1', 'VAL2', 'VAL3', 'VAL4'];
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'KEY',
            width: '1000px',
            height: '200px',
            columns: ['KEY', ...keys].map((key) => ({ headerText: key, key, dataType: 'number', width: '200px' })),
            dataSource: [{ KEY: 1, VAL1: 0, VAL2: 0, VAL3: 0, VAL4: 0 }],
            features: [{
                name: 'Updating',
                editMode: 'cell',
                editCellEnded(event, ui) {
                    if (!ui.update) {
                        return;
                    }
                    if (ui.columnKey === 'VAL1') {
                        $grid.igGridUpdating('updateRow', ui.rowID, { VAL2: ui.value + 10, VAL3: ui.value + 20, VAL4: ui.value + 30 });
                    } else if (ui.columnKey === 'VAL2') {
                        $grid.igGridUpdating('updateRow', ui.rowID, { VAL1: ui.value - 10, VAL3: ui.value + 10, VAL4: ui.value + 20 });
                    }
                },
            }],
        });
        const texts = () => rowTexts($grid.igGrid('rowById', 1)).slice(1);
        const transactions = () => $grid.igGrid('pendingTransactions').map(({ type, col, value, row }) => (type === 'cell' ? [type, col, value] : [type, row]));
        const edit = (key, value) => {
            $grid.igGridUpdating('startEdit', 1, key);
            $grid.igGridUpdating('setCellValue', 1, key, value);
            $grid.igGridUpdating('endEdit', true, true);
        };

        edit('VAL1', 10);

        expect(texts()).toEqual(['10', '20', '30', '40']);
        expect(transactions()).toEqual([['cell', 'VAL1', 10], ['row', { KEY: 1, VAL1: 10, VAL2: 20, VAL3: 30, VAL4: 40 }]]);
        expect($grid.data('igGrid').getCellValue(1, 'VAL2')).toBe(20);

        edit('VAL2', 50);

        expect(texts()).toEqual(['40', '50', '60', '70']);
        expect(transactions()).toEqual([
            ['cell', 'VAL1', 10],
            ['row', { KEY: 1, VAL1: 40, VAL2: 50, VAL3: 60, VAL4: 70 }],
            ['cell', 'VAL2', 50],
        ]);
        expect($grid.data('igGrid').getCellValue(1, 'VAL2')).toBe(50);

        $grid.igGrid('commit');

        expect($grid.igGrid('option', 'dataSource')).toEqual([{ KEY: 1, VAL1: 40, VAL2: 50, VAL3: 60, VAL4: 70 }]);
        expect(texts()).toEqual(['40', '50', '60', '70']);
    });

    // Bug 171306: the data source's ig_pk reached a record added with addRow.
    it('commits a record added with addRow without properties of its own', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        const record = { ID: 6, Units: 5, Description: 'Added', Date: null, Price: 1 };

        $grid.igGridUpdating('addRow', { ...record });
        $grid.igGrid('commit');

        const data = $grid.igGrid('option', 'dataSource');
        expect(data).toHaveLength(6);
        expect(data[5]).toStrictEqual(record);
        expect(Object.keys($grid.data('igGrid').dataSource.findRecordByKey(6))).not.toContain('ig_pk');
    });
});
