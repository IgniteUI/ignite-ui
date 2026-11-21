// igGridExcelExporter: exporting the records and columns of an igGrid.
import { describe, expect, it } from 'vitest';
import { createGrid, fakeRemote, http, HttpResponse, loadIgnite, mount } from '#harness';
import { KUBUN, kubunRecords, productColumns, products, recordsResponse } from './data.js';
import {
    EXPORTER, columnValues, columnWidth, excelDate, exportGrid, fillColor, fontColor, frozenPanes, isBold, numberFormat,
    rgb, sheetValues, tableSummary,
} from './excel.js';

await loadIgnite({ modules: ['igGridUpdating', EXPORTER] });

const headerTexts = (columns) => columns.map((column) => column.headerText);

describe('igGridExcelExporter: an igGrid', () => {
    it('exports the headers and every record into a table on Sheet1 of document.xlsx, under a frozen bold header row', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', height: '300px', columns: productColumns(), dataSource: products(),
        });

        const { fileName, worksheet } = await exportGrid($grid);

        expect(fileName).toBe('document.xlsx');
        expect(worksheet.name()).toBe('Sheet1');
        expect(sheetValues(worksheet)).toEqual([
            headerTexts(productColumns()),
            ...products().map((product) => [product.ProductID, product.UnitsInStock, product.ProductDescription]),
        ]);
        expect(tableSummary(worksheet)).toEqual({ name: 'Table1', style: 'TableStyleMedium1', range: 'A1:C11' });
        expect(frozenPanes(worksheet)).toEqual({ rows: 1, columns: 0 });
        expect([0, 1, 2].map((column) => isBold(worksheet, 0, column))).toEqual([true, true, true]);
    });

    it('names the file after the fileName setting', async () => {
        const $grid = await createGrid({ autoGenerateColumns: false, columns: productColumns(), dataSource: products() });

        const { fileName } = await exportGrid($grid, { fileName: 'grid1' });

        expect(fileName).toBe('grid1.xlsx');
    });

    it('exports numbers and booleans as Excel numbers and booleans, not as the text the grid formats them to', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', dataSource: products(),
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', format: '0.00' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: 'currency' },
                { headerText: 'Warranty', key: 'Warranty', dataType: 'boolean' },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet).slice(1)).toEqual(
            products().map((product) => [product.ProductID, product.UnitsInStock, product.UnitPrice, product.Warranty]),
        );
    });

    it('exports dates as Excel dates, with their time of day', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', dataSource: products(),
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        const dates = columnValues(worksheet, 1);
        expect(dates.map((serial) => excelDate(serial).getTime())).toEqual(products().map((product) => product.DateAdded.getTime()));
        expect(numberFormat(worksheet, 1, 1)).toMatch(/^m\/d\/yyyy/);
    });

    it('exports the values the formulas of unbound columns calculate', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', dataSource: products(),
            columns: [
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
                { headerText: 'Total Value', key: 'TotalValue', dataType: 'number', unbound: true, format: 'currency', formula: (record) => record.UnitsInStock * record.UnitPrice },
                { headerText: 'Date Unbound', key: 'UnboundDate', dataType: 'date', unbound: true, formula: (record) => record.DateAdded },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(columnValues(worksheet, 3)).toEqual(products().map((product) => product.UnitsInStock * product.UnitPrice));
        expect(columnValues(worksheet, 4).map((serial) => excelDate(serial).getTime())).toEqual(products().map((product) => product.DateAdded.getTime()));
    });

    // Bug 209422: an unbound column was not exported.
    it('exports an unbound column whose formula looks its values up in a list', async () => {
        const $grid = await createGrid({
            dataSource: kubunRecords(), primaryKey: 'id', width: '500px', height: '350px', autoGenerateColumns: false, renderCheckboxes: true,
            columns: [
                { headerText: 'ID', key: 'id', dataType: 'number', width: '50px' },
                { headerText: 'Kubun', key: 'kubun', dataType: 'string', width: '200px' },
                {
                    headerText: 'Part', key: 'kubunName', dataType: 'string', width: '200px', unbound: true,
                    formula: (record) => KUBUN.find((item) => item.codeKey === record.kubun).codeName,
                },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet)).toEqual([
            ['ID', 'Kubun', 'Part'],
            [1, '1', 'part1'],
            [2, '2', 'part2'],
            [3, '3', 'part3'],
        ]);
    });

    it('exports object columns through their formatter, and through their mapper', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', dataSource: products(),
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Object Column', key: 'ObjectCol', dataType: 'object', formatter: (value) => value.Name },
                { headerText: 'Object Mapper', key: 'objectMapper', dataType: 'object', mapper: (record) => record.objectMapper.prop2 },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet).slice(1)).toEqual(
            products().map((product) => [product.ProductID, product.ObjectCol.Name, product.objectMapper.prop2]),
        );
    });

    // Bug 211764: the styles were not exported when the grid was created on a <div>.
    it('takes the colors of the header row from a grid created on a <div>', async () => {
        const $grid = mount('igGrid', {
            autoGenerateColumns: false, primaryKey: 'ProductID', height: '300px', columns: productColumns(), dataSource: products(),
        });

        const { worksheet } = await exportGrid($grid);

        const header = $grid.igGrid('headersTable').find('th[role="columnheader"]').first();
        const headerText = header.find('.ui-iggrid-headertext');
        expect(sheetValues(worksheet)).toHaveLength(products().length + 1);
        expect([0, 1, 2].map((column) => fillColor(worksheet, 0, column))).toEqual(Array(3).fill(rgb(getComputedStyle(header[0]).backgroundColor)));
        expect([0, 1, 2].map((column) => fontColor(worksheet, 0, column))).toEqual(Array(3).fill(rgb(getComputedStyle(headerText[0]).color)));
    });

    it('exports the records as they are after rows were added, deleted and edited, with autoCommit', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false, primaryKey: 'ProductID', height: '300px', columns: productColumns(), dataSource: products(),
            autoCommit: true, features: [{ name: 'Updating' }],
        });
        $grid.igGridUpdating('addRow', { ProductID: 11, UnitsInStock: 1, ProductDescription: 'Some Product' });
        $grid.igGridUpdating('deleteRow', 2);
        $grid.igGridUpdating('setCellValue', 5, 'UnitsInStock', 1000);

        const { worksheet } = await exportGrid($grid);

        const expected = products()
            .filter((product) => product.ProductID !== 2)
            .map((product) => [product.ProductID, product.ProductID === 5 ? 1000 : product.UnitsInStock, product.ProductDescription]);
        expect(sheetValues(worksheet).slice(1)).toEqual([...expected, [11, 1, 'Some Product']]);
    });

    // Bug 200731: a grid whose data source holds its records under responseDataKey was not exported.
    it('exports the records of a data source read through responseDataKey', async () => {
        const $grid = await createGrid({
            dataSource: recordsResponse(), dataSourceType: 'json', responseDataKey: 'Records', autoGenerateColumns: false,
            autoGenerateLayouts: false, mergeUnboundColumns: false, generateCompactJSONResponse: false, enableUTCDates: true,
            localSchemaTransform: false, width: '100%', primaryKey: 'ProductID',
            columns: [
                { key: 'ProductID', dataType: 'number', headerText: 'ProductID', width: '30%' },
                { key: 'Name', dataType: 'string', headerText: 'Name', width: '30%' },
                { key: 'ProductNumber', dataType: 'string', headerText: 'ProductNumber', width: '20%' },
            ],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { summaries: 'applied' } });

        expect(sheetValues(worksheet)).toEqual([
            ['ProductID', 'Name', 'ProductNumber'],
            ...recordsResponse().Records.map((record) => [record.ProductID, record.Name, record.ProductNumber]),
        ]);
    });

    it('exports the records of a remote data source read through responseDataKey', async () => {
        await fakeRemote(http.get('/api/products', () => HttpResponse.json(recordsResponse())));
        const $grid = await createGrid({
            dataSource: '/api/products', responseDataKey: 'Records', autoGenerateColumns: false, primaryKey: 'ProductID',
            columns: [
                { key: 'ProductID', dataType: 'number', headerText: 'ProductID' },
                { key: 'Name', dataType: 'string', headerText: 'Name' },
                { key: 'ProductNumber', dataType: 'string', headerText: 'ProductNumber' },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet)).toEqual([
            ['ProductID', 'Name', 'ProductNumber'],
            ...recordsResponse().Records.map((record) => [record.ProductID, record.Name, record.ProductNumber]),
        ]);
    });

    // Bug 211639: the columns were collapsed when the grid had no records. With hiding "none" the
    // widths come from the column options; otherwise they are measured, from the header cells when
    // there are no data cells.
    it.each(['none', 'applied'])('keeps the column widths of a grid without records (hiding: %s)', async (hiding) => {
        const columns = () => [
            { key: 'ProductID', headerText: 'Product ID', width: '100px', dataType: 'number' },
            { key: 'Name', headerText: 'Name', width: '150px', dataType: 'string' },
            { key: 'ProductNumber', headerText: 'Product Number', width: '200px', dataType: 'number' },
        ];
        const $grid = await createGrid({ autoGenerateColumns: false, height: '200px', columns: columns(), dataSource: [], primaryKey: 'ProductID' });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding } });

        expect(sheetValues(worksheet)).toEqual([headerTexts(columns())]);
        expect(tableSummary(worksheet).range).toBe('A1:C2');
        const widths = columns().map((column) => parseInt(column.width, 10));
        widths.forEach((width, index) => {
            expect(columnWidth(worksheet, index)).toBeGreaterThan(width - 20);
            expect(columnWidth(worksheet, index)).toBeLessThanOrEqual(width);
        });
    });
});
