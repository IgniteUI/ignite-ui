// igGridGroupBy in an igHierarchicalGrid: grouping the root layout and child layouts with the API and
// with the grouping dialog, the group rows of the root grid and of the child grids, changing the
// direction and ungrouping in the group-by area, and the layouts the dialog offers.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, hover, loadIgnite } from '#harness';
import { childGrid, clickExpander, createHierarchicalGrid, parentRow } from '../hierarchical/hierarchy.js';
import { customerColumns, customerLayouts, customers } from './data.js';
import { clickLabel, groupByArea } from './group-by-area.js';
import { applyGroupByDialog, groupByDialog, openGroupByDialog } from './group-by-dialog.js';
import { bodyRows, cellOf, groupRows, groupRowText } from './group-rows.js';

await loadIgnite({
    modules: ['igGridGroupBy', 'igGridHiding', 'igGridSorting', 'igGridFiltering', 'igGridSummaries', 'igHierarchicalGrid'],
});

const LAYOUTS = ['Root', 'CustomerAddresses', 'StoreContacts', 'ContactCreditCards', 'SalesPersons', 'SalesPersonQuotaHistories'];

/**
 * The two customers of `customers()` with their child layouts, and the features of the old page:
 * igGridGroupBy, inherited by every layout unless `inherit` is false, Hiding, Sorting, Filtering and
 * Summaries.
 */
function customersGrid({ inherit = true } = {}) {
    return createHierarchicalGrid({
        width: '750px',
        animationDuration: 0,
        dataSource: customers(),
        dataSourceType: 'json',
        responseDataKey: 'Records',
        primaryKey: 'CustomerID',
        localSchemaTransform: true,
        initialDataBindDepth: -1,
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        generateCompactJSONResponse: false,
        columns: customerColumns(),
        columnLayouts: customerLayouts(),
        features: [
            { name: 'GroupBy', inherit, modalDialogAnimationDuration: 0 },
            { name: 'Hiding' },
            { name: 'Sorting', inherit: true },
            { name: 'Filtering' },
            { name: 'Summaries', inherit: true },
        ],
    });
}

/**
 * What the rows of a grid show, in order: the text of each group row and the `key` value of each data
 * row. The rows that hold child grids are left out.
 */
function shownRows($grid, key) {
    return bodyRows($grid).not("[data-container='true']")
        .map((_, row) => (row.getAttribute('data-grouprow') === 'true' ? groupRowText(row) : cellOf(row, key).text())).get();
}

/**
 * Selects a layout in the layouts drop-down of the grouping dialog: opens the drop-down with a click on
 * its field, clicks the layout's node and waits until the drop-down has closed. The drop-down slides
 * open and closed in 400ms and ignores clicks that would toggle it while it slides: a node clicked too
 * early selects the layout but leaves the drop-down open over the columns, and a click on the field
 * while it closes does not open it. So each step waits for the slide to end (`selectLayout` in
 * group-by-dialog.js does not yet, see #139).
 */
async function chooseLayout($grid, path) {
    const dialog = groupByDialog($grid);
    const sliding = () => dialog.layoutsDropDown().is(':animated');
    await click(dialog.layoutsField());
    await expect.poll(() => dialog.layoutsDropDown().is(':visible') && !sliding(), { timeout: 5000 }).toBe(true);
    await click(dialog.layoutNode(path));
    await expect.poll(() => dialog.layoutsDropDown().is(':hidden') && !sliding(), { timeout: 5000 }).toBe(true);
}

/** Expands the row of record `id` in `$grid` (the root grid or a child grid) with its expander. */
function expand($hierarchicalGrid, $grid, id) {
    return clickExpander($hierarchicalGrid, parentRow($grid, id));
}

