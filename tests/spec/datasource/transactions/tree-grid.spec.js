// igTreeGrid with igTreeGridUpdating on the transactions of its $.ig.TreeHierarchicalDataSource,
// without autoCommit: commit of a record writes every pending change of it to the record, a child
// added with addChild keeps the values of the updates made to it before it is committed, and a
// record edited twice in row edit mode has one transaction with its latest values.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { cell, row, tasksTreeGrid, treeGridOf } from '../../treegrid/treegrid.js';

await loadIgnite({ modules: ['igTreeGridUpdating'] });

/** The tasks, start and duration of record `id` of the tree grid's data source. */
function record($grid, id) {
    const { tasks, start, duration } = treeGridOf($grid).dataSource.findRecordByKey(id);
    return { tasks, start, duration };
}

/** The type and record of each pending transaction of the tree grid. */
const pending = ($grid) => treeGridOf($grid).pendingTransactions().map(({ type, rowId }) => [type, rowId]);

describe('igTreeGrid transactions without autoCommit', () => {
    // #2362: until it was fixed, commit of the record left every second change of it pending.
    it('writes every changed cell of a record, and no other, to the records with commit of the record', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating', editMode: 'cell' }] });
        $grid.igTreeGridUpdating('setCellValue', 2, 'tasks', 'Write the specification');
        $grid.igTreeGridUpdating('setCellValue', 2, 'duration', '4d');
        $grid.igTreeGridUpdating('setCellValue', 9, 'duration', '3d');

        treeGridOf($grid).commit(2);

        expect(pending($grid)).toEqual([['cell', 9]]);
        expect(record($grid, 2)).toEqual({ tasks: 'Write the specification', start: '6/5/2014', duration: '4d' });
        expect(record($grid, 9)).toEqual({ tasks: 'Preliminary Design', start: '6/17/2014', duration: '2d' });
        expect(cell($grid, row($grid, 2), 'duration').text()).toBe('4d');
    });

    it('keeps one transaction with the latest values of a record updated twice in row edit mode, which commit of the record writes to it', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('updateRow', 9, { tasks: 'Draft' });
        $grid.igTreeGridUpdating('updateRow', 9, { duration: '3d' });

        const transactions = treeGridOf($grid).pendingTransactions();
        expect(transactions).toHaveLength(1);
        expect(transactions[0]).toMatchObject({ type: 'row', rowId: 9, row: { id: 9, tasks: 'Draft', duration: '3d' } });

        treeGridOf($grid).commit(9);

        expect(pending($grid)).toEqual([]);
        expect(record($grid, 9)).toEqual({ tasks: 'Draft', start: '6/17/2014', duration: '3d' });
    });

    it('adds a child added with addChild with the values of an update made to it before commit', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('addChild', { id: 100, tasks: 'Support', start: '6/20/2014', finish: '6/30/2014', duration: '8d', progress: '0%' }, 4);
        $grid.igTreeGridUpdating('updateRow', 100, { duration: '9d' });

        const transactions = treeGridOf($grid).pendingTransactions();
        expect(transactions).toHaveLength(1);
        expect(transactions[0]).toMatchObject({ type: 'insertnode', rowId: 100, parentRowId: 4, row: { id: 100, tasks: 'Support', duration: '9d' } });

        treeGridOf($grid).commit(100);

        expect(pending($grid)).toEqual([]);
        expect(record($grid, 100)).toEqual({ tasks: 'Support', start: '6/20/2014', duration: '9d' });
        expect(treeGridOf($grid).dataSource.findRecordByKey(4).products.map(({ id }) => id)).toEqual([100]);
    });
});
