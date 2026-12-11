// igTreeGridSorting and the expansion of rows: the header of the sorted column and its cells in every
// row show the sort, also the cells of rows that were collapsed while the rows were sorted and of rows
// first rendered when their parent row is expanded after the sort: rows rendered after the sort take
// the style from igTreeGridSorting's cell style subscriber (bug 206552). with-other-features.spec.js
// checks the order igTreeGridSorting gives the records of each level.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { cellDirections, sortedBy, sortingExpressions, sortMarks } from '../grid/sorting/sorting.js';
import { childIdsOf, employeeIdsInTreeOrder } from './data.js';
import { callRowMethod, employeesTreeGrid, expectExpanded, renderedIds, row, shownIds } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridSorting'] });

describe('igTreeGridSorting with collapsed rows', () => {
    // Bug 188852.
    it('shows the sort in the header and in the cells of every row after sorting while a row is collapsed and expanding it', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Sorting' }] });
        await callRowMethod($grid, 'collapseRow', 4);

        // By the column's index, as the old test did: the first column is the employee id.
        $grid.igTreeGridSorting('sortColumn', 0);
        await callRowMethod($grid, 'expandRow', 4);

        expect(sortingExpressions($grid)).toEqual([['employeeID', 'asc']]);
        // The ids are unique and in data order, so every record keeps its place.
        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder());
        expectExpanded(row($grid, 4));
        expect(cellDirections($grid, 'employeeID')).toEqual(employeeIdsInTreeOrder().map(() => 'asc'));
        expect(sortMarks($grid)).toEqual(sortedBy('employeeID', 'asc'));
    });

    it('shows the sort in the cells of the rows rendered when a row of initialExpandDepth is first expanded after the sort', async () => {
        const $grid = await employeesTreeGrid({ initialExpandDepth: 1, features: [{ name: 'Sorting' }] });
        // The rows under the second level are rendered only when their parent row is first expanded.
        expect(row($grid, childIdsOf(4)[0]), 'first child row of 4 before expanding').toHaveLength(0);

        $grid.igTreeGridSorting('sortColumn', 0);
        await callRowMethod($grid, 'expandRow', 4);

        expect(sortingExpressions($grid)).toEqual([['employeeID', 'asc']]);
        expect(shownIds($grid)).toEqual([0, 4, 8, 9, 10, 5, 6, 7, 1, 2, 11, 12, 13, 3, 14, 15]);
        expect(cellDirections($grid, 'employeeID')).toEqual(renderedIds($grid).map(() => 'asc'));
        expect(sortMarks($grid)).toEqual(sortedBy('employeeID', 'asc'));
    });
});
