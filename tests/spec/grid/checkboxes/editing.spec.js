// igGrid checkboxes with igGridUpdating: editing a row shows a checkbox editor in the cells of the
// bool columns, a click toggles it, and the cell shows the new value once the edit ends.
import { describe, expect, it } from 'vitest';
import { click, dataRows, loadIgnite } from '#harness';
import { cell, cellCheckbox, cellCheckboxes, checkboxGrid, editorCheckbox, isCellChecked, isEditorChecked } from './checkboxes.js';

await loadIgnite({ modules: ['igGridUpdating'] });

function editableGrid() {
    return checkboxGrid({ features: [{ name: 'Updating' }] });
}

describe('igGrid checkboxes with igGridUpdating', () => {
    it('starts editing a row with bool columns, with an editing cell per column', async () => {
        const $grid = await editableGrid();

        expect($grid.igGridUpdating('startEdit', 2, 0)).toBe(true);

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        const row = $grid.igGrid('rowById', 2);
        expect(row.children('td.ui-iggrid-editingcell')).toHaveLength(5);
        expect($grid.find('td.ui-iggrid-editingcell')).toHaveLength(5);
    });

    it('shows an unchecked checkbox editor over the cell checkbox for a missing value', async () => {
        const $grid = await editableGrid();
        $grid.igGridUpdating('startEdit', 2, 0);
        const $cell = cell($grid, 2, 'Bool1');

        expect(editorCheckbox($cell)).toHaveLength(1);
        expect(editorCheckbox($cell)[0]).toBeVisible();
        expect(isEditorChecked($cell)).toBe(false);
        // The cell keeps its own checkbox under the editor, hidden.
        expect(cellCheckboxes($cell)).toHaveLength(1);
        expect(getComputedStyle(cellCheckbox($cell)[0]).visibility).toBe('hidden');
    });

    it('checks the editor on a click and shows the cell checked once the edit ends', async () => {
        const $grid = await editableGrid();
        $grid.igGridUpdating('startEdit', 2, 0);
        const $cell = cell($grid, 2, 'Bool1');

        await click(editorCheckbox($cell));

        expect(isEditorChecked($cell)).toBe(true);

        $grid.igGridUpdating('endEdit', true);

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        const $edited = cell($grid, 2, 'Bool1');
        expect(editorCheckbox($edited)).toHaveLength(0);
        expect(cellCheckboxes($edited)).toHaveLength(1);
        expect(isCellChecked(cellCheckboxes($edited)[0])).toBe(true);
        expect(getComputedStyle(cellCheckbox($edited)[0]).visibility).toBe('visible');
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ rowId: 2, row: { Bool1: true } }]);
    });

    it('moves the checkbox editor to the next row edited and shows that row\'s value', async () => {
        const $grid = await editableGrid();
        $grid.igGridUpdating('startEdit', 2, 0);
        await click(editorCheckbox(cell($grid, 2, 'Bool1')));
        $grid.igGridUpdating('endEdit', true);

        expect($grid.igGridUpdating('startEdit', 6, 0)).toBe(true);

        // Record 6 holds false: the editor must not keep the true just set for record 2.
        const $falseCell = cell($grid, 6, 'Bool1');
        expect(editorCheckbox($falseCell)).toHaveLength(1);
        expect(isEditorChecked($falseCell)).toBe(false);
        expect(editorCheckbox(cell($grid, 2, 'Bool1'))).toHaveLength(0);

        $grid.igGridUpdating('endEdit');
        $grid.igGridUpdating('startEdit', 5, 0);

        const $trueCell = cell($grid, 5, 'Bool1');
        expect(editorCheckbox($trueCell)).toHaveLength(1);
        expect(cellCheckboxes($trueCell)).toHaveLength(1);
        expect(isEditorChecked($trueCell)).toBe(true);
        expect(dataRows($grid).find('td.ui-iggrid-editingcell')).toHaveLength(5);
    });
});
