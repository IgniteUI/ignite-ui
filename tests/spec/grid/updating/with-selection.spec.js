// igGridUpdating in cell edit mode with igGridSelection: a click on a cell while another one is edited
// ends that edit and selects the clicked cell, and a second click edits it; a click selects a cell
// after updateRow ended the edit of a checkbox cell of the same record.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { discontinuedColumns, discontinuedProducts, productsGrid } from './data.js';
import { cell, editingCells, keyOf, startEdit } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating', 'igGridSelection'] });

/** Whether a cell shows as selected. */
const isSelected = ($cell) => $cell.hasClass('ui-iggrid-selectedcell') && $cell.hasClass('ui-state-active');

/** The keys of the columns whose cells are being edited, with the records they are in. */
const edited = ($grid) => editingCells($grid).map((_, td) => `${td.parentNode.getAttribute('data-id')} ${keyOf($grid, td)}`).get();

/**
 * A grid of the products and whether they are discontinued (a checkbox column), edited a cell at a
 * time, with igGridSelection selecting a cell at a time.
 */
function selectableGrid() {
    return productsGrid({ editMode: 'cell', enableAddRow: false, enableDeleteRow: false }, {
        autoCommit: true,
        width: '700px',
        columns: discontinuedColumns(),
        dataSource: discontinuedProducts(),
        features: [{ name: 'Selection', mode: 'cell', multipleSelection: false }],
    });
}

describe('igGridUpdating with igGridSelection', () => {
    // Bugs 210986, 212089 and 212045: a click on another cell while one was edited did not select it,
    // or a second click did not edit it.
    it('ends the edit and selects a clicked cell while another cell is edited, and edits it on a second click', async () => {
        const $grid = await selectableGrid();
        await clickExactly(cell($grid, 1, 'Units'));
        expect(isSelected(cell($grid, 1, 'Units'))).toBe(true);
        expect($grid.igGridUpdating('isEditing')).toBe(false);
        await clickExactly(cell($grid, 1, 'Units'));
        expect(edited($grid)).toEqual(['1 Units']);

        await clickExactly(cell($grid, 1, 'ID'));

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(isSelected(cell($grid, 1, 'ID'))).toBe(true);
        expect(isSelected(cell($grid, 1, 'Units'))).toBe(false);

        await clickExactly(cell($grid, 1, 'ID'));

        expect(edited($grid)).toEqual(['1 ID']);
        expect(isSelected(cell($grid, 1, 'ID'))).toBe(true);
    });

    // Bug 185386: after updateRow had ended the edit of a checkbox cell, a click on a cell of the
    // record threw instead of selecting the cell.
    it('selects a clicked cell of a record after updateRow ended the edit of its checkbox cell', async () => {
        const $grid = await selectableGrid();
        await startEdit($grid, 1, 'Discontinued');
        expect(edited($grid)).toEqual(['1 Discontinued']);

        $grid.igGridUpdating('updateRow', 1, { Units: 110 });

        expect(cell($grid, 1, 'Units').text()).toBe('110');

        await clickExactly(cell($grid, 1, 'Units'));

        expect(isSelected(cell($grid, 1, 'Units'))).toBe(true);
        expect($grid.igGrid('findRecordByKey', 1)).toMatchObject({ Units: 110, Discontinued: false });
    });
});
