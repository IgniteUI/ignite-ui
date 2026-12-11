// Resizing a column by dragging the resize handle at the right edge of its header: the column
// takes the width the pointer asks for, within its minimum and maximum width, in every table of the
// grid. Columns with widths in % keep them in %, and the other columns give up or take the
// difference.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, recordEvents } from '#harness';
import { colStyleWidths, columnTables, columnWidthByTable, dragColumnEdgeTo, headerCell } from './resizing.js';
import { products } from './data.js';

await loadIgnite({ modules: ['igGridResizing'] });

/** Eight columns, 50px each; the first one's width is a number, the others' are strings. */
function pixelColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: 50 },
        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '50px' },
        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '50px' },
        { headerText: 'Color', key: 'Color', dataType: 'string', width: '50px' },
        { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'string', width: '50px' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number', width: '50px' },
        { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '50px' },
        { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number', width: '50px' },
    ];
}

/** The same columns, 10% each, except the last one, which is 30%. */
function percentageColumns() {
    return pixelColumns().map((column, index) => ({ ...column, width: index === 7 ? '30%' : '10%' }));
}

/** A 400 × 400 grid with more rows than it shows; ProductID can be 30px to 60px wide. */
function pixelGrid({ resizing = {}, ...options } = {}) {
    return createGrid({
        columns: pixelColumns(),
        autoGenerateColumns: false,
        dataSource: products(),
        width: '400px',
        height: '400px',
        features: [{ name: 'Resizing', columnSettings: [{ columnKey: 'ProductID', minimumWidth: 30, maximumWidth: 60 }], ...resizing }],
        ...options,
    });
}

const layouts = [
    { layout: 'fixed headers and footers, deferredResizing', fixedHeaders: true, fixedFooters: true, deferredResizing: true },
    { layout: 'fixed headers and footers', fixedHeaders: true, fixedFooters: true, deferredResizing: false },
    { layout: 'no fixed headers and footers, deferredResizing', fixedHeaders: false, fixedFooters: false, deferredResizing: true },
];

/** The new widths the column resized events reported, in order. */
const reportedWidths = (events) => events.map(({ ui }) => ui.newWidth);

describe.each(layouts)('igGridResizing: dragging in a grid with pixel widths ($layout)', ({ fixedHeaders, fixedFooters, deferredResizing }) => {
    const grid = () => pixelGrid({ fixedHeaders, fixedFooters, resizing: { deferredResizing } });

    it('resizes the column to where the handle is dropped, in every table', async () => {
        const $grid = await grid();

        await dragColumnEdgeTo($grid, 'ProductNumber', 35);

        const widths = columnWidthByTable($grid, 2);
        expect(Object.keys(widths).sort(), 'tables').toEqual(fixedHeaders ? ['body', 'footer', 'header'] : ['body']);
        expect(Object.values(widths)).toEqual(Object.values(widths).map(() => '35px'));
        expect($grid.igGrid('option', 'columns')[2].width).toBe('35px');
        // The other columns keep their widths.
        expect(colStyleWidths($grid).filter((_, index) => index !== 2)).toEqual(Array(7).fill('50px'));
    });

    it('stops at the maximum width', async () => {
        const $grid = await grid();
        const resized = recordEvents($grid, ['iggridresizingcolumnresized']);

        await dragColumnEdgeTo($grid, 'ProductID', 95);

        expect(Object.values(columnWidthByTable($grid, 0))).toEqual(Object.keys(columnTables($grid)).map(() => '60px'));
        expect(Math.max(...reportedWidths(resized)), 'widest width while dragging').toBe(60);
    });

    it('stops at the minimum width', async () => {
        const $grid = await grid();
        const resized = recordEvents($grid, ['iggridresizingcolumnresized']);

        await dragColumnEdgeTo($grid, 'ProductID', 5);

        expect(Object.values(columnWidthByTable($grid, 0))).toEqual(Object.keys(columnTables($grid)).map(() => '30px'));
        expect(Math.min(...reportedWidths(resized)), 'narrowest width while dragging').toBe(30);
    });
});

