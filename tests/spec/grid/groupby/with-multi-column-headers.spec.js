// igGridGroupBy with igGridMultiColumnHeaders: the header cell over the group rows' expanders next to
// the multi-column headers, the grouping dialog and the group-by area of columns under a multi-column
// header, and grouping by an unbound column under one. The grid has igGridFiltering's filter row too.
import { describe, expect, it } from 'vitest';
import { clickExactly, hover, loadIgnite } from '#harness';
import { columnHeader, headerRows, headerText, shownColumnKeys } from '../multicolumnheaders/headers.js';
import { stockColumns, stockGrid } from './data.js';
import { groupByArea } from './group-by-area.js';
import { applyGroupByDialog, openGroupByDialog } from './group-by-dialog.js';
import { bodyRows, cellOf, expansionState, groupRows, groupRowTexts, recordRows, toggleGroupRow } from './group-rows.js';

await loadIgnite({ modules: ['igGridGroupBy', 'igGridMultiColumnHeaders', 'igGridFiltering'] });

const COLUMN_KEYS = ['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'DateAdded', 'InStock', 'UnboundColumn'];

/** The stock columns and an unbound column, the product id modulo 3, under a multi-column header "Root" without a key. */
function rootColumns() {
    return [{
        headerText: 'Root',
        group: [
            ...stockColumns(),
            { headerText: 'Unbound Column', key: 'UnboundColumn', dataType: 'number', unbound: true, formula: (record) => record.ProductID % 3 },
        ],
    }];
}

/** A grid of 40 stock products under the "Root" header, grouped by ID, with the filter row. */
function groupedGrid() {
    return stockGrid({
        count: 40,
        columns: rootColumns(),
        rowVirtualization: false,
        features: [
            { name: 'MultiColumnHeaders' },
            { name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] },
            { name: 'Filtering', mode: 'simple' },
        ],
    });
}

/** The header cell over the group rows' expanders (none while nothing is grouped). */
function expanderHeaderCell($grid) {
    return $grid.igGrid('headersTable').find('th.ui-iggrid-expandheadercellgb');
}

