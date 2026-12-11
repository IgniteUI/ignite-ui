// igGridSorting from the column headers, in single sorting mode: a click on a header sorts the rows by
// its column in the first sort direction, the next click reverses it, and a click on another header
// replaces the sort; the header (aria-sort, class, indicator, tooltip) and the cells of the column
// show the direction; columnSorting and columnSorted fire around the sort; firstSortDirection, also
// per column; the hover and active styles; columns with allowSorting: false, also after the grid is
// bound again; and auto-generated columns.
import { describe, expect, it } from 'vitest';
import { createGrid, hoverExactly, loadIgnite, recordEvents, unhover } from '#harness';
import { PRODUCT_ORDER, parts, productsGrid } from './data.js';
import {
    clickHeader, columnValues, headerCell, headerDirection, sortByHeader, sortedBy, sortingExpressions, sortMarks, UNSORTED,
} from './sorting.js';

await loadIgnite({ modules: ['igGridSorting'] });

const ids = ($grid) => columnValues($grid, 'ID').map(Number);
/** The product ids by name: Aniseed Syrup (3), Boysenberry Spread (6), Cajun Seasoning (4), … */
const BY_NAME = [3, 6, 4, 1, 2, 8, 7, 5, 9];
/** The product ids by unit price: 10 (3), 18 (1), 19 (2), 21.35 (5), … */
const BY_PRICE = [3, 1, 2, 5, 4, 6, 7, 8, 9];
const BY_ID = [1, 2, 3, 4, 5, 6, 7, 8, 9];

/** The `currentSortDirection` igGridSorting keeps in the column settings of a column. */
function currentSortDirection($grid, key) {
    return $grid.igGridSorting('option', 'columnSettings').find(({ columnKey }) => columnKey === key).currentSortDirection;
}

