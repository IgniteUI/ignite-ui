// igGridAppendRowsOnDemand with igGridSorting: sorting keeps the loaded chunks, and appended rows
// are sorted and styled like the others, whether sorting and loading happen locally or remotely.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, dataRows, loadIgnite, waitForEvent } from '#harness';
import { numberedProducts } from '../../../data/northwind.js';
import { chunkIndex, ids, LOCAL_COUNT, loadMore, localGrid, productsServer, remoteGrid } from './load-more.js';

const $ = await loadIgnite({ modules: ['igGridAppendRowsOnDemand', 'igGridSorting'] });

/** The header of the ID column; clicking it sorts by ID. */
const idHeader = ($grid) => $(`#${$grid.attr('id')}_ID`);

/** The ID cell of the `index`-th rendered row. */
const idCell = ($grid, index) => dataRows($grid).eq(index).children('td').first();

const descending = (first, last) => ids(last, first).reverse();

/** Sorts by clicking the ID header and resolves once the (possibly remote) sort has rendered. */
async function sortById($grid) {
    const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
    await click(idHeader($grid));
    await sorted;
}

describe('igGridAppendRowsOnDemand with igGridSorting', () => {
    // Bug 167372: rows appended after sorting did not get the sorted column's style.
    it('sorts all the data, keeps the loaded chunks and styles appended rows (local)', async () => {
        // The data comes in descending id order, so sorting by ID changes what the chunks hold.
        const $grid = await localGrid({ data: numberedProducts(LOCAL_COUNT).reverse(), features: [{ name: 'Sorting' }] });
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(descending(LOCAL_COUNT, LOCAL_COUNT - 9));

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 10));
        expect(chunkIndex($grid)).toBe(1);

        await loadMore($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 15));
        expect(chunkIndex($grid)).toBe(2);
        expect(idCell($grid, 11).hasClass('ui-state-highlight')).toBe(true);
        expect(idCell($grid, 11).hasClass('ui-iggrid-colasc')).toBe(true);

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(descending(LOCAL_COUNT, LOCAL_COUNT - 14));
        expect(chunkIndex($grid)).toBe(2);
    });

    it('asks the server for the sorted chunks it has loaded (remote)', async () => {
        const requests = await productsServer();
        const $grid = await remoteGrid({ features: [{ name: 'Sorting', type: 'remote' }] });

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 5));

        await loadMore($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 10));
        expect(chunkIndex($grid)).toBe(1);
        expect(idCell($grid, 6).hasClass('ui-state-highlight')).toBe(true);
        expect(idCell($grid, 6).hasClass('ui-iggrid-colasc')).toBe(true);

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(descending(77, 68));
        expect(chunkIndex($grid)).toBe(1);
        const last = requests.at(-1);
        expect([last.get('$orderby'), last.get('$skip'), last.get('$top')]).toEqual(['ID desc', '0', '10']);
    });

    describe('sorting locally the rows of a remote grid', () => {
        function remoteGridSortedLocally() {
            return remoteGrid({
                features: [{ name: 'Sorting', type: 'local', columnSettings: [{ columnKey: 'ID', firstSortDirection: 'desc' }] }],
            });
        }

        // Bug 176770 (named in the product source): the local sort is applied again once a chunk arrives.
        it('sorts the appended chunk together with the loaded rows', async () => {
            await productsServer();
            const $grid = await remoteGridSortedLocally();

            await sortById($grid);

            expect(columnTexts($grid)).toEqual(descending(5, 1));

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(descending(10, 1));
            expect(chunkIndex($grid)).toBe(1);
            expect(idCell($grid, 6).hasClass('ui-state-highlight')).toBe(true);
            expect(idCell($grid, 6).hasClass('ui-iggrid-coldesc')).toBe(true);
        });

        // `_persistLocalSorting` is an internal switch of igGridAppendRowsOnDemand.
        it('drops the sort when a chunk is appended and _persistLocalSorting is off', async () => {
            await productsServer();
            const $grid = await remoteGridSortedLocally();
            $grid.data('igGridAppendRowsOnDemand')._persistLocalSorting = false;

            await sortById($grid);

            expect(columnTexts($grid)).toEqual(descending(5, 1));

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual([...descending(5, 1), ...ids(6, 10)]);
            expect(chunkIndex($grid)).toBe(1);
            expect(idCell($grid, 6).hasClass('ui-state-highlight')).toBe(false);
            expect(idCell($grid, 6).hasClass('ui-iggrid-coldesc')).toBe(false);
        });
    });
});
