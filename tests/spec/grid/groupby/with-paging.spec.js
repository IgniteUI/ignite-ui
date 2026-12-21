// igGridGroupBy with igGridPaging: group rows and group summary rows count as rows of a page, the
// pager follows the groups the user collapses and expands, and the expansion states survive paging,
// a new page size and filtering.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite } from '#harness';
import { stockColumns, stockGrid } from './data.js';
import {
    bodyRows, cellOf, expansionState, groupRows, groupRowText, recordRows, summaryIconCell, summaryRows, toggleGroupRow,
} from './group-rows.js';
import { dropDownItems, pager } from '../paging/pager.js';

await loadIgnite({ modules: ['igGridGroupBy', 'igGridPaging', 'igGridFiltering'] });

// IgniteUI/igniteui-jquery#142 adds evenStockColumns() to data.js; until it is merged, the same columns are defined here.
/** The columns of `stockProducts()` with `IsEven` in place of `InStock`. */
function evenStockColumns() {
    return stockColumns().map((column) => (column.key === 'InStock' ? { headerText: 'Is Even', key: 'IsEven', dataType: 'bool' } : column));
}

/**
 * 60 stock products grouped by `ProductID`, so one group per product and 120 rows (a group row and its
 * record each) while every group is expanded, 30 rows to a page.
 */
function productGroups({ pageSize = 30, filtering = false } = {}) {
    return stockGrid({
        count: 60,
        features: [
            { name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] },
            ...(filtering ? [{ name: 'Filtering', mode: 'simple' }] : []),
            { name: 'Paging', pageSize },
        ],
    });
}

/**
 * `count` stock products with `IsEven`, group summaries and 10 rows to a page; nothing is grouped yet.
 * Grouped by `IsEven`, the odd products come first: a group row, half the records and a summary row each.
 */
function evenGroups({ count = 60, ...options } = {}) {
    return stockGrid({
        count,
        columns: evenStockColumns(),
        features: [{ name: 'GroupBy', groupSummaries: true }, { name: 'Paging', pageSize: 10 }],
        ...options,
    });
}

/** Clicks the link of a page (1-based), the way a user goes to it. */
function goToPage($grid, number) {
    return click(pager($grid).page(number).find('a'));
}

/** Picks a page size in the pager's drop-down. */
async function choosePageSize($grid, size) {
    const $editor = pager($grid).pageSizeEditor();
    await click($editor.igNumericEditor('dropDownButton'));
    // Exactly: the text of item 5 is part of 25, 50 and 75.
    await clickExactly(dropDownItems($editor).filter((_, item) => item.textContent.trim() === String(size)));
}

/** The record id of a data row and the id it shows in its `ProductID` cell. */
function record(row) {
    return [row.getAttribute('data-id'), cellOf(row, 'ProductID').text()];
}

