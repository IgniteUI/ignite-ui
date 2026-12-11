// igGridSorting when the grid binds its data again: with `persist` (the default) dataBind keeps the
// sort and shows it, with the active style on the header sorted last, in single and multiple sorting
// and across pages; a new data source does not mark the headers as having features and, without
// `persist`, removes the sorted style also from virtualized rows.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, waitForEvent } from '#harness';
import { employeesGrid, PRODUCT_ORDER, products, productsGrid } from './data.js';
import { pager } from '../paging/pager.js';
import { columnValues, headerCell, sortByHeader, sortedBy, sortingExpressions, sortMarks, UNSORTED } from './sorting.js';

await loadIgnite({ modules: ['igGridSorting', 'igGridPaging'] });

const employeeIds = ($grid) => columnValues($grid, 'EmployeeID').map(Number);
/** The employee ids by first name: Andrew (2), Anne (9), Janet (3), … */
const BY_FIRST_NAME = [2, 9, 3, 8, 4, 6, 1, 7, 5];
const isActive = ($grid, key) => headerCell($grid, key).hasClass('ui-iggrid-sortableheaderactive');

describe('igGridSorting when the grid binds its data again', () => {
    // Bug 187294: after a sort by several columns and dataBind, every sorted header got the active style.
    it('keeps a sort by two columns after dataBind, with the active style on the header sorted last only', async () => {
        const $grid = await employeesGrid({ sorting: { mode: 'multi' } });
        await sortByHeader($grid, 'Country');
        await sortByHeader($grid, 'FirstName');

        $grid.igGrid('dataBind');

        expect(sortingExpressions($grid)).toEqual([['Country', 'asc'], ['FirstName', 'asc']]);
        // Anne, Michael, Robert, Steven in the UK, then Andrew, Janet, Laura, Margaret, Nancy in the USA.
        expect(employeeIds($grid)).toEqual([9, 6, 7, 5, 2, 3, 8, 4, 1]);
        expect(sortMarks($grid)).toEqual({ headers: { Country: 'asc', FirstName: 'asc' }, cells: { FirstName: 'asc' } });
        expect(isActive($grid, 'Country')).toBe(false);
        expect(isActive($grid, 'FirstName')).toBe(true);
    });

    // Bug 217765: in single sorting mode, the header of the column sorted before showed its sort
    // indicator again after dataBind.
    it('shows only the column sorted last as sorted after sorting another column and dataBind in single sorting mode', async () => {
        const $grid = await employeesGrid({ sorting: { mode: 'single' } });
        await sortByHeader($grid, 'EmployeeID');
        $grid.igGrid('dataBind');

        await sortByHeader($grid, 'FirstName');
        $grid.igGrid('dataBind');

        expect(sortingExpressions($grid)).toEqual([['FirstName', 'asc']]);
        expect(employeeIds($grid)).toEqual(BY_FIRST_NAME);
        expect(sortMarks($grid)).toEqual(sortedBy('FirstName', 'asc'));
    });

    // Bug 216337: the sorted style was lost after dataBind and a change of page.
    it('keeps the sorted style of the cells after dataBind and on another page', async () => {
        const $grid = await employeesGrid({ sorting: { type: 'local' }, features: [{ name: 'Paging', pageSize: 3 }] });
        await sortByHeader($grid, 'FirstName');

        $grid.igGrid('dataBind');

        expect(employeeIds($grid)).toEqual(BY_FIRST_NAME.slice(0, 3));
        expect(sortMarks($grid)).toEqual(sortedBy('FirstName', 'asc'));

        const changed = waitForEvent($grid, 'iggridpagingpageindexchanged');
        await click(pager($grid).page(3));
        await changed;

        expect(employeeIds($grid)).toEqual(BY_FIRST_NAME.slice(6));
        expect(sortMarks($grid)).toEqual(sortedBy('FirstName', 'asc'));
    });

    // Bug 186779: a new data source gave the headers the class of headers with feature icons, which
    // truncated their captions.
    it('does not mark the headers as having feature icons when a new data source is set', async () => {
        const $grid = await productsGrid();
        const marked = () => $grid.igGrid('headersTable').find('thead th.ui-iggrid-headercell-featureenabled');
        expect(marked()).toHaveLength(0);

        $grid.igGrid('option', 'dataSource', products().reverse());

        expect(columnValues($grid, 'ID').map(Number)).toEqual(PRODUCT_ORDER.toReversed());
        expect(marked()).toHaveLength(0);
    });

    // Bug 217283: with row virtualization and without persist, the cells kept the sorted style after a
    // new data source was set.
    it('removes the sorted style from the cells of virtualized rows when a new data source is set without persist', async () => {
        const $grid = await productsGrid({
            virtualization: true,
            virtualizationMode: 'continuous',
            sorting: { persist: false },
        });
        $grid.igGridSorting('sortColumn', 'Discontinued', 'descending');
        expect(sortMarks($grid)).toEqual(sortedBy('Discontinued', 'desc'));

        $grid.igGrid('option', 'dataSource', products());

        expect(sortingExpressions($grid)).toEqual([]);
        expect(columnValues($grid, 'ID').map(Number)).toEqual(PRODUCT_ORDER);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });
});