describe('igGridGroupBy with igGridMultiColumnHeaders', () => {
    it('renders the header cell over the expanders beside the multi-column header, across both header rows', async () => {
        const $grid = await groupedGrid();

        const $rows = headerRows($grid);
        expect($rows).toHaveLength(2);
        const $top = $rows.eq(0).children('th');
        expect($top).toHaveLength(2);
        expect($top.eq(0).is(expanderHeaderCell($grid))).toBe(true);
        expect($top.eq(0).attr('rowspan')).toBe('2');
        expect(headerText($top[1])).toBe('Root');
        expect($top.eq(1).attr('colspan')).toBe('7');
        expect($rows.eq(1).children('th')).toHaveLength(7);
        expect(shownColumnKeys($grid)).toEqual(COLUMN_KEYS);
        // "Root" spans the header cells of its columns.
        const root = $top[1].getBoundingClientRect();
        expect(Math.abs(root.left - columnHeader($grid, 'ProductID')[0].getBoundingClientRect().left)).toBeLessThan(1);
        expect(Math.abs(root.right - columnHeader($grid, 'UnboundColumn')[0].getBoundingClientRect().right)).toBeLessThan(1);
        // The filter row has a cell under the expander header cell and one per column.
        const $filterCells = $grid.igGrid('headersTable').children('thead').children("tr[data-role='filterrow']").children();
        expect($filterCells).toHaveLength(8);
        expect($filterCells.eq(0).hasClass('ui-iggrid-expandheadercellgb')).toBe(true);
        // A group row and its product per id.
        expect(groupRows($grid)).toHaveLength(40);
        expect(recordRows($grid)).toHaveLength(40);
    });

    it('lists the columns under the multi-column header in the grouping dialog and ungroups on Apply', async () => {
        const $grid = await groupedGrid();

        const dialog = await openGroupByDialog($grid);

        expect(dialog.groupedTexts()).toEqual(['ID']);
        expect(dialog.ungroupedTexts()).toEqual(['Units in Stock', 'Product Description', 'Unit Price', 'Date Added', 'In Stock', 'Unbound Column']);

        await clickExactly(dialog.ungroupButton('ProductID'));
        await applyGroupByDialog($grid);

        expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
        expect(groupRows($grid)).toHaveLength(0);
        expect(bodyRows($grid)).toHaveLength(40);
        expect(expanderHeaderCell($grid)).toHaveLength(0);
        expect(headerRows($grid).eq(0).children('th')).toHaveLength(1);
    });

    it('ungroups a column with the remove button of its label in the group-by area', async () => {
        const $grid = await groupedGrid();
        const area = groupByArea($grid);
        expect(area.keys()).toEqual(['ProductID']);

        await hover(area.label('ProductID').children('span').eq(1));
        expect(area.removeButton('ProductID').is(':visible')).toBe(true);
        await clickExactly(area.removeButton('ProductID'));

        expect(area.labels()).toHaveLength(0);
        expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
        expect(groupRows($grid)).toHaveLength(0);
        expect(bodyRows($grid)).toHaveLength(40);
        expect(expanderHeaderCell($grid)).toHaveLength(0);
    });

    describe('an unbound column', () => {
        /** The grid, grouped by the unbound column instead of ID. */
        async function groupedByUnbound() {
            const $grid = await groupedGrid();
            $grid.igGridGroupBy('ungroupAll');
            $grid.igGridGroupBy('groupByColumn', 'UnboundColumn');
            return $grid;
        }

        it('groups by it and collapses its groups', async () => {
            const $grid = await groupedByUnbound();

            // Ids 0, 3, …, 39 make 14 products with 0; 13 each have 1 and 2.
            expect(groupRowTexts($grid)).toEqual(['Unbound Column: 0 (14)', 'Unbound Column: 1 (13)', 'Unbound Column: 2 (13)']);
            expect(bodyRows($grid)).toHaveLength(43);
            expect(cellOf(recordRows($grid).first(), 'UnboundColumn').text()).toBe('0');

            await toggleGroupRow(groupRows($grid).first());

            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(expansionState(groupRows($grid).eq(1))).toBe('expanded');
            expect(bodyRows($grid)).toHaveLength(29);
            expect(recordRows($grid)).toHaveLength(26);
        });

        // With local grouping, igGridGroupBy ungroups unbound columns when the data is bound again
        // (`_restoreGroupBy`, since bug 166528): their values are computed again from the new data.
        it('ungroups it on dataBind and keeps the column under the multi-column header', async () => {
            const $grid = await groupedByUnbound();
            await toggleGroupRow(groupRows($grid).first());

            $grid.igGrid('dataBind');

            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupByArea($grid).labels()).toHaveLength(0);
            expect(groupRows($grid)).toHaveLength(0);
            expect(bodyRows($grid)).toHaveLength(40);
            expect(expanderHeaderCell($grid)).toHaveLength(0);
            expect(shownColumnKeys($grid)).toEqual(COLUMN_KEYS);
        });

        // IgniteUI/igniteui-jquery#149: after that dataBind every cell of the unbound column was empty until the next dataBind.
        // Ungrouping ran a second, nested dataBind inside it.
        it('shows the values of the unbound column after dataBind ungroups it', async () => {
            const $grid = await groupedByUnbound();

            $grid.igGrid('dataBind');

            // Each row's value is its product id modulo 3.
            const rows = recordRows($grid).get();
            expect(rows).toHaveLength(40);
            expect(rows.map((row) => cellOf(window.jQuery(row), 'UnboundColumn').text()))
                .toEqual(rows.map((row) => String(Number(row.getAttribute('data-id')) % 3)));
        });

        // IgniteUI/igniteui-jquery#149: with two grouped unbound columns, the one after the first ungrouped column was skipped
        // (the loop walked the array ungroupByColumn removes from).
        it('ungroups every grouped unbound column on dataBind and shows their values', async () => {
            const $grid = await stockGrid({
                count: 40,
                columns: [
                    ...rootColumns(),
                    { headerText: 'Parity', key: 'Parity', dataType: 'number', unbound: true, formula: (record) => record.ProductID % 2 },
                ],
                rowVirtualization: false,
                features: [{ name: 'MultiColumnHeaders' }, { name: 'GroupBy' }],
            });
            $grid.igGridGroupBy('groupByColumn', 'UnboundColumn');
            $grid.igGridGroupBy('groupByColumn', 'Parity');

            $grid.igGrid('dataBind');

            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupRows($grid)).toHaveLength(0);
            const rows = recordRows($grid).get();
            const id = (row) => Number(row.getAttribute('data-id'));
            expect(rows).toHaveLength(40);
            expect(rows.map((row) => cellOf(window.jQuery(row), 'UnboundColumn').text())).toEqual(rows.map((row) => String(id(row) % 3)));
            expect(rows.map((row) => cellOf(window.jQuery(row), 'Parity').text())).toEqual(rows.map((row) => String(id(row) % 2)));
        });

        // IgniteUI/igniteui-jquery#145: creating the grid threw "Cannot read properties of undefined (reading 'show')". It now
        // starts ungrouped, as every data bind leaves it: with local grouping the unbound values do
        // not exist yet when the data is grouped (_restoreGroupBy, since bug 166528).
        it('creates a grid set to be grouped by it from the start, ungrouped and with its values', async () => {
            const $grid = await stockGrid({
                count: 40,
                columns: rootColumns(),
                rowVirtualization: false,
                features: [
                    { name: 'MultiColumnHeaders' },
                    { name: 'GroupBy', columnSettings: [{ columnKey: 'UnboundColumn', isGroupBy: true }] },
                ],
            });

            expect(shownColumnKeys($grid)).toEqual(COLUMN_KEYS);
            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupRows($grid)).toHaveLength(0);
            const rows = recordRows($grid).get();
            expect(rows).toHaveLength(40);
            expect(rows.map((row) => cellOf(window.jQuery(row), 'UnboundColumn').text()))
                .toEqual(rows.map((row) => String(Number(row.getAttribute('data-id')) % 3)));
        });
    });
});
