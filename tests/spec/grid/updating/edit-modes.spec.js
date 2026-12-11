// igGridUpdating's row and cell edit modes through the user interface: a click starts editing, the
// editable cells get editors (with spin buttons where configured) and row mode shows Done and Cancel,
// Escape reverts and ends the edit, the editors stay with their cells when the page scrolls, and
// changing the edit mode ends the edit and destroys the editors. Deleting the text of an editor
// enables Done.
import { userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite, press } from '#harness';
import { products, productsGrid } from './data.js';
import {
    cancelButton, cell, doneButton, editingCells, editorInput, editorOf, editorValue, endEditWith, isDisabled, keyOf, replaceText,
    startEdit,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

/** The column settings of the old page's first grid: spin buttons on ID and Price, Description read-only. */
function columnSettings() {
    return [
        { columnKey: 'ID', editorType: 'numeric', validation: true, editorOptions: { buttonType: 'spin', maxValue: 99, required: true } },
        { columnKey: 'Description', readOnly: true },
        { columnKey: 'Date', editorType: 'datepicker', validation: true, editorOptions: { required: true } },
        { columnKey: 'Price', editorType: 'currency', validation: true, editorOptions: { buttonType: 'spin', required: true } },
    ];
}

/** The keys of the columns whose cells are being edited, in order. */
const editedKeys = ($grid) => editingCells($grid).map((_, td) => keyOf($grid, td)).get();

/** The spin buttons (up and down) of the editor in a cell. */
const spinButtons = ($cell) => $cell.find('.ui-igedit-spinupperimage, .ui-igedit-spinlowerimage');

describe('igGridUpdating edit modes', () => {
    describe('row', () => {
        it('starts editing a row on a click, with editors over the editable cells, spin buttons where configured, and Done and Cancel', async () => {
            const $grid = await productsGrid({ columnSettings: columnSettings() });
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);
            expect($grid.find('.ui-igedit')).toHaveLength(0);
            expect(cancelButton($grid)).toHaveLength(0);

            await startEdit($grid, 2, 'Units');

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            // Description is read-only.
            expect(editedKeys($grid)).toEqual(['ID', 'Units', 'Date', 'Price']);
            expect(cell($grid, 2, 'Description').find('.ui-igedit')).toHaveLength(0);
            for (const key of ['ID', 'Units', 'Date', 'Price']) {
                const $editor = cell($grid, 2, key).children('.ui-igedit.ui-iggrid-editor');
                expect($editor, key).toHaveLength(1);
                expect($editor[0], key).toBeVisible();
                expect($editor[0].getBoundingClientRect().width, key).toBeGreaterThan(10);
            }
            expect(spinButtons(cell($grid, 2, 'ID'))).toHaveLength(2);
            expect(spinButtons(cell($grid, 2, 'ID'))[0]).toBeVisible();
            expect(spinButtons(cell($grid, 2, 'Price'))).toHaveLength(2);
            expect(spinButtons(cell($grid, 2, 'Units'))).toHaveLength(0);
            expect(document.activeElement).toBe(editorInput($grid, 'Units')[0]);
            expect(doneButton($grid)[0]).toBeVisible();
            expect(cancelButton($grid)[0]).toBeVisible();
        });

        it('ends editing on Escape, hiding Done and Cancel and taking the editors out of the cells, and keeps the editors for the next edit', async () => {
            const $grid = await productsGrid({ columnSettings: columnSettings() });
            await startEdit($grid, 2, 'Units');
            const editor = editorOf($grid, 'ID')[0];

            const ui = await endEditWith($grid, '{Escape}');

            expect(ui).toMatchObject({ rowID: 2, update: false });
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);
            expect($grid.find('.ui-igedit')).toHaveLength(0);
            expect(cancelButton($grid)).toHaveLength(1);
            expect(cancelButton($grid)[0]).not.toBeVisible();
            expect(doneButton($grid)[0]).not.toBeVisible();
            expect(editorOf($grid, 'ID')[0]).toBe(editor);
            expect(editor).not.toBeVisible();

            await startEdit($grid, 3, 'Units');

            expect(editorOf($grid, 'ID')[0]).toBe(editor);
            expect(editor).toBeVisible();
            expect(editorValue($grid, 'ID')).toBe(3);
        });

        // Bug 221018: the value an edit starts from is the editor's, so a value with more decimals than
        // the editor shows (3.14159, shown as 3.14) is neither changed by an edit that changes nothing
        // nor by one whose changes Escape reverted.
        it('keeps a value with more decimals than the editor shows when the edit changes nothing or Escape reverts the change', async () => {
            const $grid = await productsGrid();
            await startEdit($grid, 3, 'Price');
            expect(editorInput($grid, 'Price').val()).toBe('3.14');

            let ui = await endEditWith($grid, '{Enter}');

            expect(ui).toMatchObject({ rowID: 3, update: false, oldValues: { Price: 3.14 } });
            expect($grid.igGrid('pendingTransactions')).toEqual([]);

            await endEditWith($grid, '{Escape}');
            await startEdit($grid, 3, 'Price');
            await replaceText($grid, 'Price', '7');
            await press('{Escape}');

            expect(editorValue($grid, 'Price')).toBe(3.14);
            expect(editorInput($grid, 'Price').val()).toBe('3.14');

            ui = await endEditWith($grid, '{Enter}');

            expect(ui).toMatchObject({ rowID: 3, update: false });
            expect($grid.igGrid('pendingTransactions')).toEqual([]);
            expect($grid.data('igGrid').dataSource.findRecordByKey(3).Price).toBe(3.14159);
        });

        // Bug 204060: Done stayed disabled when the whole text of an editor was deleted.
        it.each([
            ['with Backspace', ($grid) => replaceText($grid, 'Description', '')],
            ['with setCellValue', ($grid) => $grid.igGridUpdating('setCellValue', 2, 'Description', '')],
        ])('enables Done when the text of an editor is deleted %s', async (_, clear) => {
            const $grid = await productsGrid({}, { autoCommit: true });
            await startEdit($grid, 2, 'Description');
            expect(isDisabled(doneButton($grid))).toBe(true);
            expect(doneButton($grid).attr('tabindex')).toBe('-1');

            await clear($grid);

            expect(editorInput($grid, 'Description').val()).toBe('');
            expect(isDisabled(doneButton($grid))).toBe(false);
            expect(Number(doneButton($grid).attr('tabindex'))).toBeGreaterThan(-1);
        });
    });

    describe('cell', () => {
        it('starts editing a single cell on a click, with spin buttons where configured and no Done or Cancel, and keeps its editor once Escape ends the edit', async () => {
            const $grid = await productsGrid({ editMode: 'cell', columnSettings: columnSettings() });
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);

            await startEdit($grid, 2, 'ID');

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editedKeys($grid)).toEqual(['ID']);
            const $editor = cell($grid, 2, 'ID').children('.ui-igedit.ui-iggrid-editor');
            expect($editor).toHaveLength(1);
            expect($editor[0]).toBeVisible();
            expect($editor[0].getBoundingClientRect().width).toBeGreaterThan(10);
            expect($grid.find('.ui-igedit')).toHaveLength(1);
            expect(spinButtons(cell($grid, 2, 'ID'))).toHaveLength(2);
            expect(spinButtons(cell($grid, 2, 'ID'))[0]).toBeVisible();
            expect(document.activeElement).toBe(editorInput($grid, 'ID')[0]);
            expect(doneButton($grid)).toHaveLength(0);
            expect(cancelButton($grid)).toHaveLength(0);
            const editor = editorOf($grid, 'ID')[0];

            const ui = await endEditWith($grid, '{Escape}');

            expect(ui).toMatchObject({ rowID: 2, columnKey: 'ID', update: false });
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);
            expect($grid.find('.ui-igedit')).toHaveLength(0);
            expect(editorOf($grid, 'ID')[0]).toBe(editor);
            expect(editor).not.toBeVisible();

            await startEdit($grid, 3, 'Price');

            expect(editedKeys($grid)).toEqual(['Price']);
            expect(spinButtons(cell($grid, 3, 'Price'))).toHaveLength(2);
        });

        // Bug 161879: in a container that scrolls, the editors of a grid without width and height did
        // not move with the grid.
        it('keeps the editor on its cell when the container of a grid without width and height scrolls', async () => {
            const $container = $('<div></div>').css({ overflow: 'auto', height: '150px', border: '1px solid black', margin: '3px', padding: '3px' })
                .appendTo(fixture());
            const $grid = await createGrid({
                autoGenerateColumns: true,
                primaryKey: 'ID',
                dataSource: products(),
                features: [{ name: 'Updating', editMode: 'cell' }],
            }, { parent: $container[0] });
            await startEdit($grid, 1, 'Units');
            const $editor = cell($grid, 1, 'Units').children('.ui-igedit');
            const top = () => $editor[0].getBoundingClientRect().top;
            const offset = () => top() - cell($grid, 1, 'Units')[0].getBoundingClientRect().top;
            const before = { top: top(), offset: offset(), scrollTop: $container.scrollTop() };

            await userEvent.wheel($grid.igGrid('headersTable').find('th').eq(2)[0], { delta: { y: 200 } });

            await expect.poll(() => $container.scrollTop()).toBeGreaterThan(before.scrollTop + 20);
            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(offset()).toBeCloseTo(before.offset, 0);
            expect(top()).toBeCloseTo(before.top - ($container.scrollTop() - before.scrollTop), 0);
        });
    });

    // Bug 244289: the editors of the previous edit mode were kept.
    it('ends editing and destroys the editors when the edit mode changes', async () => {
        const $grid = await productsGrid();
        await startEdit($grid, 2, 'Description');

        $grid.igGridUpdating('option', 'editMode', 'cell');

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(editorOf($grid, 'Description')).toBeNull();
        expect($grid.find('.ui-igedit')).toHaveLength(0);

        await startEdit($grid, 2, 'Description');

        expect(editedKeys($grid)).toEqual(['Description']);
    });
});
