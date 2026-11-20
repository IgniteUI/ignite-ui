// Moving columns with the mouse through menus: the "Move To" submenu igGridColumnMoving adds to the
// feature chooser when other features put items there too, and the drop-down of its moving indicator
// when it would be the only item. Both have Move first / left / right / last.
import { describe, expect, it } from 'vitest';
import { click, createGrid, loadIgnite, waitForEvent } from '#harness';
import { stock } from './data.js';
import {
    expectOrder, featureChooser, featureChooserItem, moveSubmenu, moveWithDropDown,
    openFeatureChooser, openMoveSubmenu, openMovingDropDown, productsGrid,
} from './moving.js';

const $ = await loadIgnite({
    modules: [
        'igGridColumnMoving', 'igGridResizing', 'igGridHiding', 'igGridGroupBy', 'igGridColumnFixing', 'igGridSorting',
        'igGridSummaries', 'igGridMultiColumnHeaders', 'igGridSelection', 'igGridRowSelectors', 'igGridUpdating',
    ],
});

describe('igGridColumnMoving in the feature chooser', () => {
    /** The grid in immediate mode with igGridResizing and igGridHiding, which share the feature chooser. */
    const immediateGrid = () => productsGrid({ features: [{ name: 'Resizing' }, { name: 'Hiding' }] });

    it('opens the Move To submenu and moves a column first', async () => {
        const $grid = await immediateGrid();
        await openFeatureChooser($grid, 'Color');

        await openMoveSubmenu($grid, 'Color');
        expect(moveSubmenu($grid, 'Color').is(':visible')).toBe(true);
        const moved = waitForEvent($grid, 'iggridcolumnmovingcolumnmoved');
        await click(featureChooserItem($grid, 'Color', 'First'));
        await moved;

        await expectOrder($grid, ['Color', 'ProductID', 'Name', 'ReorderPoint', 'ProductNumber', 'SafetyStockLevel']);
    });

    // Bug 219965: the feature chooser of a column stayed open when it lost focus to another column's.
    it('closes the feature chooser of a column when the feature chooser of another column opens', async () => {
        const $grid = await immediateGrid();
        await openFeatureChooser($grid, 'Color');

        await openFeatureChooser($grid, 'ProductID');

        await expect.poll(() => featureChooser($grid, 'Color').is(':visible')).toBe(false);
        expect(featureChooser($grid, 'ProductID').is(':visible')).toBe(true);
    });

    // Bug 229900: the Move To submenu stayed open when the user clicked another item of the feature
    // chooser.
    it('closes the Move To submenu when another item of the feature chooser is clicked', async () => {
        const $grid = await createGrid({
            width: '500px',
            dataSource: [
                { id: 1, Name: 'John Smith', Age: 45 },
                { id: 2, Name: 'Mary Johnson', Age: 32 },
                { id: 3, Name: 'Bob Ferguson', Age: 27 },
            ],
            columns: [
                { headerText: 'id', key: 'id', dataType: 'number', width: 200 },
                { headerText: 'Personal Info', key: 'Info', group: [
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                    { headerText: 'Age', key: 'Age', dataType: 'number', width: 200 },
                ] },
            ],
            features: [
                { name: 'Hiding' },
                { name: 'ColumnFixing' },
                { name: 'Sorting' },
                { name: 'ColumnMoving' },
                { name: 'Summaries' },
                { name: 'MultiColumnHeaders' },
            ],
        });
        await openFeatureChooser($grid, 'Name');
        await openMoveSubmenu($grid, 'Name');

        await click(featureChooserItem($grid, 'Name', 'Summaries'));

        await expect.poll(() => moveSubmenu($grid, 'Name').is(':visible')).toBe(false);
    });
});

