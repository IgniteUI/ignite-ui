// igGridGroupBy grouping dialog: opening and closing it, grouping, sorting and ungrouping columns in it
// with the mouse and the keyboard, Apply and Clear all, the layouts of a hierarchical grid, and the
// options that change the dialog.
import { describe, expect, it } from 'vitest';
import { click, hover, loadIgnite, mount, press, waitForEvent } from '#harness';
import { customerColumns, customerLayouts, customers, partsGrid, stockColumns, stockGrid } from './data.js';
import { groupByArea } from './group-by-area.js';
import { applyGroupByDialog, groupByDialog, openGroupByDialog, selectLayout } from './group-by-dialog.js';
import { bodyRows, clickExactly, groupRows, groupRowTexts } from './group-rows.js';

const $ = await loadIgnite({ modules: ['igGridGroupBy', 'igHierarchicalGrid'] });

const PART_HEADERS = ['Product ID', 'Product Name', 'Color', 'Safety Level', 'Standard Cost'];
const CUSTOMER_KEYS = ['CustomerID', 'TerritoryID', 'AccountNumber', 'ModifiedDate', 'GeneratedSales'];
const ADDRESS_KEYS = ['CustomerID', 'AddressID', 'AddressTypeID', 'ModifiedDate'];

/** Customers with their child layouts; every layout inherits igGridGroupBy. */
function customersGrid() {
    return mount('igHierarchicalGrid', {
        width: '750px',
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
        features: [{ name: 'GroupBy', inherit: true, modalDialogAnimationDuration: 0 }],
    }, { tag: 'table' });
}

/** Whether the sort button of a grouped column's item shows ascending (`asc`) or descending (`desc`). */
function sortDirection(dialog, key) {
    const $icon = dialog.sortButton(key).children('span');
    return $icon.hasClass('ui-icon-arrowthick-1-n') ? 'asc' : $icon.hasClass('ui-icon-arrowthick-1-s') ? 'desc' : 'none';
}

