// igGrid with igGridUpdating on the transactions of its $.ig.DataSource, without autoCommit (the
// grid's default): records edited in row edit mode and in cell edit mode, then commit of a record,
// rollback of a record and saveChanges; the same with aggregateTransactions; a record changed and
// then deleted, and a record added and then changed. igGridUpdating passes every value of the record
// to the data source's updateRow, so a record edited twice in row edit mode has one transaction with
// its latest values.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { productsGrid } from '../../grid/updating/data.js';
import { editCell } from '../../grid/updating/updating.js';
import { saveService } from '../dates/events.js';

await loadIgnite({ modules: ['igGridUpdating'] });

const UPDATE_URL = '/api/save';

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
