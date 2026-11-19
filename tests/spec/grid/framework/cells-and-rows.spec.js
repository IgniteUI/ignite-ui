// igGrid API for cells, rows and records: cellAt, cellById, getCellText, getCellValue, rowAt, rows,
// allRows, findRecordByKey, getColumnByTD, and the containers the rows are rendered in.
import { describe, expect, it } from 'vitest';
import { createGrid, hover, loadIgnite, rowTexts, track } from '#harness';
import { products } from '../../../data/northwind.js';
import { sellerColumns, sellerRecords } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridColumnFixing'] });

/** The five product columns; a fresh copy each time, since the grid writes to its columns. */
const columns = () => [
    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
    { headerText: 'Product Name', key: 'ProductName', dataType: 'string' },
    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
    { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string' },
];

/** The 25 products in five columns, 150px each. */
function productGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        columns: columns(),
        dataSource: products(),
        height: '400px',
        ...options,
    });
}

/** How the grid shows a product in its five columns. */
function productTexts(product) {
    return [String(product.ID), product.ProductName, String(product.UnitPrice), String(product.Discontinued), product.QuantityPerUnit];
}

describe('igGrid cells and rows', () => {
    describe('getCellText and getCellValue', () => {
        it('find the cell by row index without a primary key', async () => {
            const $grid = await productGrid();

            expect($grid.igGrid('getCellText', 2, 'ProductName')).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellText', 2, 1)).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellValue', 2, 'ProductName')).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellValue', 2, 'UnitPrice')).toBe(10);
        });

        it('find the cell by primary key with one', async () => {
            const $grid = await productGrid({ primaryKey: 'ID' });

            // Product 3 is the third row; with a primary key, 2 is product 2.
            expect($grid.igGrid('getCellText', 3, 'ProductName')).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellText', 3, 1)).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellValue', 3, 'ProductName')).toBe('Aniseed Syrup');
            expect($grid.igGrid('getCellText', 2, 'ProductName')).toBe('Chang');
        });

        // Bug 160364
        it('getCellValue throws for a column the grid does not have', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'PK',
                width: '500px',
                columns: [
                    { key: 'PK', headerText: 'PK', dataType: 'number' },
                    { key: 'colA', headerText: 'colA', dataType: 'string' },
                ],
                dataSource: [1, 2, 3].map((PK) => ({ PK, colA: `text${PK}` })),
            });

            expect(() => $grid.igGrid('getCellValue', 2, 'somecolumn')).toThrow($.ig.Grid.locale.noSuchColumnDefined);
        });

        // Bug 187148: what a formatter returns for null was not shown or returned consistently.
        it('show what a formatter returns for a null value', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'ID',
                columns: [
                    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
                    { headerText: 'Product Name', key: 'ProductName', formatter: (value) => value },
                ],
                dataSource: [
                    { ID: 1, ProductName: 'Chai' },
                    { ID: 2, ProductName: null },
                ],
            });

            expect($grid.igGrid('allRows').eq(1).children('td').eq(1).text()).toBe('null');
            expect($grid.igGrid('getCellValue', 2, 'ProductName')).toBeNull();
            expect($grid.igGrid('getCellText', 2, 'ProductName')).toBe('null');
        });
    });

    describe('cellAt and cellById', () => {
        it('cellAt returns the cell at a column and row index', async () => {
            const $grid = await productGrid();

            expect($($grid.igGrid('cellAt', 1, 2)).text()).toBe('Aniseed Syrup');
            const cell = $grid.igGrid('cellAt', 3, 4);
            expect(cell).toBe($grid.children('tbody').children('tr').eq(4).children('td').eq(3)[0]);
            expect(cell.textContent).toBe(String(products()[4].Discontinued));
        });

        it('cellById returns the cell of a record and column', async () => {
            const $grid = await productGrid({ primaryKey: 'ID' });

            const $cell = $grid.igGrid('cellById', 1, 'ProductName');

            expect($cell).toHaveLength(1);
            expect($cell.text()).toBe('Chai');
            expect($cell.closest('tr').attr('data-id')).toBe('1');
        });
    });

    describe('rows', () => {
        it('rowAt, rows and allRows return the rendered rows in order', async () => {
            const $grid = await productGrid({ primaryKey: 'ID' });
            const data = products();

            const row = $grid.igGrid('rowAt', 1);
            expect(row.getAttribute('data-id')).toBe('2');
            expect(rowTexts(row)).toEqual(productTexts(data[1]));
            expect($grid.igGrid('rows').map((_, tr) => [rowTexts(tr)]).get()).toEqual(data.map(productTexts));
            expect($grid.igGrid('allRows').map((_, tr) => [rowTexts(tr)]).get()).toEqual(data.map(productTexts));
        });

        it('allRows and cellAt return the data cells, without row selectors, in a grid that can fix columns', async () => {
            const $grid = await productGrid({
                primaryKey: 'ID',
                width: '700px',
                features: [{ name: 'Selection', mode: 'cell' }, { name: 'RowSelectors' }, { name: 'ColumnFixing' }],
            });
            const data = products();

            expect($grid.igGrid('allRows').map((_, tr) => [rowTexts(tr)]).get()).toEqual(data.map(productTexts));
            expect($grid.igGrid('cellAt', 3, 4).textContent).toBe(String(data[4].Discontinued));
            expect($grid.igGrid('cellAt', 3, 4).getAttribute('aria-describedby')).toBe(`${$grid.attr('id')}_Discontinued`);
        });

        it('findRecordByKey returns the record of a primary key', async () => {
            const $grid = await productGrid({ primaryKey: 'ID' });

            const record = $grid.igGrid('findRecordByKey', 1);

            expect(record).toMatchObject({ ID: 1, ProductName: 'Chai', UnitPrice: 18, Discontinued: false, QuantityPerUnit: '10 boxes x 20 bags' });
            expect(rowTexts($grid.igGrid('rowById', 1))).toEqual(productTexts(record));
        });
    });

    describe('containers', () => {
        it('container and scrollContainer return the outer and the scrolling element', async () => {
            const $grid = await productGrid();
            const id = $grid.attr('id');

            expect($grid.igGrid('container')[0].id).toBe(`${id}_container`);
            expect($grid.igGrid('scrollContainer')[0].id).toBe(`${id}_scroll`);
            expect($grid.closest(`#${id}_scroll`)).toHaveLength(1);
        });
    });

    describe('with more than one value in aria-describedby', () => {
        // Bug 220507: jQuery UI's tooltip adds its id to aria-describedby, and getColumnByTD (which the
        // features use) no longer found the column.
        it('getColumnByTD finds the column of a cell that shows a jQuery UI tooltip', async () => {
            const $grid = await createGrid({ dataSource: sellerRecords(), primaryKey: 'ProductID', autoGenerateColumns: false, columns: sellerColumns() });
            const $cell = $grid.igGrid('cellById', 1, 'ProductID');
            $cell.addClass('error').attr('title', 'error test');
            track($grid, 'tooltip').tooltip({ items: 'td.error', show: false, hide: false });

            await hover($cell);

            await expect.poll(() => $cell.attr('aria-describedby')).toMatch(/ ui-id-\d+$/);
            expect($grid.data('igGrid').getColumnByTD($cell).column.key).toBe('ProductID');
        });

        // Bug 228175
        it('cellById, cellAt and getCellText find a cell with a value of its own added', async () => {
            const $grid = await createGrid({
                height: 200,
                width: '100%',
                dataSource: sellerRecords(),
                primaryKey: 'ProductID',
                autoGenerateColumns: false,
                columns: sellerColumns(),
                rendered: (event, ui) => {
                    const $td = ui.owner.element.find('tbody > tr:first > td:last');
                    $td.attr('aria-describedby', `${$td.attr('aria-describedby')} customDesc`);
                },
            });
            const expected = `${$grid.attr('id')}_UnitPrice customDesc`;

            const $byId = $grid.igGrid('cellById', 1, 'UnitPrice');
            expect($byId).toHaveLength(1);
            expect($byId.attr('aria-describedby')).toBe(expected);
            const $at = $($grid.igGrid('cellAt', 3, 0));
            expect($at).toHaveLength(1);
            expect($at.attr('aria-describedby')).toBe(expected);
            expect($grid.igGrid('getCellText', 1, 'UnitPrice')).toBe('$ 1000');
            expect($at.text()).toBe('$ 1000');
        });
    });
});
