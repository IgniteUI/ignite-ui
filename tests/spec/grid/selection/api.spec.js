// igGridSelection's methods: clearSelection, selectCell and deselectCell in cell mode, selectRow and
// deselectRow in row mode. Selecting activates the cell or row, deselecting leaves it active. A row
// method called in cell mode does not get in the way of later clicks (bug 185760).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { errorsDuring, productGrid } from './grids.js';
import { cellOf, clickCell, reportedActive, reportedSelection, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection'] });

describe('igGridSelection API', () => {
    it('clears the selected cells with clearSelection, selects and activates a cell with selectCell, and deselects it with deselectCell, which leaves it active', async () => {
        const $grid = await productGrid({ selection: { mode: 'cell', multipleSelection: true, persist: false } });
        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 3, 'Color'), { ctrl: true });
        expect(shownSelection($grid)).toEqual(['row 1 › Name', 'row 3 › Color']);

        $grid.igGridSelection('clearSelection');

        expect(shownSelection($grid)).toEqual([]);
        expect(reportedSelection($grid)).toEqual([]);

        $grid.igGridSelection('selectCell', 2, 1);

        expect(shownSelection($grid)).toEqual(['row 2 › Name']);
        expect(shownActive($grid)).toEqual(['row 2 › Name']);
        expect(reportedSelection($grid)).toEqual(['row 2 › Name']);

        $grid.igGridSelection('deselectCell', 2, 1);

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual(['row 2 › Name']);
        expect(reportedSelection($grid)).toEqual([]);
        expect(reportedActive($grid)).toBe('row 2 › Name');
    });

    it('clears the selected rows with clearSelection, selects and activates a row with selectRow, and deselects it with deselectRow, which leaves it active', async () => {
        const $grid = await productGrid({ selection: { mode: 'row', multipleSelection: true, persist: false } });
        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });
        expect(shownSelection($grid)).toEqual(['row 1', 'row 3']);

        $grid.igGridSelection('clearSelection');

        expect(shownSelection($grid)).toEqual([]);
        expect(reportedSelection($grid)).toEqual([]);

        $grid.igGridSelection('selectRow', 2);

        expect(shownSelection($grid)).toEqual(['row 2']);
        expect(shownActive($grid)).toEqual(['row 2']);
        expect(reportedSelection($grid)).toEqual(['row 2']);

        $grid.igGridSelection('deselectRow', 2);

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual(['row 2']);
        expect(reportedSelection($grid)).toEqual([]);
        expect(reportedActive($grid)).toBe('row 2');
    });

    // Bug 185760.
    it('selects a clicked cell after selectRowById was called in cell mode', async () => {
        const $grid = await productGrid({ selection: { mode: 'cell', multipleSelection: true, persist: false } });

        const errors = await errorsDuring(async () => {
            $grid.igGridSelection('selectRowById', 1);
            await clickCell(cellOf($grid, 1, 'Name'));
        });

        expect(errors).toEqual([]);
        expect(shownSelection($grid)).toEqual(['row 1 › Name']);
        expect(shownActive($grid)).toEqual(['row 1 › Name']);
    });
});