describe('igGridResizing: live and deferred resizing', () => {
    it('resizes the column on every pointer move while the handle is dragged', async () => {
        const $grid = await pixelGrid({ fixedHeaders: true, fixedFooters: true, resizing: { deferredResizing: false } });
        // What the column looked like each time it was resized.
        const steps = [];
        $grid.on('iggridresizingcolumnresized', (_, ui) => steps.push([ui.newWidth, colStyleWidths($grid)[2]]));

        await dragColumnEdgeTo($grid, 'ProductNumber', 35);

        const widths = steps.map(([width]) => width);
        expect(widths.length, 'resized events').toBeGreaterThan(1);
        expect(widths, 'narrower with every move').toEqual([...new Set(widths)].sort((a, b) => b - a));
        expect(widths[0]).toBeLessThan(50);
        expect(widths.at(-1)).toBe(35);
        expect(steps.map(([, colWidth]) => colWidth), '<col> width at each step').toEqual(widths.map((width) => `${width}px`));
    });

    it('resizes the column once, when the handle is dropped, with deferredResizing', async () => {
        const $grid = await pixelGrid({ fixedHeaders: true, fixedFooters: true, resizing: { deferredResizing: true } });
        const fired = recordEvents($grid, ['iggridresizingcolumnresizing', 'iggridresizingcolumnresized']);

        await dragColumnEdgeTo($grid, 'ProductNumber', 35);

        expect(fired.map(({ type }) => type)).toEqual(['iggridresizingcolumnresizing', 'iggridresizingcolumnresized']);
        expect(fired[1].ui).toMatchObject({ columnKey: 'ProductNumber', columnIndex: 2, originalWidth: 50, newWidth: 35 });
    });
});

describe.each([
    { mode: 'deferredResizing', deferredResizing: true },
    { mode: 'live resizing', deferredResizing: false },
])('igGridResizing: dragging in a grid with % widths ($mode)', ({ deferredResizing }) => {
    it('keeps the widths in % and takes the extra width from the other columns evenly', async () => {
        const $grid = await createGrid({
            columns: percentageColumns(),
            autoGenerateColumns: false,
            dataSource: products(),
            width: '400px',
            height: '400px',
            fixedHeaders: true,
            fixedFooters: false,
            features: [{ name: 'Resizing', deferredResizing }],
        });
        const tableWidth = columnTables($grid).header[0].offsetWidth;
        const startWidth = headerCell($grid, 'ProductID')[0].offsetWidth;

        await dragColumnEdgeTo($grid, 'ProductID', startWidth + 25);

        const tables = columnTables($grid);
        expect(Object.keys(tables).sort()).toEqual(['body', 'header']);
        expect(colStyleWidths(tables.body), 'body and header <col> widths').toEqual(colStyleWidths(tables.header));
        const percentages = colStyleWidths(tables.header).map((width) => {
            expect(width).toMatch(/^[\d.]+%$/);
            return parseFloat(width);
        });
        expect(percentages.reduce((sum, width) => sum + width, 0)).toBeCloseTo(100, 3);
        expect(headerCell($grid, 'ProductID')[0].offsetWidth, 'ProductID header width (px)').toBeGreaterThanOrEqual(startWidth + 24);
        expect(headerCell($grid, 'ProductID')[0].offsetWidth, 'ProductID header width (px)').toBeLessThanOrEqual(startWidth + 26);
        // Each of the seven other columns gave up a seventh of the 25px.
        const share = (100 * 25) / 7 / tableWidth;
        const lost = percentages.slice(1).map((width, index) => (index === 6 ? 30 : 10) - width);
        for (const [index, amount] of lost.entries()) {
            expect(amount, `% given up by column ${index + 1}`).toBeCloseTo(share, 1);
        }
    });
});

describe('igGridResizing: dragging with minimum widths', () => {
    // Bug 185367: dragging a column wider shrank the others below their minimum widths.
    it('keeps the other columns at their minimum widths when a column is dragged wider than there is room for', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string' },
                { headerText: 'Color', key: 'Color', dataType: 'string' },
            ],
            autoGenerateColumns: false,
            dataSource: products(),
            width: '600px',
            height: '400px',
            features: [{
                name: 'Resizing',
                columnSettings: [
                    { columnIndex: 0, minimumWidth: 70 },
                    { columnIndex: 1, minimumWidth: 100 },
                    { columnIndex: 2, minimumWidth: 70 },
                    { columnIndex: 3, minimumWidth: 70 },
                ],
            }],
        });
        const startWidth = headerCell($grid, 'Name')[0].offsetWidth;

        await dragColumnEdgeTo($grid, 'Name', 600);

        const width = (key) => headerCell($grid, key)[0].offsetWidth;
        expect(width('Name')).toBeGreaterThan(startWidth + 100);
        expect({ ProductID: width('ProductID'), ProductNumber: width('ProductNumber'), Color: width('Color') })
            .toEqual({ ProductID: 70, ProductNumber: 70, Color: 70 });
    });
});
