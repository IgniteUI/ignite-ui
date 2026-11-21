// igGridSelection in cell mode with multiple selection, driven with the mouse: a click selects and
// activates a cell, Ctrl+click adds a cell to the selection or takes it out, Shift+click selects the
// range from the active cell, and dragging the mouse selects the rectangle between two cells.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { productGrid } from './grids.js';
import { cellOf, clickCell, dragSelect, reportedActive, reportedSelection, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection'] });

function cellGrid() {
    return productGrid({ selection: { mode: 'cell', multipleSelection: true, persist: false } });
}

/** The names of the cells from row `first` to row `last` in the columns `keys`, row by row. */
function block(first, last, keys) {
    return Array.from({ length: last - first + 1 }, (_, i) => keys.map((key) => `row ${first + i} › ${key}`)).flat();
}

describe('igGridSelection cell selection', () => {
    it('renders the grid with igGridSelection on it', async () => {
        const $grid = await cellGrid();

        expect($grid.data('igGridSelection')).toBeTypeOf('object');
        expect($grid.children('tbody').children('tr')).toHaveLength(60);
        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual([]);
    });

    it('selects and activates a clicked cell, moves both to the next clicked cell, and Ctrl+click deselects the active cell, which stays active', async () => {
        const $grid = await cellGrid();

        await clickCell(cellOf($grid, 5, 'Color'));

        expect(shownSelection($grid)).toEqual(['row 5 › Color']);
        expect(shownActive($grid)).toEqual(['row 5 › Color']);
        expect(document.activeElement).toBe(cellOf($grid, 5, 'Color')[0]);
        expect(reportedSelection($grid)).toEqual(['row 5 › Color']);

        await clickCell(cellOf($grid, 3, 'Name'));

        expect(shownSelection($grid)).toEqual(['row 3 › Name']);
        expect(shownActive($grid)).toEqual(['row 3 › Name']);
        expect(reportedSelection($grid)).toEqual(['row 3 › Name']);

        await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual(['row 3 › Name']);
        expect(reportedSelection($grid)).toEqual([]);
        expect(reportedActive($grid)).toBe('row 3 › Name');
    });

    it('adds cells to the selection with Ctrl+click, and selects the range from the active cell instead with Shift+click', async () => {
        const $grid = await cellGrid();

        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 1, 'ProductNumber'), { ctrl: true });
        await clickCell(cellOf($grid, 2, 'Name'), { ctrl: true });

        expect(shownSelection($grid)).toEqual(['row 1 › Name', 'row 1 › ProductNumber', 'row 2 › Name']);
        expect(shownActive($grid)).toEqual(['row 2 › Name']);
        expect(reportedSelection($grid)).toEqual(['row 1 › Name', 'row 1 › ProductNumber', 'row 2 › Name']);

        await clickCell(cellOf($grid, 2, 'Color'), { shift: true });

        expect(shownSelection($grid)).toEqual(block(2, 2, ['Name', 'ReorderPoint', 'ProductNumber', 'Color']));
        expect(shownActive($grid)).toEqual(['row 2 › Color']);
        expect(reportedSelection($grid)).toEqual(block(2, 2, ['Name', 'ReorderPoint', 'ProductNumber', 'Color']));
    });

    it('selects the rectangle between two cells with a mouse drag, with the cell under the pointer active', async () => {
        const $grid = await cellGrid();
        const keys = ['ProductID', 'Name', 'ReorderPoint', 'ProductNumber', 'Color'];

        await clickCell(cellOf($grid, 4, 'Color'));
        await dragSelect(cellOf($grid, 4, 'Color'), cellOf($grid, 0, 'ProductID'));

        expect(shownSelection($grid)).toEqual(block(0, 4, keys));
        expect(shownActive($grid)).toEqual(['row 0 › ProductID']);
        expect(reportedSelection($grid)).toEqual(block(0, 4, keys));
    });
});
