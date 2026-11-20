// igGridGroupBy with igGridSorting: sorting the records within their groups, the header of a grouped
// column, which neither sorts nor shows a sort direction, also when the column was sorted before it
// was grouped and after it is ungrouped, and the group summary rows while the records are sorted.
// Clicking a grouped column's label and its header is in with-other-features.spec.js.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { evenStockColumns, partsGrid, stockGrid } from './data.js';
import { clickRemoveButton, groupByArea, header } from './group-by-area.js';
import { applyGroupByDialog, openGroupByDialog } from './group-by-dialog.js';
import { bodyRows, cellOf, groupRows, groupRowTexts, recordRows, summaryRows } from './group-rows.js';

await loadIgnite({ modules: ['igGridGroupBy', 'igGridSorting'] });

const IDS = Array.from({ length: 20 }, (_, id) => id);

/**
 * A grid of the 20 stock products, ids 0…19, with igGridGroupBy and igGridSorting; `groupBy` are the
 * igGridGroupBy options.
 */
function sortableStockGrid({ groupBy = {}, ...options } = {}) {
    return stockGrid({ count: 20, features: [{ name: 'GroupBy', ...groupBy }, { name: 'Sorting' }], ...options });
}

/** igGridGroupBy options that group the column when the grid is created. */
const groupedBy = (columnKey) => ({ columnSettings: [{ columnKey, isGroupBy: true }] });

/** The product ids of the record rows, in order. */
function ids($grid) {
    return recordRows($grid).map((_, row) => Number(cellOf(row, 'ProductID').text())).get();
}

/**
 * The sort direction the header of a column shows, checking all that shows it: `aria-sort`, the
 * header's class and the sort indicator's icon. Returns `'asc'`, `'desc'`, `'none'`, or a description
 * of the mismatch.
 */
function headerSortState($grid, key) {
    const $th = header($grid, key);
    const $indicator = $th.find('.ui-iggrid-colindicator');
    const aria = $th.attr('aria-sort');
    const fromAria = aria === 'ascending' ? 'asc' : aria === 'descending' ? 'desc' : aria === undefined ? 'none' : aria;
    const fromClass = $th.hasClass('ui-iggrid-colheaderasc') ? 'asc' : $th.hasClass('ui-iggrid-colheaderdesc') ? 'desc' : 'none';
    const fromIcon = $indicator.hasClass('ui-iggrid-colindicator-asc') ? 'asc'
        : $indicator.hasClass('ui-iggrid-colindicator-desc') ? 'desc' : 'none';
    return fromAria === fromClass && fromClass === fromIcon ? fromAria : `aria-sort=${aria} class=${fromClass} indicator=${fromIcon}`;
}

/** The sorted style of the cells of a column in `$rows`, per row: `asc`, `desc` or `none`. */
function cellSortStyles($rows, key) {
    return $rows.map((_, row) => {
        const $cell = cellOf(row, key);
        return $cell.hasClass('ui-iggrid-colasc') ? 'asc' : $cell.hasClass('ui-iggrid-coldesc') ? 'desc' : 'none';
    }).get();
}

/** Clicks the header of a column twice, which sorts it in descending order. */
async function sortDescending($grid, key) {
    await clickExactly(header($grid, key));
    await clickExactly(header($grid, key));
}

/** Sorts `ProductID` in descending order with its header, then groups it in the grouping dialog. */
async function sortThenGroupInDialog($grid) {
    await sortDescending($grid, 'ProductID');
    expect(ids($grid)).toEqual(IDS.toReversed());
    expect(headerSortState($grid, 'ProductID')).toBe('desc');

    const dialog = await openGroupByDialog($grid);
    await clickExactly(dialog.item('ProductID'));
    await applyGroupByDialog($grid);
}

