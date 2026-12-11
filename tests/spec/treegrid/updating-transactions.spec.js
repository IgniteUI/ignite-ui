// igTreeGridUpdating's transactions: deleting a row logs one transaction for it, none for the rows
// under it, and the commit removes them all; rollback by id undoes an added and an updated record and
// keeps the other transactions; a child added with addChild is logged as an insertnode transaction
// with its parent and its values; the transaction of a row updated with updateRow leaves its child
// records out.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { taskColumns } from './data.js';
import { cell, row, rows, tasksTreeGrid, treeGridOf } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridUpdating'] });

/** The transactions of a tree grid, pending and committed. */
const transactions = ($grid) => $grid.igTreeGrid('allTransactions');

/** The types of the transactions of a tree grid, in order. */
const typesOf = ($grid) => transactions($grid).map(({ type }) => type);

describe('igTreeGridUpdating transactions', () => {
    it('logs one deleterow transaction for a root row deleted with deleteRow, none for the rows under it, and removes them all on commit', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('deleteRow', 0);

        expect(row($grid, 0).hasClass('ui-iggrid-deletedrecord'), 'row 0 marked deleted').toBe(true);
        expect(transactions($grid).map(({ type, rowId }) => ({ type, rowId }))).toEqual([{ type: 'deleterow', rowId: 0 }]);

        $grid.igTreeGrid('commit');

        expect(treeGridOf($grid).allRows(), 'rows of the grid').toHaveLength(0);
        expect(rows($grid), 'rendered rows').toHaveLength(0);
    });

    it('removes a record added with addRow and restores one updated with updateRow on rollback by id, and keeps the transaction of a deleted record', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating', enableAddRow: true }] });
        $grid.igTreeGridUpdating('addRow', { id: 1000, tasks: 'Project Plan', start: '6/2/2014', finish: '8/22/2014', duration: '60d', progress: '32%' });
        $grid.igTreeGridUpdating('deleteRow', 5);
        $grid.igTreeGridUpdating('updateRow', 1, { tasks: 'Test' });
        expect(typesOf($grid), 'transactions before rollback').toEqual(['newrow', 'deleterow', 'row']);
        expect(row($grid, 1000), 'row of the added record').toHaveLength(1);
        expect(cell($grid, row($grid, 1), 'tasks').text(), 'updated cell').toBe('Test');

        $grid.igTreeGrid('rollback', 1000, true);

        expect(typesOf($grid), 'transactions after the rollback of 1000').toEqual(['deleterow', 'row']);
        expect(row($grid, 1000), 'row of the added record').toHaveLength(0);

        $grid.igTreeGrid('rollback', 1, true);

        expect(typesOf($grid), 'transactions after the rollback of 1').toEqual(['deleterow']);
        expect($grid.igTreeGrid('getCellValue', 1, 'tasks')).toBe('Planning');
        expect(cell($grid, row($grid, 1), 'tasks').text(), 'restored cell').toBe('Planning');
    });

    // Bug 216727.
    it('logs a child added with addChild as an insertnode transaction with its parent and its values, dates as dates', async () => {
        const $grid = await tasksTreeGrid({
            width: '800px',
            height: '300px',
            autoCommit: true,
            columns: taskColumns().map((column) => (['start', 'finish'].includes(column.key) ? { ...column, dataType: 'date' } : column)),
            features: [{ name: 'Updating' }],
        });

        $grid.igTreeGridUpdating('addChild', {
            id: 100, tasks: 'support', start: new Date(2016, 0, 1), finish: new Date(2016, 1, 2), duration: '5d', progress: '10%',
        }, 4);

        expect(transactions($grid)).toHaveLength(1);
        expect(transactions($grid)[0]).toMatchObject({
            type: 'insertnode',
            rowId: 100,
            parentRowId: 4,
            row: { id: 100, tasks: 'support', start: new Date(2016, 0, 1), finish: new Date(2016, 1, 2), duration: '5d', progress: '10%' },
        });
    });

    // Bug 221699.
    it('leaves the child records out of the transaction of a row updated with updateRow', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('updateRow', 5, { tasks: 'Redesign' });

        expect(transactions($grid)).toHaveLength(1);
        expect(transactions($grid)[0]).toMatchObject({ type: 'row', rowId: 5, row: { id: 5, tasks: 'Redesign' } });
        expect(transactions($grid)[0].row.products, 'child records in the transaction').toBeUndefined();
    });
});
