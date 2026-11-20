// igGrid API for columns: columnByKey, columnByText, getUnboundColumnByKey and getUnboundValues,
// hideColumn and showColumn with multi-column headers, and renderMultiColumnHeader.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, rowTexts } from '#harness';
import { products } from '../../../data/northwind.js';

const $ = await loadIgnite({ modules: ['igGridHiding', 'igGridResizing', 'igGridMultiColumnHeaders'] });

/** The five product columns; a fresh copy each time, since the grid writes to its columns. */
const columns = () => [
    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
    { headerText: 'Product Name', key: 'ProductName', dataType: 'string' },
    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
    { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string' },
];

function productGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        columns: columns(),
        dataSource: products(),
        primaryKey: 'ID',
        height: '400px',
        ...options,
    });
}

/** Resolves once a column is hidden or shown through the grid's asynchronous API, with the callback's arguments. */
function toggle($grid, method, column) {
    return new Promise((resolve) => {
        $grid.igGrid(method, column, (columns, isHidden) => resolve({ columns, isHidden }));
    });
}

/** The texts of the visible header cells, row by row, in the table that holds the headers. */
function headerTexts($grid) {
    return $grid.igGrid('headersTable').children('thead').children('tr').not('[data-skip=true]')
        .children('th:visible').not('[data-skip=true]')
        .map((_, th) => $(th).find('span.ui-iggrid-headertext').text()).get();
}

describe('igGrid columns API', () => {
    describe('columnByKey and columnByText', () => {
        it('return the column definition', async () => {
            const $grid = await productGrid();
            const header = $(`#${$grid.attr('id')}_ProductName`);

            for (const column of [$grid.igGrid('columnByKey', 'ProductName'), $grid.igGrid('columnByText', 'Product Name')]) {
                expect(column).toMatchObject({ headerText: 'Product Name', key: 'ProductName', hidden: false, width: '150px' });
                expect(column.headerText).toBe(header.find('span.ui-iggrid-headertext').text());
            }
            expect($grid.igGrid('columnByText', 'No such column')).toBeNull();
        });

        it('return the width a column was resized to', async () => {
            const $grid = await productGrid({ width: '700px', features: [{ name: 'Resizing', deferredResizing: false, allowDoubleClickToResize: true }] });

            $grid.igGridResizing('resize', 'ProductName', 50);

            expect($grid.igGrid('columnByKey', 'ProductName').width).toBe('50px');
            expect($grid.igGrid('columnByText', 'Product Name').width).toBe('50px');
            expect($grid.igGrid('columnByKey', 'UnitPrice').width).toBe('150px');
        });

        it('tell whether a column is hidden', async () => {
            const $grid = await productGrid({ features: [{ name: 'Hiding' }] });

            await new Promise((resolve) => {
                $grid.igGridHiding('hideColumn', 'ProductName', resolve);
            });

            expect($grid.igGrid('columnByKey', 'ProductName')).toMatchObject({ key: 'ProductName', hidden: true });
            expect($grid.igGrid('columnByText', 'Product Name')).toMatchObject({ key: 'ProductName', hidden: true });
            expect($grid.igGrid('columnByKey', 'UnitPrice').hidden).toBe(false);
        });
    });

    it('getUnboundColumnByKey and getUnboundValues return an unbound column and its values', async () => {
        const values = [new Date(2012, 3, 24), new Date(2012, 7, 24), new Date(2012, 5, 24)];
        const $grid = await productGrid({
            dataSource: products().slice(0, 3),
            columns: [
                ...columns(),
                { headerText: 'Date', key: 'Date', dataType: 'date', unbound: true, format: 'date', unboundValues: values },
            ],
            fixedHeaders: true,
            showFooter: true,
            features: [{ name: 'Hiding' }],
        });

        const column = $grid.igGrid('getUnboundColumnByKey', 'Date');

        expect(column).toMatchObject({ key: 'Date', headerText: 'Date', dataType: 'date', format: 'date', unbound: true, hidden: false, width: '150px' });
        expect(column.unboundValues).toEqual(values);
        expect($grid.igGrid('getUnboundValues', 'Date')).toEqual(values);
        expect($grid.igGrid('getUnboundColumnByKey', 'ProductName')).toBeNull();
        expect(dataRows($grid).map((_, tr) => $(tr).children('td').last().text()).get())
            .toEqual(values.map((date) => $.ig.formatter(date, 'date', 'date')));
        expect($grid.igGrid('getCellText', 2, 'ProductName')).toBe('Chang');
        expect($grid.igGrid('getCellValue', 2, 'ProductName')).toBe('Chang');
    });

    // Bug 241003: hideColumn and showColumn did not handle the key of a multi-column header.
    it('hideColumn and showColumn hide and show every column under a multi-column header', async () => {
        const $grid = await createGrid({
            width: '500px',
            height: 200,
            dataSource: [],
            defaultColumnWidth: '100px',
            columns: [
                {
                    headerText: 'North America', key: 'NA', group: [
                        { headerText: 'United States', key: 'US', dataType: 'string' },
                        { headerText: 'Canada', key: 'CA', dataType: 'string' },
                        { headerText: 'Mexico', key: 'MX', dataType: 'string' },
                    ],
                },
                {
                    headerText: 'Europe', key: 'EU', group: [
                        { headerText: 'UK', key: 'UK', dataType: 'string' },
                        { headerText: 'Germany', key: 'GE', dataType: 'string' },
                    ],
                },
            ],
            features: [{ name: 'MultiColumnHeaders' }],
        });

        const hidden = await toggle($grid, 'hideColumn', 'NA');
        expect(hidden.isHidden).toBe(true);
        expect(hidden.columns.map(({ key }) => key)).toEqual(['US', 'CA', 'MX']);
        expect(headerTexts($grid)).toEqual(['Europe', 'UK', 'Germany']);

        const shown = await toggle($grid, 'showColumn', 'NA');
        expect(shown.isHidden).toBe(false);
        expect(shown.columns.map(({ key }) => key)).toEqual(['US', 'CA', 'MX']);
        expect(headerTexts($grid)).toEqual(['North America', 'Europe', 'United States', 'Canada', 'Mexico', 'UK', 'Germany']);
    });

    it('renderMultiColumnHeader renders the grid again with grouped columns', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            defaultColumnWidth: '150px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', hidden: true },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Age', key: 'Age', dataType: 'number' },
            ],
            features: [{ name: 'MultiColumnHeaders' }],
            dataSource: [
                { ID: 1, Name: 'John Smith', Age: 45 },
                { ID: 2, Name: 'Mary Johnson', Age: 32 },
                { ID: 3, Name: 'Bob Ferguson', Age: 27 },
            ],
            primaryKey: 'ID',
            height: '400px',
            width: '500px',
        });
        expect(headerTexts($grid)).toEqual(['Name', 'Age']);

        $grid.igGrid('renderMultiColumnHeader', [
            { headerText: 'Information', key: 'Info', group: [{ headerText: 'Name', key: 'Name' }, { headerText: 'Age', key: 'Age' }] },
        ]);

        expect(headerTexts($grid)).toEqual(['Information', 'Name', 'Age']);
        expect($grid.igGrid('headersTable').find('th:contains("Information")').attr('colspan')).toBe('2');
        expect(dataRows($grid).map((_, tr) => [rowTexts(tr)]).get()).toEqual([['John Smith', '45'], ['Mary Johnson', '32'], ['Bob Ferguson', '27']]);
    });
});
