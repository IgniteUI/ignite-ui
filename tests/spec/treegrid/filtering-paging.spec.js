// igTreeGridFiltering with igTreeGridPaging: a filtered tree grid shows a page of the matching records
// (with their ancestors), also sorted, and the pager label counts the matching records, with
// filterSummaryInPagerTemplate (locale) once the filtered tree grid goes to another page.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { pager } from '../grid/paging/pager.js';
import { dataViewRecords, shownMatches, shownSummary } from './filtering.js';
import { employeesTreeGrid, levelOf, rows, tasksTreeGrid } from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGridFiltering', 'igTreeGridSorting', 'igTreeGridPaging'] });

/** Clicks the link of page `number` (1-based) in the pager and waits until the tree grid shows it. */
async function goToPage($grid, number) {
    await clickExactly(pager($grid).page(number));
    await expect.poll(() => $grid.igTreeGridPaging('option', 'currentPageIndex')).toBe(number - 1);
}

describe('igTreeGridFiltering with igTreeGridPaging', () => {
    it('shows the first page of the filtered and sorted root records, with the records under them that match', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Filtering' }, { name: 'Sorting' }, { name: 'Paging', pageSize: 2 }] });
        $grid.igTreeGridSorting('sortColumn', 'employeeID', 'descending');

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'firstName', expr: 'an', cond: 'contains' }]);

        // The page holds two roots, Steven (3) and Nancy (2), with the matching records under them.
        expect(shownMatches($grid)).toEqual([
            [3, 'no match'], [15, 'no match'], [18, 'match'], [19, 'match'], [17, 'match'], [2, 'match'], [13, 'match'],
        ]);
        expect(rows($grid).get().filter((tr) => levelOf($(tr)) === 0).map((tr) => tr.getAttribute('data-id'))).toEqual(['3', '2']);
        expect(dataViewRecords($grid)).toEqual([[3, false], [15, false], [18, true], [19, true], [17, true], [2, true], [13, true]]);
        expect(shownSummary($grid)).toBe('10 matching records');
    });

    it('counts the matching records in the pager label, also of another page with filterSummaryInPagerTemplate', async () => {
        const $grid = await tasksTreeGrid({ features: [{ name: 'Filtering' }, { name: 'Paging', mode: 'allLevels', pageSize: 10 }] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'id', expr: 7, cond: 'greaterThanOrEqualTo', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([
            [0, 'no match'], [5, 'no match'], [8, 'match'], [9, 'match'], [10, 'match'],
            [6, 'no match'], [11, 'match'], [12, 'match'], [13, 'match'], [14, 'match'],
        ]);
        expect(pager($grid).label().text()).toBe('8 matching records');

        await goToPage($grid, 2);

        expect(shownMatches($grid)).toEqual([[7, 'match']]);
        expect(pager($grid).label().text()).toBe('1 of 8 matching records');

        $grid.igTreeGridFiltering('option', 'locale', {
            filterSummaryInPagerTemplate: 'Filtering: ${currentPageMatches} - ${totalMatches} | Paging: ${startRecord} - ${endRecord} of ${recordCount}',
        });
        await goToPage($grid, 1);

        expect(pager($grid).label().text()).toBe('Filtering: 7 - 8 | Paging: 1 - 10 of 11');
        expect(shownMatches($grid).filter(([, match]) => match === 'match')).toHaveLength(7);
        expect(rows($grid)).toHaveLength(10);
    });
});
