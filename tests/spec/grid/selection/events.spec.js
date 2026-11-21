// igGridSelection's selection events: cellSelectionChanged and rowSelectionChanged tell which cell or
// row changed and how many are selected, a cancelled rowSelectionChanging leaves the selection as it
// was, and a Shift+click that does not change the selection fires nothing (bug 233614).
import { describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { productGrid } from './grids.js';
import { cellOf, clickCell, nameOf, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection'] });

/**
 * Records the events with what their `ui` argument held when they fired: the grid reuses and
 * changes its argument objects.
 */
function recordSelectionEvents($grid, names, read) {
    const fired = [];
    $grid.on(names.join(' '), (event, ui) => {
        fired.push({ type: event.type.replace('iggridselection', ''), ...read(ui) });
    });
    return fired;
}

describe('igGridSelection events', () => {
    it('fires cellSelectionChanged with the clicked cell and the number of selected cells', async () => {
        const $grid = await productGrid({ selection: { mode: 'cell', multipleSelection: true, persist: false } });
        const fired = recordSelectionEvents($grid, ['iggridselectioncellselectionchanged'], ({ cell, selectedCells }) => ({
            columnKey: cell.columnKey, index: cell.index, rowIndex: cell.rowIndex, element: nameOf(cell.element), selected: selectedCells.length,
        }));

        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 1, 'ProductNumber'), { ctrl: true });

        expect(fired).toEqual([
            { type: 'cellselectionchanged', columnKey: 'Name', index: 1, rowIndex: 1, element: 'row 1 › Name', selected: 1 },
            { type: 'cellselectionchanged', columnKey: 'ProductNumber', index: 3, rowIndex: 1, element: 'row 1 › ProductNumber', selected: 2 },
        ]);
    });

    it('fires rowSelectionChanged with the clicked row and the number of selected rows', async () => {
        const $grid = await productGrid({ selection: { mode: 'row', multipleSelection: true, persist: false } });
        const fired = recordSelectionEvents($grid, ['iggridselectionrowselectionchanged'], ({ row, selectedRows }) => ({
            index: row.index, element: nameOf(row.element), selected: selectedRows.length,
        }));

        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });

        expect(fired).toEqual([
            { type: 'rowselectionchanged', index: 1, element: 'row 1', selected: 1 },
            { type: 'rowselectionchanged', index: 3, element: 'row 3', selected: 2 },
        ]);
    });

    it('activates a Ctrl+clicked row without selecting it when rowSelectionChanging is cancelled, and keeps the selected rows', async () => {
        const $grid = await productGrid({ selection: { mode: 'row', multipleSelection: true, persist: false } });
        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });
        const fired = recordEvents($grid, ['iggridselectionrowselectionchanging', 'iggridselectionrowselectionchanged']);
        $grid.on('iggridselectionrowselectionchanging', () => false);

        await clickCell(cellOf($grid, 0, 'Name'), { ctrl: true });

        expect(fired.map(({ type }) => type)).toEqual(['iggridselectionrowselectionchanging']);
        expect(shownSelection($grid)).toEqual(['row 1', 'row 3']);
        expect(shownActive($grid)).toEqual(['row 0']);
        expect($grid.igGridSelection('selectedRows').map(({ index }) => index)).toEqual([1, 3]);
    });

    // Bug 233614.
    it('fires rowSelectionChanging and rowSelectionChanged for a Shift+click only when it changes the selection', async () => {
        const $grid = await productGrid({ selection: { mode: 'row', multipleSelection: true }, height: '400px' });
        const fired = recordSelectionEvents($grid, ['iggridselectionrowselectionchanging', 'iggridselectionrowselectionchanged'], ({ selectedRows }) => ({
            selected: selectedRows.length,
        }));
        const types = () => fired.splice(0).map(({ type, selected }) => `${type} (${selected} selected)`);

        await clickCell(cellOf($grid, 0, 'ProductID'));
        expect(types()).toEqual(['rowselectionchanging (0 selected)', 'rowselectionchanged (1 selected)']);

        await clickCell(cellOf($grid, 0, 'ProductID'), { shift: true });
        expect(types()).toEqual([]);

        await clickCell(cellOf($grid, 5, 'ProductID'), { shift: true });
        expect(types()).toEqual(['rowselectionchanging (1 selected)', 'rowselectionchanged (6 selected)']);

        await clickCell(cellOf($grid, 5, 'ProductID'), { shift: true });
        expect(types()).toEqual([]);
        expect(shownSelection($grid)).toEqual(['row 0', 'row 1', 'row 2', 'row 3', 'row 4', 'row 5']);
    });
});
