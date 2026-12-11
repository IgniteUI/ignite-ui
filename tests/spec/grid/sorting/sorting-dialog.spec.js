// The multiple sorting dialog of igGridSorting (multiple sorting mode): its lists of sorted and
// unsorted columns, sorting a column, reversing and unsorting a sorted one, Apply and Cancel, the
// Reset button that brings back the initial sort (also with columnSettings whose
// currentSortDirection is null or undefined, and with paging), its events, a custom dialog widget,
// and the close button of modalDialogSortOnClick.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, recordEvents } from '#harness';
import { EMPLOYEE_ORDER, employeesGrid, parts, PRODUCT_ORDER, productsGrid } from './data.js';
import {
    closeSortingDialogWith, columnValues, openSortingDialog, sortByHeader, sortingDialog, sortingExpressions, sortMarks, UNSORTED,
} from './sorting.js';

const $ = await loadIgnite({ modules: ['igGridSorting', 'igGridPaging'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
/** The products on sale in their original order, then the discontinued ones (9 and 5). */
const ON_SALE_FIRST = [4, 1, 7, 2, 6, 3, 8, 9, 5];

/** A grid of the products in multiple sorting mode, sorted by Discontinued from the start. */
function dialogGrid({ sorting = {}, ...options } = {}) {
    return productsGrid({
        sorting: {
            mode: 'multi',
            modalDialogAnimationDuration: 100,
            columnSettings: [{ columnKey: 'Discontinued', currentSortDirection: 'asc' }],
            ...sorting,
        },
        ...options,
    });
}

describe('igGridSorting multiple sorting dialog', () => {
    it('is rendered hidden, and opens with the sorted columns and the unsorted columns in column order', async () => {
        const $grid = await dialogGrid();
        expect(sortingDialog($grid).root()).toHaveLength(1);
        expect(sortingDialog($grid).root().is(':hidden')).toBe(true);

        const dialog = await openSortingDialog($grid);

        expect(dialog.root().is(':visible')).toBe(true);
        expect(dialog.sorted()).toEqual([['Discontinued', 'asc']]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'UnitPrice', 'QuantityPerUnit']);
        expect(dialog.unsortButton('Discontinued')).toHaveLength(1);
    });

    it('sorts by a clicked unsorted column, reverses it with a click on its item, sorts the grid on Apply, and shows that sort when opened again', async () => {
        const $grid = await dialogGrid();
        let dialog = await openSortingDialog($grid);

        await clickExactly(dialog.unsortedItem('UnitPrice'));

        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'asc']]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'QuantityPerUnit']);

        await clickExactly(dialog.sortedItem('UnitPrice'));

        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'desc']]);
        // Nothing changes in the grid before Apply.
        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc']]);
        expect(ids($grid)).toEqual(ON_SALE_FIRST);

        await closeSortingDialogWith($grid, dialog.applyButton());

        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'desc']]);
        // The products on sale from the most expensive, then the discontinued ones.
        expect(ids($grid)).toEqual([8, 7, 6, 4, 2, 1, 3, 9, 5]);
        expect(sortMarks($grid)).toEqual({ headers: { Discontinued: 'asc', UnitPrice: 'desc' }, cells: { UnitPrice: 'desc' } });

        dialog = await openSortingDialog($grid);

        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'desc']]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'QuantityPerUnit']);
        expect([dialog.unsortButton('Discontinued'), dialog.unsortButton('UnitPrice')].map(($button) => $button.length)).toEqual([1, 1]);
    });

    it('moves columns to the unsorted list with their Unsort buttons, and unsorts the grid on Apply', async () => {
        // Without an initial sort: with one, the rows keep their order when every column is
        // unsorted (see the pull request).
        const $grid = await dialogGrid({ sorting: { columnSettings: [] } });
        await sortByHeader($grid, 'Discontinued');
        await sortByHeader($grid, 'UnitPrice');
        const dialog = await openSortingDialog($grid);
        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['UnitPrice', 'asc']]);

        await clickExactly(dialog.unsortButton('Discontinued'));
        await clickExactly(dialog.unsortButton('UnitPrice'));

        expect(dialog.unsortButton('Discontinued')).toHaveLength(0);
        expect(dialog.unsortButton('UnitPrice')).toHaveLength(0);
        expect(dialog.sorted()).toEqual([]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'UnitPrice', 'Discontinued', 'QuantityPerUnit']);

        await closeSortingDialogWith($grid, dialog.applyButton());

        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(PRODUCT_ORDER);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    it('keeps the sort of the grid when the changes in the dialog are canceled', async () => {
        const $grid = await dialogGrid();
        const keys = ['ID', 'ProductName', 'UnitPrice', 'QuantityPerUnit'];
        for (const key of keys) {
            await sortByHeader($grid, key);
        }
        const sorted = [['Discontinued', 'asc'], ...keys.map((key) => [key, 'asc'])];
        const dialog = await openSortingDialog($grid);
        expect(dialog.sorted()).toEqual(sorted);
        expect(dialog.unsortedKeys()).toEqual([]);

        for (const [key] of sorted) {
            await clickExactly(dialog.unsortButton(key));
        }
        expect(dialog.sorted()).toEqual([]);
        await closeSortingDialogWith($grid, dialog.cancelButton());

        expect(sortingExpressions($grid)).toEqual(sorted);
    });

    it('shows Reset while the dialog differs from the initial sort, and brings the initial sort back with it', async () => {
        const $grid = await dialogGrid();
        await sortByHeader($grid, 'ID');
        let dialog = await openSortingDialog($grid);
        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['ID', 'asc']]);
        expect(dialog.resetButton().is(':visible')).toBe(true);

        await clickExactly(dialog.resetButton());

        expect(dialog.resetButton()).toHaveLength(0);
        expect(dialog.sorted()).toEqual([['Discontinued', 'asc']]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'UnitPrice', 'QuantityPerUnit']);

        for (const key of ['ID', 'ProductName', 'UnitPrice', 'QuantityPerUnit']) {
            await clickExactly(dialog.sortByLink(key));
        }

        expect(dialog.sorted()).toEqual([['Discontinued', 'asc'], ['ID', 'asc'], ['ProductName', 'asc'], ['UnitPrice', 'asc'], ['QuantityPerUnit', 'asc']]);
        expect(dialog.resetButton().is(':visible')).toBe(true);

        await closeSortingDialogWith($grid, dialog.cancelButton());
        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc'], ['ID', 'asc']]);

        dialog = await openSortingDialog($grid);
        expect(dialog.resetButton().is(':visible')).toBe(true);

        await clickExactly(dialog.resetButton());

        expect(dialog.resetButton()).toHaveLength(0);
        expect(dialog.sorted()).toEqual([['Discontinued', 'asc']]);
    });

    it('fires its events when it opens, when a column is reversed, unsorted or sorted, and on Reset and Apply', async () => {
        const $grid = await dialogGrid();
        const names = ['Opening', 'Opened', 'Closing', 'Closed', 'ContentsRendering', 'ContentsRendered', 'ButtonApplyClick',
            'ButtonResetClick', 'SortingChanged', 'ButtonUnsortClick', 'SortClick'].map((name) => `iggridsortingmodaldialog${name.toLowerCase()}`);
        const fired = recordEvents($grid, names);
        const events = () => fired.map(({ type, ui }) => {
            const name = type.slice('iggridsortingmodaldialog'.length);
            return 'isAsc' in ui ? [name, ui.columnKey, ui.isAsc] : 'columnKey' in ui ? [name, ui.columnKey] : [name];
        });

        const dialog = await openSortingDialog($grid);
        expect(events()).toEqual([['opening'], ['contentsrendering'], ['contentsrendered'], ['opened']]);

        await clickExactly(dialog.sortedItem('Discontinued'));
        expect(events().slice(4)).toEqual([['sortingchanged', 'Discontinued', false]]);
        expect(dialog.resetButton().is(':visible')).toBe(true);

        await clickExactly(dialog.unsortButton('Discontinued'));
        expect(events().slice(5)).toEqual([['buttonunsortclick', 'Discontinued']]);

        await clickExactly(dialog.unsortedItem('UnitPrice'));
        await clickExactly(dialog.unsortedItem('Discontinued'));
        expect(events().slice(6)).toEqual([['sortclick', 'UnitPrice'], ['sortclick', 'Discontinued']]);

        await clickExactly(dialog.resetButton());
        expect(events().slice(8)).toEqual([['buttonresetclick']]);

        await closeSortingDialogWith($grid, dialog.applyButton());
        expect(events().slice(9)).toEqual([['buttonapplyclick'], ['closing'], ['closed']]);
    });

    // Bug 238498: with currentSortDirection null or undefined in the column settings, Reset did not
    // bring back the initial sort.
    it('brings back the initial sort with Reset when other column settings have currentSortDirection null or undefined', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            height: '300px',
            defaultColumnWidth: '100px',
            dataSource: parts(),
            features: [{
                name: 'Sorting',
                mode: 'multi',
                modalDialogAnimationDuration: 100,
                columnSettings: [
                    { columnKey: 'ProductID', currentSortDirection: null },
                    { columnKey: 'ProductGroup', currentSortDirection: undefined },
                    { columnKey: 'Name', currentSortDirection: 'asc' },
                ],
            }],
        });
        let dialog = await openSortingDialog($grid);
        expect(dialog.sorted()).toEqual([['Name', 'asc']]);
        expect(dialog.resetButton()).toHaveLength(0);

        await clickExactly(dialog.unsortedItem('ProductID'));
        expect(dialog.resetButton()).toHaveLength(1);

        await clickExactly(dialog.resetButton());

        expect(dialog.sorted()).toEqual([['Name', 'asc']]);
        expect(dialog.unsortedKeys()).toEqual(['ProductID', 'ProductGroup', 'ProductNumber']);

        await clickExactly(dialog.unsortedItem('ProductID'));
        await closeSortingDialogWith($grid, dialog.applyButton());
        expect(sortingExpressions($grid)).toEqual([['Name', 'asc'], ['ProductID', 'asc']]);
        // Adjustable Race, BB Ball Bearing, Bearing Ball.
        expect(columnValues($grid, 'ProductID')).toEqual(['1', '3', '2']);

        dialog = await openSortingDialog($grid);
        expect(dialog.resetButton()).toHaveLength(1);

        await clickExactly(dialog.resetButton());

        expect(dialog.sorted()).toEqual([['Name', 'asc']]);
        expect(dialog.unsortedKeys()).toEqual(['ProductID', 'ProductGroup', 'ProductNumber']);
    });

    // Bug 169650: after Reset, columns were missing from the dialog.
    it('lists every column again after Reset when the grid was sorted through the API', async () => {
        const $grid = await productsGrid({ sorting: { mode: 'multi', modalDialogAnimationDuration: 100 } });
        $grid.igGridSorting('sortColumn', 0, 'descending');
        const dialog = await openSortingDialog($grid);
        expect(dialog.sorted()).toEqual([['ID', 'desc']]);

        await clickExactly(dialog.resetButton());

        expect(dialog.sorted()).toEqual([]);
        expect(dialog.unsortedKeys()).toEqual(['ID', 'ProductName', 'UnitPrice', 'Discontinued', 'QuantityPerUnit']);
    });

    // Bug 259068: Reset and Apply did not remove the sort of the grid.
    it('removes the sort of the grid with Reset and Apply, with paging', async () => {
        const $grid = await employeesGrid({
            sorting: { mode: 'multi', modalDialogAnimationDuration: 100 },
            features: [{ name: 'Paging', pageSize: 5 }],
        });
        await sortByHeader($grid, 'EmployeeID');
        await sortByHeader($grid, 'EmployeeID');
        expect(columnValues($grid, 'EmployeeID').map(Number)).toEqual([9, 8, 7, 6, 5]);
        const dialog = await openSortingDialog($grid);

        await clickExactly(dialog.resetButton());
        await closeSortingDialogWith($grid, dialog.applyButton());

        expect(sortingExpressions($grid)).toEqual([]);
        expect(columnValues($grid, 'EmployeeID').map(Number)).toEqual(EMPLOYEE_ORDER.slice(0, 5));
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    it('opens in the dialog widget named by dialogWidget', async () => {
        $.widget('ui.CustomSortingDialog', $.ui.igGridModalDialog, {});
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            height: '300px',
            defaultColumnWidth: '100px',
            dataSource: parts(),
            features: [{ name: 'Sorting', mode: 'multi', modalDialogAnimationDuration: 100, dialogWidget: 'CustomSortingDialog' }],
        });

        const dialog = await openSortingDialog($grid);

        expect(dialog.root().CustomSortingDialog('instance')).toBeInstanceOf($.ui.CustomSortingDialog);
        expect(dialog.root().is(':visible')).toBe(true);
        expect(dialog.unsortedKeys()).toEqual(['ProductID', 'ProductGroup', 'Name', 'ProductNumber']);
    });

    // Bug 227092: the close button of a dialog with modalDialogSortOnClick did not close it.
    it('closes with its close button when columns sort on click', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            height: '300px',
            defaultColumnWidth: '100px',
            dataSource: parts(),
            features: [{ name: 'Sorting', mode: 'multi', modalDialogAnimationDuration: 100, modalDialogSortOnClick: true }],
        });
        const dialog = await openSortingDialog($grid);
        expect(dialog.applyButton()).toHaveLength(0);

        await closeSortingDialogWith($grid, dialog.closeButton().children('span'));

        expect(dialog.root().is(':hidden')).toBe(true);
    });
});
