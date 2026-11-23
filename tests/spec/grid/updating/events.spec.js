// igGridUpdating's cell events: a value set in editCellStarting is the editor's and the record's, a
// value set in editCellEnding is the record's (also when the editor's value did not change), and
// editCellEnding has the value when an edit is cancelled.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, press, recordEvents } from '#harness';
import { cellCheckboxes, isCellChecked } from '../checkboxes/checkboxes.js';
import { discontinuedColumns, discontinuedProducts, productsGrid } from './data.js';
import { cell, editorValue, endEditWith, startEdit, updatingEvent } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** A grid of `discontinuedProducts()` edited a cell at a time; `updating` holds more of its options. */
function cellsGrid(updating = {}, options = {}) {
    return productsGrid({ editMode: 'cell', ...updating }, {
        width: '700px',
        columns: discontinuedColumns(),
        dataSource: discontinuedProducts(),
        ...options,
    });
}

describe('igGridUpdating cell events', () => {
    // Bug 211219: a value set in editCellStarting was not committed.
    it('edits and commits the value an editCellStarting handler sets', async () => {
        const $grid = await cellsGrid({
            editCellStarting(event, ui) {
                if (ui.columnKey === 'Discontinued') {
                    ui.value = true;
                }
            },
        }, { autoCommit: true });

        await clickExactly(cell($grid, 1, 'Discontinued'));

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editorValue($grid, 'Discontinued')).toBe(true);

        await clickExactly(cell($grid, 2, 'Units'));

        expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'cell', rowId: 1, col: 'Discontinued', value: true }]);
        expect($grid.igGrid('allTransactions')).toHaveLength(1);
        expect($grid.igGrid('findRecordByKey', 1).Discontinued).toBe(true);
        expect(isCellChecked(cellCheckboxes(cell($grid, 1, 'Discontinued'))[0])).toBe(true);
    });

    // Bug 212031: ui.value was undefined in editCellEnding when the edit was cancelled.
    it.each([
        ['endEdit(false, true)', ($grid) => $grid.igGridUpdating('endEdit', false, true)],
        ['Escape', () => press('{Escape}')],
    ])('has the value in editCellEnding when the edit is cancelled with %s', async (_, cancel) => {
        const $grid = await cellsGrid();
        const fired = recordEvents($grid, [updatingEvent('editCellEnding'), updatingEvent('editCellEnded')]);
        await startEdit($grid, 2, 'Units');

        await cancel($grid);

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(fired.map(({ type, ui }) => [type, ui.rowID, ui.columnKey, ui.value, ui.update])).toEqual([
            [updatingEvent('editCellEnding'), 2, 'Units', 15, false],
            [updatingEvent('editCellEnded'), 2, 'Units', 15, false],
        ]);
    });

    // Bug 212193: a value set in editCellEnding did not reach the record.
    it.each([
        ['typed and Enter is pressed', async ($grid) => {
            await startEdit($grid, 2, 'Units');
            await press('{Control>}a{/Control}12');
            await endEditWith($grid, '{Enter}');
        }],
        ['set with setCellValue and endEdit is called', async ($grid) => {
            $grid.igGridUpdating('startEdit', 2, 'Units');
            $grid.igGridUpdating('setCellValue', 2, 'Units', 12);
            $grid.igGridUpdating('endEdit', true, true);
        }],
    ])('commits the value an editCellEnding handler sets when a value is %s', async (_, edit) => {
        const $grid = await cellsGrid({
            editCellEnding(event, ui) {
                ui.value = 5;
            },
        });
        const fired = recordEvents($grid, [updatingEvent('editCellEnded')]);

        await edit($grid);

        expect(fired.map(({ ui }) => [ui.rowID, ui.columnKey, ui.value, ui.update])).toEqual([[2, 'Units', 5, true]]);
        expect(cell($grid, 2, 'Units').text()).toBe('5');
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'cell', rowId: 2, col: 'Units', value: 5 }]);
    });

    // Bug 212661: a value set in editCellEnding was ignored unless the editor's value had changed.
    it('commits the value an editCellEnding handler sets with update true when Enter ends an edit that changed nothing', async () => {
        const $grid = await cellsGrid({
            editCellEnding(event, ui) {
                if (ui.columnKey === 'Units') {
                    ui.value = -1;
                    ui.update = true;
                }
            },
        }, { autoCommit: true });
        await startEdit($grid, 2, 'Units');

        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 2, columnKey: 'Units', value: -1, update: true });
        expect(cell($grid, 2, 'Units').text()).toBe('-1');
        expect($grid.igGrid('findRecordByKey', 2).Units).toBe(-1);
    });
});
