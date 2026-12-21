// igGridExcelExporter: an igGrid with features, which the export follows by default
// (gridFeatureOptions): summaries, sorting, hiding, column fixing, and columnsToSkip.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { manyRecords, productIds, products } from './data.js';
import {
    EXPORTER, SUBTOTAL, columnLetter, columnValues, columnWidth, exportGrid, formulaOf, frozenPanes, isColumnHidden,
    numberFormat, rowValues, sheetValues, sortConditionsOf,
} from './excel.js';

const $ = await loadIgnite({
    modules: ['igGridRowSelectors', 'igGridSelection', 'igGridMultiColumnHeaders', 'igGridSummaries', 'igGridPaging', 'igGridHiding',
        'igGridFiltering', 'igGridSorting', 'igGridColumnFixing', 'igGridColumnMoving', EXPORTER],
});

const columnsOf = ($grid) => $grid.igGrid('option', 'columns');
const headersOf = ($grid) => columnsOf($grid).map((column) => column.headerText);

/**
 * The SUBTOTAL formulas and number formats the export should have below `recordCount` records, one
 * row per summary of a column, from the summaries the grid shows: `{ "row,column": [formula, format] }`.
 */
function expectedSummaries($grid, recordCount) {
    const labels = {
        avg: 'Avg', count: 'Count', max: 'Max', min: 'Min', sum: 'Sum',
    };
    const expected = {};
    columnsOf($grid).forEach((column, index) => {
        const letter = columnLetter(index);
        ($grid.data('igGridSummaries').summariesFor(column.key) ?? []).forEach((summary, row) => {
            const type = summary.type.toLowerCase();
            const label = $.ig.GridSummaries.locale[`defaultSummaryRowDisplayLabel${labels[type]}`];
            expected[`${recordCount + 1 + row},${index}`] = [`=SUBTOTAL(${SUBTOTAL[type]},${letter}2:${letter}${recordCount + 1})`, `"${label} = "0.00`];
        });
    });
    return expected;
}

/** The formulas and number formats of the cells `expected` names. */
function summariesIn(worksheet, expected) {
    return Object.fromEntries(Object.keys(expected).map((cell) => {
        const [row, column] = cell.split(',').map(Number);
        return [cell, [formulaOf(worksheet, row, column), numberFormat(worksheet, row, column)]];
    }));
}