describe('igGridSorting from the column headers', () => {
    it('sorts by a column in ascending order on a click on its header, in descending order on the next click, and by another column on a click on its header', async () => {
        const $grid = await productsGrid();
        expect(sortMarks($grid)).toEqual(UNSORTED);

        await sortByHeader($grid, 'ProductName');

        expect(ids($grid)).toEqual(BY_NAME);
        expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'asc'));
        expect(sortingExpressions($grid)).toEqual([['ProductName', 'asc']]);

        await sortByHeader($grid, 'ProductName');

        expect(ids($grid)).toEqual(BY_NAME.toReversed());
        expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'desc'));
        expect(sortingExpressions($grid)).toEqual([['ProductName', 'desc']]);

        await sortByHeader($grid, 'UnitPrice');

        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
        expect(sortingExpressions($grid)).toEqual([['UnitPrice', 'asc']]);
    });

    it('fires columnSorting before the rows are sorted and columnSorted after, with the column and its new direction', async () => {
        const $grid = await productsGrid();
        const seen = [];
        $grid.on('iggridsortingcolumnsorting iggridsortingcolumnsorted', (event, ui) => {
            seen.push({
                type: event.type,
                columnKey: ui.columnKey,
                direction: ui.direction,
                expressions: (ui.newExpressions ?? ui.expressions).map(({ fieldName, dir }) => [fieldName, dir]),
                rows: ids($grid),
            });
        });

        await sortByHeader($grid, 'UnitPrice');

        expect(seen).toEqual([
            { type: 'iggridsortingcolumnsorting', columnKey: 'UnitPrice', direction: 'ascending', expressions: [['UnitPrice', 'asc']], rows: PRODUCT_ORDER },
            { type: 'iggridsortingcolumnsorted', columnKey: 'UnitPrice', direction: 'ascending', expressions: [['UnitPrice', 'asc']], rows: BY_PRICE },
        ]);
    });

    it('sorts in descending order on the first click with firstSortDirection "descending", and in ascending order on the next', async () => {
        const $grid = await productsGrid({ sorting: { firstSortDirection: 'descending' } });

        await sortByHeader($grid, 'ID');

        expect(ids($grid)).toEqual(BY_ID.toReversed());
        expect(sortMarks($grid)).toEqual(sortedBy('ID', 'desc'));
        expect(currentSortDirection($grid, 'ID')).toBe('descending');

        await sortByHeader($grid, 'ID');

        expect(ids($grid)).toEqual(BY_ID);
        expect(sortMarks($grid)).toEqual(sortedBy('ID', 'asc'));
        expect(currentSortDirection($grid, 'ID')).toBe('ascending');
    });

    it('sorts a column with its own firstSortDirection in that direction first, whatever the firstSortDirection of the feature', async () => {
        const $grid = await productsGrid({
            sorting: { firstSortDirection: 'descending', columnSettings: [{ columnKey: 'UnitPrice', firstSortDirection: 'ascending' }] },
        });

        await sortByHeader($grid, 'UnitPrice');

        expect(ids($grid)).toEqual(BY_PRICE);
        expect(sortMarks($grid)).toEqual(sortedBy('UnitPrice', 'asc'));
        expect(currentSortDirection($grid, 'UnitPrice')).toBe('ascending');

        // The other columns keep the feature's first direction.
        await sortByHeader($grid, 'ProductName');

        expect(ids($grid)).toEqual(BY_NAME.toReversed());
        expect(sortMarks($grid)).toEqual(sortedBy('ProductName', 'desc'));
    });

    it('shows "Sort column" as the tooltip of an unsorted header, and the direction as the tooltip of a sorted one', async () => {
        const $grid = await productsGrid();
        const titles = () => ['ID', 'ProductName', 'UnitPrice'].map((key) => headerCell($grid, key).attr('title'));
        expect(titles()).toEqual(['Sort column', 'Sort column', 'Sort column']);

        await sortByHeader($grid, 'UnitPrice');
        expect(titles()).toEqual(['Sort column', 'Sort column', 'Sorted ascending']);

        await sortByHeader($grid, 'UnitPrice');
        expect(titles()).toEqual(['Sort column', 'Sort column', 'Sorted descending']);

        await sortByHeader($grid, 'ID');
        expect(titles()).toEqual(['Sorted ascending', 'Sort column', 'Sort column']);
    });

    it('highlights a sortable header while the pointer is over it, and marks the header clicked last as active', async () => {
        const $grid = await productsGrid();
        const $name = headerCell($grid, 'ProductName');

        await hoverExactly($name);
        expect($name.hasClass('ui-iggrid-sortableheaderhover')).toBe(true);
        expect($name.hasClass('ui-state-hover')).toBe(true);

        await unhover($name);
        expect($name.hasClass('ui-iggrid-sortableheaderhover')).toBe(false);
        expect($name.hasClass('ui-state-hover')).toBe(false);

        await sortByHeader($grid, 'ProductName');
        expect($name.hasClass('ui-iggrid-sortableheaderactive')).toBe(true);
        expect($name.hasClass('ui-state-active')).toBe(true);

        await sortByHeader($grid, 'UnitPrice');
        expect($name.hasClass('ui-iggrid-sortableheaderactive')).toBe(false);
        expect($name.hasClass('ui-state-active')).toBe(false);
        expect(headerCell($grid, 'UnitPrice').hasClass('ui-iggrid-sortableheaderactive')).toBe(true);
    });

    describe('a column with allowSorting: false', () => {
        const notSortable = { columnSettings: [{ columnKey: 'QuantityPerUnit', allowSorting: false }] };

        /** Hovers and clicks the header of Quantity Per Unit, and checks that nothing happens. */
        async function expectNotSortable($grid) {
            const $header = headerCell($grid, 'QuantityPerUnit');
            expect($header.hasClass('ui-iggrid-sortableheader')).toBe(false);
            expect($header.hasClass('ui-state-default')).toBe(false);
            expect($header.find('.ui-iggrid-colindicator')).toHaveLength(0);

            await hoverExactly($header);
            expect($header.hasClass('ui-state-hover')).toBe(false);

            const fired = recordEvents($grid, ['iggridsortingcolumnsorting', 'iggridsortingcolumnsorted']);
            await clickHeader($grid, 'QuantityPerUnit');

            expect(fired.map(({ type }) => type)).toEqual([]);
            expect($header.hasClass('ui-state-active')).toBe(false);
            expect(ids($grid)).toEqual(PRODUCT_ORDER);
            expect(sortMarks($grid)).toEqual(UNSORTED);
            expect(sortingExpressions($grid)).toEqual([]);
        }

        // Bug 185373: the header of a column that does not sort was highlighted when clicked.
        it('neither highlights, marks nor sorts the column when its header is hovered or clicked', async () => {
            const $grid = await productsGrid({ sorting: notSortable });

            await expectNotSortable($grid);
        });

        it('keeps the column unsortable after the grid is bound again', async () => {
            const $grid = await productsGrid({ sorting: notSortable });

            $grid.igGrid('dataBind');

            await expectNotSortable($grid);
        });

        // Bug 160381: with a hidden column, the first column became sortable again when a new data
        // source was set.
        it('keeps every column unsortable, also a hidden one, when a new data source is set', async () => {
            const records = () => [{ col1: 2, col2: '2-2', col3: '2-3' }, { col1: 1, col2: '1-2', col3: '1-3' }];
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'col1',
                columns: [
                    { headerText: 'col1', key: 'col1', dataType: 'number', hidden: true },
                    { headerText: 'col2', key: 'col2', dataType: 'string' },
                    { headerText: 'col3', key: 'col3', dataType: 'string' },
                ],
                dataSource: records(),
                features: [{
                    name: 'Sorting',
                    type: 'local',
                    columnSettings: ['col1', 'col2', 'col3'].map((columnKey) => ({ columnKey, allowSorting: false })),
                }],
            });
            const allowSorting = () => $grid.igGridSorting('option', 'columnSettings').map(({ columnKey, allowSorting: allowed }) => [columnKey, allowed]);
            const sortable = () => ['col2', 'col3'].map((key) => headerCell($grid, key).hasClass('ui-iggrid-sortableheader'));
            expect(allowSorting()).toEqual([['col1', false], ['col2', false], ['col3', false]]);
            expect(sortable()).toEqual([false, false]);

            $grid.igGrid('option', 'dataSource', records());

            expect(allowSorting()).toEqual([['col1', false], ['col2', false], ['col3', false]]);
            expect(sortable()).toEqual([false, false]);
            await clickHeader($grid, 'col2');
            expect(sortingExpressions($grid)).toEqual([]);
        });
    });

    it('makes the headers of auto-generated columns sortable', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            dataSource: parts(),
            features: [{ name: 'Sorting', type: 'local', firstSortDirection: 'descending' }],
        });
        const keys = ['ProductID', 'ProductGroup', 'Name', 'ProductNumber'];
        expect(keys.map((key) => headerCell($grid, key).hasClass('ui-iggrid-sortableheader'))).toEqual([true, true, true, true]);

        await sortByHeader($grid, 'ProductID');

        expect(columnValues($grid, 'ProductID')).toEqual(['3', '2', '1']);
        expect(headerDirection($grid, 'ProductID')).toBe('desc');
        expect(sortMarks($grid)).toEqual(sortedBy('ProductID', 'desc'));
    });
});
