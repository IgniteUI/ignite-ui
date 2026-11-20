// igGridAppendRowsOnDemand with `loadTrigger: 'auto'`: the grid loads chunks until its rows fill it,
// then the next one whenever the user scrolls to the end of the rows. No button.
import { describe, expect, it } from 'vitest';
import { columnTexts, loadIgnite, nextFrame, recordEvents, waitForEvent } from '#harness';
import { CHUNK, chunkIndex, ids, loadMoreButton, localGrid, productsServer, remoteGrid, scrollToNextChunk } from './load-more.js';

await loadIgnite({ modules: ['igGridAppendRowsOnDemand'] });

const REQUEST_EVENTS = ['iggridappendrowsondemandrowsrequesting', 'iggridappendrowsondemandrowsrequested'];

const auto = { appendRows: { loadTrigger: 'auto' } };

describe('igGridAppendRowsOnDemand loading on scroll', () => {
    describe('with local data', () => {
        it('loads chunks until the rows fill the grid, and renders no button', async () => {
            const $grid = await localGrid(auto);

            expect(loadMoreButton($grid)).toHaveLength(0);
            // See localGrid: three chunks fill the grid, two do not.
            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(chunkIndex($grid)).toBe(2);
            expect($grid.outerHeight()).toBeGreaterThan($grid.igGrid('scrollContainer').height());
        });

        it('appends the next chunk when the user scrolls to the end', async () => {
            const $grid = await localGrid(auto);
            const fired = recordEvents($grid, REQUEST_EVENTS);

            await scrollToNextChunk($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 20));
            expect(chunkIndex($grid)).toBe(3);
            expect(fired.map(({ type, ui }) => [type, ui.chunkIndex, ui.chunkSize])).toEqual([
                [REQUEST_EVENTS[0], 3, CHUNK],
                [REQUEST_EVENTS[1], 3, CHUNK],
            ]);
            expect(fired[1].ui.rows.map((row) => String(row.ID))).toEqual(ids(16, 20));
        });
    });

    describe('with remote data', () => {
        it('requests chunks until the rows fill the grid, and no more', async () => {
            const requests = await productsServer();
            const $grid = await remoteGrid(auto);

            await expect.poll(() => chunkIndex($grid)).toBe(2);
            // A request the grid sends after the third chunk would be on its way by now.
            await nextFrame();

            expect(columnTexts($grid)).toEqual(ids(1, 15));
            expect(loadMoreButton($grid)).toHaveLength(0);
            expect(requests.map((query) => query.get('$skip'))).toEqual(['0', '5', '10']);
        });

        it('requests the next chunk when the user scrolls to the end', async () => {
            const requests = await productsServer();
            const $grid = await remoteGrid(auto);
            await expect.poll(() => chunkIndex($grid)).toBe(2);
            const fired = recordEvents($grid, REQUEST_EVENTS);
            const requested = waitForEvent($grid, REQUEST_EVENTS[1]);

            await scrollToNextChunk($grid);
            const { ui } = await requested;

            expect(ui.chunkIndex).toBe(3);
            expect(ui.chunkSize).toBe(CHUNK);
            expect(ui.rows.map((row) => String(row.ID))).toEqual(ids(16, 20));
            expect(fired.map(({ type, ui: args }) => [type, args.chunkIndex])).toEqual([[REQUEST_EVENTS[0], 3], [REQUEST_EVENTS[1], 3]]);
            expect(chunkIndex($grid)).toBe(3);
            expect(columnTexts($grid)).toEqual(ids(1, 20));
            expect(requests).toHaveLength(4);
        });
    });
});