describe('igGridExcelExporter: an igGrid with features', () => {
    it('exports the data columns of every page, and a row of summaries, of a grid with row selectors, multi-column headers and paging', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true, dataSource: products(), height: '600px', width: '790px',
            features: [
                { name: 'RowSelectors' },
                { name: 'Selection' },
                { name: 'MultiColumnHeaders' },
                {
                    name: 'Summaries', type: 'local',
                    columnSettings: [
                        { columnKey: 'ProductID', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: 'Min', type: 'min' }] },
                        { columnKey: 'UnitsInStock', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: 'Sum', type: 'sum' }] },
                        { columnKey: 'UnitPrice', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: 'Avg', type: 'avg' }] },
                        { columnKey: 'DateAdded', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: 'Max', type: 'max' }] },
                    ],
                },
                { name: 'Paging', pageSize: 5, type: 'local' },
            ],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { summaries: 'applied' } });

        const keys = columnsOf($grid).map((column) => column.key);
        expect(rowValues(worksheet, 0, keys.length + 1)).toEqual([...headersOf($grid), null]);
        expect(columnValues(worksheet, keys.indexOf('ProductID')).slice(0, 10)).toEqual(productIds());
        expect(columnValues(worksheet, keys.indexOf('ProductDescription')).slice(0, 10)).toEqual(products().map((product) => product.ProductDescription));
        const expected = expectedSummaries($grid, products().length);
        expect(Object.keys(expected)).toEqual(expect.arrayContaining(['11,0', '11,1', '11,3', '11,4']));
        expect(summariesIn(worksheet, expected)).toEqual(expected);
        expect(sortConditionsOf(worksheet)).toEqual([]);
    });

    it('leaves out the columns in columnsToSkip and exports the hidden ones hidden, with every record of a large data source', async () => {
        const skipped = ['SafetyStockLevel', 'ReorderPoint', 'StandardCost', 'ListPrice', 'Size'];
        const hidden = ['SizeUnitMeasureCode', 'WeightUnitMeasureCode', 'Weight', 'ProductLine'];
        const $grid = await createGrid({
            autoGenerateColumns: true, dataSource: manyRecords(), height: '300px', width: '100%',
            features: [{ name: 'Hiding', columnSettings: hidden.map((columnKey) => ({ columnKey, hidden: true })) }],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'applied' }, columnsToSkip: skipped });

        const keys = Object.keys(manyRecords(1)[0]).filter((key) => !skipped.includes(key));
        expect(sheetValues(worksheet)).toEqual([keys, ...manyRecords().map((record) => keys.map((key) => record[key]))]);
        expect(keys.map((key, index) => isColumnHidden(worksheet, index))).toEqual(keys.map((key) => hidden.includes(key)));
    });

    it('exports every record, the summaries, the hidden column hidden and the fixed column frozen of a grid with Sorting, Filtering, Paging, Summaries, Hiding, ColumnFixing and ColumnMoving', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, dataSource: products(), width: '900px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '110px', dataType: 'number' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '90px', dataType: 'number', format: '0.00' },
                { headerText: 'Product Description', key: 'ProductDescription', width: '160px', dataType: 'string' },
                { headerText: 'Unit Price', key: 'UnitPrice', width: '110px', dataType: 'number', format: 'currency' },
                { headerText: 'Date Added', key: 'DateAdded', width: '110px', dataType: 'date' },
                { headerText: 'Object Column', key: 'ObjectCol', dataType: 'object', width: '110px', formatter: (value) => value.Name },
                { headerText: 'Warranty', key: 'Warranty', dataType: 'boolean', width: '110px' },
            ],
            features: [
                { name: 'ColumnMoving' },
                { name: 'Filtering' },
                { name: 'Hiding', columnSettings: [{ columnKey: 'ProductID', hidden: true }] },
                { name: 'Paging', type: 'local', pageSize: 5 },
                { name: 'Sorting', type: 'local' },
                {
                    name: 'Summaries', type: 'local',
                    columnSettings: [
                        { columnKey: 'ProductID', allowSummaries: false },
                        { columnKey: 'UnitsInStock', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: 'Sum', type: 'sum' }] },
                        { columnKey: 'UnitPrice', allowSummaries: false },
                        { columnKey: 'DateAdded', allowSummaries: false },
                        { columnKey: 'ObjectCol', allowSummaries: false },
                    ],
                },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'UnitPrice', isFixed: true }] },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        const keys = columnsOf($grid).map((column) => column.key);
        expect(keys[0]).toBe('UnitPrice');
        expect(rowValues(worksheet, 0, keys.length)).toEqual(headersOf($grid));
        for (const key of ['ProductID', 'UnitPrice', 'ProductDescription', 'Warranty']) {
            expect(columnValues(worksheet, keys.indexOf(key)).slice(0, 10)).toEqual(products().map((product) => product[key]));
        }
        const expected = expectedSummaries($grid, products().length);
        expect(expected).toHaveProperty(`11,${keys.indexOf('UnitsInStock')}`);
        expect(summariesIn(worksheet, expected)).toEqual(expected);
        expect(keys.map((key, index) => isColumnHidden(worksheet, index))).toEqual(keys.map((key) => key === 'ProductID'));
        expect(frozenPanes(worksheet)).toEqual({ rows: 1, columns: 1 });
    });

    it('exports the records in the order the grid sorts them, and adds its sort conditions to the Excel table', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true, dataSource: products(),
            features: [{ name: 'Sorting', type: 'local', mode: 'multi' }],
        });
        $grid.igGridSorting('sortColumn', 'UnitsInStock', 'descending');
        $grid.igGridSorting('sortColumn', 'UnitPrice', 'ascending');

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { sorting: 'applied' } });

        const keys = columnsOf($grid).map((column) => column.key);
        const sorted = products().sort((a, b) => b.UnitsInStock - a.UnitsInStock || a.UnitPrice - b.UnitPrice);
        for (const key of ['ProductID', 'ProductDescription', 'Warranty']) {
            expect(columnValues(worksheet, keys.indexOf(key))).toEqual(sorted.map((product) => product[key]));
        }
        expect(sortConditionsOf(worksheet)).toEqual([
            { column: keys.indexOf('UnitsInStock'), direction: 'descending' },
            { column: keys.indexOf('UnitPrice'), direction: 'ascending' },
        ]);
    });

    describe('columns hidden in the grid', () => {
        const hiddenColumnsGrid = () => createGrid({
            autoGenerateColumns: false, dataSource: products(),
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '110px', dataType: 'number', hidden: true },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '90px', dataType: 'number' },
                { headerText: 'Product Description', key: 'ProductDescription', width: '160px', dataType: 'string' },
                { headerText: 'Unit Price', key: 'UnitPrice', width: '110px', dataType: 'number', format: 'currency' },
                { headerText: 'Date Added', key: 'DateAdded', width: '110px', dataType: 'date' },
                { headerText: 'Warranty', key: 'Warranty', dataType: 'boolean', width: '110px', hidden: true },
            ],
            features: [
                { name: 'Sorting', type: 'local', columnSettings: [{ columnKey: 'ProductID', currentSortDirection: 'desc' }] },
                { name: 'Hiding' },
            ],
        });
        const ALL = ['Product ID', 'Units in Stock', 'Product Description', 'Unit Price', 'Date Added', 'Warranty'];
        const descending = products().reverse();

        it('exports them as visible columns with hiding: none', async () => {
            const $grid = await hiddenColumnsGrid();

            const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'none' } });

            expect(rowValues(worksheet, 0)).toEqual(ALL);
            expect(ALL.map((_, index) => isColumnHidden(worksheet, index))).toEqual(Array(6).fill(false));
            expect(columnValues(worksheet, 0)).toEqual(descending.map((product) => product.ProductID));
        });

        it('exports them as hidden columns with hiding: applied', async () => {
            const $grid = await hiddenColumnsGrid();

            const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'applied' } });

            expect(rowValues(worksheet, 0)).toEqual(ALL);
            expect(ALL.map((_, index) => isColumnHidden(worksheet, index))).toEqual([true, false, false, false, false, true]);
            expect(columnValues(worksheet, 0)).toEqual(descending.map((product) => product.ProductID));
        });

        it('leaves them out with hiding: visibleColumnsOnly', async () => {
            const $grid = await hiddenColumnsGrid();

            const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'visibleColumnsOnly' } });

            expect(sheetValues(worksheet, 5).map((values) => values[4])).toEqual(Array(11).fill(null));
            expect(rowValues(worksheet, 0)).toEqual(ALL.slice(1, 5));
            expect([0, 1, 2, 3].map((index) => isColumnHidden(worksheet, index))).toEqual([false, false, false, false]);
            expect(columnValues(worksheet, 1)).toEqual(descending.map((product) => product.ProductDescription));
        });
    });

    // IgniteUI/igniteui-jquery#235: every export wrote the gridFeatureOptions of its grid's features ("applied") into the
    // defaults that later exports start from.
    it('starts every export from the default gridFeatureOptions, whatever grids were exported before', async () => {
        const columns = () => [
            { headerText: 'Product ID', key: 'ProductID', width: '110px', dataType: 'number' },
            { headerText: 'Product Description', key: 'ProductDescription', width: '160px', dataType: 'string', hidden: true },
        ];
        // Without igGridHiding, hiding is "none" by default and the hidden column is exported visible.
        const $plain = await createGrid({ autoGenerateColumns: false, dataSource: products(), columns: columns() });
        const $withHiding = await createGrid({
            autoGenerateColumns: false, dataSource: products(), columns: columns(), features: [{ name: 'Hiding' }],
        });

        const before = await exportGrid($plain);
        const withHiding = await exportGrid($withHiding);
        const after = await exportGrid($plain);

        expect(isColumnHidden(before.worksheet, 1), 'first export').toBe(false);
        expect(isColumnHidden(withHiding.worksheet, 1), 'export of the grid with igGridHiding').toBe(true);
        expect(isColumnHidden(after.worksheet, 1), 'the same export after it').toBe(false);
        expect($.ig.GridExcelExporter.prototype.settings.gridFeatureOptions.hiding, 'default').toBe('none');
    });

    it('freezes the fixed column, which comes first at its width, and exports a column hidden through igGridHiding hidden', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true, dataSource: products(), defaultColumnWidth: '150px', width: '790px',
            features: [
                { name: 'Hiding', columnSettings: [{ columnKey: 'ProductID', allowHiding: true }, { columnKey: 'UnitPrice', hidden: true }] },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        const keys = columnsOf($grid).map((column) => column.key);
        expect(keys[0]).toBe('ProductID');
        expect(rowValues(worksheet, 0, keys.length)).toEqual(headersOf($grid));
        expect(columnValues(worksheet, 0)).toEqual(productIds());
        expect(frozenPanes(worksheet)).toEqual({ rows: 1, columns: 1 });
        expect(columnWidth(worksheet, 0)).toBe(150);
        expect(keys.map((key, index) => isColumnHidden(worksheet, index))).toEqual(keys.map((key) => key === 'UnitPrice'));
    });

    // Bug 200731: summaries were not exported when their type was written in upper case.
    it('exports a summary whose type is written in upper case', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, dataSource: products(), primaryKey: 'ProductID',
            columns: [
                { key: 'ProductID', headerText: 'ProductID', dataType: 'number', width: '250px' },
                { key: 'UnitsInStock', headerText: 'UnitsInStock', dataType: 'number', width: '200px' },
                { key: 'ProductDescription', headerText: 'ProductDescription', dataType: 'string', width: '150px' },
            ],
            features: [{
                name: 'Summaries',
                columnSettings: [
                    { columnKey: 'ProductID', allowSummaries: false },
                    { columnKey: 'ProductDescription', allowSummaries: false },
                    { columnKey: 'UnitsInStock', allowSummaries: true, summaryOperands: [{ rowDisplayLabel: '', type: 'SUM', active: true }] },
                ],
            }],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { summaries: 'applied' } });

        expect(formulaOf(worksheet, 11, 1)).toBe('=SUBTOTAL(109,B2:B11)');
        expect([formulaOf(worksheet, 11, 0), formulaOf(worksheet, 11, 2)]).toEqual([null, null]);
    });
});
