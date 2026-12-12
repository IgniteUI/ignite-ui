// igGrid with igGridUpdating on the transactions of its $.ig.DataSource, without autoCommit (the
// grid's default): records edited in row edit mode and in cell edit mode, then commit of a record,
// rollback of a record and saveChanges; the same with aggregateTransactions; a record changed and
// then deleted, and a record added and then changed. igGridUpdating passes every value of the record
// to the data source's updateRow, so a record edited twice in row edit mode has one transaction with
// its latest values.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, renderedRecordIds, waitForEvent } from '#harness';
import { productsGrid } from '../../grid/updating/data.js';
import { cancelButton, cell, doneButton, editCell, replaceText, startEdit, updatingEvent } from '../../grid/updating/updating.js';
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
    const edited = { type: 'row', rowId: 2, Units: 200, Description: 'Kiwi' };

    it('keeps one transaction with the latest values of a record edited twice, which commit of the record writes to it', async () => {
        const $grid = await productsGrid({ editMode: 'row' });
        await editRow($grid, 2, 'Units', '200');
        await editRow($grid, 2, 'Description', 'Kiwi');

        expect(logs($grid)).toEqual({ pending: [edited], all: [edited] });
        expect([cell($grid, 2, 'Units').text(), cell($grid, 2, 'Description').text()]).toEqual(['200', 'Kiwi']);
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 15, Description: 'Hamburger' });

        $grid.igGrid('commit', 2);

        expect(logs($grid)).toEqual({ pending: [], all: [edited] });
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 200, Description: 'Kiwi' });
        expect(isModified($grid, 2)).toBe(false);
    });

    it('keeps the transaction of a record as it was when a later edit of it is cancelled', async () => {
        const $grid = await productsGrid({ editMode: 'row' });
        await editRow($grid, 2, 'Units', '200');
        await startEdit($grid, 2, 'Description');
        await replaceText($grid, 'Description', 'Kiwi');

        const ended = waitForEvent($grid, updatingEvent('editRowEnded'));
        await clickExactly(cancelButton($grid));
        await ended;

        const pending = { type: 'row', rowId: 2, Units: 200, Description: 'Hamburger' };
        expect(logs($grid)).toEqual({ pending: [pending], all: [pending] });
        expect([cell($grid, 2, 'Units').text(), cell($grid, 2, 'Description').text()]).toEqual(['200', 'Hamburger']);
    });

    it('restores a record edited twice with rollback of the record', async () => {
        const $grid = await productsGrid({ editMode: 'row' });
        await editRow($grid, 2, 'Units', '200');
        await editRow($grid, 2, 'Description', 'Kiwi');

        $grid.igGrid('rollback', 2, true);

        expect(logs($grid)).toEqual({ pending: [], all: [] });
        expect([cell($grid, 2, 'Units').text(), cell($grid, 2, 'Description').text()]).toEqual(['15', 'Hamburger']);
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 15, Description: 'Hamburger' });
    });

    it('posts one transaction with both changes of a record edited twice, and commits it, with saveChanges', async () => {
        const posts = await saveService();
        const $grid = await productsGrid({ editMode: 'row' }, { updateUrl: UPDATE_URL });
        await editRow($grid, 2, 'Units', '200');
        await editRow($grid, 2, 'Description', 'Kiwi');

        await saved($grid);

        expect(posts.map(brief)).toEqual([[edited]]);
        expect(logs($grid)).toEqual({ pending: [], all: [] });
        expect(record($grid, 2)).toEqual({ ID: 2, Units: 200, Description: 'Kiwi' });
    });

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

    it('adds to the record it adds the values of an edit made before it was committed', async () => {
        const $grid = await productsGrid({ editMode: 'row' });
        $grid.igGridUpdating('addRow', { ID: 6, Units: 213, Description: 'Orange', Date: null, Price: 0.6 });
        await editRow($grid, 6, 'Units', '1');

        expect(logs($grid).pending).toEqual([{ type: 'newrow', rowId: 6, Units: 1, Description: 'Orange' }]);

        $grid.igGrid('commit', 6);

        expect(logs($grid).pending).toEqual([]);
        expect(record($grid, 6)).toEqual({ ID: 6, Units: 1, Description: 'Orange' });
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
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

    // The Date column is read-only here: the date editor gives a new Date object, which the data
    // source compares with the record's by identity, so a record whose date was edited never counts
    // as set back to its values.
    it('keeps the transaction of a record while one of its values differs from the record, and drops it once all are back, in row edit mode', async () => {
        const posts = await saveService();
        const $grid = await productsGrid(
            { editMode: 'row', columnSettings: [{ columnKey: 'Date', readOnly: true }] },
            { aggregateTransactions: true, updateUrl: UPDATE_URL },
        );
        await editRow($grid, 2, 'Units', '200');
        await editRow($grid, 3, 'Units', '40');
        await editRow($grid, 2, 'Description', 'Kiwi');
        await editRow($grid, 2, 'Description', 'Hamburger');

        const record3 = { type: 'row', rowId: 3, Units: 40, Description: 'Beer' };
        let expected = [{ type: 'row', rowId: 2, Units: 200, Description: 'Hamburger' }, record3];
        expect(logs($grid)).toEqual({ pending: expected, all: expected });

        await editRow($grid, 2, 'Units', '15');

        expected = [record3];
        expect(logs($grid)).toEqual({ pending: expected, all: expected });
        expect(isModified($grid, 2)).toBe(true);
        await saved($grid);
        expect(posts.map(brief)).toEqual([expected]);
        expect([record($grid, 2), record($grid, 3)]).toEqual([{ ID: 2, Units: 15, Description: 'Hamburger' }, { ID: 3, Units: 40, Description: 'Beer' }]);
    });
});