describe('igGridGroupBy with igGridPaging', () => {
    describe('rows of a page', () => {
        it('counts the group rows as rows of a page', async () => {
            const $grid = await productGroups();

            expect(pager($grid).label().text()).toBe('1 - 30 of 120 records');
            expect(pager($grid).pages()).toHaveLength(4);
            expect(bodyRows($grid)).toHaveLength(30);
            expect(groupRows($grid)).toHaveLength(15);
            expect(record(recordRows($grid).last()[0])).toEqual(['14', '14']);
        });

        it('counts a collapsed group as one row and moves the rows after it forward', async () => {
            const $grid = await productGroups();

            await toggleGroupRow(groupRows($grid).first());

            expect(bodyRows($grid)).toHaveLength(30);
            expect(pager($grid).label().text()).toBe('1 - 30 of 119 records');
            // Page 1 ends with the group row of product 15, page 2 starts with its record.
            expect(groupRowText(bodyRows($grid).last())).toBe('ID: 15 (1)');
            await goToPage($grid, 2);
            expect(pager($grid).label().text()).toBe('31 - 60 of 119 records');
            expect(bodyRows($grid)).toHaveLength(30);
            expect(record(bodyRows($grid).first()[0])).toEqual(['15', '15']);
        });

        // A group that holds every record: collapsed, the grid has a single row and a single page.
        it('shows a single row on a single page when the only group is collapsed', async () => {
            const $grid = await productGroups();
            $grid.igGridGroupBy('ungroupAll');

            // InStock has no values, so all 60 products fall in one group.
            $grid.igGridGroupBy('groupByColumn', 'InStock');
            expect(bodyRows($grid)).toHaveLength(30);
            expect(groupRowText(groupRows($grid).first())).toBe('In Stock: false (60)');

            await toggleGroupRow(groupRows($grid).first());
            expect(bodyRows($grid)).toHaveLength(1);
            expect(pager($grid).pages()).toHaveLength(1);
            expect(pager($grid).label().text()).toBe('1 - 1 of 1 records');

            await toggleGroupRow(groupRows($grid).first());
            expect(bodyRows($grid)).toHaveLength(30);
            expect(pager($grid).pages()).toHaveLength(3);
            expect(pager($grid).label().text()).toBe('1 - 30 of 61 records');
        });
    });

    describe('expansion states', () => {
        it('keeps a collapsed group collapsed when the user goes to another page and back', async () => {
            const $grid = await productGroups();
            await toggleGroupRow(groupRows($grid).first());

            await goToPage($grid, 2);
            await goToPage($grid, 1);

            const $rows = bodyRows($grid);
            expect(expansionState($rows[0])).toBe('collapsed');
            expect(expansionState($rows[1])).toBe('expanded');
            expect(record($rows[2])).toEqual(['1', '1']);
        });

        it('keeps a collapsed group collapsed when the page size changes', async () => {
            const $grid = await productGroups();
            await toggleGroupRow(groupRows($grid).first());

            await choosePageSize($grid, 5);

            const $rows = bodyRows($grid);
            expect($rows).toHaveLength(5);
            expect(expansionState($rows[0])).toBe('collapsed');
            expect(expansionState($rows[1])).toBe('expanded');
            expect(record($rows[2])).toEqual(['1', '1']);
            expect(pager($grid).label().text()).toBe('1 - 5 of 119 records');
        });

        it('expands every group again when all columns are ungrouped and the column is grouped again', async () => {
            const $grid = await productGroups({ pageSize: 5 });
            await toggleGroupRow(groupRows($grid).first());

            $grid.igGridGroupBy('ungroupAll');
            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            const $rows = bodyRows($grid);
            expect($rows).toHaveLength(5);
            expect(expansionState($rows[0])).toBe('expanded');
            expect(record($rows[1])).toEqual(['0', '0']);
            expect(pager($grid).label().text()).toBe('1 - 5 of 120 records');
        });

        it('keeps the expansion states while a filter is applied and cleared, and pages through the filtered rows (igGridFiltering)', async () => {
            const $grid = await productGroups({ filtering: true });
            await toggleGroupRow(groupRows($grid).eq(1));

            // Without product 0, the collapsed group of product 1 comes first: 59 groups, 117 rows.
            $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', cond: 'greaterThan', expr: 0 }]);
            let $rows = bodyRows($grid);
            expect(groupRowText($rows[0])).toBe('ID: 1 (1)');
            expect(expansionState($rows[0])).toBe('collapsed');
            expect(expansionState($rows[1])).toBe('expanded');
            await goToPage($grid, 2);
            expect(pager($grid).label().text()).toBe('31 - 60 of 117 records');

            $grid.igGridFiltering('filter', []);
            $rows = bodyRows($grid);
            expect(pager($grid).label().text()).toBe('1 - 30 of 119 records');
            expect(expansionState($rows[0])).toBe('expanded');
            expect(groupRowText($rows[2])).toBe('ID: 1 (1)');
            expect(expansionState($rows[2])).toBe('collapsed');

            await toggleGroupRow(groupRows($grid).first());
            expect(pager($grid).label().text()).toBe('1 - 30 of 118 records');
        });
    });

    describe('group summaries', () => {
        it('counts the group summary rows as rows of a page', async () => {
            const $grid = await evenGroups();
            expect(pager($grid).label().text()).toBe('1 - 10 of 60 records');

            $grid.igGridGroupBy('groupByColumn', 'IsEven');

            // Two group rows, 60 records and two summary rows; page 1 has none of the summary rows.
            expect(pager($grid).label().text()).toBe('1 - 10 of 64 records');
            expect(summaryRows($grid)).toHaveLength(0);
            // Rows 61-64: the last three even products and the summary of their group.
            await click(pager($grid).button('last'));
            expect(pager($grid).currentPage().text().trim()).toBe('7');
            expect(pager($grid).label().text()).toBe('61 - 64 of 64 records');
            const $rows = bodyRows($grid);
            expect($rows).toHaveLength(4);
            expect(recordRows($grid).map((_, row) => record(row)[1]).get()).toEqual(['54', '56', '58']);
            expect(summaryRows($grid)).toHaveLength(1);
            expect($rows.last().is(summaryRows($grid))).toBe(true);

            $grid.igGridGroupBy('ungroupAll');
            expect(pager($grid).label().text()).toBe('1 - 10 of 60 records');
            expect(summaryRows($grid)).toHaveLength(0);
        });

        it('names the group in the title of a summary row whose group row is on an earlier page', async () => {
            const $grid = await evenGroups();
            $grid.igGridGroupBy('groupByColumn', 'IsEven');

            // The last page, 7: the last three even products and the summary of their group.
            await click(pager($grid).button('last'));

            expect(groupRows($grid)).toHaveLength(0);
            expect(summaryRows($grid)).toHaveLength(1);
            expect(summaryIconCell(summaryRows($grid)).attr('title').trim()).toBe('Summary for Is Even: true');
        });

        // Bug 247794: with row virtualization, the pager kept counting the rows of a group the user collapsed.
        it('counts a collapsed group with its summary as one row with continuous virtualization', async () => {
            const $grid = await evenGroups({ count: 100, rowVirtualization: true, virtualizationMode: 'continuous' });
            $grid.igGridGroupBy('groupByColumn', 'IsEven');

            await toggleGroupRow(groupRows($grid).first());

            // The collapsed odd group, the even group row, its 50 records and its summary.
            expect(pager($grid).label().text()).toBe('1 - 10 of 53 records');
            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            await click(pager($grid).button('last'));
            expect(pager($grid).currentPage().text().trim()).toBe('6');
            expect(pager($grid).label().text()).toBe('51 - 53 of 53 records');
        });
    });
});
