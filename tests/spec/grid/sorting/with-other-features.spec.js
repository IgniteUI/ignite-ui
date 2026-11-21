// igGridSorting with other grid features: igGridHiding (a sorted column hidden and shown again keeps
// its sort, and one unsorted while hidden, by another sort or in the sorting dialog, shows no sort
// when it is shown again), igGridSelection with a selected row whose key has brackets,
// igGridRowSelectors and multi-column headers (header cells without an id), the feature chooser (its
// multiple sorting item, also in Japanese), and igGridFiltering (unsorting in the dialog and
// clearSorting keep the filter).
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, hoverExactly, loadIgnite } from '#harness';
import { parts, productsGrid } from './data.js';
import { callHidingMethod, featureChooserItem, openFeatureChooser } from '../hiding/hiding.js';
import {
    closeSortingDialogWith, columnCells, columnValues, headerCell, openSortingDialog, sortByHeader, sortedBy, sortingDialog,
    sortingDialogOpened, sortingExpressions, sortMarks, UNSORTED,
} from './sorting.js';

await loadIgnite({
    modules: ['igGridSorting', 'igGridHiding', 'igGridSelection', 'igGridRowSelectors', 'igGridMultiColumnHeaders',
        'igGridFiltering', 'modules/i18n/infragistics.ui.grid-ja'],
});

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
const hide = ($grid, key) => callHidingMethod($grid, 'igGridHiding', 'hideColumn', key);
const show = ($grid, key) => callHidingMethod($grid, 'igGridHiding', 'showColumn', key);

describe('igGridSorting with igGridHiding', () => {
    // Bug 187149: a sorted column lost its sorted styles when it was hidden and shown again.
    it('keeps the sort and the active header of a sorted column that is hidden and shown again', async () => {
        const $grid = await productsGrid({ sorting: { mode: 'multi' }, features: [{ name: 'Hiding' }] });
        await sortByHeader($grid, 'UnitPrice');

        await hide($grid, 'UnitPrice');
        await show($grid, 'UnitPrice');

        expect(headerCell($grid, 'UnitPrice').hasClass('ui-iggrid-sortableheaderactive')).toBe(true);
        expect(ids($grid)).toEqual([3, 1, 2, 5, 4, 6, 7, 8, 9]);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
    });

    // Bug 225848: in single sorting mode, the sort indicator of a sorted column that was hidden while
    // another column was sorted stayed when it was shown again. remote.spec.js has the old page's
    // case, with multi-column headers, which keep a hidden column's header in the page.
    it('shows a column sorted before it was hidden as unsorted once it is shown after another header was clicked', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Hiding' }] });
        await sortByHeader($grid, 'UnitPrice');
        await hide($grid, 'UnitPrice');

        await sortByHeader($grid, 'Discontinued');
        await show($grid, 'UnitPrice');

        expect(columnValues($grid, 'Discontinued')).toEqual([...Array(7).fill('false'), 'true', 'true']);
        expect(sortMarks($grid)).toEqual(sortedBy('Discontinued', 'asc'));
    });

    // Bug 237280: a column unsorted in the sorting dialog while it was hidden showed its sort when it
    // was shown again.
    it('shows a column that was unsorted with Reset in the sorting dialog while hidden as unsorted once it is shown', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            height: '300px',
            defaultColumnWidth: '100px',
            dataSource: parts(),
            features: [{ name: 'Sorting', mode: 'multi', modalDialogAnimationDuration: 100 }, { name: 'Hiding' }],
        });
        $grid.igGridSorting('sortColumn', 'ProductID', 'descending');
        await hide($grid, 'ProductID');
        const dialog = await openSortingDialog($grid);
        await clickExactly(dialog.resetButton());
        await closeSortingDialogWith($grid, dialog.applyButton());

        await show($grid, 'ProductID');

        expect(sortingExpressions($grid)).toEqual([]);
        expect(columnValues($grid, 'ProductID')).toEqual(['2', '3', '1']);
        expect(sortMarks($grid)).toEqual(UNSORTED);
        expect(headerCell($grid, 'ProductID').hasClass('ui-iggrid-sortableheaderactive')).toBe(false);
        expect(headerCell($grid, 'ProductID').attr('title')).toBe('Sort column');
    });
});

