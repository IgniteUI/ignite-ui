// igGridRowSelectors in an igHierarchicalGrid: the row selectors after the expander cells of the root
// grid and, inherited, at the start of the child grids' rows, their numbers across the root grid's
// pages, and checkboxes that select the rows of their own grid only, also across a child grid's pages.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite } from '#harness';
import { pager } from '../paging/pager.js';
import { childGrid, clickExpander, createHierarchicalGrid, expandRow, parentRow, parentRows } from '../hierarchical/hierarchy.js';
import { inventoriesLayout, inventoryProductColumns, productInventories } from './data.js';
import {
    checkState, checkStates, clickCheckbox, clickHeaderCheckbox, columnWidth, headerCell, headerCheckbox, pagingOverlay,
    rowNumbers, rowSelectorCells, selectionState,
} from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridRowSelectors', 'igGridSelection', 'igGridPaging', 'igGridSummaries'] });

/** The 30 products with their inventories, in a 600×400 igHierarchicalGrid with `features` and the child layout `layout`. */
function inventoryGrid({ features, layout = {}, ...options }) {
    return createHierarchicalGrid({
        initialDataBindDepth: 1,
        odata: true,
        dataSource: productInventories(30),
        dataSourceType: 'json',
        responseDataKey: 'Records',
        width: '600px',
        height: '400px',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        primaryKey: 'ProductID',
        loadOnDemand: false,
        animationDuration: 0,
        columns: inventoryProductColumns(),
        columnLayouts: [inventoriesLayout(layout)],
        features,
        ...options,
    });
}

/**
 * The grid of the old page with everything on: numbered row selectors with checkboxes, inherited by
 * the child grids, multiple selection, root pages of 10 and child pages of 2.
 */
function fullGrid() {
    return inventoryGrid({
        layout: { features: [{ name: 'Paging', type: 'local', pageSize: 2 }] },
        features: [
            { name: 'RowSelectors', enableRowNumbering: true, enableCheckBoxes: true, rowSelectorColumnWidth: 50, inherit: true },
            { name: 'Selection', mode: 'cell', multipleSelection: true },
            { name: 'Paging', type: 'local', pageSize: 10, inherit: false },
        ],
    });
}

/** The selection state (see `selectionState`) of each data row of a grid. */
function selectionStates($grid) {
    return parentRows($grid).map((_, row) => selectionState(row)).get();
}