describe('igGridGroupBy grouping dialog', () => {
    describe('opening and closing', () => {
        it('is hidden until the link in the group-by area is clicked, and lists the columns in order', async () => {
            const $grid = await partsGrid();
            const dialog = groupByDialog($grid);
            expect(dialog.root()).toHaveLength(1);
            expect(dialog.root().is(':visible')).toBe(false);
            expect(groupByArea($grid).dialogLink()).toHaveLength(1);

            await openGroupByDialog($grid);

            expect(dialog.root().is(':visible')).toBe(true);
            expect(dialog.groupedItems()).toHaveLength(0);
            expect(dialog.ungroupedTexts()).toEqual(PART_HEADERS);
            // A flat grid has no layouts to choose from.
            expect(dialog.layoutsField()).toHaveLength(0);
        });

        it('offers the layouts of a hierarchical grid, starting with the root layout', async () => {
            const $grid = customersGrid();

            const dialog = await openGroupByDialog($grid);

            expect(dialog.layoutsField().text()).toBe('Root');
            expect(dialog.groupedItems()).toHaveLength(0);
            expect(dialog.ungroupedTexts()).toEqual(CUSTOMER_KEYS);
        });

        it('closes with closeGroupByDialog', async () => {
            const $grid = await partsGrid();
            const dialog = await openGroupByDialog($grid);

            const closed = waitForEvent($grid, 'iggridgroupbymodaldialogclosed');
            $grid.igGridGroupBy('closeGroupByDialog');
            await closed;

            expect(dialog.root().is(':hidden')).toBe(true);
        });

        // 16.2: the dialog widget can be replaced.
        it('uses the widget named by dialogWidget', async () => {
            $.widget('ui.CustomDialog', $.ui.igGridModalDialog, {});
            const $grid = await partsGrid({ groupBy: { dialogWidget: 'CustomDialog' } });
            const dialog = groupByDialog($grid);
            expect(dialog.root().data('ui-CustomDialog') ?? dialog.root().data('CustomDialog')).toBeDefined();

            const opened = waitForEvent($grid, 'iggridgroupbymodaldialogopened');
            $grid.igGridGroupBy('openGroupByDialog');
            await opened;

            expect(dialog.root().is(':visible')).toBe(true);
        });
    });

    describe('grouping in the dialog', () => {
        it('moves a clicked column to the grouped list, toggles its direction on a click and moves it back on Ungroup', async () => {
            const $grid = await partsGrid();
            const dialog = await openGroupByDialog($grid);
            expect(dialog.clearAllButton()).toHaveLength(0);

            // An ungrouped column goes back to the end of the list.
            let order = [...PART_HEADERS];
            for (const [index, text] of PART_HEADERS.entries()) {
                const key = $grid.igGrid('option', 'columns')[index].key;
                const others = order.filter((header) => header !== text);
                await click(dialog.item(key));

                expect(dialog.groupedTexts(), key).toEqual([text]);
                expect(dialog.ungroupedTexts(), key).toEqual(others);
                expect(sortDirection(dialog, key), key).toBe('asc');
                expect(dialog.ungroupButton(key), key).toHaveLength(1);
                expect(dialog.clearAllButton(), key).toHaveLength(1);

                await click(dialog.item(key));
                expect(sortDirection(dialog, key), key).toBe('desc');

                await click(dialog.ungroupButton(key));

                order = [...others, text];
                expect(dialog.groupedItems(), key).toHaveLength(0);
                expect(dialog.ungroupedTexts(), key).toEqual(order);
                expect(dialog.ungroupButton(key), key).toHaveLength(0);
                expect(dialog.sortButton(key), key).toHaveLength(0);
            }
            // Nothing is grouped until Apply.
            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
        });

        it('groups the grid by the grouped columns when Apply is clicked, and shows them when opened again', async () => {
            const $grid = await partsGrid();
            const dialog = await openGroupByDialog($grid);
            await click(dialog.item('Color'));
            await click(dialog.item('SafetyStockLevel'));
            await click(dialog.item('SafetyStockLevel'));
            expect(groupRows($grid)).toHaveLength(0);

            await applyGroupByDialog($grid);

            expect(dialog.root().is(':hidden')).toBe(true);
            expect(groupByArea($grid).keys()).toEqual(['Color', 'SafetyStockLevel']);
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key, dir }) => `${key} ${dir}`))
                .toEqual(['Color asc', 'SafetyStockLevel desc']);
            expect(groupRowTexts($grid, 1).slice(0, 3)).toEqual(['Safety Level: 1000 (2)', 'Safety Level: 800 (3)', 'Safety Level: 500 (1)']);

            await openGroupByDialog($grid);

            expect(dialog.groupedTexts()).toEqual(['Color', 'Safety Level']);
            expect(dialog.ungroupedTexts()).toEqual(['Product ID', 'Product Name', 'Standard Cost']);
        });

        it('ungroups the columns ungrouped in the dialog when Apply is clicked', async () => {
            const $grid = await partsGrid({ groupBy: { columnSettings: [{ columnKey: 'Color', isGroupBy: true }] } });
            const dialog = await openGroupByDialog($grid);
            expect(dialog.groupedTexts()).toEqual(['Color']);

            await click(dialog.ungroupButton('Color'));
            await applyGroupByDialog($grid);

            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupByArea($grid).labels()).toHaveLength(0);
            expect(groupRows($grid)).toHaveLength(0);
        });

        it('toggles the direction with Enter on a grouped column and ungroups with Enter on its Ungroup button', async () => {
            const $grid = await stockGrid({
                features: [{ name: 'GroupBy', modalDialogAnimationDuration: 0, columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }],
            });
            const dialog = await openGroupByDialog($grid);
            expect(sortDirection(dialog, 'ProductID')).toBe('asc');

            dialog.item('ProductID')[0].focus();
            await press('{Enter}');

            expect(sortDirection(dialog, 'ProductID')).toBe('desc');
            expect(dialog.groupedItems()).toHaveLength(1);
            expect(dialog.ungroupedItems()).toHaveLength(5);

            dialog.ungroupButton('ProductID')[0].focus();
            await press('{Enter}');

            expect(dialog.groupedItems()).toHaveLength(0);
            expect(dialog.ungroupedItems()).toHaveLength(6);
        });

        it('groups, sorts and ungroups at once with modalDialogGroupByOnClick', async () => {
            const $grid = await stockGrid({ features: [{ name: 'GroupBy', modalDialogGroupByOnClick: true, modalDialogAnimationDuration: 0 }] });
            const dialog = await openGroupByDialog($grid);
            const lastId = () => bodyRows($grid).last().children('td').eq(1).text();

            await click(dialog.item('ProductID'));

            expect(bodyRows($grid)).toHaveLength(200);
            expect(groupRowTexts($grid)[0]).toBe('ID: 0 (1)');
            expect(lastId()).toBe('99');

            await click(dialog.item('ProductID'));

            expect(bodyRows($grid)).toHaveLength(200);
            expect(groupRowTexts($grid)[0]).toBe('ID: 99 (1)');
            expect(lastId()).toBe('0');
            expect(dialog.groupedItems()).toHaveLength(1);
            expect(dialog.ungroupedItems()).toHaveLength(5);
            // There is nothing to apply: no footer buttons.
            expect(dialog.applyButton()).toHaveLength(0);

            await hover(dialog.ungroupButton('ProductID'));
            expect(dialog.ungroupButton('ProductID').hasClass('ui-state-hover')).toBe(true);

            await click(dialog.ungroupButton('ProductID'));

            expect(groupRows($grid)).toHaveLength(0);
            expect(bodyRows($grid)).toHaveLength(100);
            expect(bodyRows($grid).first().children('td').first().text()).toBe('0');

            const closed = waitForEvent($grid, 'iggridgroupbymodaldialogclosed');
            await clickExactly(dialog.closeButton(), 'dialog-close');
            await closed;

            expect(dialog.root().is(':visible')).toBe(false);
        });
    });

    describe('layouts of a hierarchical grid', () => {
        it('lists the columns of the layout selected in the drop-down and groups that layout on Apply', async () => {
            const $grid = customersGrid();
            const dialog = await openGroupByDialog($grid);

            await selectLayout($grid, '0/0');

            expect(dialog.layoutsField().text()).toBe('CustomerAddresses');
            expect(dialog.ungroupedTexts()).toEqual(ADDRESS_KEYS);
            for (const key of ADDRESS_KEYS) {
                await click(dialog.item(key));
            }
            expect(dialog.groupedTexts()).toEqual(ADDRESS_KEYS);

            await applyGroupByDialog($grid);

            const labels = groupByArea($grid).labels();
            expect(labels.map((_, li) => li.getAttribute('data-key')).get()).toEqual(ADDRESS_KEYS);
            expect(labels.map((_, li) => li.getAttribute('data-layout')).get()).toEqual(Array(4).fill('CustomerAddresses'));
            // The root layout stays ungrouped.
            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
        });

        it('ungroups every column of every layout with Clear all and Apply', async () => {
            const $grid = customersGrid();
            let dialog = await openGroupByDialog($grid);
            await click(dialog.item('CustomerID'));
            await click(dialog.item('TerritoryID'));
            await selectLayout($grid, '0/0');
            await click(dialog.item('AddressID'));
            await applyGroupByDialog($grid);
            expect(groupByArea($grid).keys()).toEqual(['CustomerID', 'TerritoryID', 'AddressID']);

            dialog = await openGroupByDialog($grid);
            await click(dialog.clearAllButton());

            expect(dialog.groupedItems()).toHaveLength(0);
            expect(dialog.ungroupedTexts()).toEqual(CUSTOMER_KEYS);
            expect(dialog.clearAllButton()).toHaveLength(0);
            await selectLayout($grid, '0/0');
            expect(dialog.groupedItems()).toHaveLength(0);
            expect(dialog.ungroupedTexts()).toEqual(ADDRESS_KEYS);

            await applyGroupByDialog($grid);

            expect(groupByArea($grid).labels()).toHaveLength(0);
            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
        });
    });

    describe('options', () => {
        it('takes the size and texts set at runtime', async () => {
            const $grid = await stockGrid();

            $grid.igGridGroupBy('option', {
                modalDialogGroupByOnClick: false,
                modalDialogAnimationDuration: 0,
                modalDialogWidth: 300,
                modalDialogHeight: 300,
                locale: { modalDialogCaptionText: 'Title', modalDialogButtonApplyText: 'Test Apply', modalDialogButtonCancelText: 'Test Cancel' },
            });
            const dialog = await openGroupByDialog($grid);

            const id = $grid.attr('id');
            expect($(`#${id}_groupby_modalDialog_footer_buttonok_lbl`).text()).toBe('Test Apply');
            expect($(`#${id}_groupby_modalDialog_footer_buttoncancel_lbl`).text()).toBe('Test Cancel');
            expect(dialog.title()).toBe('Title');
            expect(dialog.root().width()).toBe(300);
            expect(dialog.root().height()).toBe(300);
        });

        // Bug 220874: the buttons in the dialog did not say for screen readers which column they act on.
        it('labels the Group By and Ungroup buttons with the header text of their column', async () => {
            const $grid = await stockGrid({ features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }] });

            const dialog = await openGroupByDialog($grid);

            const groupByLabels = dialog.ungroupedItems().find('.ui-iggrid-dialog-groupby-button a').map((_, a) => a.getAttribute('aria-label')).get();
            expect(groupByLabels).toEqual(stockColumns().slice(1).map(({ headerText }) => `Group By ${headerText}`));
            expect(dialog.ungroupButton('ProductID').attr('aria-label')).toBe('Ungroup ID');
        });
    });
});
