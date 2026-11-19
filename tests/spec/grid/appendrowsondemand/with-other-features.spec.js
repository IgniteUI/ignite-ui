// igGridAppendRowsOnDemand together with igGridSelection and igGridRowSelectors, igGridSummaries and
// igGridHiding: appended rows take part in what those features do.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, dataRows, loadIgnite, waitForEvent } from '#harness';
import { chunkIndex, clickExactly, ids, loadMore, localGrid, productsServer, remoteGrid } from './load-more.js';

const $ = await loadIgnite({
    modules: ['igGridAppendRowsOnDemand', 'igGridSelection', 'igGridRowSelectors', 'igGridSummaries', 'igGridHiding'],
});

const COLUMN_COUNT = 5;

describe('igGridAppendRowsOnDemand with igGridSelection and igGridRowSelectors', () => {
    const rowSelectors = (options = {}) => [
        { name: 'Selection' },
        { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false, ...options },
    ];

    /** The row selector checkbox of the `index`-th rendered row. */
    const rowCheckbox = ($grid, index) => dataRows($grid).eq(index).children('th').first().find("span[data-role='checkbox']");
    const selectedCells = ($grid, index) => dataRows($grid).eq(index).children('td.ui-iggrid-selectedcell');

    it('selects an appended row with its checkbox', async () => {
        const $grid = await localGrid({ features: rowSelectors() });
        await loadMore($grid);

        await click(rowCheckbox($grid, 5));

        expect(selectedCells($grid, 5)).toHaveLength(COLUMN_COUNT);
    });

    it('keeps a row selected when the next chunk is appended', async () => {
        const $grid = await localGrid({ features: rowSelectors() });
        await loadMore($grid);
        await click(rowCheckbox($grid, 5));

        await loadMore($grid);

        expect(selectedCells($grid, 5)).toHaveLength(COLUMN_COUNT);
        expect(dataRows($grid).filter("[aria-selected='true']")).toHaveLength(1);
    });

    it('numbers the appended rows on from the loaded ones', async () => {
        const $grid = await localGrid({ features: rowSelectors({ enableRowNumbering: true }) });
        const rowNumber = (index) => dataRows($grid).eq(index).children('th.ui-iggrid-rowselector-class')
            .children('span.ui-iggrid-rowselector-row-number').text();

        await loadMore($grid);
        expect(rowNumber(5)).toBe('6');

        await loadMore($grid);
        expect(rowNumber(10)).toBe('11');
    });

    // Bug 253462: select all selected only the rows of the first chunk of remote data.
    it('selects the rows of every loaded chunk with the header checkbox (remote)', async () => {
        await productsServer();
        const $grid = await remoteGrid({
            features: [
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false, enableSelectAllForPaging: true },
            ],
        });
        await loadMore($grid);
        expect(dataRows($grid)).toHaveLength(10);

        await clickExactly($(`#${$grid.attr('id')}_headers th[data-role='rs'] span[data-role='checkbox']`), 'select-all');

        expect(dataRows($grid).map((_, row) => row.getAttribute('aria-selected')).get()).toEqual(Array(10).fill('true'));
    });
});

describe('igGridAppendRowsOnDemand with igGridSummaries', () => {
    // Bug 176770 (named in the product source): local summaries are calculated again once a chunk arrives.
    it('counts the appended rows of a remote grid in local summaries', async () => {
        await productsServer();
        const $grid = await remoteGrid({ features: [{ name: 'Summaries', type: 'local' }] });
        const count = () => $(`#${$grid.attr('id')}_summaries_footer_row_text_container_count_ID`).text();
        expect(count()).toBe('Count = 5');

        await loadMore($grid);
        expect(count()).toBe('Count = 10');

        await loadMore($grid);
        expect(count()).toBe('Count = 15');
    });
});

describe('igGridAppendRowsOnDemand with igGridHiding', () => {
    // Bug 231273: hiding a column reset the chunk index, and the next clicks appended rows again.
    it('keeps the chunk index when a column is hidden and appends the following chunks once', async () => {
        const $grid = await localGrid({ features: [{ name: 'Hiding' }] });
        await loadMore($grid);
        expect(chunkIndex($grid)).toBe(1);

        const hidden = waitForEvent($grid, 'iggridhidingcolumnhidden');
        await click($(`#${$grid.attr('id')}_ProductName`).find('span.ui-iggrid-hiding-indicator'));
        await hidden;

        expect(chunkIndex($grid)).toBe(1);
        await loadMore($grid);
        await loadMore($grid);
        expect(columnTexts($grid)).toEqual(ids(1, 20));
        expect(chunkIndex($grid)).toBe(3);
    });
});
