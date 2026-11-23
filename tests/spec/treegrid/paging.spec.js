// igTreeGridPaging: paging the root records with all their child rows (mode rootLevelOnly, the
// default) or every shown record, child records included (allLevels); moving between pages with the
// pager and the API; collapsing rows on a page; and paging filtered and sorted records and a tree grid
// with a fixed column. The context row is in paging-context-row.spec.js.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite } from '#harness';
import { bodyRows, expectPartsAligned } from '../grid/columnfixing/fixed-layout.js';
import { dropDownItems, pager } from '../grid/paging/pager.js';
import { clickExpander, employeesTreeGrid, expectCollapsed, renderedIds, row, shownIds, tasksTreeGrid } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridPaging', 'igTreeGridFiltering', 'igTreeGridSorting', 'igTreeGridColumnFixing'] });

/** A tree grid of the employees, 600px wide, with igTreeGridPaging (`paging`) and the other `features`. */
function employeesGrid(paging, { features = [], ...options } = {}) {
    return employeesTreeGrid({ width: '600px', features: [{ name: 'Paging', ...paging }, ...features], ...options });
}

/** What the pager shows: its label, the page links and the current page. */
function pagerState($grid) {
    const p = pager($grid);
    return {
        label: p.label().text(),
        pages: p.pages().map((_, li) => li.textContent.trim()).get(),
        current: p.currentPage().text().trim(),
    };
}

/** The pager state of `count` pages (at most 5 links) with page `current` shown and `label`. */
const pagesOf = (count, current, label) => ({
    label, pages: Array.from({ length: count }, (_, i) => String(i + 1)), current: String(current),
});

const pageIndex = ($grid) => $grid.igTreeGridPaging('pageIndex');

// The employees in the order the tree grid shows them, every row expanded:
// 0 4 8 9 10 5 6 7 | 1 | 2 11 12 13 | 3 14 15 16 17 18 19 20 21 (the roots are 0, 1, 2 and 3).
const UNDER_0 = [4, 8, 9, 10, 5, 6, 7];
const UNDER_2 = [11, 12, 13];
const UNDER_3 = [14, 15, 16, 17, 18, 19, 20, 21];

describe('igTreeGridPaging rootLevelOnly', () => {
    it('pages the root records with all their child rows and counts only the root records', async () => {
        const $grid = await employeesGrid({ pageSize: 3 });

        expect(shownIds($grid)).toEqual([0, ...UNDER_0, 1, 2, ...UNDER_2]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 1, '1 - 3 of 4 records'));
    });

    // Bug 185605: the tree grid counted every record for the number of pages, and the pages after
    // those of the root records were empty.
    it('shows the last root records with their child rows on the last page, with as many pages as the root records fill', async () => {
        const $grid = await employeesGrid({ pageSize: 2 });
        expect(pagerState($grid)).toEqual(pagesOf(2, 1, '1 - 2 of 4 records'));

        await click(pager($grid).page(2).find('a'));

        expect(pageIndex($grid)).toBe(1);
        expect(shownIds($grid)).toEqual([2, ...UNDER_2, 3, ...UNDER_3]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 2, '3 - 4 of 4 records'));
    });

    it('keeps the page and its pager when a row on it is collapsed', async () => {
        const $grid = await employeesGrid({ pageSize: 3 });

        await clickExpander($grid, row($grid, 0));

        expectCollapsed(row($grid, 0));
        expect(shownIds($grid)).toEqual([0, 1, 2, ...UNDER_2]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 1, '1 - 3 of 4 records'));
    });

    it('moves between pages with pageIndex, pageSize and the last and first buttons, and keeps a collapsed row collapsed', async () => {
        const $grid = await employeesGrid({ pageSize: 3 });
        await clickExpander($grid, row($grid, 0));
        const p = pager($grid);

        $grid.igTreeGridPaging('pageIndex', 1);
        expect(shownIds($grid)).toEqual([3, ...UNDER_3]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 2, '4 - 4 of 4 records'));

        $grid.igTreeGridPaging('pageSize', 1);
        expect(pageIndex($grid)).toBe(0);
        expect(shownIds($grid)).toEqual([0]);
        expect(pagerState($grid)).toEqual(pagesOf(4, 1, '1 - 1 of 4 records'));

        await click(p.button('last'));
        expect(pageIndex($grid)).toBe(3);
        expect(shownIds($grid)).toEqual([3, ...UNDER_3]);
        expect(pagerState($grid)).toEqual(pagesOf(4, 4, '4 - 4 of 4 records'));

        await click(p.button('first'));
        expect(pageIndex($grid)).toBe(0);
        // The rows under the collapsed row are not rendered again.
        expect(renderedIds($grid)).toEqual([0]);
        expectCollapsed(row($grid, 0));
    });
});

