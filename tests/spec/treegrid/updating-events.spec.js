// igTreeGridUpdating's events while a child record is added, which fire as `igtreegridupdating<event>`:
// editRowStarting and editRowStarted when startAddChildFor starts it, with `rowAdding` true, and
// rowAdding and rowAdded when Done adds it, each with the parent's key in `parentID`.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, recordEvents } from '#harness';
import { doneButton } from '../grid/updating/updating.js';
import { levelOf, row, tasksTreeGrid } from './treegrid.js';
import { updatingEvent } from './updating.js';

await loadIgnite({ modules: ['igTreeGridUpdating'] });

/** A tree grid of the tasks, edited a row at a time with Done and Cancel. */
const rowEditedTasks = () => tasksTreeGrid({
    width: '800px',
    features: [{ name: 'Updating', editMode: 'row', showDoneCancelButtons: true }],
});

describe('igTreeGridUpdating events of adding a child', () => {
    it('fires editRowStarting and editRowStarted with rowAdding true and the parent\'s key in parentID when startAddChildFor starts adding a child', async () => {
        const $grid = await rowEditedTasks();
        const fired = recordEvents($grid, ['editRowStarting', 'editRowStarted', 'rowAdding', 'rowAdded'].map(updatingEvent));

        $grid.igTreeGridUpdating('startAddChildFor', 5, true);

        expect(fired.map(({ type, ui }) => [type, ui.rowAdding, ui.parentID])).toEqual([
            [updatingEvent('editRowStarting'), true, 5],
            [updatingEvent('editRowStarted'), true, 5],
        ]);
    });

    // Bug 218850: rowAdding and rowAdded of a child had no parentID.
    it('fires rowAdding and rowAdded with the parent\'s key in parentID when Done adds the child', async () => {
        const $grid = await rowEditedTasks();
        $grid.igTreeGridUpdating('startAddChildFor', 5, true);
        const fired = recordEvents($grid, ['rowAdding', 'rowAdded'].map(updatingEvent));

        await clickExactly(doneButton($grid));

        expect(fired.map(({ type, ui }) => [type, ui.parentID])).toEqual([
            [updatingEvent('rowAdding'), 5],
            [updatingEvent('rowAdded'), 5],
        ]);
        expect(row($grid, 15).prev().attr('data-id'), 'row above the added child').toBe('10');
        expect(levelOf(row($grid, 15))).toBe(2);
    });
});
