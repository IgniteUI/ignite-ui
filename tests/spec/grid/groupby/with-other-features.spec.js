// igGridGroupBy with other grid features: Sorting, Filtering in a hierarchical grid, RowSelectors and
// Selection, Updating, Tooltips, CellMerging and continuous virtualization.
import { describe, expect, it } from 'vitest';
import { hover, loadIgnite, mount } from '#harness';
import { partsGrid, peopleGrid, stockColumns, stockGrid } from './data.js';
import { clickLabel, groupByArea, header } from './group-by-area.js';
import {
    bodyRows, cellOf, clickExactly, expansionState, groupRowById, groupRows, groupRowTexts, recordRows, toggleGroupRow,
} from './group-rows.js';
import { toggleHierarchicalRow } from './hierarchical-rows.js';

const $ = await loadIgnite({
    modules: [
        'igGridGroupBy', 'igGridSorting', 'igGridFiltering', 'igGridSelection', 'igGridRowSelectors', 'igGridUpdating',
        'igGridTooltips', 'igGridCellMerging', 'igHierarchicalGrid',
    ],
});

/** The stock columns of the old bug tests: `ProductID` hidden, no `InStock`, and the other four 20% wide. */
function hiddenIdColumns(width = '20%') {
    return stockColumns()
        .filter(({ key }) => key !== 'InStock')
        .map((column) => (column.key === 'ProductID' ? { ...column, hidden: true } : { ...column, width }));
}

/** Whether every cell of `$cells` starts and ends within a pixel of the cell of `$others` at its index. */
function misaligned($cells, $others) {
    return $cells.get().map((cell, i) => {
        const a = cell.getBoundingClientRect();
        const b = $others[i].getBoundingClientRect();
        return Math.abs(a.left - b.left) < 1 && Math.abs(a.right - b.right) < 1 ? null : `${i}: ${a.left}-${a.right} / ${b.left}-${b.right}`;
    }).filter(Boolean);
}

