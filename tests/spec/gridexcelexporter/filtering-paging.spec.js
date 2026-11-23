// igGridExcelExporter: which records it exports from a filtered or paged igGrid
// (gridFeatureOptions.filtering and gridFeatureOptions.paging).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productIds, products } from './data.js';
import { EXPORTER, columnValues, exportGrid, filterOf, sheetValues, tableSummary } from './excel.js';

await loadIgnite({ modules: ['igGridFiltering', 'igGridPaging', EXPORTER] });

const columns = () => [
    { headerText: 'Product ID', key: 'ProductID', width: '110px', dataType: 'number' },
    { headerText: 'Units in Stock', key: 'UnitsInStock', width: '90px', dataType: 'number', format: '0.00' },
    { headerText: 'Product Description', key: 'ProductDescription', width: '160px', dataType: 'string' },
    { headerText: 'Warranty', key: 'Warranty', width: '110px', dataType: 'boolean' },
];
const HEADERS = columns().map((column) => column.headerText);
const PAGE_SIZE = 3;

/** A grid of the 10 products with local filtering by default expressions and pages of 3 records. */
function filteredGrid(columnSettings) {
    return createGrid({
        autoGenerateColumns: false, primaryKey: 'ProductID', width: '790px', columns: columns(), dataSource: products(),
        features: [
            { name: 'Filtering', type: 'local', mode: 'simple', columnSettings },
            { name: 'Paging', pageSize: PAGE_SIZE },
        ],
    });
}

const noRecord = () => filteredGrid([{ columnKey: 'ProductID', defaultExpressions: [{ expr: '0', cond: 'equals' }] }]);
const fewInStock = () => filteredGrid([{ columnKey: 'UnitsInStock', defaultExpressions: [{ expr: 34, cond: 'lessThan' }] }]);
const FEW_IN_STOCK = productIds((product) => product.UnitsInStock < 34);

describe('igGridExcelExporter: a filtered and paged igGrid', () => {
    // An Excel table needs a data row below its header, so the table is two rows high.
    it.each([
        ['applied', 'currentPage'],
        ['filteredRowsOnly', 'currentPage'],
        ['none', 'currentPage'],
        ['filteredRowsOnly', 'allRows'],
    ])('exports only the header row when the filter leaves no record (filtering: %s, paging: %s)', async (filtering, paging) => {
        const $grid = await noRecord();

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering, paging } });

        expect(sheetValues(worksheet)).toEqual([HEADERS]);
        expect(tableSummary(worksheet).range).toBe('A1:D2');
    });

    it.each(['applied', 'filteredRowsOnly', 'none'])('exports the current page of the filtered records with paging: currentPage (filtering: %s)', async (filtering) => {
        const $grid = await fewInStock();

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering, paging: 'currentPage' } });

        expect(columnValues(worksheet, 0)).toEqual(FEW_IN_STOCK.slice(0, PAGE_SIZE));
        expect(tableSummary(worksheet).range).toBe(`A1:D${PAGE_SIZE + 1}`);
    });

    // Bug 193293: with filteredRowsOnly the table did not end at the last exported record.
    it('exports the filtered records of every page into a table of their size with filtering: filteredRowsOnly', async () => {
        const $grid = await fewInStock();

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering: 'filteredRowsOnly', paging: 'allRows' } });

        expect(columnValues(worksheet, 0)).toEqual(FEW_IN_STOCK);
        expect(tableSummary(worksheet).range).toBe(`A1:D${FEW_IN_STOCK.length + 1}`);
        expect([0, 1, 2, 3].map((column) => filterOf(worksheet, column))).toEqual([null, null, null, null]);
    });

    it.each([
        ['no record', noRecord, 0, { operator: 'equals', value: 0 }],
        ['records with fewer than 34 in stock', fewInStock, 1, { operator: 'lessThan', value: 34 }],
    ])('exports every record and filters the Excel table the way the grid is with filtering: applied (filter for %s)', async (_, create, column, filter) => {
        const $grid = await create();

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering: 'applied', paging: 'allRows' } });

        expect(columnValues(worksheet, 0)).toEqual(productIds());
        expect(filterOf(worksheet, column)).toEqual(filter);
        expect(tableSummary(worksheet).range).toBe('A1:D11');
    });

    it.each([
        ['no record', noRecord],
        ['records with fewer than 34 in stock', fewInStock],
    ])('exports every record without a filter with filtering: none (filter for %s)', async (_, create) => {
        const $grid = await create();

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering: 'none', paging: 'allRows' } });

        expect(columnValues(worksheet, 0)).toEqual(productIds());
        expect([0, 1, 2, 3].map((column) => filterOf(worksheet, column))).toEqual([null, null, null, null]);
    });

    it('exports the records that pass a filter on a boolean column, with their booleans, with filtering: filteredRowsOnly', async () => {
        const $grid = await filteredGrid([
            { columnKey: 'Warranty', defaultExpressions: [{ cond: 'true' }] },
            { columnKey: 'ProductID', defaultExpressions: [{ expr: '7', cond: 'lessThan' }] },
        ]);

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { filtering: 'filteredRowsOnly', paging: 'allRows' } });

        const expected = products().filter((product) => product.Warranty && product.ProductID < 7);
        expect(sheetValues(worksheet).slice(1)).toEqual(
            expected.map((product) => [product.ProductID, product.UnitsInStock, product.ProductDescription, product.Warranty]),
        );
    });

    it.each([0, 1, 2, 3])('exports the records of the page the grid shows with paging: currentPage (page index %i)', async (pageIndex) => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', width: '790px', columns: columns(), dataSource: products(),
            features: [{ name: 'Paging', pageSize: PAGE_SIZE }],
        });
        $grid.igGridPaging('pageIndex', pageIndex);

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { paging: 'currentPage' } });

        expect(columnValues(worksheet, 0)).toEqual(productIds().slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE));
    });
});
