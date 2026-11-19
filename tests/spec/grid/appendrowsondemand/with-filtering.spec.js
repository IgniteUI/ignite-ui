// igGridAppendRowsOnDemand with igGridFiltering, and with filtering and sorting together: chunks
// hold filtered records, a new filter starts again from the first chunk, and loading keeps working
// after sorting.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, loadIgnite, waitForEvent } from '#harness';
import { numberedProducts } from '../../../data/northwind.js';
import {
    chunkIndex, ids, LOCAL_COUNT, loadMore, localGrid, productsServer, REMOTE_COUNT, remoteGrid, scrollToNextChunk,
} from './load-more.js';

const $ = await loadIgnite({ modules: ['igGridAppendRowsOnDemand', 'igGridFiltering', 'igGridSorting'] });

/** Ids 1…count; every seventh (1, 8, 15, …) is discontinued (see numberedProducts). */
const discontinued = (count) => numberedProducts(count).filter((p) => p.Discontinued).map((p) => String(p.ID));
const available = (count) => numberedProducts(count).filter((p) => !p.Discontinued).map((p) => String(p.ID));

/** The Discontinued column of the rendered rows. */
const discontinuedTexts = ($grid) => columnTexts($grid, 3);

const byDiscontinued = (value) => [{ fieldName: 'Discontinued', expr: value, cond: String(value) }];

/** Filters and, for remote filtering, resolves once the filtered rows have rendered. */
async function filter($grid, expressions) {
    const rendered = waitForEvent($grid, 'iggriddatarendered');
    $grid.igGridFiltering('filter', expressions);
    await rendered;
}

const pageCount = ($grid) => $grid.data('igGrid').dataSource.pageCount();

describe('igGridAppendRowsOnDemand with igGridFiltering', () => {
    it('loads chunks of the filtered records and starts again on a new filter (local)', async () => {
        const $grid = await localGrid({ features: [{ name: 'Filtering' }] });
        expect(pageCount($grid)).toBe(LOCAL_COUNT / 5);

        $grid.igGridFiltering('filter', byDiscontinued(true));

        expect(pageCount($grid)).toBe(Math.ceil(discontinued(LOCAL_COUNT).length / 5));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 10));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 15));
        expect(discontinuedTexts($grid)).toEqual(Array(15).fill('true'));

        $grid.igGridFiltering('filter', byDiscontinued(false));

        expect(chunkIndex($grid)).toBe(0);
        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).slice(0, 5));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).slice(0, 10));
        expect(chunkIndex($grid)).toBe(1);
    });

    it('requests chunks of the filtered records and starts again on a new filter (remote)', async () => {
        const requests = await productsServer();
        const $grid = await remoteGrid({ features: [{ name: 'Filtering' }] });
        expect(pageCount($grid)).toBe(Math.ceil(REMOTE_COUNT / 5));

        await filter($grid, byDiscontinued(false));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(available(REMOTE_COUNT).slice(0, 10));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(available(REMOTE_COUNT).slice(0, 15));
        expect(discontinuedTexts($grid)).toEqual(Array(15).fill('false'));
        expect(requests.at(-1).get('$filter')).toBe('Discontinued eq false');

        await filter($grid, byDiscontinued(true));

        expect(chunkIndex($grid)).toBe(0);
        expect(columnTexts($grid)).toEqual(discontinued(REMOTE_COUNT).slice(0, 5));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(discontinued(REMOTE_COUNT).slice(0, 10));
        expect(chunkIndex($grid)).toBe(1);
        expect(discontinuedTexts($grid)).toEqual(Array(10).fill('true'));
    });

    describe('filtering locally the rows of a remote grid', () => {
        const remoteGridFilteredLocally = () => remoteGrid({ features: [{ name: 'Filtering', type: 'local' }] });

        // Bug 176770 (named in the product source): the local filter is applied again once a chunk arrives.
        it('filters every chunk it appends', async () => {
            await productsServer();
            const $grid = await remoteGridFilteredLocally();

            $grid.igGridFiltering('filter', byDiscontinued(true));

            expect(columnTexts($grid)).toEqual(['1']);
            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(['1', '8']);
            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(['1', '8', '15']);
            expect(discontinuedTexts($grid)).toEqual(['true', 'true', 'true']);
        });

        // `_persistLocalFiltering` is an internal switch of igGridAppendRowsOnDemand.
        it('drops the filter when a chunk is appended and _persistLocalFiltering is off', async () => {
            await productsServer();
            const $grid = await remoteGridFilteredLocally();
            $grid.data('igGridAppendRowsOnDemand')._persistLocalFiltering = false;

            $grid.igGridFiltering('filter', byDiscontinued(true));

            expect(columnTexts($grid)).toEqual(['1']);
            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(ids(1, 10));
            await loadMore($grid);
            expect(columnTexts($grid)).toEqual(ids(1, 15));
        });
    });
});