describe('igGridGroupBy with igGridSorting', () => {
    it('sorts the records within each group by a column that was grouped before', async () => {
        const $grid = await sortableStockGrid({ columns: evenStockColumns(), groupBy: groupedBy('ProductID') });
        expect(header($grid, 'ProductID').hasClass('ui-iggrid-sortableheader')).toBe(false);

        // The column grouped initially sorts again once it is ungrouped.
        await clickRemoveButton($grid, 'ProductID');
        $grid.igGridGroupBy('groupByColumn', 'IsEven');
        expect(header($grid, 'ProductID').hasClass('ui-iggrid-sortableheader')).toBe(true);
        await sortDescending($grid, 'ProductID');

        expect(headerSortState($grid, 'ProductID')).toBe('desc');
        expect(groupRowTexts($grid)).toEqual(['Is Even: false (10)', 'Is Even: true (10)']);
        expect(ids($grid)).toEqual([19, 17, 15, 13, 11, 9, 7, 5, 3, 1, 18, 16, 14, 12, 10, 8, 6, 4, 2, 0]);
        expect(cellSortStyles(recordRows($grid), 'ProductID')).toEqual(Array(20).fill('desc'));
    });

    it('shows the header of an initially grouped column as not sortable, and sorts another column', async () => {
        const $grid = await sortableStockGrid({ groupBy: groupedBy('ProductID') });

        expect(header($grid, 'ProductID').hasClass('ui-iggrid-sortableheader')).toBe(false);
        expect(header($grid, 'ProductID').find('.ui-iggrid-colindicator')).toHaveLength(0);
        expect(header($grid, 'UnitsInStock').hasClass('ui-iggrid-sortableheader')).toBe(true);

        await clickExactly(header($grid, 'UnitsInStock'));

        expect(headerSortState($grid, 'UnitsInStock')).toBe('asc');
        expect(cellSortStyles(recordRows($grid), 'UnitsInStock')).toEqual(Array(20).fill('asc'));
        expect(headerSortState($grid, 'ProductID')).toBe('none');
        expect(groupRowTexts($grid)).toEqual(IDS.map((id) => `ID: ${id} (1)`));
    });

    it('removes the sort direction from the header and the cells of a sorted column when it is grouped', async () => {
        const $grid = await sortableStockGrid();
        await clickExactly(header($grid, 'UnitsInStock'));
        expect(headerSortState($grid, 'UnitsInStock')).toBe('asc');
        expect(cellSortStyles(recordRows($grid), 'UnitsInStock')).toEqual(Array(20).fill('asc'));

        $grid.igGridGroupBy('groupByColumn', 'UnitsInStock', null, 'desc');

        // Compared as text: Units In Stock 9, 8, …, 2, 19, 18, …, 10, 1, 0.
        expect(groupRowTexts($grid).slice(0, 2)).toEqual(['Units in Stock: Units In Stock 9 (1)', 'Units in Stock: Units In Stock 8 (1)']);
        expect(groupByArea($grid).sortIcon('UnitsInStock').hasClass('ui-iggrid-desc')).toBe(true);
        expect(headerSortState($grid, 'UnitsInStock')).toBe('none');
        expect(cellSortStyles(recordRows($grid), 'UnitsInStock')).toEqual(Array(20).fill('none'));
    });

    // Bug 226015: grouping a sorted column in the grouping dialog threw.
    it('groups a column sorted in descending order in the grouping dialog, in ascending order', async () => {
        const $grid = await sortableStockGrid();

        await sortThenGroupInDialog($grid);

        expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key, dir }) => [key, dir])).toEqual([['ProductID', 'asc']]);
        expect(groupRowTexts($grid)).toEqual(IDS.map((id) => `ID: ${id} (1)`));
        expect(ids($grid)).toEqual(IDS);
        expect(headerSortState($grid, 'ProductID')).toBe('none');
        expect(cellSortStyles(recordRows($grid), 'ProductID')).toEqual(Array(20).fill('none'));
    });

    // Bug 226012: a column sorted before it was grouped showed its sort direction again once it was
    // ungrouped.
    it('shows a column that was sorted before it was grouped as unsorted once it is ungrouped', async () => {
        const $grid = await sortableStockGrid();
        await sortThenGroupInDialog($grid);

        await clickRemoveButton($grid, 'ProductID');

        expect(groupRows($grid)).toHaveLength(0);
        expect(headerSortState($grid, 'ProductID')).toBe('none');
        expect(header($grid, 'ProductID').attr('title')).toBe('Sort column');
        expect(cellSortStyles(recordRows($grid), 'ProductID')).toEqual(Array(20).fill('none'));
        expect(ids($grid)).toEqual(IDS);
    });

    it('keeps each group summary row under the records of its group, with cells not marked as sorted', async () => {
        const $grid = await partsGrid({
            primaryKey: 'ProductID',
            groupBy: { groupSummaries: true, columnSettings: [{ columnKey: 'Color', isGroupBy: true }] },
            features: [{ name: 'Sorting' }],
        });
        const layout = () => bodyRows($grid).map((_, row) => {
            if (row.getAttribute('data-grouprow') === 'true') {
                return 'group';
            }
            return row.getAttribute('data-summaryrow') === 'true' ? 'summary' : Number(cellOf(row, 'ProductID').text());
        }).get();
        expect(layout()).toEqual([
            'group', 1, 2, 3, 4, 316, 323, 'summary', 'group', 317, 318, 319, 322, 'summary', 'group', 706, 707, 717, 'summary',
            'group', 320, 321, 'summary', 'group', 957, 'summary',
        ]);

        await sortDescending($grid, 'ProductID');

        // No color, Black, Red, Silver and Yellow.
        expect(layout()).toEqual([
            'group', 323, 316, 4, 3, 2, 1, 'summary', 'group', 322, 319, 318, 317, 'summary', 'group', 717, 707, 706, 'summary',
            'group', 321, 320, 'summary', 'group', 957, 'summary',
        ]);
        expect(cellSortStyles(recordRows($grid), 'ProductID')).toEqual(Array(16).fill('desc'));
        expect(cellSortStyles(summaryRows($grid), 'ProductID')).toEqual(Array(5).fill('none'));
    });
});
