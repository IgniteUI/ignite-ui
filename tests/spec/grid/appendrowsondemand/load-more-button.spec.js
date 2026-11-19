// igGridAppendRowsOnDemand with `loadTrigger: 'button'`: the "Load more data" button under the rows
// appends the next chunk, from local data or from the server.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, dataRows, fixture, loadIgnite, recordEvents, track, uniqueId, waitForEvent } from '#harness';
import { CHUNK, chunkIndex, ids, loadMore, loadMoreButton, localGrid, productsServer, remoteGrid } from './load-more.js';

const $ = await loadIgnite({ modules: ['igGridAppendRowsOnDemand'] });

const REQUEST_EVENTS = ['iggridappendrowsondemandrowsrequesting', 'iggridappendrowsondemandrowsrequested'];

/** The events' types and the parts of their arguments the specs compare. */
function summarize(events) {
    return events.map(({ type, ui }) => ({
        type,
        chunkIndex: ui.chunkIndex,
        chunkSize: ui.chunkSize,
        ...(ui.rows ? { rows: ui.rows.map((row) => String(row.ID)) } : {}),
    }));
}

describe('igGridAppendRowsOnDemand load more button', () => {
    describe('with local data', () => {
        it('renders the first chunk with the button under it', async () => {
            const $grid = await localGrid();

            expect(loadMoreButton($grid)).toHaveLength(1);
            expect(loadMoreButton($grid)[0]).toBeVisible();
            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(chunkIndex($grid)).toBe(0);
        });

        it('appends the next chunk on every click, with rowsRequesting and rowsRequested', async () => {
            const $grid = await localGrid();
            const fired = recordEvents($grid, REQUEST_EVENTS);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 10));
            expect($grid.igGrid('allRows')).toHaveLength(10);
            expect(chunkIndex($grid)).toBe(1);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(chunkIndex($grid)).toBe(2);
            expect(summarize(fired)).toEqual([
                { type: REQUEST_EVENTS[0], chunkIndex: 1, chunkSize: CHUNK },
                { type: REQUEST_EVENTS[1], chunkIndex: 1, chunkSize: CHUNK, rows: ids(6, 10) },
                { type: REQUEST_EVENTS[0], chunkIndex: 2, chunkSize: CHUNK },
                { type: REQUEST_EVENTS[1], chunkIndex: 2, chunkSize: CHUNK, rows: ids(11, 15) },
            ]);
        });

        it('goes back to the first chunk when the grid binds again', async () => {
            const $grid = await localGrid();
            await loadMore($grid);
            await loadMore($grid);

            $grid.igGrid('dataBind');

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(chunkIndex($grid)).toBe(0);
            expect(loadMoreButton($grid)).toHaveLength(1);
        });

        it('loads nothing when rowsRequesting is cancelled, and loads on the next click', async () => {
            const $grid = await localGrid();
            const fired = recordEvents($grid, REQUEST_EVENTS);
            $grid.one(REQUEST_EVENTS[0], () => false);

            await click(loadMoreButton($grid));

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(chunkIndex($grid)).toBe(0);
            expect(fired.map(({ type }) => type)).toEqual([REQUEST_EVENTS[0]]);

            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(ids(1, 10));
            expect(chunkIndex($grid)).toBe(1);

            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(chunkIndex($grid)).toBe(2);
        });

        it('appends the next chunk with nextChunk, without the request events', async () => {
            const $grid = await localGrid();
            const fired = recordEvents($grid, REQUEST_EVENTS);

            $grid.igGridAppendRowsOnDemand('nextChunk');

            expect(columnTexts($grid)).toEqual(ids(1, 10));
            expect(chunkIndex($grid)).toBe(1);

            $grid.igGridAppendRowsOnDemand('nextChunk');

            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(chunkIndex($grid)).toBe(2);
            expect(fired.map(({ type }) => type)).toEqual([]);
        });
    });

    describe('with remote data', () => {
        it('requests one chunk at a time and appends it', async () => {
            const requests = await productsServer();
            const $grid = await remoteGrid();
            const fired = recordEvents($grid, REQUEST_EVENTS);

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(chunkIndex($grid)).toBe(0);
            expect(loadMoreButton($grid)).toHaveLength(1);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 10));
            expect(chunkIndex($grid)).toBe(1);
            expect(summarize(fired)).toEqual([
                { type: REQUEST_EVENTS[0], chunkIndex: 1, chunkSize: CHUNK },
                { type: REQUEST_EVENTS[1], chunkIndex: 1, chunkSize: CHUNK, rows: ids(6, 10) },
            ]);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(chunkIndex($grid)).toBe(2);
            expect(requests.map((query) => [query.get('$skip'), query.get('$top')])).toEqual([['0', '5'], ['5', '5'], ['10', '5']]);
        });

        it('goes back to the first chunk when the grid binds again', async () => {
            await productsServer();
            const $grid = await remoteGrid();
            await loadMore($grid);
            await loadMore($grid);

            const rebound = waitForEvent($grid, 'iggriddatarendered');
            $grid.igGrid('dataBind');
            await rebound;

            expect(columnTexts($grid)).toEqual(ids(1, 5));
            expect(chunkIndex($grid)).toBe(0);
            expect(loadMoreButton($grid)).toHaveLength(1);
        });

        // Bug 243718: a grid without a height threw while it initialized.
        it('renders the button in a grid without a height', async () => {
            await productsServer();
            const $grid = await remoteGrid({ height: null });

            expect(dataRows($grid)).toHaveLength(CHUNK);
            expect(loadMoreButton($grid)[0]).toBeVisible();
        });
    });

    // Bug 219915: a grid created on a table that is not in the page yet (Durandal and other SPA
    // frameworks do that) rendered a button that did not work.
    it('renders a working button in a grid created outside the page', async () => {
        const $wrapper = $('<div></div>');
        const $grid = $('<table></table>').attr('id', uniqueId('grid')).appendTo($wrapper);
        track($grid, 'igGrid');
        $grid.igGrid({
            autoCommit: true,
            primaryKey: 'id',
            width: 500,
            height: 400,
            dataSource: Array.from({ length: 100 }, (_, id) => ({ id, Name: 'John Smith', Age: 45 })),
            columns: [
                { headerText: 'id', key: 'id', dataType: 'number', width: 200 },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                { headerText: 'Age', key: 'Age', dataType: 'number', width: 200 },
            ],
            features: [{ name: 'AppendRowsOnDemand', chunkSize: 5, loadTrigger: 'button' }],
        });
        $wrapper.appendTo(fixture());
        const $button = loadMoreButton($grid);

        expect($button.attr('type')).toBe('button');
        expect($button.val()).toBe('Load more data');
        expect($button.data('igButton')).toBeTruthy();
        for (const name of ['ui-button', 'ui-igbutton', 'ui-widget', 'ui-widget-content', 'ui-corner-all', 'ui-state-default']) {
            expect($button.hasClass(name), name).toBe(true);
        }
        expect($button.attr('aria-disabled')).toBe('false');
        expect($button.css('width')).toBe('500px');
        expect(dataRows($grid)).toHaveLength(5);

        await click($button);

        expect(dataRows($grid)).toHaveLength(10);
    });
});