describe('igGridSorting with igGridSelection', () => {
    // Bug 172003: sorting with a selected row whose primary key has brackets threw.
    it('sorts with a selected row whose primary key has brackets, and keeps the row selected', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { dataType: 'string', headerText: 'Institution Name', key: 'k0', width: 300 },
                { dataType: 'string', headerText: 'SNL Institution Key', key: 'k1', width: 300 },
            ],
            dataSource: [{ k0: '77 Bank, Ltd.', k1: '4221023[U]' }, { k0: '77 Bank, Ltd.', k1: '4221023' }],
            primaryKey: 'k1',
            features: [{ name: 'Selection' }, { name: 'Sorting' }],
        });
        await clickExactly(columnCells($grid, 'k1').first());
        expect($grid.igGridSelection('selectedRow').id).toBe('4221023[U]');

        await sortByHeader($grid, 'k1');

        expect(columnValues($grid, 'k1')).toEqual(['4221023', '4221023[U]']);
        expect(sortMarks($grid)).toEqual(sortedBy('k1', 'asc'));
        expect($grid.igGridSelection('selectedRow').id).toBe('4221023[U]');
    });
});

describe('igGridSorting with igGridRowSelectors', () => {
    // Bugs 230026 and 229910: focusing a header cell without an id (the row selectors' header, a
    // multi-column header) threw.
    it('does not sort, nor throw, when the header checkbox of the row selectors or a multi-column header gets the focus', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: parts(),
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
                {
                    headerText: 'Information',
                    group: [
                        { headerText: 'Product Group', key: 'ProductGroup', dataType: 'string', width: '150px' },
                        { headerText: 'Name', key: 'Name', dataType: 'string', width: '150px' },
                        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '150px' },
                    ],
                },
            ],
            features: [
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true },
                { name: 'Sorting' },
                { name: 'MultiColumnHeaders' },
            ],
        });
        const $container = $grid.igGrid('container');
        const $checkbox = $container.find("th[data-role='rs'] span[data-role='checkbox']");
        const $groupHeader = $container.find("th[data-mch-id='0']");

        // A click focuses each of them, which runs igGridSorting's focus handler on the header row.
        await clickExactly($checkbox);
        expect(document.activeElement).toBe($checkbox[0]);
        await clickExactly($groupHeader);
        expect(document.activeElement).toBe($groupHeader[0]);

        expect(sortingExpressions($grid)).toEqual([]);
        expect(sortMarks($grid)).toEqual(UNSORTED);
    });

    // Bug 243542: hovering the row selectors' header cell threw.
    it('does not highlight, nor throw, when the pointer is over the header cell of the row selectors', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Selection' }, { name: 'RowSelectors' }] });
        const $header = $grid.igGrid('container').find('th.ui-iggrid-rowselector-header');

        await hoverExactly($header);

        expect($header.hasClass('ui-state-hover')).toBe(false);
    });
});

describe('igGridSorting with the feature chooser', () => {
    // 242941: the multiple sorting item of the feature chooser, with its icon, and its text in another
    // language.
    it('lists the multiple sorting dialog in the feature chooser in multiple sorting mode, which opens it, also in Japanese', async () => {
        const $grid = await productsGrid({ sorting: { mode: 'multi', modalDialogAnimationDuration: 100 }, features: [{ name: 'Hiding' }] });
        const item = () => featureChooserItem($grid, 'ID', 'MultipleSorting');
        const itemText = () => item().find('span.ui-iggrid-featurechooserddlistitemtext').text();
        await openFeatureChooser($grid, 'ID');
        expect(item()).toHaveLength(1);
        expect(item().find('.ui-iggrid-icon-multiple-sorting')).toHaveLength(1);
        expect(itemText()).toBe('Sort on Multiple');

        const opened = sortingDialogOpened($grid);
        await clickExactly(item());
        await opened;
        expect(sortingDialog($grid).root().is(':visible')).toBe(true);
        await closeSortingDialogWith($grid, sortingDialog($grid).cancelButton());

        $grid.igGrid('option', 'language', 'ja');
        await openFeatureChooser($grid, 'ID');

        expect(itemText()).toBe('並べ替え');
    });
});

