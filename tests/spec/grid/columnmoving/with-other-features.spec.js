// igGridColumnMoving together with features that keep per-column state or markup: hidden columns
// (igGridHiding), column widths (igGridResizing), and the filter row and summaries (igGridFiltering,
// igGridSummaries) when the grid renders the move.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import {
    columnKeys, expectOrder, headerKeys, hiddenColumnIndicators, keysOf, moveColumn, productsGrid,
} from './moving.js';

await loadIgnite({
    modules: [
        'igGridColumnMoving', 'igGridHiding', 'igGridResizing', 'igGridFiltering', 'igGridSorting', 'igGridColumnFixing',
        'igGridSummaries',
    ],
});

describe('igGridColumnMoving with igGridHiding', () => {
    /** Calls igGrid's `hideColumn` or `showColumn` and resolves once it is done (after a timeout). */
    function toggleColumn($grid, method, key) {
        return new Promise((resolve) => {
            $grid.igGrid(method, key, resolve);
        });
    }

    it('keeps a hidden column in front of the column it was next to when a column is moved past it', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Resizing' }, { name: 'Hiding' }] });
        await toggleColumn($grid, 'hideColumn', 'ReorderPoint');
        expect(headerKeys($grid)).toEqual(['ProductID', 'Name', 'ProductNumber', 'Color', 'SafetyStockLevel']);
        expect(hiddenColumnIndicators($grid, 'ProductNumber')).toEqual(['left']);

        await moveColumn($grid, 'Name', 'ProductNumber', true, true);

        await expectOrder($grid, ['ProductID', 'ProductNumber', 'Name', 'Color', 'SafetyStockLevel']);
        expect(hiddenColumnIndicators($grid, 'ProductNumber')).toEqual(['left']);

        await toggleColumn($grid, 'showColumn', 'ReorderPoint');

        await expectOrder($grid, ['ProductID', 'ReorderPoint', 'ProductNumber', 'Name', 'Color', 'SafetyStockLevel']);
    });

    // Bug 228760: moving through the API threw when the moved or the target column was hidden.
    it('moves a column after a hidden column, and a hidden column after a visible one', async () => {
        const $grid = await createGrid({
            primaryKey: '_rowId',
            autoGenerateColumns: false,
            width: '800px',
            autoCommit: true,
            dataSource: [0, 1, 2].map((id) => ({
                _rowId: id, txt1: 'txt1', date1: '2016-11-07T15:00:00.000Z', spinner1: id + 1, selectbox1: 'selectbox',
            })),
            columns: [
                { headerText: '', key: '_rowId', dataType: 'number', hidden: true, width: '100px' },
                { key: 'txt1', headerText: 'textinput', dataType: 'string', width: '200px' },
                { key: 'date1', headerText: 'datepicker', dataType: 'date', width: '200px' },
                { key: 'spinner1', headerText: 'spinner', dataType: 'number', width: '200px' },
                { key: 'selectbox1', headerText: 'select', dataType: 'string', width: '200px' },
            ],
            features: [
                { name: 'ColumnMoving' },
                { name: 'Hiding' },
                { name: 'Filtering' },
                { name: 'Sorting' },
                { name: 'ColumnFixing' },
                { name: 'Resizing' },
            ],
        });
        await toggleColumn($grid, 'hideColumn', 'selectbox1');

        await moveColumn($grid, 'spinner1', 'selectbox1', true, true);

        expect(columnKeys($grid)).toEqual(['_rowId', 'txt1', 'date1', 'selectbox1', 'spinner1']);
        await expectOrder($grid, ['txt1', 'date1', 'spinner1']);
        expect(hiddenColumnIndicators($grid, 'txt1')).toEqual(['left']);
        expect(hiddenColumnIndicators($grid, 'spinner1')).toEqual(['left']);

        await moveColumn($grid, 'selectbox1', 'spinner1', true, true);

        expect(columnKeys($grid)).toEqual(['_rowId', 'txt1', 'date1', 'spinner1', 'selectbox1']);
        await expectOrder($grid, ['txt1', 'date1', 'spinner1']);
        expect(hiddenColumnIndicators($grid, 'txt1')).toEqual(['left']);
        expect(hiddenColumnIndicators($grid, 'spinner1')).toEqual(['right']);
    });
});

describe('igGridColumnMoving with igGridResizing', () => {
    it('resizes the moved column at its new place', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Resizing' }, { name: 'Hiding' }] });
        await moveColumn($grid, 'ProductID', 'Name', true, true);
        await expectOrder($grid, ['Name', 'ProductID', 'ReorderPoint', 'ProductNumber', 'Color', 'SafetyStockLevel']);

        $grid.igGridResizing('resize', 'ProductID', 50);

        const widths = ($table) => $table.children('colgroup').children('col').map((_, col) => col.style.width).get().slice(0, 3);
        expect(widths($grid.igGrid('headersTable'))).toEqual(['100px', '50px', '100px']);
        expect(widths($grid)).toEqual(['100px', '50px', '100px']);
    });
});

describe('igGridColumnMoving with igGridFiltering and igGridSummaries', () => {
    // Bug 228562: when the grid rendered the move instead of moving the cells, the filter cells and the
    // summary cells stayed where they were.
    it('moves the filter cells and the summary cells when the grid renders the move', async () => {
        const $grid = await createGrid({
            width: '1000px',
            height: '500px',
            primaryKey: 'ProductID',
            dataSource: products(),
            columns: [
                ...productColumns(['ProductID'], { width: '200px' }),
                ...productColumns(['Name'], { width: '400px' }),
                ...productColumns(['ProductNumber'], { width: '200px' }),
            ],
            features: [
                { name: 'Filtering' },
                { name: 'Summaries' },
                { name: 'ColumnMoving', mode: 'deferred', moveType: 'render' },
            ],
        });

        await moveColumn($grid, 'ProductID', 'Name', true, false);

        const expected = ['Name', 'ProductID', 'ProductNumber'];
        await expectOrder($grid, expected);
        const $filterRow = $grid.igGrid('headersTable').children('thead').children('tr').eq(1);
        expect(keysOf($filterRow.children('td'), $grid)).toEqual(expected);
        const $footerRows = $grid.igGrid('footersTable').children('tfoot').children('tr');
        expect($footerRows.length).toBeGreaterThan(0);
        $footerRows.each((_, row) => {
            expect(keysOf(window.jQuery(row).children('td'), $grid)).toEqual(expected);
        });
    });
});
