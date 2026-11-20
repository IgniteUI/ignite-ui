// igHierarchicalGrid with the grid features: tooltips, the feature chooser's dialogs in the root and
// child grids, paging, filtering and hiding when the root grid renders again, selection and
// column templates.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, delay, hover, loadIgnite, press, waitForEvent } from '#harness';
import { categories, transactions } from './data.js';
import { customersGrid, customersWithLayouts } from './grids.js';
import { childGrid, childGridsRow, collapseRow, createHierarchicalGrid, expandRow, parentRow, parentRows } from './hierarchy.js';

await loadIgnite({
    modules: ['igHierarchicalGrid', 'igGridTooltips', 'igGridFiltering', 'igGridHiding', 'igGridSorting', 'igGridPaging', 'igGridSelection'],
});

const jq = () => window.jQuery;

/**
 * The tooltip igGridTooltips shows for a grid, and the text in it. Child grids show their tooltips
 * in the root grid's.
 */
function tooltip($grid) {
    const id = `${$grid.attr('id')}_tooltips`;
    return { $element: () => jq()(`#${id}`), text: () => jq()(`#${id}_content`).text() };
}

/**
 * Opens a column's feature chooser in `$grid`, the root grid of `$hierarchicalGrid` or one of its
 * child grids, with its gear button; resolves once it is shown. The feature choosers of every grid
 * are in the root grid's container.
 */
async function openFeatureChooser($hierarchicalGrid, $grid, key) {
    const shown = waitForEvent($hierarchicalGrid.igGrid('container'), 'iggridfeaturechooserpopovershown');
    await clickExactly(jq()(`#${$grid.attr('id')}_featureChooser_headerButton_${key}`));
    await shown;
}

/** An item of a column's feature chooser, by feature (`'AdvancedFiltering'`, `'ColumnChooser'`). */
function featureChooserItem($grid, key, feature) {
    return jq()(`#${$grid.attr('id')}_featurechooser_dd_li_${key}_${feature}`);
}

/** Resolves once the column chooser dialog of igGridHiding has finished opening (its dialog widget's modalDialogOpened). */
function columnChooserOpened($grid) {
    const $dialog = jq()(`#${$grid.attr('id')}_hiding_modalDialog`);
    const prefix = $dialog[$grid.igGridHiding('option', 'dialogWidget')]('instance').widgetEventPrefix;
    return waitForEvent($dialog, `${prefix}modalDialogOpened`.toLowerCase());
}

/** The customers grid with every row expanded, and advanced filtering, hiding and sorting in every grid. */
async function customersWithFeatureChooser() {
    const $grid = await customersGrid({
        expandCollapseAnimations: false,
        initialExpandDepth: 0,
        features: [{ name: 'Filtering', mode: 'advanced', inherit: true }, { name: 'Hiding', inherit: true }, { name: 'Sorting', mode: 'multi', inherit: true }],
    });
    // The rows are expanded on a timer after the first render.
    await expect.poll(() => $grid.igHierarchicalGrid('allChildren').length, { timeout: 5000 }).toBe(50);
    return $grid;
}

describe('igHierarchicalGrid with igGridTooltips', () => {
    // Bugs 171120 and 225084: the tooltips of an inherited igGridTooltips did not show in child grids.
    it('shows the tooltip of a cell in a child grid', async () => {
        const $grid = await customersWithLayouts({
            features: [{ name: 'Tooltips', visibility: 'always', inherit: true, showDelay: 0 }],
            showHeader: false,
            expandCollapseAnimations: false,
            columnLayouts: [
                {
                    key: 'CustomerAddresses', responseDataKey: 'Records', primaryKey: 'AddressID', foreignKey: 'CustomerID', showHeader: false,
                    columnLayouts: [{ key: 'StoreContacts', responseDataKey: 'Records', primaryKey: 'ContactID', foreignKey: 'CustomerID' }],
                },
                { key: 'SalesPersons', responseDataKey: 'Records', primaryKey: 'SalesPersonID' },
            ],
        });
        await expandRow($grid, $grid.igGrid('rowAt', 0));
        const $addresses = childGrid($grid, 1, 'CustomerAddresses');

        // The expander, CustomerID, AddressID, AddressTypeID and ModifiedDate.
        await hover(parentRow($addresses, 832).children('td').eq(4));

        await expect.poll(() => tooltip($grid).text()).toBe('2001-08-01T00:00:00');
    });

    // Bug 190454: after dataBind the tooltips of a grid with an expanded row stopped showing.
    it('shows tooltips after dataBind renders a grid with an expanded row again', async () => {
        const $grid = await createHierarchicalGrid({
            width: '200px',
            dataSource: categories(),
            autoGenerateLayouts: true,
            expandCollapseAnimations: false,
            features: [{ name: 'Tooltips', visibility: 'always', inherit: true, showDelay: 0 }],
        });
        await expandRow($grid, $grid.igGrid('rowAt', 0));

        $grid.igHierarchicalGrid('dataBind');
        const $cell = jq()($grid.igGrid('rowAt', 0)).children('td').eq(1);
        await hover($cell);

        await expect.poll(() => tooltip($grid).$element().is(':visible')).toBe(true);
        expect(tooltip($grid).text()).toBe('Food');
    });
});

