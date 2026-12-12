// igGrid with igGridUpdating on the transactions of its $.ig.DataSource, without autoCommit (the
// grid's default): records edited in row edit mode and in cell edit mode, then commit of a record,
// rollback of a record and saveChanges; the same with aggregateTransactions; a record changed and
// then deleted, and a record added and then changed. igGridUpdating passes every value of the record
// to the data source's updateRow, so a record edited twice in row edit mode has one transaction with
// its latest values.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, renderedRecordIds, waitForEvent } from '#harness';
import { productsGrid } from '../../grid/updating/data.js';
import { cell, doneButton, editCell, replaceText, startEdit, updatingEvent } from '../../grid/updating/updating.js';
import { saveService } from '../dates/events.js';

await loadIgnite({ modules: ['igGridUpdating'] });

const UPDATE_URL = '/api/save';

/** Changes the text of `key` of record `id` in row edit mode with its editor, and clicks Done. */
async function editRow($grid, id, key, text) {
    await startEdit($grid, id, key);
    await replaceText($grid, key, text);
    const ended = waitForEvent($grid, updatingEvent('editRowEnded'));
    await clickExactly(doneButton($grid));
    await ended;
}

/** Calls the grid's saveChanges and resolves once the server has accepted the changes. */
function saved($grid) {
    return new Promise((resolve, reject) => {
        $grid.igGrid('saveChanges', resolve, (jqXHR, status, error) => reject(new Error(`saveChanges failed: ${status} ${error}`)));
    });
}

/** The ID, Units and Description of record `id` of the grid's data source. */
function record($grid, id) {
    const { ID, Units, Description } = $grid.data('igGrid').dataSource.findRecordByKey(id);
    return { ID, Units, Description };
}

/** Each transaction of `log` with its type, record and column, and the Units and Description of its row. */
function brief(log) {
    return log.map(({ type, rowId, col, value, row }) => (row ?
        { type, rowId, Units: row.Units, Description: row.Description } :
        { type, rowId, ...(col === undefined ? {} : { col, value }) }));
}

/** The pending and the accumulated transactions of the grid, in brief. */
function logs($grid) {
    return { pending: brief($grid.igGrid('pendingTransactions')), all: brief($grid.igGrid('allTransactions')) };
}

/** Whether the row of record `id` has the style of a changed record that is not committed. */
const isModified = ($grid, id) => $grid.igGrid('rowById', id).hasClass('ui-iggrid-modifiedrecord');

describe('igGrid row edit mode without autoCommit', () => {
    // #2362: until it was fixed, commit of the record committed the change and left the deletion
    // pending.
    it('commits the change and then the deletion of a record changed before it was deleted', async () => {
        const $grid = await productsGrid({ editMode: 'row' });
        await editRow($grid, 2, 'Units', '200');
        $grid.igGridUpdating('deleteRow', 2);
        expect(logs($grid).pending).toEqual([{ type: 'row', rowId: 2, Units: 200, Description: 'Hamburger' }, { type: 'deleterow', rowId: 2 }]);

        $grid.igGrid('commit', 2);

        expect(logs($grid).pending).toEqual([]);
        expect($grid.data('igGrid').dataSource.findRecordByKey(2)).toBeNull();
        expect(renderedRecordIds($grid)).toEqual(['1', '3', '4', '5']);
    });
});

describe('igGrid cell edit mode without autoCommit', () => {
    // #2362: until it was fixed, commit of the record left every second cell of it pending.
    it('writes every changed cell of a record, and no other, to the records with commit of the record', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        await editCell($grid, 2, 'Units', '200');
        await editCell($grid, 2, 'Description', 'Kiwi');
        $grid.igGridUpdating('setCellValue', 3, 'Units', 40);
        expect(logs($grid).pending).toEqual([
            { type: 'cell', rowId: 2, col: 'Units', value: 200 },
            { type: 'cell', rowId: 2, col: 'Description', value: 'Kiwi' },
            { type: 'cell', rowId: 3, col: 'Units', value: 40 },
        ]);

        $grid.igGrid('commit', 2);

        expect(logs($grid).pending).toEqual([{ type: 'cell', rowId: 3, col: 'Units', value: 40 }]);
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 200, Description: 'Kiwi' });
        expect(record($grid, 3)).toEqual({ ID: 3, Units: 4, Description: 'Beer' });
        expect([isModified($grid, 2), isModified($grid, 3)]).toEqual([false, true]);
    });

    it('restores every changed cell of a record with rollback of the record', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        await editCell($grid, 2, 'Units', '200');
        await editCell($grid, 2, 'Description', 'Kiwi');

        $grid.igGrid('rollback', 2, true);

        expect(logs($grid)).toEqual({ pending: [], all: [] });
        expect([cell($grid, 2, 'Units').text(), cell($grid, 2, 'Description').text()]).toEqual(['15', 'Hamburger']);
    });

    it('posts every changed cell, and commits them, with saveChanges', async () => {
        const posts = await saveService();
        const $grid = await productsGrid({ editMode: 'cell' }, { updateUrl: UPDATE_URL });
        await editCell($grid, 2, 'Units', '200');
        await editCell($grid, 2, 'Description', 'Kiwi');

        await saved($grid);

        expect(posts.map(brief)).toEqual([[
            { type: 'cell', rowId: 2, col: 'Units', value: 200 },
            { type: 'cell', rowId: 2, col: 'Description', value: 'Kiwi' },
        ]]);
        expect(logs($grid)).toEqual({ pending: [], all: [] });
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 200, Description: 'Kiwi' });
    });
});

describe('igGrid with aggregateTransactions', () => {
    // #2361: until it was fixed, the cell set back removed the change of the other cell from the
    // transactions saveChanges posts, and kept its own.
    it('posts the change of a cell of a record whose other cell was set back to its value, in cell edit mode', async () => {
        const posts = await saveService();
        const $grid = await productsGrid({ editMode: 'cell' }, { aggregateTransactions: true, updateUrl: UPDATE_URL });
        await editCell($grid, 2, 'Units', '200');
        await editCell($grid, 2, 'Description', 'Kiwi');
        await editCell($grid, 2, 'Description', 'Hamburger');

        const left = [{ type: 'cell', rowId: 2, col: 'Units', value: 200 }];
        expect(logs($grid)).toEqual({ pending: left, all: left });
        await saved($grid);

        expect(posts.map(brief)).toEqual([left]);
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 200, Description: 'Hamburger' });
    });
});