describe('igTreeGridPaging allLevels', () => {
    it('pages every shown record, child records included', async () => {
        const $grid = await employeesGrid({ pageSize: 2, mode: 'allLevels' });
        expect(shownIds($grid)).toEqual([0, 4]);
        expect(pager($grid).label().text()).toBe('1 - 2 of 22 records');

        $grid.igTreeGridPaging('pageIndex', 1);

        expect(shownIds($grid)).toEqual([8, 9]);
        expect(pager($grid).label().text()).toBe('3 - 4 of 22 records');
        // 11 pages are more than pageCountLimit: the pager has a page drop-down instead of links.
        const $pageEditor = pager($grid).pageEditor();
        expect($pageEditor.igNumericEditor('value')).toBe(2);
        expect(dropDownItems($pageEditor).map((_, item) => item.textContent).get())
            .toEqual(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11']);
    });

    it('pages the records of hierarchical data at every level', async () => {
        const $grid = await tasksTreeGrid({ features: [{ name: 'Paging', pageSize: 3, mode: 'allLevels' }] });

        expect(shownIds($grid)).toEqual([0, 1, 2]);
        expect(pagerState($grid)).toEqual(pagesOf(5, 1, '1 - 3 of 15 records'));
    });

    // Bug 188124: the pager went on counting the records under a collapsed row.
    it('counts the records again when a row is collapsed', async () => {
        const $grid = await tasksTreeGrid({ features: [{ name: 'Paging', pageSize: 3, mode: 'allLevels' }] });

        await clickExpander($grid, row($grid, 0));

        expectCollapsed(row($grid, 0));
        expect(shownIds($grid)).toEqual([0]);
        expect(pagerState($grid)).toEqual(pagesOf(1, 1, '1 - 1 of 1 records'));
    });

    it('moves the records after a collapsed row up to its page, also on the last page, and keeps it collapsed on other pages', async () => {
        const $grid = await employeesGrid({ pageSize: 5, mode: 'allLevels' }, { features: [{ name: 'Sorting' }, { name: 'Filtering' }] });
        expect(shownIds($grid)).toEqual([0, 4, 8, 9, 10]);
        const p = pager($grid);

        await clickExpander($grid, row($grid, 0));
        expect(shownIds($grid)).toEqual([0, 1, 2, 11, 12]);
        expect(pagerState($grid)).toEqual(pagesOf(3, 1, '1 - 5 of 15 records'));

        await click(p.button('last'));
        expect(shownIds($grid)).toEqual([17, 18, 19, 20, 21]);
        expect(pagerState($grid)).toEqual(pagesOf(3, 3, '11 - 15 of 15 records'));

        await clickExpander($grid, row($grid, 18));
        expect(shownIds($grid)).toEqual([17, 18]);
        expect(pagerState($grid)).toEqual(pagesOf(3, 3, '11 - 12 of 12 records'));

        await click(p.button('first'));
        expect(shownIds($grid)).toEqual([0, 1, 2, 11, 12]);
        expectCollapsed(row($grid, 0));
        expect(pagerState($grid)).toEqual(pagesOf(3, 1, '1 - 5 of 12 records'));
    });
});

describe('igTreeGridPaging with igTreeGridFiltering and igTreeGridSorting', () => {
    const filtering = { name: 'Filtering', displayMode: 'showWithAncestorsAndDescendants' };
    const idAboveOne = [{ fieldName: 'employeeID', expr: '1', cond: 'greaterThan' }];

    // Employees 2 to 21 match; 0 is shown as the ancestor of 4 to 10, and 1 is not shown.
    it('pages the matching records with their ancestors, sorted, with allLevels', async () => {
        const $grid = await employeesGrid({ pageSize: 5, mode: 'allLevels' }, { features: [{ name: 'Sorting' }, filtering] });
        const p = pager($grid);

        $grid.igTreeGridFiltering('filter', idAboveOne);
        expect(shownIds($grid)).toEqual([0, 4, 8, 9, 10]);
        expect(pagerState($grid)).toEqual(pagesOf(5, 1, '20 matching records'));

        await click(p.button('last'));
        expect(shownIds($grid)).toEqual([21]);
        expect(pagerState($grid)).toEqual(pagesOf(5, 5, '1 of 20 matching records'));

        $grid.igTreeGridSorting('sortColumn', 'employeeID', 'desc');
        await click(p.button('first'));

        // Steven (3) first, then his reports from the highest id down: 15, with 18, with 20, with 21.
        expect(shownIds($grid)).toEqual([3, 15, 18, 20, 21]);
        expect(pagerState($grid)).toEqual(pagesOf(5, 1, '5 of 20 matching records'));
    });

    it('pages the matching root records with their child rows, sorted, with rootLevelOnly', async () => {
        const $grid = await employeesGrid({ pageSize: 2 }, { features: [{ name: 'Sorting' }, filtering] });
        const p = pager($grid);

        $grid.igTreeGridFiltering('filter', idAboveOne);
        expect(shownIds($grid)).toEqual([0, ...UNDER_0, 2, ...UNDER_2]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 1, '20 matching records'));

        await click(p.button('last'));
        expect(shownIds($grid)).toEqual([3, ...UNDER_3]);
        expect(pagerState($grid)).toEqual(pagesOf(2, 2, '9 of 20 matching records'));

        $grid.igTreeGridSorting('sortColumn', 'employeeID', 'desc');

        // The roots from the highest id down, 3, 2 and 0: the second page has 0, with its reports
        // sorted the same way.
        expect(pageIndex($grid)).toBe(1);
        expect(shownIds($grid)).toEqual([0, 7, 6, 5, 4, 10, 9, 8]);
    });
});

describe('igTreeGridPaging with igTreeGridColumnFixing', () => {
    // Bug 185609: with igTreeGridColumnFixing, the expander column is fixed even when no column is,
    // and on the second page the rows of the fixed part, which has no data cells, were rendered wrong
    // and no longer had the height of the rows beside them.
    it('keeps the rows of the fixed expander column lined up with the rows beside them on the next page', async () => {
        const $grid = await employeesGrid({ pageSize: 2 }, { renderExpansionIndicatorColumn: true, features: [{ name: 'ColumnFixing' }] });

        $grid.igTreeGridPaging('pageIndex', 1);

        const ids = ($rows) => $rows.get().map((tr) => Number(tr.getAttribute('data-id')));
        const { fixed, unfixed } = bodyRows($grid);
        expect(ids(unfixed)).toEqual([2, ...UNDER_2, 3, ...UNDER_3]);
        expect(ids(fixed)).toEqual(ids(unfixed));
        expect(pagerState($grid)).toEqual(pagesOf(2, 2, '3 - 4 of 4 records'));
        expectPartsAligned($grid);
    });
});