describe('igHierarchicalGrid with the feature chooser', () => {
    // Bug 229410: the advanced filter dialog opened from the feature chooser of a child grid
    // did not start with a condition for the column.
    it('opens the advanced filter dialog for the column in the root grid and in a child grid', async () => {
        const $grid = await customersWithFeatureChooser();
        const dialogFor = async ($target, key) => {
            await openFeatureChooser($grid, $target, key);
            const opened = waitForEvent($target, 'iggridfilteringfilterdialogopened');
            await clickExactly(featureChooserItem($target, key, 'AdvancedFiltering'));
            await opened;
            const $dialog = jq()(`#${$target.attr('id')}_container_dialog`);
            expect($dialog.is(':visible')).toBe(true);
            return $dialog.find('table.ui-iggrid-filtertable > tbody > tr');
        };

        const $rootConditions = await dialogFor($grid, 'AccountNumber');
        expect($rootConditions).toHaveLength(1);
        expect($rootConditions.find('input[data-af-col]').val()).toBe('AccountNumber');
        const closed = waitForEvent($grid, 'iggridfilteringfilterdialogclosed');
        await click(jq()(`#${$grid.attr('id')}_container_dialog_footer_buttoncancel`));
        await closed;

        const $childConditions = await dialogFor(childGrid($grid, 7, 'SalesPersons'), 'SalesLastYear');
        expect($childConditions).toHaveLength(1);
        expect($childConditions.find('input[data-af-col]').val()).toBe('SalesLastYear');
    });

    // Bugs 229335 and 258192: the column chooser opened from the feature chooser of a child grid
    // listed the root grid's columns, and hiding two columns there rendered two Reset buttons.
    it('opens the column chooser with the grid\'s own columns in the root grid and in a child grid', async () => {
        const $grid = await customersWithFeatureChooser();
        const chooserFor = async ($target, key) => {
            await openFeatureChooser($grid, $target, key);
            const opened = columnChooserOpened($target);
            await clickExactly(featureChooserItem($target, key, 'ColumnChooser'));
            await opened;
            const $dialog = jq()(`#${$target.attr('id')}_hiding_modalDialog`);
            expect($dialog.is(':visible')).toBe(true);
            const texts = $dialog.find('ul.ui-iggrid-columnchooser-listitems').children().map((_, li) => jq()(li).find('.ui-iggrid-dialog-text').text()).get();
            expect(texts).toEqual($target.igGrid('option', 'columns').map(({ headerText }) => headerText));
            return $dialog;
        };

        await chooserFor($grid, 'AccountNumber');
        const closed = waitForEvent($grid, 'iggridhidingcolumnchooserclosed');
        await click(jq()(`#${$grid.attr('id')}_hiding_modalDialog_footer_buttoncancel`));
        await closed;

        const $addresses = childGrid($grid, 1, 'CustomerAddresses');
        const $dialog = await chooserFor($addresses, 'AddressTypeID');
        expect($dialog.find('ul.ui-iggrid-columnchooser-listitems').children().map((_, li) => jq()(li).find('.ui-iggrid-dialog-text').text()).get())
            .toEqual(['CustomerID', 'AddressID', 'AddressTypeID', 'ModifiedDate']);
        const id = $addresses.attr('id');
        await click(jq()(`#${id}_CustomerID_columnchooser_li`).find('span.ui-iggrid-columnchooser-hidebutton > a'));
        await click(jq()(`#${id}_AddressID_columnchooser_li`).find('span.ui-iggrid-columnchooser-hidebutton > a'));

        const buttons = () => jq()(`#${id}_hiding_modalDialog_caption_button_container`).children('button');
        expect(buttons()).toHaveLength(1);
        await click(jq()(`#${id}_hiding_modalDialog_reset_button`));
        expect(buttons()).toHaveLength(0);
    });
});

