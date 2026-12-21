// igGridColumnMoving's moving dialog with igGridColumnMoving loaded on its own: `loadIgnite` loads a
// module and the modules its AMD `define` lists, as an AMD loader does. (The other column moving
// specs load more features, and some of those bring the advanced templating engine with them.)
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite } from '#harness';
import { expectOrder, openMovingDropDown, productsGrid } from './moving.js';

const $ = await loadIgnite({ modules: ['igGridColumnMoving'] });

describe('igGridColumnMoving moving dialog', () => {
    // IgniteUI/igniteui-jquery#238: the dialog renders its items with {{if}}, which only infragistics.templating.advanced
    // handles, and igGridColumnMoving's define did not list that module: the items showed the
    // template's markup, and their Move up and Move down buttons threw.
    it('lists the columns and moves one up with the Move up button of its item', async () => {
        const $grid = await productsGrid();
        const id = $grid.attr('id');
        await openMovingDropDown($grid, 'ProductID');
        await click($(`#${id}_moving_dd_button`));
        const $dialog = $(`#${id}_moving_movingDialog`);
        await expect.poll(() => $dialog.is(':visible')).toBe(true);

        expect($dialog.text(), 'template markup in the dialog').not.toContain('{{');
        await clickExactly($(`#${id}_moving_dialog_Name_up`));

        await expectOrder($grid, ['Name', 'ProductID', 'ReorderPoint', 'ProductNumber', 'Color', 'SafetyStockLevel']);
    });
});
