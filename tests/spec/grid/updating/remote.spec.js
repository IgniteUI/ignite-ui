// igGridUpdating with updateUrl: saveChanges posts the transactions to the server, and the feature's
// saveChangesSuccessHandler or saveChangesErrorHandler is called with the outcome. The server is a
// fake endpoint (the old page faked it with jquery-mockjax).
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { productsGrid } from './data.js';
import { deleteRow } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

const UPDATE_URL = '/api/updating/save';

/** A grid that posts its changes to UPDATE_URL and records what its handlers are called with. */
async function savingGrid() {
    const handled = [];
    const $grid = await productsGrid({
        saveChangesSuccessHandler: (data) => handled.push({ handler: 'success', data }),
        saveChangesErrorHandler: (jqXHR, textStatus) => handled.push({ handler: 'error', status: jqXHR.status, textStatus }),
    }, { updateUrl: UPDATE_URL });
    return { $grid, handled };
}

/** Answers every post to UPDATE_URL with `response()` and records the transactions posted. */
async function fakeServer(response) {
    const posted = [];
    await fakeRemote(http.post(UPDATE_URL, async ({ request }) => {
        posted.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
        return response();
    }));
    return posted;
}

describe('igGridUpdating saving to updateUrl', () => {
    it('posts a deleted record on saveChanges, calls saveChangesSuccessHandler and removes the record', async () => {
        const posted = await fakeServer(() => HttpResponse.json({ Success: true }));
        const { $grid, handled } = await savingGrid();
        await deleteRow($grid, 1);
        expect($grid.igGrid('rowById', 1).hasClass('ui-iggrid-deletedrecord')).toBe(true);

        $grid.igGrid('saveChanges');

        await expect.poll(() => handled).toEqual([{ handler: 'success', data: { Success: true } }]);
        expect(posted).toEqual([[expect.objectContaining({ type: 'deleterow', rowId: 1 })]]);
        expect($grid.igGrid('rowById', 1)).toHaveLength(0);
        expect($grid.igGrid('pendingTransactions')).toEqual([]);
    });

    it('calls saveChangesErrorHandler when the server fails, and keeps the deleted record marked', async () => {
        const posted = await fakeServer(() => new HttpResponse(null, { status: 500 }));
        const { $grid, handled } = await savingGrid();
        await deleteRow($grid, 1);

        $grid.igGrid('saveChanges');

        await expect.poll(() => handled).toEqual([{ handler: 'error', status: 500, textStatus: 'error' }]);
        expect(posted).toEqual([[expect.objectContaining({ type: 'deleterow', rowId: 1 })]]);
        expect($grid.igGrid('rowById', 1).hasClass('ui-iggrid-deletedrecord')).toBe(true);
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'deleterow', rowId: 1 }]);
    });
});