describe('igGridSorting with igGridFiltering', () => {
    /** Unit prices above 20: products 4, 9, 7, 6, 8 and 5 in their original order. */
    const ABOVE_20 = [4, 9, 7, 6, 8, 5];
    const filterAbove20 = ($grid) => $grid.igGridFiltering('filter', [{ fieldName: 'UnitPrice', expr: 20, cond: 'greaterThan' }]);

    // Bug 166438: unsorting a column in the sorting dialog removed the filter.
    it('keeps the filter when a sorted column is unsorted in the sorting dialog while another stays sorted', async () => {
        const $grid = await productsGrid({
            sorting: {
                mode: 'multi',
                modalDialogAnimationDuration: 100,
                columnSettings: [{ columnKey: 'Discontinued', currentSortDirection: 'asc' }],
            },
            features: [{ name: 'Filtering', mode: 'advanced' }],
        });
        $grid.igGridSorting('sortColumn', 'UnitPrice', 'descending');
        filterAbove20($grid);
        expect(ids($grid)).toEqual([8, 7, 6, 4, 9, 5]);
        const dialog = await openSortingDialog($grid);

        await clickExactly(dialog.unsortButton('UnitPrice'));
        await closeSortingDialogWith($grid, dialog.applyButton());

        expect(sortingExpressions($grid)).toEqual([['Discontinued', 'asc']]);
        // On sale (4, 6, 7 and 8), then discontinued (5 and 9); the order within each is not checked.
        const shown = ids($grid);
        expect([shown.slice(0, 4), shown.slice(4)].map((part) => part.toSorted((a, b) => a - b))).toEqual([[4, 6, 7, 8], [5, 9]]);
    });

    // Known bug SORTING-DIALOG-DROPS-FILTER, #189 (Tests/README.md): Apply in the sorting dialog binds
    // the data source again when it removes the last sort, and the rows the filter hides come back.
    it('keeps the filter when the last sorted column is unsorted in the sorting dialog', async () => {
        const $grid = await productsGrid({
            sorting: { mode: 'multi', modalDialogAnimationDuration: 100 },
            features: [{ name: 'Filtering', mode: 'advanced' }],
        });
        $grid.igGridSorting('sortColumn', 'UnitPrice', 'descending');
        filterAbove20($grid);
        expect(ids($grid)).toEqual([9, 8, 7, 6, 4, 5]);
        const dialog = await openSortingDialog($grid);

        await clickExactly(dialog.unsortButton('UnitPrice'));
        await closeSortingDialogWith($grid, dialog.applyButton());

        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(ABOVE_20);
    });

    // Bug 264562: clearSorting removed the filter.
    it('keeps the filter when clearSorting removes the sort', async () => {
        const $grid = await productsGrid({
            sorting: { type: 'local' },
            features: [{ name: 'Filtering', mode: 'advanced' }, { name: 'Selection', mode: 'row', multipleSelection: true }],
        });
        filterAbove20($grid);
        $grid.igGridSorting('sortColumn', 0, 'descending');
        expect(ids($grid)).toEqual([9, 8, 7, 6, 5, 4]);

        $grid.igGridSorting('clearSorting');

        expect(sortingExpressions($grid)).toEqual([]);
        expect(ids($grid)).toEqual(ABOVE_20);
        expect($grid.data('igGrid').dataSource.dataView().map(({ ID }) => ID)).toEqual(ABOVE_20);
    });
});