describe('igHierarchicalGrid when the root grid renders again', () => {
    // Bug 229540: rendering the root rows again left the child grids and their dialogs behind;
    // opening the filter dialog of the row's new child grid then threw.
    it('destroys the child grids of the rows it renders again, with their dialogs', async () => {
        const $grid = await createHierarchicalGrid({
            width: '200px',
            dataSource: categories(),
            autoGenerateLayouts: true,
            animationDuration: 0,
            features: [{ name: 'Paging', inherit: true }, { name: 'Filtering', inherit: true }, { name: 'Hiding', inherit: true }],
        });
        const dialogs = () => $grid.igGrid('container').find('.ui-dialog').map((_, dialog) => dialog.id).get();
        const rootDialogs = dialogs();
        await expandRow($grid, $grid.igHierarchicalGrid('rootWidget').rowAt(0));
        const $products = $grid.igHierarchicalGrid('allChildren');
        expect($products).toHaveLength(1);
        const childDialogs = dialogs();
        // Filtering and Hiding of the child grid add a dialog each.
        expect(childDialogs).toHaveLength(rootDialogs.length + 2);

        $grid.igGridPaging('pageSize', 5);

        expect($products.data('igGrid')).toBeUndefined();
        expect($grid.igHierarchicalGrid('allChildren')).toHaveLength(0);
        expect(dialogs()).toEqual(rootDialogs);

        await expandRow($grid, $grid.igHierarchicalGrid('rootWidget').rowAt(0));
        expect($grid.igHierarchicalGrid('allChildren').children('tbody').children('tr')).toHaveLength(2);
        expect(dialogs()).toEqual(childDialogs);
    });

    // Bug 230440: a child grid with a height in % kept changing its height after it was first expanded.
    it('keeps the height of a child grid with a height in % once it is expanded', async () => {
        const $grid = await createHierarchicalGrid({
            dataSource: [
                { Name: 'Food', Products: [{ Name: 'Bread', Quantity: 3 }] },
                { Name: 'Beverages', Products: [{ Name: 'Milk', Quantity: 1 }] },
            ],
            height: '400px',
            width: '300px',
            autoGenerateColumns: false,
            columns: [{ headerText: 'Name', key: 'Name', width: '130px', dataType: 'string' }],
            autoGenerateLayouts: false,
            columnLayouts: [{
                key: 'Products',
                childrenDataProperty: 'Products',
                autoGenerateColumns: false,
                height: '100%',
                showHeader: false,
                columns: [
                    { key: 'Name', headerText: 'Product Name', width: '90px' },
                    { key: 'Quantity', headerText: 'Quantity', dataType: 'number', width: '55px' },
                ],
            }],
        });
        const $row = jq()($grid.igHierarchicalGrid('rootWidget').rowAt(0));
        await expandRow($grid, $row);
        const $products = childGridsRow($row).find('table[data-childgrid]');
        const height = $products.igGrid('container').height();
        expect(height).toBeGreaterThan(0);

        // Grids with a size in % check it again on a timer.
        await delay(600);

        expect($products.igGrid('container').height()).toBe(height);
    });
});

describe('igHierarchicalGrid with igGridPaging', () => {
    // Bug 169834: expanding a row on the second page threw when the columns had templates.
    it('expands a row on another page when the root and child columns have templates', async () => {
        const plant = (name, capacity, coal) => ({
            _PowerPlantName: name, _OpCap: capacity, _CoalPurch: coal,
            children: [{ _PowerPlantNameChild: name, _OpCap: capacity, _CoalPurch: coal }],
        });
        const $grid = await createHierarchicalGrid({
            width: '700px',
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            defaultChildrenDataProperty: 'children',
            expandCollapseAnimations: false,
            dataSource: [plant('Allen S King', 511.33, 7257.979), plant('Alma', 192.1, 45.3), plant('Apache Station', 350, null)],
            columns: [
                { key: '_PowerPlantName', headerText: 'Power Plant', dataType: 'string' },
                { key: '_OpCap', headerText: 'Operating Capacity', dataType: 'number', template: '<div> ${_OpCap} </div>' },
            ],
            features: [{ name: 'Paging', pageSize: 2 }],
            columnLayouts: [{
                key: 'children',
                width: '100%',
                autoGenerateColumns: false,
                autoGenerateLayouts: false,
                columns: [
                    { key: '_PowerPlantNameChild', headerText: 'Power Plant', dataType: 'string', width: '20%', template: '<div> ${_PowerPlantNameChild} </div>' },
                ],
            }],
        });

        $grid.igGridPaging('pageIndex', 1);
        await expandRow($grid, $grid.igGrid('rowAt', 0));

        const $child = $grid.igHierarchicalGrid('allChildren');
        expect($child).toHaveLength(1);
        expect($child.children('tbody').children('tr').children('td').text().trim()).toBe('Apache Station');
    });
});

