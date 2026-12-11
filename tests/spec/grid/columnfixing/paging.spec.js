// igGridColumnFixing with igGridPaging: both parts show the records of the current page, going to
// another page changes them in both parts, fixing and unfixing columns keeps the page, and adding
// a row or binding the data again works with fixed columns.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, createGrid, loadIgnite, waitForEvent } from '#harness';
import { pager } from '../paging/pager.js';
import { expectSplitLayout, fixColumn, unfixColumn } from './fixed-layout.js';
import { columnKeys, columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridPaging', 'igGridUpdating'] });

/** 20 records, 5 to a page: four pages. */
function grid({ columnFixing = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', ...columnFixing }, { name: 'Paging', pageSize: 5 }],
        ...options,
    });
}

/** The ProductIDs of the records the grid shows (the data view: the current page). */
const shownIds = ($grid) => $grid.data('igGrid').dataSource.dataView().map(({ ProductID }) => ProductID);

/** Goes to a page with its link in the pager and resolves once the grid shows it. */
async function goToPage($grid, number) {
    const changed = waitForEvent($grid, 'iggridpagingpageindexchanged');
    await click(pager($grid).page(number).find('a'));
    await changed;
}

/** The page links of the pager, and the page whose item and whose link are marked as the current page. */
function pagerState($grid) {
    const p = pager($grid);
    return {
        pages: p.pages().map((_, li) => $(li).text().trim()).get(),
        current: p.currentPage().text().trim(),
        currentLink: p.root().find('ul.ui-iggrid-pagelist a.ui-iggrid-pagelinkcurrent').text().trim(),
    };
}

describe('igGridColumnFixing with igGridPaging', () => {
    describe('without fixed headers', () => {
        const options = { fixedHeaders: false, primaryKey: 'ProductID' };
        const split = { fixed: ['UnitsInStock', 'ProductID'], unfixed: columnKeysExcept('UnitsInStock', 'ProductID') };

        it('shows the records of the current page in both parts when two columns are fixed', async () => {
            const $grid = await grid(options);

            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');

            expect(shownIds($grid)).toEqual([0, 1, 2, 3, 4]);
            expectSplitLayout($grid, split);
        });

        it('shows the records of the page the user goes to in both parts', async () => {
            const $grid = await grid(options);
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');

            await goToPage($grid, 2);

            expect(shownIds($grid)).toEqual([5, 6, 7, 8, 9]);
            expectSplitLayout($grid, split);
            expect(pagerState($grid)).toEqual({ pages: ['1', '2', '3', '4'], current: '2', currentLink: '2' });
        });

        it('stays on the page when another column is fixed there', async () => {
            const $grid = await grid(options);
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            await goToPage($grid, 2);

            await fixColumn($grid, 'ProductDescription2');

            expect($grid.igGridPaging('pageIndex')).toBe(1);
            expect(shownIds($grid)).toEqual([5, 6, 7, 8, 9]);
            expectSplitLayout($grid, {
                fixed: ['UnitsInStock', 'ProductID', 'ProductDescription2'],
                unfixed: columnKeysExcept('UnitsInStock', 'ProductID', 'ProductDescription2'),
            });
        });
    });

    describe('with fixed headers', () => {
        const options = { fixedHeaders: true, columnFixing: { fixNondataColumns: false } };

        /** On the last page, with Units in Stock and ProductID fixed there. */
        async function fixedOnLastPage() {
            const $grid = await grid(options);
            await goToPage($grid, 4);
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            return $grid;
        }

        it('stays on the last page when two columns are fixed there', async () => {
            const $grid = await fixedOnLastPage();

            expect($grid.igGridPaging('pageIndex')).toBe(3);
            expect(shownIds($grid)).toEqual([15, 16, 17, 18, 19]);
            expectSplitLayout($grid, { fixed: ['UnitsInStock', 'ProductID'], unfixed: columnKeysExcept('UnitsInStock', 'ProductID') });
        });

        it('stays on the page when the columns are unfixed, and pages the joined grid', async () => {
            const $grid = await fixedOnLastPage();

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            // An unfixed column becomes the first unfixed column: the columns are back in their order.
            expect($grid.igGridPaging('pageIndex')).toBe(3);
            expect(shownIds($grid)).toEqual([15, 16, 17, 18, 19]);
            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys() });

            await goToPage($grid, 1);

            expect(shownIds($grid)).toEqual([0, 1, 2, 3, 4]);
            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys() });
            expect(pagerState($grid)).toEqual({ pages: ['1', '2', '3', '4'], current: '1', currentLink: '1' });
        });
    });

    // Bug 222520: binding the data again reset the horizontal scroll position of a paged grid with
    // fixed columns.
    it('keeps the horizontal scroll position of the unfixed part when the grid binds its data again', async () => {
        const $grid = await grid({
            columnFixing: { columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'UnitsInStock', isFixed: true }] },
        });
        const $scrollbar = $(`#${$grid.attr('id')}_hscroller`);
        const $rows = $grid.igGrid('scrollContainer');
        const end = $scrollbar[0].scrollWidth - $scrollbar[0].clientWidth;
        expect(end).toBeGreaterThan(0);

        // Scrolled to the right end, as far as the scrollbar goes.
        await userEvent.wheel($rows[0], { delta: { x: 2000 } });
        await expect.poll(() => $scrollbar.scrollLeft()).toBe(end);

        const rendered = waitForEvent($grid, 'iggriddatarendered');
        $grid.igGrid('dataBind');
        await rendered;

        expect($scrollbar.scrollLeft(), 'scrollbar').toBe(end);
        expect($rows.scrollLeft(), 'rows').toBe(end);
        expect($grid.igGrid('headersTable').parent().scrollLeft(), 'header').toBe(end);
    });

    // Bug 237475: adding a row to a paged grid with a fixed column threw.
    it('adds a row through the API and shows it in both parts on the last page', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: columns(),
            dataSource: records(),
            width: '800px',
            height: '300px',
            primaryKey: 'ProductID',
            autoCommit: true,
            features: [
                { name: 'Paging', pageSize: 5 },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
                { name: 'Updating' },
            ],
        });

        $grid.igGridUpdating('addRow', { ProductID: 1000000, UnitsInStock: 1000, ProductDescription: 'beer' });

        // With autoCommit the grid goes to the last page, which holds the new row.
        expect(pagerState($grid)).toEqual({ pages: ['1', '2', '3', '4', '5'], current: '5', currentLink: '5' });
        expect(shownIds($grid)).toEqual([1000000]);
        // igGridUpdating adds its "Add new row" rows to the headers, so the header rows are left out.
        expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID'), headers: false });
    });
});