describe('igGridColumnMoving moving drop-down', () => {
    /** Three products columns with row selectors in front of them. */
    function rowSelectorsGrid() {
        return createGrid({
            width: '100%',
            dataSource: [{ ProductID: 1, Name: 'Adjustable Race', ProductNumber: 'AR-5381' }],
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '200px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '200px' },
            ],
            features: [{ name: 'ColumnMoving' }, { name: 'Selection' }, { name: 'RowSelectors' }],
        });
    }

    // Bug 252676: with row selectors, moving through the drop-down reported indexes that differed from
    // the ones dragging reports; both count the visible columns only.
    it.each([
        { key: 'ProductID', button: 'right', from: 0, to: 1, order: ['Name', 'ProductID', 'ProductNumber'] },
        { key: 'Name', button: 'left', from: 1, to: 0, order: ['Name', 'ProductID', 'ProductNumber'] },
        { key: 'ProductNumber', button: 'first', from: 2, to: 0, order: ['ProductNumber', 'ProductID', 'Name'] },
        { key: 'ProductID', button: 'last', from: 0, to: 2, order: ['Name', 'ProductNumber', 'ProductID'] },
    ])('reports visible column indexes when $key is moved $button with row selectors', async ({ key, button, from, to, order }) => {
        const $grid = await rowSelectorsGrid();
        // igGridColumnMoving passes the same object to columnMoving and columnMoved and changes it in
        // between, so take copies.
        const fired = [];
        $grid.on('iggridcolumnmovingcolumnmoving iggridcolumnmovingcolumnmoved', (event, { owner, ...ui }) => {
            fired.push({ type: event.type, ...ui });
        });

        await moveWithDropDown($grid, key, button);

        expect(fired).toEqual([
            { type: 'iggridcolumnmovingcolumnmoving', columnKey: key, columnIndex: from, targetIndex: to },
            { type: 'iggridcolumnmovingcolumnmoved', columnKey: key, oldIndex: from, newIndex: to },
        ]);
        await expectOrder($grid, order);
    });

    it('moves a column right, and another last, in deferred mode with igGridGroupBy', async () => {
        const $grid = await productsGrid({ moving: { mode: 'deferred' }, features: [{ name: 'GroupBy' }] });

        await moveWithDropDown($grid, 'ReorderPoint', 'right');
        await expectOrder($grid, ['ProductID', 'Name', 'ProductNumber', 'ReorderPoint', 'Color', 'SafetyStockLevel']);

        await moveWithDropDown($grid, 'ProductID', 'last');
        await expectOrder($grid, ['Name', 'ProductNumber', 'ReorderPoint', 'Color', 'SafetyStockLevel', 'ProductID']);
    });

    // Bug 224895: moving right after the grid had rendered threw, because the layout cache igGridColumnMoving
    // builds when the grid renders was missing.
    it('moves a column right after the grid has rendered, with generated columns and igGridUpdating', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            primaryKey: 'ProductID',
            autoCommit: true,
            width: '700px',
            height: '500px',
            dataSource: stock().slice(0, 2),
            features: [{ name: 'ColumnMoving' }, { name: 'Updating' }],
        });

        await moveWithDropDown($grid, 'UnitsInStock', 'right');

        await expectOrder($grid, ['ProductID', 'ProductDescription', 'UnitsInStock', 'UnitPrice', 'DateAdded']);
    });

    // 16.2: the moving dialog can be any widget derived from igGridModalDialog (`dialogWidget`).
    it('opens the moving dialog as the widget dialogWidget names', async () => {
        $.widget('ui.CustomDialog', $.ui.igGridModalDialog, {});
        const $grid = await productsGrid({ moving: { dialogWidget: 'CustomDialog' } });
        await openMovingDropDown($grid, 'ProductID');

        await click($(`#${$grid.attr('id')}_moving_dd_button`));

        const $dialog = $(`#${$grid.attr('id')}_moving_movingDialog`);
        expect($dialog.CustomDialog('instance')).toBeInstanceOf($.ui.CustomDialog);
        await expect.poll(() => $dialog.is(':visible')).toBe(true);
    });
});
