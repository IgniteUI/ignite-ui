// igGridSelection in row mode with multiple selection, driven with the mouse: a click on a cell selects
// and activates its row, Ctrl+click adds a row to the selection or takes it out, and Shift+click
// selects the rows from the active one. Selecting a row does not change its height (bug 177068).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productGrid } from './grids.js';
import { cellOf, clickCell, reportedActive, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

const $ = await loadIgnite({ modules: ['igGridSelection'] });

function rowGrid() {
    return productGrid({ selection: { mode: 'row', multipleSelection: true, persist: false } });
}

describe('igGridSelection row selection', () => {
    it('renders the grid with igGridSelection on it', async () => {
        const $grid = await rowGrid();

        expect($grid.data('igGridSelection')).toBeTypeOf('object');
        expect($grid.children('tbody').children('tr')).toHaveLength(60);
        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual([]);
    });

    it('selects and activates the row of a clicked cell, moves both to the next clicked row, and Ctrl+click deselects the active row, which stays active', async () => {
        const $grid = await rowGrid();

        await clickCell(cellOf($grid, 1, 'ReorderPoint'));

        expect(shownSelection($grid)).toEqual(['row 1']);
        expect(shownActive($grid)).toEqual(['row 1']);
        expect(document.activeElement).toBe(rowParts($grid, 1)[0]);
        expect(reportedSelection($grid)).toEqual(['row 1']);

        await clickCell(cellOf($grid, 2, 'ReorderPoint'));

        expect(shownSelection($grid)).toEqual(['row 2']);
        expect(shownActive($grid)).toEqual(['row 2']);
        expect(reportedSelection($grid)).toEqual(['row 2']);

        await clickCell(cellOf($grid, 2, 'ReorderPoint'), { ctrl: true });

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual(['row 2']);
        expect(reportedSelection($grid)).toEqual([]);
        expect(reportedActive($grid)).toBe('row 2');
    });

    it('adds rows to the selection with Ctrl+click, and selects the rows from the active one instead with Shift+click', async () => {
        const $grid = await rowGrid();

        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 2, 'Name'), { ctrl: true });
        await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });

        expect(shownSelection($grid)).toEqual(['row 1', 'row 2', 'row 3']);
        expect(shownActive($grid)).toEqual(['row 3']);
        expect(reportedSelection($grid)).toEqual(['row 1', 'row 2', 'row 3']);

        await clickCell(cellOf($grid, 7, 'Name'), { shift: true });

        expect(shownSelection($grid)).toEqual(['row 3', 'row 4', 'row 5', 'row 6', 'row 7']);
        expect(shownActive($grid)).toEqual(['row 7']);
        expect(reportedSelection($grid)).toEqual(['row 3', 'row 4', 'row 5', 'row 6', 'row 7']);
    });

    // Bug 177068: selecting a row changed the height of its cells.
    it('keeps the height of a row and its cells when the row is selected, also with text that fills a narrow column', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            height: '500px',
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '120px' },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '88px' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string', width: '120px' },
            ],
            dataSource: ['Laptop', 'Hamburger', 'Beer', 'mobile phone', 'trainers', 'coffee cup'].map((ProductDescription, index) => ({
                ProductID: index + 1, ProductDescription, UnitPrice: `$ ${(index + 1) * 10}`,
            })),
            features: [{ name: 'Selection', mode: 'row', multipleSelection: true }],
        });
        const heights = () => [rowParts($grid, 3)[0], ...rowParts($grid, 3).children('td').get()]
            .map((element) => element.getBoundingClientRect().height);
        const before = heights();

        $grid.igGridSelection('selectRow', 3);

        expect(shownSelection($grid)).toEqual(['row 3']);
        expect(heights()).toEqual(before);
    });
});
