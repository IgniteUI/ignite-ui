// igGrid API for what igGridSelection selected and activated: activeCell, activeRow, selectedCell(s)
// and selectedRow(s).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, rowTexts } from '#harness';
import { products } from '../../../data/northwind.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridRowSelectors', 'igGridColumnFixing', 'igGridHiding', 'igGridColumnMoving', 'igGridResizing'] });

/** The five product columns; a fresh copy each time, since the grid writes to its columns. */
const columns = () => [
    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
    { headerText: 'Product Name', key: 'ProductName', dataType: 'string' },
    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
    { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string' },
];

function productGrid(features, options) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        columns: columns(),
        dataSource: products(),
        primaryKey: 'ID',
        height: '400px',
        features,
        ...options,
    });
}

describe('igGrid selection API', () => {
    // Known bug JQ4-PUSH-RESIZING, #103 (Tests/README.md): on jQuery 4, igGridResizing throws
    // "ths.push is not a function" while it creates this grid (Resizing with a fixed column).
    it('activeCell describes the cell selected last, also next to row selectors', async () => {
        const $grid = await productGrid([
            { name: 'Selection', activation: true, mode: 'cell' },
            { name: 'Resizing', deferredResizing: false, allowDoubleClickToResize: true },
            { name: 'RowSelectors' },
            { name: 'ColumnFixing' },
        ], { width: '700px' });

        $grid.igGridSelection('selectCell', 1, 4);
        const activeCell = $grid.igGrid('activeCell');

        expect(activeCell).toMatchObject({ rowIndex: 1, index: 4, columnKey: 'QuantityPerUnit' });
        expect(activeCell.row[0]).toBe($grid.igGrid('rowAt', 1));
        expect(activeCell.element[0]).toBe($grid.igGrid('cellById', 2, 'QuantityPerUnit')[0]);
    });

    it('activeCell describes the cell selected last in a grid with Hiding and an unbound column', async () => {
        const $grid = await productGrid([
            { name: 'Selection', activation: true, mode: 'cell' },
            { name: 'Hiding' },
        ], {
            columns: [...columns(), { headerText: 'Date', key: 'Date', dataType: 'date', unbound: true, format: 'date' }],
            showFooter: true,
        });

        $grid.igGridSelection('selectCell', 1, 3);
        const activeCell = $grid.igGrid('activeCell');

        expect(activeCell).toMatchObject({ rowIndex: 1, index: 3, columnKey: 'Discontinued' });
        expect(activeCell.row[0]).toBe($grid.igGrid('rowAt', 1));
        expect(activeCell.element[0]).toBe($grid.igGrid('cellById', 2, 'Discontinued')[0]);
    });

    it('activeRow describes the row selected last', async () => {
        const $grid = await productGrid([{ name: 'Selection', activation: true, mode: 'row', multipleSelection: true }]);

        $grid.igGridSelection('selectRow', 0);
        const activeRow = $grid.igGrid('activeRow');

        expect(activeRow).toMatchObject({ index: 0, id: 1 });
        expect(activeRow.element[0]).toBe($grid.igGrid('rowAt', 0));
    });

    it('selectedCells lists the selected cells, and selectedCell is null with multiple selection', async () => {
        const $grid = await productGrid([
            { name: 'ColumnMoving' },
            { name: 'Selection', activation: true, mode: 'cell', multipleSelection: true },
        ]);

        $grid.igGridSelection('selectCell', 2, 3);
        const cells = $grid.igGrid('selectedCells');

        expect(cells).toHaveLength(1);
        expect(cells[0]).toMatchObject({ columnKey: 'Discontinued', index: 3, rowIndex: 2 });
        expect(cells[0].element[0]).toBe($grid.igGrid('cellById', 3, 'Discontinued')[0]);
        expect(cells[0].element.text()).toBe('false');
        expect($grid.igGrid('selectedCell')).toBeNull();
    });

    it('selectedCell describes the selected cell with single selection', async () => {
        const $grid = await productGrid([{ name: 'Selection', mode: 'cell' }]);

        $grid.igGridSelection('selectCell', 2, 3);

        expect($grid.igGrid('selectedCell')).toMatchObject({ columnKey: 'Discontinued', index: 3, rowIndex: 2 });
    });

    it('selectedRows lists the selected rows, and selectedRow is null with multiple selection', async () => {
        const $grid = await productGrid([{ name: 'Selection', activation: true, mode: 'row', multipleSelection: true }]);

        $grid.igGridSelection('selectRow', 0);
        const rows = $grid.igGrid('selectedRows');

        expect(rows).toHaveLength(1);
        expect(rows[0]).toMatchObject({ id: 1, index: 0 });
        expect(rowTexts(rows[0].element)).toEqual(['1', 'Chai', '18', 'false', '10 boxes x 20 bags']);
        expect($grid.igGrid('selectedRow')).toBeNull();
    });

    it('selectedRow describes the selected row with single selection', async () => {
        const $grid = await productGrid([{ name: 'Selection', mode: 'row' }]);

        $grid.igGridSelection('selectRow', 1);

        expect($grid.igGrid('selectedRow')).toMatchObject({ id: 2, index: 1 });
    });
});
