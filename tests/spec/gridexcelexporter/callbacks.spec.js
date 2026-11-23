// igGridExcelExporter: the callbacks of an export, their arguments, and cancelling with them.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns, productIds, products } from './data.js';
import { EXPORTER, columnValues, exportCancelled, exportGrid, sheetValues, tableSummary } from './excel.js';

await loadIgnite({ modules: ['igGridSummaries', EXPORTER] });

const CALLBACKS = [
    'exportStarting', 'headerCellExporting', 'headerCellExported', 'rowExporting', 'rowExported', 'cellExporting', 'cellExported',
    'summaryExporting', 'summaryExported', 'exportEnding', 'success',
];

const productsGrid = (options = {}) => createGrid({
    autoGenerateColumns: false, primaryKey: 'ProductID', height: '300px', columns: productColumns(), dataSource: products(), ...options,
});

/** Callbacks for every name in CALLBACKS that record `{ name, args }`, with a copy of the arguments. */
function recordCallbacks() {
    const calls = [];
    const callbacks = Object.fromEntries(CALLBACKS.map((name) => [name, (sender, args) => {
        calls.push({ name, args: args instanceof Blob ? args : { ...args } });
    }]));
    return { calls, callbacks };
}

describe('igGridExcelExporter callbacks', () => {
    it('are called before and after each part of the export, with what is exported', async () => {
        const $grid = await productsGrid({
            features: [{
                name: 'Summaries',
                columnSettings: [
                    { columnKey: 'ProductID', allowSummaries: false },
                    { columnKey: 'ProductDescription', allowSummaries: false },
                    { columnKey: 'UnitsInStock', summaryOperands: [{ rowDisplayLabel: 'Sum', type: 'sum' }] },
                ],
            }],
        });
        const { calls, callbacks } = recordCallbacks();

        const { blob } = await exportGrid($grid, { gridFeatureOptions: { summaries: 'applied' } }, callbacks);

        const of = (name) => calls.filter((call) => call.name === name).map((call) => call.args);
        const columns = productColumns();
        const ids = productIds();

        expect(calls[0].name).toBe('exportStarting');
        expect(of('exportStarting')).toHaveLength(1);
        expect(of('exportStarting')[0].grid[0]).toBe($grid[0]);

        const headers = columns.map((column, columnIndex) => ({ headerText: column.headerText, columnKey: column.key, columnIndex }));
        for (const name of ['headerCellExporting', 'headerCellExported']) {
            expect(of(name).map(({ headerText, columnKey, columnIndex }) => ({ headerText, columnKey, columnIndex }))).toEqual(headers);
        }

        for (const name of ['rowExporting', 'rowExported']) {
            expect(of(name).map((args) => args.rowId)).toEqual(ids);
            expect(of(name).map((args) => args.element[0])).toEqual(ids.map((id) => $grid.find(`tr[data-id="${id}"]`)[0]));
            expect(of(name).map((args) => args.xlRow.index())).toEqual(ids.map((_, index) => index + 1));
        }

        // The header cells go through cellExporting and cellExported too, without a row id.
        const cells = [
            ...headers.map(({ headerText, columnKey, columnIndex }) => ({ rowId: undefined, columnKey, columnIndex, cellValue: headerText })),
            ...products().flatMap((product) => columns.map((column, columnIndex) => (
                { rowId: product.ProductID, columnKey: column.key, columnIndex, cellValue: product[column.key] }))),
        ];
        for (const name of ['cellExporting', 'cellExported']) {
            expect(of(name).map(({ rowId, columnKey, columnIndex, cellValue }) => ({ rowId, columnKey, columnIndex, cellValue }))).toEqual(cells);
            expect(of(name).every((args) => args.grid[0] === $grid[0])).toBe(true);
        }

        for (const name of ['summaryExporting', 'summaryExported']) {
            expect(of(name).map(({ headerText, columnKey, columnIndex, summaryRowIndex, xlRowIndex, summary }) => (
                { headerText, columnKey, columnIndex, summaryRowIndex, xlRowIndex, type: summary.type }))).toEqual([
                { headerText: 'Units in Stock', columnKey: 'UnitsInStock', columnIndex: 1, summaryRowIndex: 0, xlRowIndex: ids.length + 1, type: 'sum' },
            ]);
        }

        expect(of('exportEnding')).toHaveLength(1);
        const [ending] = of('exportEnding');
        expect(ending.grid[0]).toBe($grid[0]);
        expect(ending.workbook.worksheets(0)).toBe(ending.worksheet);
        expect(ending.worksheet.rows(1).getCellValue(0)).toBe(ids[0]);

        expect(calls.at(-1).name).toBe('success');
        expect(of('success')).toEqual([blob]);

        const order = [...new Set(calls.map((call) => call.name))];
        expect(order).toEqual(['exportStarting', 'headerCellExporting', 'cellExporting', 'cellExported', 'headerCellExported', 'rowExporting',
            'rowExported', 'summaryExporting', 'summaryExported', 'exportEnding', 'success']);
    });

    it('do not build the workbook when exportStarting returns false', async () => {
        const $grid = await productsGrid();

        const result = await exportCancelled($grid, {}, { exportStarting: () => false });

        expect(result).toEqual({ ended: false, saved: false });
    });

    it('do not save the workbook when exportEnding returns false', async () => {
        const $grid = await productsGrid();
        let worksheet;

        const result = await exportCancelled($grid, {}, {
            exportEnding: (sender, args) => {
                worksheet = args.worksheet;
                return false;
            },
        });

        expect(result).toEqual({ ended: true, saved: false });
        expect(worksheet.rows(1).getCellValue(0)).toBe(productIds()[0]);
    });

    it('leave out the rows rowExporting returns false for, and the table ends at the last exported row', async () => {
        const $grid = await productsGrid();

        const { worksheet } = await exportGrid($grid, {}, { rowExporting: (sender, args) => args.rowId !== 2 && args.rowId !== 3 });

        expect(columnValues(worksheet, 0)).toEqual(productIds((product) => product.ProductID !== 2 && product.ProductID !== 3));
        expect(tableSummary(worksheet).range).toBe('A1:C9');
    });

    it('leave the cells cellExporting returns false for empty', async () => {
        const $grid = await productsGrid();

        const { worksheet } = await exportGrid($grid, {}, {
            cellExporting: (sender, args) => !(args.rowId > 5 && args.columnKey === 'UnitsInStock'),
        });

        expect(sheetValues(worksheet).slice(1)).toEqual(products().map((product) => (
            [product.ProductID, product.ProductID > 5 ? null : product.UnitsInStock, product.ProductDescription])));
    });

    // Bug 215955: changes to the arguments of the callbacks were not exported.
    it('export the values cellExporting and headerCellExporting set in their arguments', async () => {
        const $grid = await productsGrid();

        const { worksheet } = await exportGrid($grid, {}, {
            cellExporting: (sender, args) => {
                if (args.rowId > 0) {
                    args.cellValue = 'new custom value';
                }
            },
            // The columns of an Excel table need names of their own, so the new header texts differ.
            headerCellExporting: (sender, args) => {
                args.headerText = args.headerText.toUpperCase();
            },
        });

        expect(sheetValues(worksheet)).toEqual([
            productColumns().map((column) => column.headerText.toUpperCase()),
            ...products().map(() => Array(3).fill('new custom value')),
        ]);
    });
});
