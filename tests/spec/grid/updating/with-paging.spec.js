// igGridUpdating with igGridPaging: updateRow on a record of the current page and of another page,
// with and without autoCommit; read-only columns set at runtime on every page; and the pager after
// records are deleted and added through the API.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, renderedRecordIds } from '#harness';
import { pager } from '../paging/pager.js';
import { cell } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating', 'igGridPaging'] });

/** `count` items, IDs 1 to `count`. */
function items(count) {
    return Array.from({ length: count }, (_, index) => ({ ID: index + 1, Name: `Item ${index + 1}`, Units: (index + 1) * 10 }));
}

/**
 * A grid of `items(count)` with igGridUpdating and igGridPaging, `pageSize` records to a page (10 by
 * default); `paging` holds more of igGridPaging's options.
 */
function pagedGrid({ count = 25, paging = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        width: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
            { headerText: 'Units', key: 'Units', dataType: 'number' },
        ],
        dataSource: items(count),
        features: [{ name: 'Updating' }, { name: 'Paging', pageSize: 10, ...paging }],
        ...options,
    });
}

/** The record with `id` in the array the grid is bound to. */
const recordInData = ($grid, id) => $grid.igGrid('option', 'dataSource').find((record) => record.ID === id);

/** The type, record and Name of each transaction. */
const summarize = (transactions) => transactions.map(({ type, rowId, row }) => ({ type, rowId, Name: row.Name }));

describe('igGridUpdating with igGridPaging', () => {
    // Bug 160587: updateRow did not update a record of another page.
    describe('updateRow on the current page and on another page', () => {
        it('updates the data and the cells at once with autoCommit', async () => {
            const $grid = await pagedGrid({ autoCommit: true });

            $grid.igGridUpdating('updateRow', 4, { Name: 'Changed 4' });

            expect(cell($grid, 4, 'Name').text()).toBe('Changed 4');
            expect(recordInData($grid, 4).Name).toBe('Changed 4');
            expect($grid.igGrid('pendingTransactions')).toEqual([]);
            expect(summarize($grid.igGrid('allTransactions'))).toEqual([{ type: 'row', rowId: 4, Name: 'Changed 4' }]);

            $grid.igGridUpdating('updateRow', 12, { Name: 'Changed 12' });

            expect(recordInData($grid, 12).Name).toBe('Changed 12');
            expect(renderedRecordIds($grid)).not.toContain('12');

            $grid.igGridPaging('pageIndex', 1);

            expect(renderedRecordIds($grid)).toContain('12');
            expect(cell($grid, 12, 'Name').text()).toBe('Changed 12');
            expect($grid.igGrid('pendingTransactions')).toEqual([]);
            expect(summarize($grid.igGrid('allTransactions'))).toEqual([
                { type: 'row', rowId: 4, Name: 'Changed 4' },
                { type: 'row', rowId: 12, Name: 'Changed 12' },
            ]);
        });

        it('shows the change at once and changes the data when committed, without autoCommit', async () => {
            const $grid = await pagedGrid({ autoCommit: false });

            $grid.igGridUpdating('updateRow', 4, { Name: 'Changed 4' });

            expect(cell($grid, 4, 'Name').text()).toBe('Changed 4');
            expect(recordInData($grid, 4).Name).toBe('Item 4');
            expect(summarize($grid.igGrid('pendingTransactions'))).toEqual([{ type: 'row', rowId: 4, Name: 'Changed 4' }]);
            expect(summarize($grid.igGrid('allTransactions'))).toEqual([{ type: 'row', rowId: 4, Name: 'Changed 4' }]);

            $grid.igGridUpdating('updateRow', 12, { Name: 'Changed 12' });
            $grid.igGrid('commit');

            expect(recordInData($grid, 4).Name).toBe('Changed 4');
            expect(recordInData($grid, 12).Name).toBe('Changed 12');

            $grid.igGridPaging('pageIndex', 1);

            expect(cell($grid, 12, 'Name').text()).toBe('Changed 12');
            expect($grid.igGrid('pendingTransactions')).toEqual([]);
            expect(summarize($grid.igGrid('allTransactions'))).toEqual([
                { type: 'row', rowId: 4, Name: 'Changed 4' },
                { type: 'row', rowId: 12, Name: 'Changed 12' },
            ]);
        });
    });

    // Task 203287: aria-readonly of the cells after columnSettings change at runtime.
    it('marks the cells of a column made read-only at runtime with aria-readonly, on every page', async () => {
        const $grid = await pagedGrid({ autoCommit: true });
        const ariaReadOnly = (key) => dataRows($grid).map((_, tr) => cell($grid, tr.getAttribute('data-id'), key).attr('aria-readonly')).get();
        expect(ariaReadOnly('Name')).toEqual(Array(10).fill('false'));

        $grid.igGridUpdating('option', 'columnSettings', [{ columnKey: 'Name', readOnly: true }]);

        expect(ariaReadOnly('Name')).toEqual(Array(10).fill('true'));
        expect(ariaReadOnly('Units')).toEqual(Array(10).fill('false'));

        $grid.igGridPaging('pageIndex', 2);

        expect(renderedRecordIds($grid)).toEqual(['21', '22', '23', '24', '25']);
        expect(ariaReadOnly('Name')).toEqual(Array(5).fill('true'));
        expect(ariaReadOnly('Units')).toEqual(Array(5).fill('false'));
    });

    // Bug 228762: the pager did not change when records were deleted or added through the API.
    it('updates the pager label, the page drop-down and the page count when records are deleted and added through the API', async () => {
        // 22 records, five to a page: five pages. Past pageCountLimit the pager shows a drop-down of
        // the pages instead of their links.
        const $grid = await pagedGrid({ count: 22, autoCommit: true, paging: { pageSize: 5, pageCountLimit: 1 } });
        const p = pager($grid);
        const pageList = () => p.pageEditor().igNumericEditor('option', 'listItems');
        const pageCountLabel = () => p.root().find('span.ui-iggrid-pagedropdownlabels').last().text();
        expect(p.label().text()).toBe('1 - 5 of 22 records');
        expect(pageList()).toEqual(['1', '2', '3', '4', '5']);
        expect(pageCountLabel()).toBe('of 5');

        $grid.igGridUpdating('deleteRow', 1);

        expect(p.label().text()).toBe('1 - 5 of 21 records');
        expect(renderedRecordIds($grid)).toEqual(['2', '3', '4', '5', '6']);

        $grid.igGridUpdating('deleteRow', 2);

        expect(p.label().text()).toBe('1 - 5 of 20 records');
        expect(pageList()).toEqual(['1', '2', '3', '4']);
        expect(pageCountLabel()).toBe('of 4');

        $grid.igGridUpdating('addRow', { ID: 100, Name: 'Added', Units: 1 });

        // With autoCommit the grid shows the last page, where the new record is.
        expect($grid.igGridPaging('pageIndex')).toBe(4);
        expect(renderedRecordIds($grid)).toEqual(['100']);
        expect(p.label().text()).toBe('21 - 21 of 21 records');
        expect(pageList()).toEqual(['1', '2', '3', '4', '5']);
        expect(pageCountLabel()).toBe('of 5');
        expect(p.pageEditor().igNumericEditor('value')).toBe(5);
    });
});
