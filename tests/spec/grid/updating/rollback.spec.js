// igGrid's rollback with igGridUpdating. Of one transaction: rolling back a record added with addRow
// removes its row, rolling back updateRow or the cells changed with setCellValue restores the
// record's cells, and only the record rolled back changes; the other changed records keep their
// modified style. Of every transaction: rollback without an id clears the transaction log and keeps
// the records as they were, and with updateUI renders them again.
import { describe, expect, it } from 'vitest';
import { loadIgnite, renderedRecordIds, rowTexts } from '#harness';
import { products, productsGrid } from './data.js';
import { cell } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** The type and record id of each pending transaction. */
const pending = ($grid) => $grid.igGrid('pendingTransactions').map(({ type, rowId }) => [type, rowId]);

/** The type, record, column and value of each pending transaction. */
const cellsPending = ($grid) => $grid.igGrid('pendingTransactions').map(({ type, rowId, col, value }) => ({ type, rowId, col, value }));

/** Whether the row of record `id` has the style of a changed record that is not committed. */
const isModified = ($grid, id) => $grid.igGrid('rowById', id).hasClass('ui-iggrid-modifiedrecord');

describe('igGridUpdating rollback of one transaction', () => {
    it('removes the row of a record added with addRow when rollback is called with its id, and keeps the other added record', async () => {
        const $grid = await productsGrid();
        $grid.igGridUpdating('addRow', { ID: 100, Units: 100, Description: 'Laptop', Date: new Date(2024, 0, 1), Price: 1000 });
        $grid.igGridUpdating('addRow', { ID: 200, Units: 200, Description: 'Phone', Date: new Date(2024, 0, 2), Price: 500 });
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '100', '200']);
        expect(pending($grid)).toEqual([['newrow', 100], ['newrow', 200]]);

        $grid.igGrid('rollback', 100, true);

        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '200']);
        expect(pending($grid)).toEqual([['newrow', 200]]);
        expect(isModified($grid, 200)).toBe(true);

        $grid.igGrid('rollback', 200, true);

        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
        expect(pending($grid)).toEqual([]);
    });

    it('restores the cells of a record changed with updateRow when rollback is called with its id, and keeps the other changed record', async () => {
        const $grid = await productsGrid();
        const before = { 2: rowTexts($grid.igGrid('rowById', 2)), 3: rowTexts($grid.igGrid('rowById', 3)) };
        $grid.igGridUpdating('updateRow', 2, { Units: 9999, Price: 1000 });
        $grid.igGridUpdating('updateRow', 3, { Description: 'DESC' });
        expect(cell($grid, 2, 'Units').text()).toBe('9999');
        expect(isModified($grid, 2)).toBe(true);
        expect(isModified($grid, 3)).toBe(true);

        $grid.igGrid('rollback', 2, true);

        expect(rowTexts($grid.igGrid('rowById', 2))).toEqual(before[2]);
        expect(isModified($grid, 2)).toBe(false);
        expect(cell($grid, 3, 'Description').text()).toBe('DESC');
        expect(isModified($grid, 3)).toBe(true);
        expect(pending($grid)).toEqual([['row', 3]]);

        $grid.igGrid('rollback', 3, true);

        expect(rowTexts($grid.igGrid('rowById', 3))).toEqual(before[3]);
        expect(isModified($grid, 3)).toBe(false);
        expect(pending($grid)).toEqual([]);
    });

    it('undoes every changed cell of a record when rollback is called with its id, and keeps the other changed record', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        const before = { 2: rowTexts($grid.igGrid('rowById', 2)), 3: rowTexts($grid.igGrid('rowById', 3)) };
        $grid.igGridUpdating('setCellValue', 2, 'Units', 999);
        $grid.igGridUpdating('setCellValue', 2, 'Description', 'DESC');
        $grid.igGridUpdating('setCellValue', 3, 'Description', 'DESC');
        expect(cellsPending($grid)).toEqual([
            { type: 'cell', rowId: 2, col: 'Units', value: 999 },
            { type: 'cell', rowId: 2, col: 'Description', value: 'DESC' },
            { type: 'cell', rowId: 3, col: 'Description', value: 'DESC' },
        ]);
        expect(cell($grid, 2, 'Units').text()).toBe('999');
        expect(isModified($grid, 2)).toBe(true);

        $grid.igGrid('rollback', 2, true);

        expect(rowTexts($grid.igGrid('rowById', 2))).toEqual(before[2]);
        expect(isModified($grid, 2)).toBe(false);
        expect(cellsPending($grid)).toEqual([{ type: 'cell', rowId: 3, col: 'Description', value: 'DESC' }]);
        expect(cell($grid, 3, 'Description').text()).toBe('DESC');
        expect(isModified($grid, 3)).toBe(true);

        $grid.igGrid('rollback', 3, true);

        expect(rowTexts($grid.igGrid('rowById', 3))).toEqual(before[3]);
        expect(isModified($grid, 3)).toBe(false);
        expect(cellsPending($grid)).toEqual([]);
    });
});

describe('igGridUpdating rollback of every transaction', () => {
    it.each(['row', 'cell'])('clears every transaction and keeps the records with rollback(), in %s mode', async (editMode) => {
        const $grid = await productsGrid({ editMode });
        $grid.igGridUpdating('setCellValue', 1, 'Units', 101);
        $grid.igGridUpdating('updateRow', 2, { Units: 200 });
        $grid.igGridUpdating('addRow', { ID: 6, Units: 213, Description: 'Orange', Date: null, Price: 0.6 });
        $grid.igGridUpdating('deleteRow', 3);
        expect(pending($grid)).toEqual([['cell', 1], ['row', 2], ['newrow', 6], ['deleterow', 3]]);

        $grid.igGrid('rollback');

        expect(pending($grid)).toEqual([]);
        expect($grid.igGrid('allTransactions')).toEqual([]);
        expect($grid.igGrid('option', 'dataSource')).toEqual(products());
    });

    it('renders the records again when rollback is called with updateUI and no id', async () => {
        const $grid = await productsGrid();
        const before = rowTexts($grid.igGrid('rowById', 1));
        $grid.igGridUpdating('setCellValue', 1, 'Units', 101);
        $grid.igGridUpdating('addRow', { ID: 6, Units: 213, Description: 'Orange', Date: null, Price: 0.6 });
        $grid.igGridUpdating('deleteRow', 3);

        $grid.igGrid('rollback', null, true);

        expect(pending($grid)).toEqual([]);
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
        expect(rowTexts($grid.igGrid('rowById', 1))).toEqual(before);
        expect([isModified($grid, 1), $grid.igGrid('rowById', 3).hasClass('ui-iggrid-deletedrecord')]).toEqual([false, false]);
    });
});
