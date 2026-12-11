// igGridPaging: moving between pages with the pager, the page drop-down and the API.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, createGrid, hover, loadIgnite, press, recordEvents, type, unhover } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';
import { pager } from './pager.js';

await loadIgnite({ modules: ['igGridPaging'] });

const INVALID_PAGE_INDEX = 'The specified page index is not valid. Provide a page index that is greater than or equal to 0 and less than the total number of pages.';

/** 25 products, 10 to a page: three pages. */
function pagedGrid(paging = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '400px',
        features: [{ name: 'Paging', pageSize: 10, ...paging }],
    });
}

const pageIndex = ($grid) => $grid.igGridPaging('pageIndex');

describe('igGridPaging navigation', () => {
    describe('with the pager', () => {
        it('shows the page whose link is clicked', async () => {
            const $grid = await pagedGrid();
            const p = pager($grid);

            await click(p.page(2).find('a'));

            expect(pageIndex($grid)).toBe(1);
            expect(columnTexts($grid)).toEqual(['11', '12', '13', '14', '15', '16', '17', '18', '19', '20']);
            expect(p.label().text()).toBe('11 - 20 of 25 records');
            expect(p.currentPage().text().trim()).toBe('2');
        });

        it('moves with the next, previous, last and first buttons', async () => {
            const $grid = await pagedGrid();
            const p = pager($grid);

            await click(p.button('next'));
            expect(pageIndex($grid)).toBe(1);
            await click(p.button('last'));
            expect(pageIndex($grid)).toBe(2);
            await click(p.button('prev'));
            expect(pageIndex($grid)).toBe(1);
            await click(p.button('first'));
            expect(pageIndex($grid)).toBe(0);
        });

        it('stays on the first page when first or previous is clicked there', async () => {
            const $grid = await pagedGrid();
            const p = pager($grid);

            await click(p.button('first'));
            await click(p.button('prev'));

            expect(pageIndex($grid)).toBe(0);
        });

        it('stays on the last page when next or last is clicked there', async () => {
            const $grid = await pagedGrid({ currentPageIndex: 2 });
            const p = pager($grid);

            await click(p.button('next'));
            await click(p.button('last'));

            expect(pageIndex($grid)).toBe(2);
            expect(p.label().text()).toBe('21 - 25 of 25 records');
        });

        it('fires pageIndexChanging before and pageIndexChanged after the page changes', async () => {
            const $grid = await pagedGrid();
            const fired = recordEvents($grid, ['iggridpagingpageindexchanging', 'iggridpagingpageindexchanged']);

            await click(pager($grid).page(2).find('a'));

            expect(fired.map(({ type }) => type)).toEqual(['iggridpagingpageindexchanging', 'iggridpagingpageindexchanged']);
            expect(fired[0].ui).toMatchObject({ currentPageIndex: 0, newPageIndex: 1 });
            expect(fired[1].ui).toMatchObject({ pageIndex: 1 });
        });

        // Work item 211574.
        it('highlights enabled buttons under the pointer but not disabled ones', async () => {
            const p = pager(await pagedGrid());
            const hoverClasses = ['ui-state-hover', 'ui-iggrid-page-hover'];

            await hover(p.button('next'));
            expect(p.button('next')[0]).toHaveClass(...hoverClasses);

            await unhover(p.button('next'));
            for (const name of hoverClasses) {
                expect(p.button('next')[0]).not.toHaveClass(name);
            }

            // Previous is disabled on the first page.
            await hover(p.button('prev'));
            for (const name of hoverClasses) {
                expect(p.button('prev')[0]).not.toHaveClass(name);
            }
        });
    });

    // Bug 224532: typing a page number into the open drop-down and pressing Enter did not page.
    describe('with the page drop-down', () => {
        it('goes to the page typed into it when Enter is pressed', async () => {
            // Past pageCountLimit pages the pager shows a drop-down instead of page links.
            const $grid = await pagedGrid({ pageSize: 5, pageCountLimit: 1 });
            const p = pager($grid);
            const input = p.pageEditor().find('input.ui-igedit-input');
            expect(p.pages()).toHaveLength(0);

            await type(input, '{Control>}a{/Control}2');
            // Focusing the editor opens its list; the bug was about Enter while it is open.
            expect(p.pageEditor().igNumericEditor('dropDownVisible')).toBe(true);
            await press('{Enter}');

            await expect.poll(() => pageIndex($grid)).toBe(1);
            expect(p.label().text()).toBe('6 - 10 of 25 records');
            expect(pager($grid).pageEditor().igNumericEditor('getSelectedListItem').text()).toBe('2');
        });
    });

    describe('through the API', () => {
        it('reports the current page index and page size', async () => {
            const $grid = await pagedGrid();

            expect($grid.igGridPaging('pageIndex')).toBe(0);
            expect($grid.igGridPaging('pageSize')).toBe(10);
        });

        it('shows the page pageIndex(index) names', async () => {
            const $grid = await pagedGrid();

            $grid.igGridPaging('pageIndex', 2);

            expect(columnTexts($grid)).toEqual(['21', '22', '23', '24', '25']);
            expect(pager($grid).label().text()).toBe('21 - 25 of 25 records');
        });

        it('shows the page set through the currentPageIndex option', async () => {
            const $grid = await pagedGrid();

            $grid.igGridPaging('option', 'currentPageIndex', 1);

            expect($grid.igGridPaging('option', 'currentPageIndex')).toBe(1);
            expect(pageIndex($grid)).toBe(1);
            expect(pager($grid).currentPage().text().trim()).toBe('2');
        });

        // Work item 185759: an invalid page index threw an unhandled TypeError.
        it.each([-1, 3, 1000])('rejects page index %i, which is outside the three pages', async (index) => {
            const $grid = await pagedGrid();

            expect(() => $grid.igGridPaging('pageIndex', index)).toThrow(INVALID_PAGE_INDEX);
            expect(() => $grid.igGridPaging('option', 'currentPageIndex', index)).toThrow(INVALID_PAGE_INDEX);
            expect(pageIndex($grid)).toBe(0);
        });
    });
});
