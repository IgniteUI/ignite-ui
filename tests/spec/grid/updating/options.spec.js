// igGridUpdating's options: enableAddRow and enableDeleteRow turned off, enableDataDirtyException
// turned off, excelNavigationMode with an edit mode it does not support, read-only columns changed
// at runtime through columnSettings, and columnSettings when none are set.
import { describe, expect, it } from 'vitest';
import { dataRows, hoverExactly, loadIgnite } from '#harness';
import { productsGrid } from './data.js';
import { addRowButton, cell, closeRowEditDialog, deleteButton, openRowEditDialog } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating'] });

/** The `aria-readonly` of the cells of column `key` in every row. */
const ariaReadOnly = ($grid, key) => dataRows($grid).map((_, tr) => cell($grid, tr.getAttribute('data-id'), key).attr('aria-readonly')).get();

describe('igGridUpdating options', () => {
    describe('with enableAddRow, enableDeleteRow and enableDataDirtyException false', () => {
        const options = { enableAddRow: false, enableDeleteRow: false, enableDataDirtyException: false };

        it('shows no "Add new row" row', async () => {
            const $grid = await productsGrid(options);

            expect($grid.igGrid('headersTable').find('thead > tr[data-add-row]')).toHaveLength(0);
            expect(addRowButton($grid)).toHaveLength(0);
        });

        it('shows no delete button over a hovered record', async () => {
            const $grid = await productsGrid(options);

            await hoverExactly(cell($grid, 1, 'Description'));

            expect(deleteButton($grid)).toHaveLength(0);
            expect($grid.igGrid('container').find('.ui-iggrid-deletebutton')).toHaveLength(0);
        });

        it('binds the data again while there are pending changes', async () => {
            const $grid = await productsGrid(options);
            $grid.igGridUpdating('updateRow', 3, { Units: 43, Description: 'Burger', Price: 2 });
            expect($grid.igGrid('pendingTransactions')).toHaveLength(1);

            expect(() => $grid.igGrid('dataBind')).not.toThrow();

            expect(dataRows($grid)).toHaveLength(5);
        });
    });

    it('throws when excelNavigationMode is set with dialog edit mode', async () => {
        await expect(productsGrid({ editMode: 'dialog', excelNavigationMode: true }))
            .rejects.toThrow("Excel Navigation requires a different configuration. editMode should be set to 'cell' or 'row'");
    });

    // Bug 221026: setting readOnly through columnSettings at runtime did not change the cells or the
    // editors of the row edit dialog.
    it('makes a column editable when columnSettings set at runtime turn readOnly off', async () => {
        const $grid = await productsGrid({ editMode: 'dialog', columnSettings: [{ columnKey: 'Description', readOnly: true }] });
        expect(ariaReadOnly($grid, 'Description')).toEqual(['true', 'true', 'true', 'true', 'true']);
        expect(ariaReadOnly($grid, 'Units')).toEqual(['false', 'false', 'false', 'false', 'false']);
        let dialog = await openRowEditDialog($grid, 1, 'Units');
        expect(dialog.editorInput('Description').prop('readOnly')).toBe(true);
        expect(dialog.editorInput('Units').prop('readOnly')).toBe(false);
        await closeRowEditDialog($grid, 'cancel');

        const settings = $grid.igGridUpdating('option', 'columnSettings');
        for (const setting of settings) {
            setting.readOnly = false;
            delete setting.editorOptions;
        }
        $grid.igGridUpdating('option', 'columnSettings', settings);

        expect(ariaReadOnly($grid, 'Description')).toEqual(['false', 'false', 'false', 'false', 'false']);
        dialog = await openRowEditDialog($grid, 1, 'Units');
        expect(dialog.editorInput('Description').prop('readOnly')).toBe(false);
    });

    // Bug 248338: columnSettings held the objects of the documentation when none were set.
    it('has no column settings when none are set', async () => {
        const $grid = await productsGrid();

        expect($grid.igGridUpdating('option', 'columnSettings')).toEqual([]);
    });
});
