// igGridSelection with the keyboard: the arrow keys move the active cell or row and select it, Shift
// with an arrow extends the selection and Ctrl with an arrow moves only the active cell. Left on the
// first cell of a row goes to the last cell of the row above, wrapping around from the first row to
// the last (bug 186735), and the grid scrolls the active cell into view (bugs 203405, 247302).
// Cancelled activation and selection events keep the active cell where it is (bug 253050).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, press } from '#harness';
import { errorsDuring, productGrid } from './grids.js';
import { cellOf, clickCell, reportedActive, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection'] });

function multipleGrid(mode, options = {}) {
    return productGrid({ selection: { mode, multipleSelection: true, persist: false }, ...options });
}

/** The scroll position of a grid's scroll container: `{ top, left }`. */
function scrollPosition($grid) {
    const container = $grid.igGrid('scrollContainer')[0];
    return { top: container.scrollTop, left: container.scrollLeft };
}

/**
 * How far a grid with a height can scroll: `top` in its scroll container, `left` with its horizontal
 * scrollbar (`#<id>_hscroller`), which the scroll container follows.
 */
function scrollRange($grid) {
    const container = $grid.igGrid('scrollContainer')[0];
    const scrollbar = document.getElementById(`${$grid.attr('id')}_hscroller`);
    return { top: container.scrollHeight - container.clientHeight, left: scrollbar.scrollWidth - scrollbar.clientWidth };
}

/**
 * `'in view'` when a cell lies in the visible area of the grid's scroll container, with a pixel of
 * tolerance, else where it is. The grid scrolls a cell on the right only as far as its own edge, so
 * up to the width of the vertical scrollbar of the cell may lie under the scrollbar; the cell must
 * start in front of it.
 */
function inView($grid, cell) {
    const container = $grid.igGrid('scrollContainer')[0];
    const box = container.getBoundingClientRect();
    const scrollbarLeft = box.left + container.clientWidth;
    const bottom = box.top + container.clientHeight;
    const rect = window.jQuery(cell)[0].getBoundingClientRect();
    const horizontal = rect.left >= box.left - 1 && rect.left < scrollbarLeft && rect.right <= box.right + 1;
    const vertical = rect.top >= box.top - 1 && rect.bottom <= bottom + 1;
    return horizontal && vertical ? 'in view' :
        `cell ${rect.left}-${rect.right} × ${rect.top}-${rect.bottom}, container ${box.left}-${box.right} (scrollbar from ${scrollbarLeft}) × ${box.top}-${bottom}`;
}

describe('igGridSelection keyboard navigation', () => {
    it('moves the selected and active cell with the arrow keys, and extends the selection to the next cell with Shift+arrow', async () => {
        const $grid = await multipleGrid('cell');

        await clickCell(cellOf($grid, 2, 'ReorderPoint'));
        await press('{ArrowUp}');

        expect(shownSelection($grid)).toEqual(['row 1 › ReorderPoint']);
        expect(shownActive($grid)).toEqual(['row 1 › ReorderPoint']);
        expect(document.activeElement).toBe(cellOf($grid, 1, 'ReorderPoint')[0]);

        await press('{ArrowRight}');

        expect(shownSelection($grid)).toEqual(['row 1 › ProductNumber']);
        expect(shownActive($grid)).toEqual(['row 1 › ProductNumber']);

        await press('{Shift>}{ArrowLeft}{/Shift}');

        expect(shownSelection($grid)).toEqual(['row 1 › ReorderPoint', 'row 1 › ProductNumber']);
        expect(shownActive($grid)).toEqual(['row 1 › ReorderPoint']);
        expect(reportedSelection($grid)).toEqual(['row 1 › ReorderPoint', 'row 1 › ProductNumber']);
        expect(reportedActive($grid)).toBe('row 1 › ReorderPoint');
    });

    it('moves only the active cell with Ctrl+arrow, keeping the selection', async () => {
        const $grid = await multipleGrid('cell');

        await clickCell(cellOf($grid, 1, 'ProductNumber'));
        await press('{Control>}{ArrowLeft}{/Control}');

        expect(shownSelection($grid)).toEqual(['row 1 › ProductNumber']);
        expect(shownActive($grid)).toEqual(['row 1 › ReorderPoint']);
        expect(reportedSelection($grid)).toEqual(['row 1 › ProductNumber']);
        expect(reportedActive($grid)).toBe('row 1 › ReorderPoint');
    });

    it('moves the selected and active row with the arrow keys, and extends the selection to the next row with Shift+arrow', async () => {
        const $grid = await multipleGrid('row');

        await clickCell(cellOf($grid, 2, 'ReorderPoint'));
        await press('{ArrowUp}');

        expect(shownSelection($grid)).toEqual(['row 1']);
        expect(shownActive($grid)).toEqual(['row 1']);
        expect(document.activeElement).toBe(rowParts($grid, 1)[0]);

        await press('{Shift>}{ArrowDown}{/Shift}');

        expect(shownSelection($grid)).toEqual(['row 1', 'row 2']);
        expect(shownActive($grid)).toEqual(['row 2']);
        expect(reportedSelection($grid)).toEqual(['row 1', 'row 2']);
        expect(reportedActive($grid)).toBe('row 2');
    });

    describe('wrapping around (bug 186735)', () => {
        /** A 300×200px grid of 60 products, where the cells of the last column and row are scrolled out of view. */
        function smallGrid() {
            return multipleGrid('cell', { width: '300px', height: '200px' });
        }

        it('goes from the first cell to the last cell of the last row with Left, scrolled into view, and back with Right', async () => {
            const $grid = await smallGrid();
            await clickCell(cellOf($grid, 0, 'ProductID'));

            await press('{ArrowLeft}');

            expect(shownSelection($grid)).toEqual(['row 59 › SafetyStockLevel']);
            expect(shownActive($grid)).toEqual(['row 59 › SafetyStockLevel']);
            const { top, left } = scrollRange($grid);
            expect(top).toBeGreaterThan(1000);
            expect(left).toBeGreaterThan(200);
            expect(scrollPosition($grid).top).toBeCloseTo(top, 0);
            expect(scrollPosition($grid).left).toBeCloseTo(left, 0);
            expect(inView($grid, cellOf($grid, 59, 'SafetyStockLevel'))).toBe('in view');

            await press('{ArrowRight}');

            expect(shownSelection($grid)).toEqual(['row 0 › ProductID']);
            expect(shownActive($grid)).toEqual(['row 0 › ProductID']);
            expect(scrollPosition($grid)).toEqual({ top: 0, left: 0 });
        });

        // IgniteUI/igniteui-jquery#180: the first Left or Right that wrapped around after a cell was selected through the API,
        // without a click, threw: the selection history a click starts was missing.
        it('goes from a first cell selected with selectCell to the last cell of the last row with Left', async () => {
            const $grid = await smallGrid();
            $grid.igGridSelection('selectCell', 0, 0);
            expect(document.activeElement).toBe(cellOf($grid, 0, 'ProductID')[0]);

            const errors = await errorsDuring(() => press('{ArrowLeft}'));

            expect(errors).toEqual([]);
            expect(shownSelection($grid)).toEqual(['row 59 › SafetyStockLevel']);
            expect(shownActive($grid)).toEqual(['row 59 › SafetyStockLevel']);
            expect(scrollPosition($grid).top).toBeCloseTo(scrollRange($grid).top, 0);
            expect(scrollPosition($grid).left).toBeCloseTo(scrollRange($grid).left, 0);
            expect(inView($grid, cellOf($grid, 59, 'SafetyStockLevel'))).toBe('in view');
        });

        // IgniteUI/igniteui-jquery#180, the other direction.
        it('goes from a last cell selected with selectCell to the first cell of the next row with Right', async () => {
            const $grid = await smallGrid();
            const last = $grid.igGrid('option', 'columns').length - 1;
            $grid.igGridSelection('selectCell', 3, last);

            const errors = await errorsDuring(() => press('{ArrowRight}'));

            expect(errors).toEqual([]);
            expect(shownSelection($grid)).toEqual(['row 4 › ProductID']);
            expect(shownActive($grid)).toEqual(['row 4 › ProductID']);
        });
    });

    // Bug 203405.
    it('moves the selection down from a cell selected with selectCellById and focused in a grid scrolled to it', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'PK',
            width: '400px',
            columns: [
                { key: 'PK', headerText: 'PK', dataType: 'number', width: 100 },
                { key: 'colA', headerText: 'colA', dataType: 'string', width: 300 },
                { key: 'colB', headerText: 'colB', dataType: 'string', width: 300 },
                { key: 'colC', headerText: 'colC', dataType: 'string', width: 300 },
            ],
            dataSource: [1, 2, 3, 4, 5].map((PK) => ({ PK, colA: 'text1', colB: 'text2', colC: 'text3' })),
            features: [{ name: 'Selection', mode: 'cell' }],
        });
        $grid.igGridSelection('selectCellById', 2, 'colC');
        $grid.igGridSelection('selectedCell').element.focus();
        expect(scrollPosition($grid).left).toBeGreaterThan(0);

        await press('{ArrowDown}');

        const cell = $grid.igGridSelection('selectedCell');
        expect({ id: cell.id, columnKey: cell.columnKey, index: cell.index, rowIndex: cell.rowIndex }).toEqual({ id: 3, columnKey: 'colC', index: 3, rowIndex: 2 });
        expect(cell.element[0]).toBe($grid.igGrid('cellById', 3, 'colC')[0]);
        expect(shownSelection($grid)).toEqual(['row 2 › colC']);
        expect(shownActive($grid)).toEqual(['row 2 › colC']);
        expect(inView($grid, cell.element)).toBe('in view');
    });

    // Bug 246830: an arrow key pressed in a cell of the selected row removed the selection.
    it('selects the next row with Down after the focus moved with Tab from the selected row to its first cell', async () => {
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
            features: [{ name: 'Selection', mode: 'row' }],
        });
        $grid.igGridSelection('selectRow', 0);
        expect(document.activeElement).toBe(rowParts($grid, 0)[0]);

        await press('{Tab}');
        expect(document.activeElement).toBe(cellOf($grid, 0, 'Key')[0]);

        await press('{ArrowDown}');

        expect($grid.igGridSelection('selectedRow').index).toBe(1);
        expect(shownSelection($grid)).toEqual(['row 1']);
        expect(shownActive($grid)).toEqual(['row 1']);
    });

    // Bug 247302: navigating right with the keyboard scrolled the selected cell out of view.
    it('keeps the active cell in view while Right moves it through columns beyond the visible ones', async () => {
        const keys = Array.from({ length: 29 }, (_, i) => `column${i + 1}`);
        const $grid = await createGrid({
            primaryKey: 'id',
            width: '720px',
            height: '150px',
            defaultColumnWidth: '100px',
            autoGenerateColumns: false,
            columns: [{ key: 'id', headerText: 'ID', dataType: 'number' }, ...keys.map((key, i) => ({ key, headerText: `Column ${i + 1}`, dataType: 'string' }))],
            dataSource: Array.from({ length: 10 }, (_, id) => Object.fromEntries([['id', id], ...keys.map((key) => [key, 'aaa'])])),
            features: [{ name: 'Selection', mode: 'cell', multipleSelection: false }],
        });
        await clickCell(cellOf($grid, 0, 'column6'));

        const seen = [];
        for (let i = 7; i <= 16; i++) {
            await press('{ArrowRight}');
            const active = $grid.igGridSelection('activeCell');
            seen.push(`${active.columnKey}: ${inView($grid, active.element)}`);
        }

        expect(seen).toEqual(Array.from({ length: 10 }, (_, i) => `column${i + 7}: in view`));
        expect(scrollPosition($grid).left).toBeGreaterThan(0);
    });

    // Bug 253050: after a cancelled activation the arrow keys moved from the wrong cell.
    it('keeps the active cell when the cell an arrow key leads to refuses activation and selection, and moves on from it', async () => {
        const refuseCol3 = (event, ui) => !(ui.cell && ui.cell.columnKey === 'Col3');
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'Col1',
            width: '600px',
            height: '300px',
            columns: [
                { headerText: 'Col 1', key: 'Col1', dataType: 'number', width: '30%' },
                { headerText: 'Col 2', key: 'Col2', dataType: 'string', width: '35%' },
                { headerText: 'Col 3', key: 'Col3', dataType: 'number', width: '35%' },
            ],
            dataSource: [[1, 30], [2, 80], [3, 40], [4, 50]].map(([Col1, Col3]) => ({ Col1, Col2: `data ${Col1}`, Col3 })),
            features: [{
                name: 'Selection',
                mode: 'cell',
                multipleSelection: false,
                activeCellChanging: refuseCol3,
                cellSelectionChanging: refuseCol3,
            }],
        });
        await clickCell(cellOf($grid, 2, 'Col1'));

        // Left goes to the last cell of the row above, which refuses.
        await press('{ArrowLeft}');

        expect(shownSelection($grid)).toEqual(['row 2 › Col1']);
        expect(shownActive($grid)).toEqual(['row 2 › Col1']);

        await press('{ArrowUp}');

        expect(shownSelection($grid)).toEqual(['row 1 › Col1']);
        expect(shownActive($grid)).toEqual(['row 1 › Col1']);
        expect(reportedSelection($grid)).toEqual(['row 1 › Col1']);
        expect(reportedActive($grid)).toBe('row 1 › Col1');
    });
});
