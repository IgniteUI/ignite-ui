// igTreeGridUpdating's "Add new row": shown by default and with enableAddRow, not with enableAddRow
// false, and across all columns in an empty tree grid created on a <div>; startAddRowEdit shows an
// editor in every column. The primary key it generates is one no record has, also when the record
// added last is on another page.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { addRowButton, cancelButton, doneButton, editorValue, keyOf, newRows } from '../grid/updating/updating.js';
import { createTreeGrid, renderedIds, tasksTreeGrid } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridUpdating', 'igTreeGridPaging'] });

/** The igTreeGridUpdating instance of a tree grid, for the methods that return a value. */
const updating = ($grid) => $grid.data('igTreeGridUpdating');

describe('igTreeGridUpdating "Add new row"', () => {
    it.each([
        ['shows', 'by default', {}, 1],
        ['shows', 'with enableAddRow', { enableAddRow: true }, 1],
        ['does not show', 'with enableAddRow false', { enableAddRow: false }, 0],
    ])('%s "Add new row" above the rows %s', async (_, __, options, count) => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating', ...options }] });

        expect(addRowButton($grid)).toHaveLength(count);
        if (count) {
            expect(addRowButton($grid).text()).toBe('Add new row');
        }
    });

    it('starts adding a record with startAddRowEdit, with an editor in every column', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating', enableAddRow: true }] });

        $grid.igTreeGridUpdating('startAddRowEdit');

        expect(updating($grid).isEditing(), 'adding').toBe(true);
        expect(newRows($grid).children('td.ui-iggrid-editingcell:visible').map((_, td) => keyOf($grid, td)).get())
            .toEqual(['id', 'tasks', 'start', 'finish', 'duration', 'progress']);
        expect(newRows($grid).find('input.ui-igedit-input'), 'editors').toHaveLength(6);
    });

    // Bug 218714.
    it('shows "Add new row" across all columns in an empty tree grid created on a <div>', async () => {
        const $grid = await createTreeGrid({
            dataSource: [],
            primaryKey: 'employeeId',
            foreignKey: 'supervisorId',
            autoGenerateColumns: false,
            autoCommit: true,
            columns: [
                { headerText: 'ID', key: 'employeeId', width: '150px', dataType: 'number' },
                { headerText: 'First', key: 'firstName', width: '150px', dataType: 'string' },
                { headerText: 'Last', key: 'lastName', width: '150px', dataType: 'string' },
            ],
            features: [{ name: 'Updating', editMode: 'row', enableDeleteRow: true, enableAddRow: true }],
        }, { tag: 'div' });

        expect(addRowButton($grid)).toHaveLength(1);
        expect(addRowButton($grid).is(':visible'), '"Add new row" shown').toBe(true);
        expect(addRowButton($grid).prop('colSpan')).toBe(3);
    });

    // Bug 232365: the key of the record added last was generated again once that record was on
    // another page.
    it('generates a key no record has when the record added last is on another page, and the same key after Cancel', async () => {
        const $grid = await createTreeGrid({
            columns: [
                { headerText: 'ID', key: 'id', width: '120px', dataType: 'number' },
                { headerText: 'Tasks', key: 'tasks', width: '250px', dataType: 'string' },
            ],
            autoGenerateColumns: false,
            autoCommit: true,
            dataSource: [{ id: 1, tasks: 'Planning' }, { id: 2, tasks: 'Write a specification' }],
            primaryKey: 'id',
            features: [{ name: 'Updating' }, { name: 'Paging', pageSize: 2 }],
            width: '800px',
        });

        $grid.igTreeGridUpdating('startAddRowEdit');
        expect(editorValue($grid, 'id'), 'first key').toBe(3);
        await clickExactly(doneButton($grid));
        expect(renderedIds($grid), 'rows of the page with the added record').toEqual([3]);

        $grid.igTreeGridPaging('pageIndex', 0);
        expect(renderedIds($grid), 'rows of the first page').toEqual([1, 2]);
        $grid.igTreeGridUpdating('startAddRowEdit');

        expect(editorValue($grid, 'id'), 'second key').toBe(4);

        await clickExactly(cancelButton($grid));
        $grid.igTreeGridUpdating('startAddRowEdit');

        expect(editorValue($grid, 'id'), 'key after Cancel').toBe(4);
    });
});
