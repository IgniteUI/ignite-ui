// igGridColumnMoving in igHierarchicalGrid: the root grid and, with `inherit`, every child grid move
// their own columns.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite, mount, waitForEvent } from '#harness';
import { productsWithInventories } from './data.js';
import { clickExactly, expectOrder, headerKeys, moveColumn } from './moving.js';

const $ = await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridColumnMoving'] });

const INVENTORIES = 'ProductInventories';

/** Four products with their inventories as child grids; moving is inherited by the child grids. */
function hierarchicalGrid() {
    return mount('igHierarchicalGrid', {
        width: '600px',
        height: '400px',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        primaryKey: 'ProductID',
        dataSource: productsWithInventories(),
        columns: [
            { key: 'ProductID', headerText: 'Product ID', dataType: 'number', width: '120px' },
            { key: 'Name', headerText: 'Name', dataType: 'string', width: '150px' },
            { key: 'ProductNumber', headerText: 'Product Number', dataType: 'string', width: '150px' },
            { key: 'Color', headerText: 'Color', dataType: 'string', width: '150px' },
        ],
        columnLayouts: [{
            key: INVENTORIES,
            autoGenerateColumns: false,
            primaryKey: 'LocationID',
            foreignKey: 'ProductID',
            columns: [
                { key: 'ProductID', headerText: 'Product ID', width: '100px', dataType: 'number' },
                { key: 'LocationID', headerText: 'Address ID', width: '100px', dataType: 'number' },
                { key: 'Shelf', headerText: 'Shelf', width: '100px', dataType: 'string' },
                { key: 'Bin', headerText: 'Bin', dataType: 'string' },
                { key: 'Quantity', headerText: 'Quantity', dataType: 'string' },
            ],
        }],
        features: [{ name: 'ColumnMoving', inherit: true }],
    }, { tag: 'table' });
}

/** Expands the row of product `id` with its expander and returns the child grid. */
async function expandRow($grid, id) {
    const expanded = waitForEvent($grid, 'ighierarchicalgridrowexpanded');
    await clickExactly($grid.children('tbody').children(`tr[data-id='${id}']`).find('span.ui-iggrid-expandbutton'), 'expander');
    await expanded;
    return $(`#${$grid.attr('id')}_${id}_${INVENTORIES}_child`);
}

describe('igGridColumnMoving in igHierarchicalGrid', () => {
    it('moves the columns of the root grid and keeps the expander column first', async () => {
        const $grid = hierarchicalGrid();
        expect($grid.data('igGridColumnMoving')).toBeTypeOf('object');
        expect(dataRows($grid)).toHaveLength(4);

        $grid.igGrid('moveColumn', 'Name', 'ProductID', false, true);

        await expectOrder($grid, ['Name', 'ProductID', 'ProductNumber', 'Color']);
        expect($grid.igGrid('headersTable').find('thead th').first().hasClass('ui-iggrid-expandheadercell')).toBe(true);
        expect(dataRows($grid).first().children().first().find('span.ui-iggrid-expandbutton')).toHaveLength(1);
    });

    it('moves the columns of a child grid it inherits to, and not the root grid columns of the same key', async () => {
        const $grid = hierarchicalGrid();
        const $child = await expandRow($grid, 1);
        expect($child.data('igGridColumnMoving')).toBeTypeOf('object');

        await moveColumn($child, 'ProductID', 'Shelf', true, true);

        await expectOrder($child, ['LocationID', 'Shelf', 'ProductID', 'Bin', 'Quantity']);
        expect(headerKeys($grid)).toEqual(['ProductID', 'Name', 'ProductNumber', 'Color']);
    });
});