describe('igGridGroupBy with other features', () => {
    describe('igGridSorting', () => {
        function sortableParts() {
            return partsGrid({ primaryKey: 'ProductID', features: [{ name: 'Sorting', type: 'local' }] });
        }

        it('reverses the order of the groups when the label of the grouped column is clicked', async () => {
            const $grid = await sortableParts();
            $grid.igGridGroupBy('groupByColumn', 'Color');

            await clickLabel($grid, 'Color');

            expect(groupRowTexts($grid)).toEqual([
                'Color: Yellow (1)', 'Color: Silver (2)', 'Color: Red (3)', 'Color: Black (4)', 'Color: (6)',
            ]);
            expect($grid.igGridGroupBy('option', 'groupedColumns')[0].dir).toBe('desc');
            expect(groupByArea($grid).sortIcon('Color').hasClass('ui-iggrid-desc')).toBe(true);
        });

        // igGridSorting does not sort a grouped column: its label in the group-by area sets the direction.
        it('keeps the groups and their order when the header of the grouped column is clicked', async () => {
            const $grid = await sortableParts();
            $grid.igGridGroupBy('groupByColumn', 'Color');

            await clickExactly(header($grid, 'Color'), 'color-header');
            await clickExactly(header($grid, 'Color'), 'color-header');

            expect(groupRowTexts($grid)).toEqual([
                'Color: (6)', 'Color: Black (4)', 'Color: Red (3)', 'Color: Silver (2)', 'Color: Yellow (1)',
            ]);
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key, dir }) => [key, dir])).toEqual([['Color', 'asc']]);
            expect(recordRows($grid)).toHaveLength(16);
        });

        it('sorts the records within each group when another column header is clicked', async () => {
            const $grid = await sortableParts();
            $grid.igGridGroupBy('groupByColumn', 'Color');
            const black = () => groupRows($grid).eq(1).nextUntil("[data-grouprow='true']").map((_, row) => cellOf(row, 'Name').text()).get();
            // By product id.
            expect(black()).toEqual(['LL Crankarm', 'ML Crankarm', 'HL Crankarm', 'Chainring']);

            await clickExactly(header($grid, 'StandardCost'), 'cost-header');

            expect(black()).toEqual(['Chainring', 'LL Crankarm', 'ML Crankarm', 'HL Crankarm']);

            await clickExactly(header($grid, 'StandardCost'), 'cost-header');

            expect(black()).toEqual(['HL Crankarm', 'ML Crankarm', 'LL Crankarm', 'Chainring']);
            expect(groupRowTexts($grid)).toEqual([
                'Color: (6)', 'Color: Black (4)', 'Color: Red (3)', 'Color: Silver (2)', 'Color: Yellow (1)',
            ]);
        });
    });

    // Bug 186482: in a hierarchical grid with filtering, grouping the root layout made the filter
    // cells narrower than the header cells.
    it('keeps the filter cells of a hierarchical grid as wide as the headers when the root is grouped (igGridFiltering)', async () => {
        const $hgrid = mount('igHierarchicalGrid', {
            width: '600px',
            dataSource: [
                { Name: 'Food', Products: [{ Name: 'Bread', Quantity: 3 }, { Name: 'Pizza', Quantity: 4 }] },
                { Name: 'Beverages', Products: [{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }] },
            ],
            autoGenerateLayouts: true,
            features: [
                { name: 'Selection' },
                { name: 'RowSelectors' },
                { name: 'Sorting', inherit: true },
                { name: 'Filtering', inherit: true },
                { name: 'GroupBy', inherit: true },
            ],
        }, { tag: 'table' });
        await toggleHierarchicalRow($hgrid, $hgrid.children('tbody').children('tr').first().attr('data-id'));

        $hgrid.igGridGroupBy('groupByColumn', 'Name');

        expect(groupRowTexts($hgrid)).toEqual(['Name: Beverages (1)', 'Name: Food (1)']);
        const $thead = $hgrid.igGrid('headersTable').children('thead');
        const $headers = $thead.children('tr[data-header-row]').children();
        const $filters = $thead.children("tr[data-role='filterrow']").children();
        expect($filters).toHaveLength($headers.length);
        expect(misaligned($filters, $headers)).toEqual([]);
        const $nameFilter = $filters.filter('.ui-iggrid-filtercell').first();
        expect(Math.abs($nameFilter.outerWidth() - header($hgrid, 'Name').outerWidth())).toBeLessThan(1);
    });

    // Bug 211270: with row selectors and an initially grouped column, the header cells and the cells
    // of the records did not line up.
    it('lines up the header cells with the cells of the records (igGridRowSelectors)', async () => {
        const $grid = await partsGrid({
            primaryKey: 'ProductID',
            width: '100%',
            height: null,
            groupBy: { groupByAreaVisibility: 'hidden', columnSettings: [{ columnKey: 'SafetyStockLevel', isGroupBy: true }] },
            features: [{ name: 'RowSelectors', enableCheckBoxes: true }, { name: 'Selection', multipleSelection: true }],
        });

        const $headerCells = $grid.find('thead > tr[data-header-row]').children();
        const $row = recordRows($grid).first();
        expect($row.children()).toHaveLength($headerCells.length);
        expect($row.children('td.ui-iggrid-nongrouprowemptycell')).toHaveLength(1);
        expect($row.children('th.ui-iggrid-rowselector-class')).toHaveLength(1);
        expect(misaligned($row.children(), $headerCells)).toEqual([]);
    });

    // Bug 222380: with Selection and RowSelectors, cell templates were rendered as text after grouping.
    it('renders the templates of the selected records as HTML after grouping (igGridSelection, igGridRowSelectors)', async () => {
        const template = '<span>${UnitsInStock}</span>';
        const $grid = await stockGrid({
            width: '100%',
            height: '500px',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number', hidden: true },
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'string', width: '20%', template },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '30%', template: `<td>${template}</td>` },
                { headerText: 'Unbound1', key: 'Unbound1', dataType: 'number', unbound: true, template },
                { headerText: 'Unbound2', key: 'Unbound2', dataType: 'number', width: '30%', template: `<td>${template}</td>` },
            ],
            features: [
                { name: 'GroupBy' },
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
            ],
        });
        // Select every row with the header checkbox.
        await clickExactly($grid.igGrid('headersTable').find("th.ui-iggrid-rowselector-header span[data-role='checkbox']"), 'select-all');
        expect($grid.igGridSelection('selectedRows')).toHaveLength(100);

        $grid.igGridGroupBy('groupByColumn', 'UnitsInStock');

        const $cells = $grid.igGrid('rowById', 0).children("td:not([data-skip='true'])");
        expect($cells).toHaveLength(4);
        for (const cell of $cells.get()) {
            const $cell = $(cell);
            expect($cell.children('span')).toHaveLength(1);
            expect($cell.text()).toBe('Units In Stock 0');
            expect($cell.hasClass('ui-iggrid-selectedcell') && $cell.hasClass('ui-state-active')).toBe(true);
        }
    });

    // Task 203287. The old test created the grid with fixed virtualization, which GroupBy does not
    // support, so it threw at once and its check, in the catch block, compared two undefined values.
    it('keeps aria-readonly on the cells of a read-only column when it is grouped (igGridUpdating)', async () => {
        const $grid = await partsGrid({
            primaryKey: 'ProductID',
            features: [{ name: 'Updating', columnSettings: [{ columnKey: 'Name', readOnly: true }] }],
        });
        const ariaReadOnly = (key) => recordRows($grid).map((_, row) => cellOf(row, key).attr('aria-readonly')).get();
        expect(ariaReadOnly('Name')).toEqual(Array(16).fill('true'));
        expect(ariaReadOnly('Color')).toEqual(Array(16).fill('false'));

        $grid.igGridGroupBy('groupByColumn', 'Name');

        expect(groupRows($grid)).toHaveLength(16);
        expect(ariaReadOnly('Name')).toEqual(Array(16).fill('true'));
        expect(ariaReadOnly('Color')).toEqual(Array(16).fill('false'));
    });

    // Bug 231864.
    it('refuses to ungroup while there are pending changes (igGridUpdating)', async () => {
        const $grid = await peopleGrid({
            autoCommit: false,
            features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'active', isGroupBy: true }] }, { name: 'Updating' }],
        });
        $grid.igGridUpdating('addRow', { ID: 4, Name: 'Bob Ferguson1', Age: 27, active: false });

        expect(() => $grid.igGridGroupBy('ungroupAll')).toThrow(
            'Grid has pending transactions which may affect rendering of data. To prevent exception, application may enable autoCommit '
            + 'option of igGrid, or it should process dataDirty event of igGridUpdating and return false. While processing that event, '
            + 'application also may do commit() data in igGrid.',
        );
    });

    // Bug 222967: with a grouped column the tooltips showed the text of another cell, or none.
    it('shows the text of the hovered cell in the tooltip, also after scrolling (igGridTooltips)', async () => {
        const $grid = await stockGrid({
            columns: hiddenIdColumns(),
            features: [{ name: 'GroupBy' }, { name: 'Tooltips', visibility: 'always', showDelay: 0, hideDelay: 0 }],
        });
        $grid.igGridGroupBy('groupByColumn', 'ProductID');
        const $tooltip = () => $(`#${$grid.attr('id')}_tooltips`);

        await hover(cellOf($grid.igGrid('rowById', 0), 'ProductDescription'));
        await expect.poll(() => $tooltip().filter(':visible').text()).toBe('Description 0');

        // Hovering the last record scrolls it into view first.
        await hover(cellOf($grid.igGrid('rowById', 99), 'ProductDescription'));
        expect($(`#${$grid.attr('id')}_scroll`).scrollTop()).toBeGreaterThan(0);
        await expect.poll(() => $tooltip().filter(':visible').text()).toBe('Description 99');
    });

    // Bug 243606: physical cell merging was not applied to the records of an initially grouped column.
    it('merges the cells of an initially grouped column within each group (igGridCellMerging)', async () => {
        const $grid = await peopleGrid({
            autoCommit: false,
            features: [
                { name: 'CellMerging', mergeType: 'physical' },
                { name: 'GroupBy', columnSettings: [{ columnKey: 'active', isGroupBy: true }] },
            ],
        });

        // active: false (Bob Ferguson), then true (John Smith and Mary Johnson).
        expect(groupRowTexts($grid)).toEqual(['active: false (1)', 'active: true (2)']);
        expect($grid.igGrid('cellById', 1, 'active').attr('rowspan')).toBe('2');
        expect(getComputedStyle(cellOf($grid.igGrid('rowById', 2), 'active')[0]).display).toBe('none');
        expect($grid.igGrid('cellById', 3, 'active').attr('rowspan')).toBeUndefined();
    });

    describe('continuous virtualization', () => {
        function virtualGrid(groupBy = {}) {
            return stockGrid({
                columns: hiddenIdColumns(),
                virtualization: true,
                virtualizationMode: 'continuous',
                width: '100%',
                height: '500px',
                features: [{ name: 'GroupBy', initialExpand: false, ...groupBy }],
            });
        }

        // Bug 223772: grouping with initialExpand: false threw.
        it('groups a column with initialExpand: false', async () => {
            const $grid = await virtualGrid();

            expect(() => $grid.igGridGroupBy('groupByColumn', 'ProductID')).not.toThrow();

            expect($grid.igGridGroupBy('checkColumnIsGrouped', 'ProductID')).toBe(true);
            expect(groupRows($grid).length).toBeGreaterThan(0);
            expect(groupRows($grid).map((_, row) => expansionState(row)).get().every((state) => state === 'collapsed')).toBe(true);
            expect(recordRows($grid)).toHaveLength(0);
        });

        // Bug 227373: a group collapsed with initialExpand: false could not be expanded at the end of the
        // scrolled data.
        it('expands the last group after scrolling to the end', async () => {
            const $grid = await virtualGrid();
            $grid.igGridGroupBy('groupByColumn', 'UnitPrice');
            const $scroll = $(`#${$grid.attr('id')}_scrollContainer`);

            $scroll.scrollTop(10000);
            await expect.poll(() => groupRowTexts($grid).at(-1)).toBe('Unit Price: 100,099 (1)');
            const id = groupRows($grid).last().attr('data-id');
            await toggleGroupRow(groupRows($grid).last());
            $scroll.scrollTop($scroll.scrollTop() + 525);

            await expect.poll(() => groupRowById($grid, id).next('tr').attr('data-id')).toBe('99');
            expect(expansionState(groupRowById($grid, id))).toBe('expanded');
        });

        // Bug 220287: the grid showed the old groups after its data source was replaced.
        it('groups the new data when the data source is replaced', async () => {
            const $grid = await peopleGrid({
                autoGenerateColumns: true,
                columns: null,
                virtualization: true,
                virtualizationMode: 'continuous',
                width: '100%',
                autofitLastColumn: false,
                autoAdjustHeight: false,
            });
            $grid.igGridGroupBy('groupByColumn', 'Name');
            expect(bodyRows($grid)).toHaveLength(6);
            expect(groupRowTexts($grid)).toEqual(['Name: Bob Ferguson (1)', 'Name: John Smith (1)', 'Name: Mary Johnson (1)']);

            $grid.igGrid('dataSourceObject', []);
            $grid.igGrid('dataBind');

            expect(bodyRows($grid)).toHaveLength(0);

            $grid.igGrid('dataSourceObject', [{ Name: 'Test1', Age: 1 }, { Name: 'Test2', Age: 2 }, { Name: 'Test3', Age: 3 }]);
            $grid.igGrid('dataBind');

            expect(bodyRows($grid)).toHaveLength(6);
            expect(groupRowTexts($grid)).toEqual(['Name: Test1 (1)', 'Name: Test2 (1)', 'Name: Test3 (1)']);
        });
    });
});