describe('igGridRowSelectors in igHierarchicalGrid', () => {
    describe('rendering', () => {
        it('renders the numbered row selectors with checkboxes after the expander cells, and the header checkbox', async () => {
            const $grid = await fullGrid();

            expect(headerCheckbox($grid)).toHaveLength(1);
            expect(columnWidth($grid)).toBe('50px');
            expect(columnWidth($grid.igGrid('headersTable'))).toBe('50px');
            const $cells = rowSelectorCells($grid);
            expect($cells).toHaveLength(10);
            expect($cells.map((_, cell) => $(cell).index()).get()).toEqual(Array(10).fill(1));
            expect(parentRows($grid).map((_, row) => $(row).children().first().is('td.ui-iggrid-expandcolumn')).get()).toEqual(Array(10).fill(true));
            expect($cells.first().children("span.ui-icon-triangle-1-e, span.ui-iggrid-rowselector-row-number, span[name='chk']")).toHaveLength(3);
            expect(rowNumbers($grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        });

        it('renders numbers alone in the root grid and, inherited, at the start of the rows of a child grid', async () => {
            const $grid = await inventoryGrid({
                features: [{ name: 'RowSelectors', enableRowNumbering: true, inherit: true, requireSelection: false }],
            });

            expect(headerCell($grid).html()).toBe('');
            expect(columnWidth($grid)).toBe('55px');
            expect(rowSelectorCells($grid).first().index()).toBe(1);
            expect(rowSelectorCells($grid).first().children('span.ui-iggrid-rowselector-row-number')).toHaveLength(1);
            expect(rowSelectorCells($grid).first().find("span[name='chk']")).toHaveLength(0);

            await clickExpander($grid, parentRow($grid, 1));

            const $child = childGrid($grid, 1, 'ProductInventories');
            expect(headerCell($child)).toHaveLength(1);
            expect(headerCell($child).html()).toBe('');
            expect(columnWidth($child)).toBe('55px');
            expect(rowSelectorCells($child).map((_, cell) => $(cell).index()).get()).toEqual([0, 0, 0]);
            expect(rowNumbers($child)).toEqual([1, 2, 3]);
            expect(rowSelectorCells($child).find("span[name='chk']")).toHaveLength(0);
        });

        it('renders only the row indicator without numbers and checkboxes, and an empty cell after the expander cell of the summaries footer', async () => {
            const $grid = await inventoryGrid({
                features: [
                    { name: 'RowSelectors', enableRowNumbering: false, enableCheckBoxes: false, inherit: true, requireSelection: false },
                    { name: 'Summaries', inherit: true },
                ],
            });

            expect(headerCell($grid).html()).toBe('');
            expect(columnWidth($grid)).toBe('55px');
            expect(rowSelectorCells($grid).first().html()).toBe('<span class="ui-icon ui-icon-triangle-1-e" style="margin-left: -5px"></span>');
            const $footerCell = $grid.igGrid('footersTable').find("tfoot td[data-role='rs']");
            expect($footerCell.length).toBeGreaterThan(0);
            expect($footerCell.map((_, cell) => $(cell).index()).get()).toEqual(Array($footerCell.length).fill(1));
            expect(columnWidth($grid.igGrid('footersTable'))).toBe('55px');
        });
    });

    it('numbers the root rows across pages, with the checkbox and after the expander cell on each page', async () => {
        const $grid = await fullGrid();
        const { page } = pager($grid);

        await click(page(2).children('a'));
        expect(rowNumbers($grid)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
        expect(rowSelectorCells($grid).map((_, cell) => $(cell).index()).get()).toEqual(Array(10).fill(1));
        expect(checkStates($grid)).toEqual(Array(10).fill('off'));

        await click(page(3).children('a'));
        expect(rowNumbers($grid)).toEqual([21, 22, 23, 24, 25, 26, 27, 28, 29, 30]);
        expect(checkStates($grid)).toEqual(Array(10).fill('off'));

        await click(page(1).children('a'));
        expect(rowNumbers($grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    // These tests expand rows with igHierarchicalGrid's expand: a click on an expander cell selects
    // its row as well.
    describe('checkboxes', () => {
        it('select and deselect their own root row below an expanded row', async () => {
            const $grid = await fullGrid();
            await expandRow($grid, parentRow($grid, 3));

            await clickCheckbox(parentRow($grid, 4));
            expect(selectionStates($grid)).toEqual(['not selected', 'not selected', 'not selected', 'selected', ...Array(6).fill('not selected')]);
            expect($grid.igGridSelection('selectedRows').map(({ id }) => id)).toEqual([4]);

            await clickCheckbox(parentRow($grid, 4));
            expect(selectionStates($grid)).toEqual(Array(10).fill('not selected'));
        });

        it('the header checkbox of the root grid checks and unchecks the root rows, not the rows of a child grid', async () => {
            const $grid = await fullGrid();
            await expandRow($grid, parentRow($grid, 3));
            const $child = childGrid($grid, 3, 'ProductInventories');

            await clickHeaderCheckbox($grid);
            expect(selectionStates($grid)).toEqual(Array(10).fill('selected'));
            expect(selectionStates($child)).toEqual(['not selected', 'not selected']);
            expect(checkState(headerCheckbox($child))).toBe('off');

            await clickHeaderCheckbox($grid);
            expect(selectionStates($grid)).toEqual(Array(10).fill('not selected'));
            expect(checkState(headerCheckbox($grid))).toBe('off');
        });

        // Bug 225763: the select-all overlay did not work in a child grid.
        it('the header checkbox of a child grid checks its rows, not the root rows, and its overlay selects every record of the child grid', async () => {
            const $grid = await fullGrid();
            await expandRow($grid, parentRow($grid, 3));
            const $child = childGrid($grid, 3, 'ProductInventories');

            await clickHeaderCheckbox($child);
            expect(selectionStates($child)).toEqual(['selected', 'selected']);
            expect(checkState(headerCheckbox($child))).toBe('on');
            expect(selectionStates($grid)).toEqual(Array(10).fill('not selected'));
            expect(checkState(headerCheckbox($grid))).toBe('off');

            const $selectAll = pagingOverlay($child, 'select').find('a[data-rs-select-all]');
            expect($selectAll.text()).toBe('Select all 3 records');
            await clickExactly($selectAll);

            expect(pagingOverlay($child, 'select')).toHaveLength(0);
            expect($child.igGridSelection('selectedRows').map(({ id }) => id)).toEqual([1, 2, 3]);
            await click(pager($child).button('next'));
            expect(selectionStates($child)).toEqual(['selected']);
        });

        it('keep the rows of a child grid selected after paging the child grid away and back', async () => {
            const $grid = await fullGrid();
            await expandRow($grid, parentRow($grid, 1));
            const $child = childGrid($grid, 1, 'ProductInventories');
            const { button } = pager($child);

            await clickCheckbox(parentRows($child).eq(0));
            await clickCheckbox(parentRows($child).eq(1));
            await click(button('next'));
            expect(selectionStates($child)).toEqual(['not selected']);
            await click(button('prev'));

            expect(selectionStates($child)).toEqual(['selected', 'selected']);
            expect(selectionStates($grid)).toEqual(Array(10).fill('not selected'));
        });
    });

    // The column index of getCellText is the index of the cell in the row: the expander cell and
    // the row selector cell come first.
    it('getCellText counts the expander and row selector cells in the column index', async () => {
        const $grid = await inventoryGrid({
            features: [{ name: 'RowSelectors', enableRowNumbering: true, inherit: true, requireSelection: false }],
        });

        expect($grid.igGrid('getCellText', 3, 'Name')).toBe('Product 3');
        expect($grid.igGrid('getCellText', 3, 3)).toBe('Product 3');
    });
});
