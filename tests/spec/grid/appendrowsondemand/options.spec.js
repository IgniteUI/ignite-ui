// igGridAppendRowsOnDemand options: the chunk index and size at initialization and after it,
// configurations the feature refuses, and destroying it.
import { describe, expect, it } from 'vitest';
import { columnTexts, dataRows, fixture, loadIgnite, uniqueId } from '#harness';
import { numberedProducts } from '../../../data/northwind.js';
import { chunkIndex, columns, ids, loadMore, loadMoreButton, localGrid, productsServer, remoteGrid } from './load-more.js';

const $ = await loadIgnite({
    modules: ['igGridAppendRowsOnDemand', 'igGridSelection', 'igGridRowSelectors', 'igGridGroupBy', 'igGridPaging', 'igGridCellMerging'],
});

describe('igGridAppendRowsOnDemand options', () => {
    it('loads every chunk up to a new currentChunkIndex', async () => {
        const $grid = await localGrid();

        $grid.igGridAppendRowsOnDemand('option', 'currentChunkIndex', 3);

        expect(columnTexts($grid)).toEqual(ids(1, 20));
        expect(chunkIndex($grid)).toBe(3);
        expect(loadMoreButton($grid)).toHaveLength(1);

        await loadMore($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 25));
        expect(chunkIndex($grid)).toBe(4);
    });

    it('reloads the first chunk at a new chunkSize and loads that many on a click', async () => {
        const $grid = await localGrid();

        $grid.igGridAppendRowsOnDemand('option', 'chunkSize', 15);

        expect(columnTexts($grid)).toEqual(ids(1, 15));
        expect(chunkIndex($grid)).toBe(0);
        expect(loadMoreButton($grid)).toHaveLength(1);

        await loadMore($grid);

        expect(columnTexts($grid)).toEqual(ids(1, 30));
        expect(chunkIndex($grid)).toBe(1);
    });

    describe('defaultChunkIndex', () => {
        it('starts with the chunks up to it loaded from local data', async () => {
            const $grid = await localGrid({ appendRows: { type: null, defaultChunkIndex: 3 } });

            expect($grid.igGridAppendRowsOnDemand('option', 'type')).toBe('local');
            expect(columnTexts($grid)).toEqual(ids(1, 20));
            expect(chunkIndex($grid)).toBe(3);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 25));
            expect(chunkIndex($grid)).toBe(4);
        });

        it('starts with the chunks up to it requested in one go from remote data', async () => {
            const requests = await productsServer();
            const $grid = await remoteGrid({ appendRows: { type: null, defaultChunkIndex: 3 } });

            expect($grid.igGridAppendRowsOnDemand('option', 'type')).toBe('remote');
            expect(columnTexts($grid)).toEqual(ids(1, 20));
            expect(chunkIndex($grid)).toBe(3);
            expect([requests[0].get('$skip'), requests[0].get('$top')]).toEqual(['0', '20']);

            await loadMore($grid);

            expect(columnTexts($grid)).toEqual(ids(1, 25));
            expect(chunkIndex($grid)).toBe(4);
        });

        it('cannot be changed after initialization', async () => {
            const $grid = await localGrid({ appendRows: { defaultChunkIndex: 3 } });

            expect(() => $grid.igGridAppendRowsOnDemand('option', 'defaultChunkIndex', 1))
                .toThrow('defaultChunkIndex cannot be edited after initialization. Its value should be set during initialization.');
        });
    });

    it('removes the button when destroyed', async () => {
        const $grid = await localGrid({
            features: [{ name: 'Selection' }, { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false }],
        });
        expect($grid.data('igGridAppendRowsOnDemand')).toBeTruthy();
        expect(loadMoreButton($grid)).toHaveLength(1);

        $grid.igGridAppendRowsOnDemand('destroy');

        expect($grid.data('igGridAppendRowsOnDemand')).toBeUndefined();
        expect($grid.igGrid('container').find('.ui-iggrid-loadmorebutton')).toHaveLength(0);
        expect(dataRows($grid)).toHaveLength(5);
    });

    describe('configurations it does not support', () => {
        /** Creates the grid on a table in the fixture; it throws while it initializes, so it is not tracked. */
        function initialize(options) {
            const $table = $('<table></table>').attr('id', uniqueId('grid')).appendTo(fixture());
            return () => $table.igGrid({
                autoGenerateColumns: false,
                columns: columns(),
                dataSource: numberedProducts(50),
                width: '800px',
                ...options,
            });
        }

        it('refuses loading on scroll without a grid height', () => {
            expect(initialize({ features: [{ name: 'AppendRowsOnDemand', loadTrigger: 'auto' }] }))
                .toThrow('Append Rows On Demand requires a different configuration. The grid height should be set.');
        });

        it('refuses virtualization', () => {
            expect(initialize({ height: '450px', virtualization: true, features: [{ name: 'AppendRowsOnDemand', loadTrigger: 'button' }] }))
                .toThrow('Append Rows On Demand requires a different configuration. Virtualization should be disabled.');
        });

        it.each([
            ['GroupBy', 'Group By should be disabled.'],
            ['Paging', 'Paging should be disabled.'],
            ['CellMerging', 'Cell Merging should be disabled.'],
        ])('refuses %s', (feature, message) => {
            const features = [{ name: 'AppendRowsOnDemand', type: 'local', loadTrigger: 'button', chunkSize: 5 }, { name: feature }];

            expect(initialize({ height: '450px', features }))
                .toThrow(`Append Rows On Demand requires a different configuration. ${message}`);
        });
    });
});