describe('igHierarchicalGrid with igGridSelection', () => {
    // Bug 244010: after a row was expanded and collapsed, the arrow keys no longer wrapped around
    // the rows of the page.
    it('wraps the active row around the page with the arrow keys after a row was expanded and collapsed', async () => {
        const $grid = await createHierarchicalGrid({
            width: '1000px',
            height: '500px',
            primaryKey: 'txnId',
            dataSource: transactions(10),
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            animationDuration: 0,
            columns: [
                { headerText: 'ID', key: 'txnId', dataType: 'number', width: '100px' },
                { headerText: 'Description', key: 'statementNarrative', dataType: 'string', width: '400px' },
                { headerText: 'Amount', key: 'amount', dataType: 'number', width: '100px' },
            ],
            features: [{ name: 'Selection' }, { name: 'Paging', pageSize: 5, showPageSizeDropDown: false }],
            columnLayouts: [{
                key: 'notes',
                autoGenerateColumns: false,
                primaryKey: 'noteid',
                width: '100%',
                height: '300px',
                columns: [{ key: 'noteid', headerText: 'ID', dataType: 'number', width: '100px' }, { key: 'text', headerText: 'Message', dataType: 'string' }],
            }],
        });
        const rows = parentRows($grid);
        const active = () => parentRows($grid).filter('.ui-iggrid-activerow').attr('data-id');
        await expandRow($grid, rows.eq(0));
        await collapseRow($grid, rows.eq(0));

        await click(rows.eq(0).children('td').eq(2));
        expect(active()).toBe(rows.eq(0).attr('data-id'));
        await press('{ArrowUp}');
        expect(active()).toBe(rows.eq(4).attr('data-id'));

        await click(rows.eq(2).children('td').eq(2));
        await press('{ArrowDown}');
        expect(active()).toBe(rows.eq(3).attr('data-id'));
        await press('{ArrowDown}');
        expect(active()).toBe(rows.eq(4).attr('data-id'));
    });
});

describe('igHierarchicalGrid with igGridHiding', () => {
    // Bug 247376: hiding a column collapsed the expanded rows.
    it('keeps the rows expanded when a column is hidden', async () => {
        const data = transactions(4).filter(({ notes }) => notes.length > 0);
        const $grid = await createHierarchicalGrid({
            initialExpandDepth: 1,
            width: '1000px',
            height: '500px',
            primaryKey: 'txnId',
            dataSource: data,
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            expandCollapseAnimations: false,
            columns: [
                { headerText: 'ID', key: 'txnId', dataType: 'number', width: '100px' },
                { headerText: 'Description', key: 'statementNarrative', dataType: 'string', width: '400px' },
                { headerText: 'Amount', key: 'amount', dataType: 'number', width: '100px' },
            ],
            features: [{ name: 'Hiding' }],
            columnLayouts: [{
                key: 'notes',
                autoGenerateColumns: false,
                primaryKey: 'noteid',
                width: '100%',
                height: '300px',
                columns: [{ key: 'noteid', headerText: 'ID', dataType: 'number', width: '100px' }, { key: 'text', headerText: 'Message', dataType: 'string' }],
            }],
        });
        const expanded = () => parentRows($grid).map((_, row) => $grid.igHierarchicalGrid('expanded', row)).get();
        // initialExpandDepth expands the rows on a timer after each render.
        await expect.poll(expanded, { timeout: 5000 }).toEqual([true, true]);

        await new Promise((resolve) => {
            $grid.igGridHiding('hideColumn', 'txnId', resolve);
        });

        expect($grid.igGrid('option', 'columns')[0].hidden).toBe(true);
        // Hiding renders the rows again, collapsed, and initialExpandDepth expands them again on a timer.
        await expect.poll(expanded, { timeout: 5000 }).toEqual([true, true]);
        expect($grid.find('.ui-iggrid-childarea:visible')).toHaveLength(2);
    });
});
