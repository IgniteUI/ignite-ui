// igGridRowSelectors row numbering: rowNumberingSeed, and the numbers after the grid renders its rows
// again for paging, sorting, filtering, grouping and a row added with igGridUpdating.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite } from '#harness';
import { pager } from '../paging/pager.js';
import { groupRows, recordRows } from '../groupby/group-rows.js';
import { productColumns, products } from './data.js';
import { checkboxOf, clickCheckbox, numberOf, rowNumbers, rowSelectorCells, rowSelectorOf, selectionState } from './row-selectors.js';

const $ = await loadIgnite({
    modules: ['igGridRowSelectors', 'igGridSelection', 'igGridPaging', 'igGridSorting', 'igGridFiltering', 'igGridGroupBy', 'igGridUpdating'],
});

/** The numbers `from`…`to`. */
function range(from, to) {
    return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** The products in a 600×400 grid with row numbers and the features `features`. */
function productGrid({ count = 30, rowSelectors = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '600px',
        height: '400px',
        defaultColumnWidth: '90px',
        columns: productColumns(),
        dataSource: products(count),
        features: [{ name: 'RowSelectors', enableRowNumbering: true, requireSelection: false, ...rowSelectors }, ...features],
        ...options,
    });
}

/** The values of a column in the rendered data rows, in order. */
function shownValues($grid, key) {
    return recordRows($grid).map((_, row) => $(row).children(`td[aria-describedby='${$grid.attr('id')}_${key}']`).text()).get();
}

describe('igGridRowSelectors row numbering', () => {
    it('starts after rowNumberingSeed and continues on the next pages', async () => {
        const $grid = await productGrid({
            count: 60,
            rowSelectors: { enableCheckBoxes: true, rowNumberingSeed: 5, requireSelection: true },
            features: [{ name: 'Paging', type: 'local', pageSize: 25 }, { name: 'Selection', multipleSelection: true, mode: 'cell' }],
        });
        const { button } = pager($grid);

        expect(rowNumbers($grid)).toEqual(range(6, 30));

        await click(button('next'));
        expect(rowNumbers($grid)).toEqual(range(31, 55));

        await click(button('prev'));
        expect(rowNumbers($grid)).toEqual(range(6, 30));
    });

    it('numbers the rows by their position after sorting', async () => {
        const $grid = await productGrid({ features: [{ name: 'Sorting', type: 'local' }] });

        $grid.igGridSorting('sortColumn', 'Name', 'descending');
        expect(shownValues($grid, 'Name').slice(0, 3)).toEqual(['Product 9', 'Product 8', 'Product 7']);
        expect(rowNumbers($grid)).toEqual(range(1, 30));

        $grid.igGridSorting('sortColumn', 'ReorderPoint', 'descending');
        expect(shownValues($grid, 'ReorderPoint')[0]).toBe('250');
        expect(rowNumbers($grid)).toEqual(range(1, 30));
    });

    it('numbers the rows that pass a filter from 1, and every row again when the filter is removed', async () => {
        const $grid = await productGrid({ features: [{ name: 'Filtering', type: 'local' }] });

        $grid.igGridFiltering('filter', [{ fieldName: 'Name', expr: 'Product 1', cond: 'contains' }]);
        expect(shownValues($grid, 'Name')).toEqual(['Product 1', ...range(10, 19).map((i) => `Product ${i}`)]);
        expect(rowNumbers($grid)).toEqual(range(1, 11));

        $grid.igGridFiltering('filter', []);
        expect(rowNumbers($grid)).toEqual(range(1, 30));
    });

    it('numbers the records across the groups, with the row selector after the group indent, and none in group rows', async () => {
        const $grid = await productGrid({ features: [{ name: 'GroupBy' }] });

        $grid.igGridGroupBy('groupByColumn', 'Color');

        expect(groupRows($grid)).toHaveLength(6);
        expect(rowNumbers($grid)).toEqual(range(1, 30));
        expect(recordRows($grid).map((_, row) => rowSelectorOf(row).index()).get()).toEqual(Array(30).fill(1));
        expect(groupRows($grid).children('th')).toHaveLength(0);
        // The group row's text cell spans the six columns and the row selector column.
        expect(groupRows($grid).map((_, row) => $(row).children('td').last().attr('colspan')).get()).toEqual(Array(6).fill('7'));

        $grid.igGridGroupBy('ungroupByColumn', 'Color');

        expect(groupRows($grid)).toHaveLength(0);
        expect(rowNumbers($grid)).toEqual(range(1, 30));
        expect(dataRows($grid).map((_, row) => rowSelectorOf(row).index()).get()).toEqual(Array(30).fill(0));
    });

    it('numbers a row added with igGridUpdating after the others, with a checkbox that selects it', async () => {
        const $grid = await productGrid({
            rowSelectors: { enableCheckBoxes: true, requireSelection: true },
            features: [{ name: 'Updating' }, { name: 'GroupBy' }, { name: 'Selection' }],
        });

        $grid.igGridUpdating('addRow', { ProductID: 1000, Name: 'Added', ReorderPoint: 55, ProductNumber: 'BK-RRR', Color: 'Black', SafetyStockLevel: 100 });

        const $row = dataRows($grid).last();
        expect($row.attr('data-id')).toBe('1000');
        expect(rowSelectorOf($row).index()).toBe(0);
        expect(numberOf(rowSelectorOf($row))).toBe('31');
        expect(checkboxOf($row)).toHaveLength(1);
        expect(rowSelectorCells($grid)).toHaveLength(31);

        await clickCheckbox($row);

        expect(selectionState($row)).toBe('selected');
        expect($grid.igGridSelection('selectedRow')?.id).toBe(1000);
    });
});