// Bug 185524: changing the filter after sorting stopped igGridAppendRowsOnDemand from loading.
describe('igGridAppendRowsOnDemand with igGridFiltering and igGridSorting', () => {
    /** The data comes in descending id order, so sorting by ID changes what the chunks hold. */
    const reversed = () => numberedProducts(LOCAL_COUNT).reverse();
    const features = [{ name: 'Sorting' }, { name: 'Filtering' }];
    const sortById = ($grid) => click($(`#${$grid.attr('id')}_ID`));

    it('keeps loading with the button after a sort and a new filter (local)', async () => {
        const $grid = await localGrid({ data: reversed(), features });

        $grid.igGridFiltering('filter', byDiscontinued(false));
        for (let i = 0; i < 4; i++) {
            await loadMore($grid);
        }
        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).reverse().slice(0, 25));
        expect(chunkIndex($grid)).toBe(4);

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).slice(0, 25));
        expect(chunkIndex($grid)).toBe(4);

        $grid.igGridFiltering('filter', byDiscontinued(true));

        expect(chunkIndex($grid)).toBe(0);
        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 5));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 10));
        expect(chunkIndex($grid)).toBe(1);
    });

    it('keeps loading on scroll after a sort and a new filter (local)', async () => {
        // Once a filter is applied, igGridFiltering adds a footer (about 56px) with the number of
        // matching records. At 500px, three chunks fill the grid with and without it, two do not.
        const $grid = await localGrid({ data: reversed(), features, appendRows: { loadTrigger: 'auto' }, height: '500px' });
        expect(chunkIndex($grid)).toBe(2);

        $grid.igGridFiltering('filter', byDiscontinued(false));

        expect(chunkIndex($grid)).toBe(2);
        $grid.igGridAppendRowsOnDemand('nextChunk');
        $grid.igGridAppendRowsOnDemand('nextChunk');
        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).reverse().slice(0, 25));
        expect(chunkIndex($grid)).toBe(4);

        await sortById($grid);

        expect(columnTexts($grid)).toEqual(available(LOCAL_COUNT).slice(0, 25));
        expect(chunkIndex($grid)).toBe(4);

        $grid.igGridFiltering('filter', byDiscontinued(true));

        // The filtered rows start from the first chunk and fill the grid again.
        expect(chunkIndex($grid)).toBe(2);
        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 15));

        await scrollToNextChunk($grid);

        expect(columnTexts($grid)).toEqual(discontinued(LOCAL_COUNT).slice(0, 20));
        expect(chunkIndex($grid)).toBe(3);
    });

    it('keeps loading with the button after a sort and a new filter (remote)', async () => {
        await productsServer();
        const $grid = await remoteGrid({ features: [{ name: 'Sorting', type: 'remote' }, { name: 'Filtering', type: 'remote' }] });

        await filter($grid, byDiscontinued(false));
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(available(REMOTE_COUNT).slice(0, 10));

        const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
        await sortById($grid);
        await sorted;

        expect(columnTexts($grid)).toEqual(available(REMOTE_COUNT).slice(0, 10));
        expect(chunkIndex($grid)).toBe(1);

        await filter($grid, byDiscontinued(true));

        expect(chunkIndex($grid)).toBe(0);
        expect(columnTexts($grid)).toEqual(discontinued(REMOTE_COUNT).slice(0, 5));
    });

    // Bug 185828: when the grid was high enough for two chunks, it kept sending requests and rendered
    // the wrong rows.
    it('requests only the chunks that fill the grid and filters them locally (remote data, auto)', async () => {
        const requests = await productsServer();
        const $grid = await remoteGrid({
            appendRows: { loadTrigger: 'auto' },
            features: [{ name: 'Sorting', type: 'local' }, { name: 'Filtering', type: 'local' }],
        });
        await expect.poll(() => chunkIndex($grid)).toBe(2);
        expect(columnTexts($grid)).toEqual(ids(1, 15));

        $grid.igGridFiltering('filter', byDiscontinued(true));

        expect(columnTexts($grid)).toEqual(['1', '8', '15']);
        expect(chunkIndex($grid)).toBe(2);

        $grid.igGridFiltering('filter', []);

        expect(columnTexts($grid)).toEqual(ids(1, 15));
        expect(chunkIndex($grid)).toBe(2);

        $grid.igGridFiltering('filter', byDiscontinued(false));

        expect(columnTexts($grid)).toEqual(available(15));
        expect(requests).toHaveLength(3);

        const requested = waitForEvent($grid, 'iggridappendrowsondemandrowsrequested');
        await scrollToNextChunk($grid);
        await requested;

        expect(chunkIndex($grid)).toBe(3);
        expect(columnTexts($grid)).toEqual(available(20));
        expect(requests).toHaveLength(4);
    });
});