describe('igGridGroupBy in an igHierarchicalGrid', () => {
    it('groups the root layout and a child layout by columns of the same key with groupByColumn', async () => {
        const $grid = await customersGrid();

        $grid.igGridGroupBy('groupByColumn', 'CustomerID');
        $grid.igGridGroupBy('groupByColumn', 'CustomerID', 'CustomerAddresses');

        expect(shownRows($grid, 'CustomerID')).toEqual(['CustomerID: 1 (1)', '1', 'CustomerID: 2 (1)', '2']);
        const area = groupByArea($grid);
        expect(area.keys()).toEqual(['CustomerID', 'CustomerID']);
        expect(area.layouts()).toEqual(['', 'CustomerAddresses']);
        const records = $grid.igGridGroupBy('getGroupedData', $grid.data('igGrid').dataSource.data(), 'CustomerID', 2);
        expect(records.map(({ CustomerID }) => CustomerID)).toEqual([2]);

        await expand($grid, $grid, 1);

        expect(shownRows(childGrid($grid, 1, 'CustomerAddresses'), 'CustomerID')).toEqual(['CustomerID: 1 (1)', '1']);
        // The other layout of the row stays ungrouped.
        expect(shownRows(childGrid($grid, 1, 'SalesPersons'), 'SalesPersonID')).toEqual(['271']);
    });

    it('reverses the groups of the root layout when the label of its column is clicked', async () => {
        const $grid = await customersGrid();
        $grid.igGridGroupBy('groupByColumn', 'CustomerID');
        $grid.igGridGroupBy('groupByColumn', 'CustomerID', 'CustomerAddresses');

        await clickLabel($grid, 'CustomerID', '');

        expect(shownRows($grid, 'CustomerID')).toEqual(['CustomerID: 2 (1)', '2', 'CustomerID: 1 (1)', '1']);
        expect(groupByArea($grid).sortIcon('CustomerID', '').hasClass('ui-iggrid-desc')).toBe(true);
        expect(groupByArea($grid).sortIcon('CustomerID', 'CustomerAddresses').hasClass('ui-iggrid-asc')).toBe(true);
    });

    it('offers every layout in the dialog and groups columns of child layouts on Apply', async () => {
        const $grid = await customersGrid();
        const dialog = await openGroupByDialog($grid);
        expect(dialog.layoutNames()).toEqual(LAYOUTS);

        await chooseLayout($grid, '0/0');
        await click(dialog.item('CustomerID'));
        await chooseLayout($grid, '0/0/0/0');
        await click(dialog.item('ContactID'));
        await applyGroupByDialog($grid);

        // Only child layouts are grouped: the root grid shows its records without group rows.
        expect(shownRows($grid, 'CustomerID')).toEqual(['1', '2']);
        const area = groupByArea($grid);
        expect(area.keys()).toEqual(['CustomerID', 'ContactID']);
        expect(area.layouts()).toEqual(['CustomerAddresses', 'ContactCreditCards']);
        expect($grid.igGridGroupBy('checkColumnIsGrouped', 'CustomerID', 'CustomerAddresses')).toBe(true);
        expect($grid.igGridGroupBy('checkColumnIsGrouped', 'ContactID', 'ContactCreditCards')).toBe(true);

        await expand($grid, $grid, 1);
        const $addresses = childGrid($grid, 1, 'CustomerAddresses');
        expect(shownRows($addresses, 'CustomerID')).toEqual(['CustomerID: 1 (1)', '1']);
        await expand($grid, $addresses, 831);
        const $contacts = childGrid($grid, 831, 'StoreContacts');
        expect(groupRows($contacts)).toHaveLength(0);
        await expand($grid, $contacts, 321);
        expect(shownRows(childGrid($grid, 321, 'ContactCreditCards'), 'ContactID')).toEqual(['ContactID: 321 (1)', '321']);

        $grid.igGridGroupBy('ungroupAll');

        expect(area.labels()).toHaveLength(0);
        expect($grid.igGridGroupBy('checkColumnIsGrouped', 'CustomerID', 'CustomerAddresses')).toBe(false);
        expect($grid.igGridGroupBy('checkColumnIsGrouped', 'ContactID', 'ContactCreditCards')).toBe(false);
    });

    describe('when the child layouts do not inherit igGridGroupBy', () => {
        it('offers only the root layout in the layouts drop-down of the dialog', async () => {
            const $grid = await customersGrid({ inherit: false });
            const dialog = await openGroupByDialog($grid);

            $grid.igGridGroupBy('openDropDown');

            await expect.poll(() => dialog.layoutsDropDown().is(':visible')).toBe(true);
            expect(dialog.layoutNames()).toEqual(['Root']);
        });

        // Bug 225789: a column of a child layout could not be ungrouped.
        it('groups a column of a child layout with groupByColumn and ungroups it with the remove button', async () => {
            const $grid = await customersGrid({ inherit: false });

            $grid.igGridGroupBy('groupByColumn', 'AddressID', 'CustomerAddresses');
            await expand($grid, $grid, 1);

            expect(shownRows(childGrid($grid, 1, 'CustomerAddresses'), 'AddressID')).toEqual(['AddressID: 831 (1)', '831']);

            const area = groupByArea($grid);
            await hover(area.label('AddressID', 'CustomerAddresses'));
            await clickExactly(area.removeButton('AddressID', 'CustomerAddresses'));

            expect(area.labels()).toHaveLength(0);
            expect($grid.igGridGroupBy('checkColumnIsGrouped', 'AddressID', 'CustomerAddresses')).toBe(false);
            // Ungrouping renders the root grid again, with its rows collapsed: expanding the row creates
            // its child grids anew, from the layout.
            await expand($grid, $grid, 1);
            expect(shownRows(childGrid($grid, 1, 'CustomerAddresses'), 'AddressID')).toEqual(['831']);
        });
    });
});
