// igGridRowSelectors with igGridColumnFixing: the row selectors are in the fixed table, and their
// checkboxes select the whole row, in the fixed and the unfixed table, also across pages, with the
// header checkbox showing the state of the current page.
import { describe, expect, it } from 'vitest';
import { click, createGrid, loadIgnite } from '#harness';
import { pager } from '../paging/pager.js';
import { products } from './data.js';
import { checkState, clickCheckbox, headerCheckbox, rowSelectorCells, selectionState } from './row-selectors.js';

await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridColumnFixing', 'igGridPaging'] });

/** The 60 products on pages of 30 with checkboxes and the Product ID column fixed on the left. */
function fixedGrid() {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '600px',
        height: '600px',
        autoCommit: true,
        columns: [
            { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
            { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '350px' },
            { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '350px' },
            { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '350px' },
        ],
        dataSource: products(60),
        features: [
            { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
            { name: 'Selection', multipleSelection: true },
            { name: 'ColumnFixing', fixingDirection: 'left', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
            { name: 'Paging', type: 'local', pageSize: 30, pageCountLimit: 20 },
        ],
    });
}

/** The row of record `id` in the fixed table and in the grid's own table. */
function rowParts($grid, id) {
    return {
        fixed: $grid.igGrid('fixedTable').children('tbody').children(`tr[data-id='${id}']`),
        unfixed: $grid.children('tbody').children(`tr[data-id='${id}']`),
    };
}

/** The selection state (see `selectionState`) of the record `id`, in both tables. */
function stateOf($grid, id) {
    const { fixed, unfixed } = rowParts($grid, id);
    return selectionState(fixed, unfixed);
}

describe('igGridRowSelectors with igGridColumnFixing', () => {
    it('renders the row selectors in the fixed table', async () => {
        const $grid = await fixedGrid();

        expect(rowSelectorCells($grid)).toHaveLength(30);
        expect(rowSelectorCells($grid).closest('table')[0]).toBe($grid.igGrid('fixedTable')[0]);
        expect($grid.children('tbody').find('th.ui-iggrid-rowselector-class')).toHaveLength(0);
        expect(headerCheckbox($grid).closest('table')[0]).toBe($grid.igGrid('fixedHeadersTable')[0]);
    });

    // Bug 179331: the checkbox selected only the fixed part of the row.
    it('a checkbox selects the row in the fixed and the unfixed table', async () => {
        const $grid = await fixedGrid();
        const { fixed, unfixed } = rowParts($grid, 1);
        expect(fixed.children('td')).toHaveLength(1);
        expect(unfixed.children('td')).toHaveLength(3);

        await clickCheckbox(fixed);

        expect(stateOf($grid, 1)).toBe('selected');
        expect(stateOf($grid, 2)).toBe('not selected');
    });

    // Bug 183347
    it('keeps a row checked and selected after paging away and back', async () => {
        const $grid = await fixedGrid();
        const { page } = pager($grid);

        await clickCheckbox(rowParts($grid, 2).fixed);
        await click(page(2).children('a'));
        expect(rowParts($grid, 2).fixed).toHaveLength(0);
        await click(page(1).children('a'));

        expect(stateOf($grid, 2)).toBe('selected');
        expect(stateOf($grid, 1)).toBe('not selected');
    });

    // Bug 185705: with as many rows selected as the page has, the header checkbox showed checked.
    it('shows the header checkbox unchecked on a page where not every row is checked', async () => {
        const $grid = await fixedGrid();
        $grid.igGridPaging('option', 'pageSize', 3);
        expect(rowSelectorCells($grid)).toHaveLength(3);

        await clickCheckbox(rowParts($grid, 2).fixed);
        await clickCheckbox(rowParts($grid, 1).fixed);
        await click(pager($grid).button('next'));
        await clickCheckbox(rowParts($grid, 4).fixed);

        expect(stateOf($grid, 4)).toBe('selected');
        expect($grid.igGridSelection('selectedRows')).toHaveLength(3);
        expect(checkState(headerCheckbox($grid))).toBe('off');
    });
});
