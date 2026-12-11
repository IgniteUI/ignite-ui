// igGridSelection with igGridRowSelectors. In cell mode a row selector shows as selected while any
// cell of its row is selected (bug 180874), and Shift+click selects cells of the clicked column only
// (bug 203810). multipleSelection can be switched off and on again, which removes and restores the
// header checkbox (bug 234084). Selecting the records of every page from the overlay fires
// rowSelectionChanging with a row id (bug 229391). With fixed virtualization the row selector of a
// selected row shows as selected (bug 221153).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { clickHeaderCheckbox, headerCheckbox, pagingOverlay, rowSelectorOf } from '../rowselectors/row-selectors.js';
import { employeeColumns, employees } from './data.js';
import { productGrid } from './grids.js';
import { cellOf, clickCell, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridRowSelectors', 'igGridPaging'] });

/** Whether a row's row selector cell has the selected classes. */
function rowSelectorSelected($grid, index) {
    const $cell = rowSelectorOf(rowParts($grid, index));
    return $cell.hasClass('ui-iggrid-selectedcell') && $cell.hasClass('ui-state-active');
}

describe('igGridSelection with igGridRowSelectors', () => {
    // Bug 180874.
    it('shows a row selector as selected while a cell of its row is selected (cell mode)', async () => {
        const $grid = await productGrid({
            selection: { mode: 'cell', multipleSelection: true, persist: true },
            features: [{ name: 'RowSelectors' }],
        });

        await clickCell(cellOf($grid, 0, 'ProductID'), { ctrl: true });
        await clickCell(cellOf($grid, 0, 'Name'), { ctrl: true });
        await clickCell(cellOf($grid, 0, 'ReorderPoint'), { ctrl: true });
        await clickCell(cellOf($grid, 0, 'ReorderPoint'), { ctrl: true });

        expect(shownSelection($grid)).toEqual(['row 0 › ProductID', 'row 0 › Name']);
        expect(rowSelectorSelected($grid, 0)).toBe(true);

        await clickCell(cellOf($grid, 0, 'Name'), { ctrl: true });
        await clickCell(cellOf($grid, 0, 'ProductID'), { ctrl: true });

        expect(shownSelection($grid)).toEqual([]);
        expect(rowSelectorSelected($grid, 0)).toBe(false);
    });

    // Bug 203810: with row selectors, Shift+click selected cells of the column next to the clicked one.
    it('selects the cells of the clicked column from the selected cell with Shift+click (cell mode)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'id',
            columns: [
                { key: 'id', headerText: 'id', dataType: 'number', width: '100px' },
                { key: 'col1', headerText: 'col1', dataType: 'number', width: '100px' },
                { key: 'col2', headerText: 'col2', dataType: 'date', width: '200px' },
                { key: 'col3', headerText: 'col3', dataType: 'string', width: '200px' },
            ],
            dataSource: [1, 2, 3, 4, 5].map((id) => ({ id, col1: id, col2: new Date(2015, 0, id + 1), col3: `test${id}` })),
            features: [{ name: 'RowSelectors' }, { name: 'Selection', mode: 'cell', multipleSelection: true }],
        });
        $grid.igGridSelection('selectCellById', 1, 'id');

        await clickCell(cellOf($grid, 3, 'id'), { shift: true });

        expect(shownSelection($grid)).toEqual(['row 0 › id', 'row 1 › id', 'row 2 › id', 'row 3 › id']);
        expect(reportedSelection($grid)).toEqual(['row 0 › id', 'row 1 › id', 'row 2 › id', 'row 3 › id']);
        // The index of a cell counts the row selector cell in front of it.
        expect($grid.igGridSelection('selectedCells').map(({ index }) => index)).toEqual([1, 1, 1, 1]);
    });

    // Bug 234084.
    it('takes multipleSelection off and on again through the option, with the header checkbox', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'Key',
            width: '500px',
            height: '300px',
            columns: [
                { headerText: 'Key', key: 'Key', dataType: 'string', width: '35%' },
                { headerText: 'Value', key: 'Value', dataType: 'string', width: '60%' },
            ],
            dataSource: [{ Key: 1, Value: 'Name 1' }, { Key: 2, Value: 'Name 2' }],
            features: [{ name: 'Selection', mode: 'row', multipleSelection: true }, { name: 'RowSelectors', enableCheckBoxes: true }],
        });
        async function clickBothRows() {
            await clickCell(cellOf($grid, 0, 'Value'));
            await clickCell(cellOf($grid, 1, 'Value'), { ctrl: true });
        }

        await clickBothRows();
        expect(shownSelection($grid)).toEqual(['row 0', 'row 1']);
        expect(headerCheckbox($grid)).toHaveLength(1);
        await clickHeaderCheckbox($grid);
        expect(shownSelection($grid)).toEqual([]);

        $grid.igGridSelection('option', 'multipleSelection', false);

        await clickBothRows();
        expect(shownSelection($grid)).toEqual(['row 1']);
        expect(headerCheckbox($grid)).toHaveLength(0);

        $grid.igGridSelection('option', 'multipleSelection', true);

        await clickBothRows();
        expect(shownSelection($grid)).toEqual(['row 0', 'row 1']);
        expect(headerCheckbox($grid)).toHaveLength(1);
        await clickHeaderCheckbox($grid);
        expect(shownSelection($grid)).toEqual([]);
    });

    // Bug 229391.
    it('fires rowSelectionChanging with the id of the last record when the records of every page are selected from the overlay', async () => {
        const $grid = await productGrid({
            primaryKey: 'ProductID',
            height: '400px',
            selection: { multipleSelection: true },
            features: [
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
                { name: 'Paging', pageSize: 2 },
            ],
        });
        await clickHeaderCheckbox($grid);
        const $link = pagingOverlay($grid, 'select').find('a[data-rs-select-all]');
        expect($link.text()).toBe('Select all 60 records');
        const ids = [];
        $grid.on('iggridselectionrowselectionchanging', (event, ui) => {
            ids.push(ui.row.id);
        });

        await clickCell($link);

        expect(ids).toEqual([60]);
        expect($grid.igGridSelection('selectedRows')).toHaveLength(60);
    });

    // Bug 221153.
    it('shows the row selector of a row selected with selectRow as selected, with fixed virtualization', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: employeeColumns(),
            dataSource: employees(),
            height: '500px',
            width: '900px',
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            features: [{ name: 'Selection' }, { name: 'RowSelectors' }],
        });

        $grid.igGridSelection('selectRow', 3);

        expect(shownActive($grid)).toEqual(['row 3']);
        expect(shownSelection($grid)).toEqual(['row 3']);
        expect(rowSelectorSelected($grid, 3)).toBe(true);
        expect([0, 1, 2, 4].map((index) => rowSelectorSelected($grid, index))).toEqual([false, false, false, false]);
    });
});
