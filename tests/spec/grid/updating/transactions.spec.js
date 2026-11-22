// igGridUpdating's transactions in cell edit mode: one transaction per changed cell, which a later
// change of the cell replaces; updateRow in an editCellEnded handler keeps the edited value; and a
// record added with addRow is committed as given.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, rowTexts } from '#harness';
import { productsGrid } from './data.js';
import { cell } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** The type, record, column and value of each pending transaction. */
const pending = ($grid) => $grid.igGrid('pendingTransactions').map(({ type, rowId, col, value }) => ({ type, rowId, col, value }));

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
