// igGrid size: the width and height options, set initially and at runtime, in pixels and percent,
// with and without virtualization, and how the column widths and the header follow.
import { describe, expect, it } from 'vitest';
import { createGrid, delay, fixture, loadIgnite } from '#harness';
import { products } from '../../../data/northwind.js';
import { height, parts, productsJsonp, productsService, stockGrid, width } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridHiding', 'igGridPaging', 'igGridSorting', 'igGridSummaries', 'igGridColumnMoving'] });

/** Checks that the parts of the grid that span its width are `expected` pixels wide. */
function expectGridWidth($grid, expected) {
    const p = parts($grid);
    expect(width(p.container()), 'container').toBeCloseTo(expected, 0);
    expect(width(p.hscrollerContainer()), 'horizontal scrollbar').toBeCloseTo(expected, 0);
    expect(width(p.headersTable().parent()), 'headers').toBeCloseTo(expected, 0);
}

describe('igGrid size', () => {
    it('has the width and height it is given', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product Name', key: 'ProductName', width: '150px' },
                { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', width: '400px' },
            ],
            dataSource: products(),
            caption: 'Products',
            width: '850px',
            height: '400px',
            features: [{ name: 'Paging', pageSize: 10 }],
        });

        expect(width(parts($grid).container())).toBeCloseTo(850, 0);
        expect(height(parts($grid).container())).toBeCloseTo(400, 0);
    });

    it('is as wide as its columns and the vertical scrollbar when it has no width', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            defaultColumnWidth: '150px',
            columns: [
                { headerText: 'Product ID', key: 'ID', dataType: 'number' },
                { headerText: 'Product Name', key: 'ProductName' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
                { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
                { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string' },
            ],
            dataSource: products(),
            height: '400px',
        });
        // Headless Chromium hides scrollbars (they take no room), so here this is the columns' width.
        const scrollbar = $.ig.util.getScrollWidth();
        expect($grid.igGrid('hasVerticalScrollbar')).toBe(true);

        expect(width(parts($grid).container())).toBeCloseTo(5 * 150 + scrollbar, 0);
    });

    // Bug 187609: a number for defaultColumnWidth threw while the grid initialized.
    it('takes defaultColumnWidth as a number of pixels', async () => {
        await productsService();
        const $grid = await createGrid({
            autoGenerateColumns: false,
            defaultColumnWidth: 100,
            height: '400px',
            columns: [
                { headerText: 'Product ID', key: 'ID', dataType: 'number' },
                { headerText: 'Product Name', key: 'ProductName' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
            ],
            dataSource: productsJsonp(),
        });

        expect(width(parts($grid).header('ProductName'))).toBeCloseTo(100, 0);
    });

    describe('width set at runtime', () => {
        it('resizes the grid to a larger and a smaller width in pixels and keeps the column widths', async () => {
            const $grid = await stockGrid();

            $grid.igGrid('option', 'width', 1000);
            expectGridWidth($grid, 1000);
            expect(width(parts($grid).header('InStock'))).toBeCloseTo(250, 0);

            $grid.igGrid('option', 'width', 300);
            expectGridWidth($grid, 300);
            expect(width(parts($grid).header('InStock'))).toBeCloseTo(250, 0);
        });

        it('resizes the grid to a larger and a smaller width in percent and keeps the column widths', async () => {
            const $grid = await stockGrid({ width: '50%' });
            const p = parts($grid);

            $grid.igGrid('option', 'width', '100%');
            expect(p.container()[0].style.width).toBe('100%');
            expect(width(p.container())).toBeCloseTo(width(fixture()), 0);
            expect(width(p.header('DateAdded'))).toBeCloseTo(250, 0);

            $grid.igGrid('option', 'width', '30%');
            expect(p.container()[0].style.width).toBe('30%');
            expect(width(p.container())).toBeCloseTo(width(fixture()) * 0.3, 0);
            expect(width(p.header('InStock'))).toBeCloseTo(250, 0);
            expect(p.hscrollerContainer().is(':visible')).toBe(true);
        });

        // Bug 220884: with row virtualization and autofitLastColumn: false, a larger width in pixels made
        // the data table wider than the headers.
        it('keeps the last column width in a virtual grid that does not fit its last column', async () => {
            const $grid = await stockGrid({ width: 200, rowVirtualization: true, autofitLastColumn: false });

            $grid.igGrid('option', 'width', '1700px');

            expect(parseFloat($grid.children('colgroup').children('col').last()[0].style.width)).toBe(250);
            expect(width(parts($grid).header('InStock'))).toBeCloseTo(250, 0);
            expect(width(parts($grid).container())).toBeCloseTo(1700, 0);
            // The data table is not wider than the headers, and its cells line up with the header
            // cells. (The headers table is wider by the vertical scrollbar, which it reaches over.)
            const ths = parts($grid).headersTable().find('thead th').get();
            const tds = $grid.find('tbody > tr:first > td').get();
            expect(tds).toHaveLength(ths.length);
            tds.forEach((td, i) => expect(td.getBoundingClientRect().right).toBeCloseTo(ths[i].getBoundingClientRect().right, 0));
            expect(width($grid)).toBeLessThanOrEqual(width(parts($grid).headersTable()));
        });

        it('resizes a virtual grid to a larger and a smaller width in pixels', async () => {
            const $grid = await stockGrid({ width: 200, rowVirtualization: true });
            const p = parts($grid);

            $grid.igGrid('option', 'width', '1000px');
            expect(width(p.container())).toBeCloseTo(1000, 0);
            expect(width(p.virtualHeaders())).toBeCloseTo(1000, 0);

            $grid.igGrid('option', 'width', 300);
            expect(width(p.container())).toBeCloseTo(300, 0);
            expect(width(p.virtualHeaders())).toBeCloseTo(300, 0);
            expect(width(p.header('DateAdded'))).toBeCloseTo(250, 0);
            expect(p.hscrollerContainer().is(':visible')).toBe(true);
        });

        it('resizes a virtual grid to a larger and a smaller width in percent', async () => {
            const $grid = await stockGrid({ width: '50%', rowVirtualization: true });
            const p = parts($grid);

            $grid.igGrid('option', 'width', '100%');
            expect(p.container()[0].style.width).toBe('100%');

            $grid.igGrid('option', 'width', '20%');
            expect(p.container()[0].style.width).toBe('20%');
            expect(width(p.container())).toBeCloseTo(width(fixture()) * 0.2, 0);
            expect(width(p.header('DateAdded'))).toBeCloseTo(250, 0);
            expect(p.virtualContainer()[0].style.width).toBe('100%');
            expect(p.virtualHeaders()[0].style.width).toBe('100%');
        });
    });

    describe('height set at runtime', () => {
        // Bug 217438: with fixed virtualization and autoAdjustHeight: false, the rows area kept its old height.
        it.each(['fixed', 'continuous'])('resizes the rows of a grid with %s virtualization', async (virtualizationMode) => {
            const $grid = await createGrid({
                dataSource: Array.from({ length: 9 }, (_, index) => ({ id: index + 1, Name: `Name ${index + 1}`, Age: 20 + index })),
                primaryKey: 'id',
                columns: [
                    { key: 'id', width: '50px' },
                    { key: 'Name', width: '200px' },
                    { key: 'Age', width: '200px' },
                ],
                height: '200px',
                width: '500px',
                autoAdjustHeight: false,
                virtualization: true,
                virtualizationMode,
            });
            const p = parts($grid);

            $grid.igGrid('option', 'height', '400px');

            expect(height(p.scrollContainer())).toBeCloseTo(400, 0);
            expect(height(p.displayContainer())).toBeCloseTo(400, 0);
        });
    });

    // Bug 216021: hiding a column of a grid without a width stretched the other columns to the old width.
    it('keeps the width of the other columns when a column of a grid without a width is hidden', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autofitLastColumn: true,
            primaryKey: 'ID',
            columns: [
                { headerText: 'Product ID', key: 'ID', width: '100px' },
                { headerText: 'Product Name', key: 'ProductName', width: '100px' },
                { headerText: 'Unit Price', key: 'UnitPrice', width: '100px' },
                { headerText: 'Discontinued', key: 'Discontinued', width: '100px' },
                { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', width: '150px' },
            ],
            dataSource: products(),
            features: [{ name: 'Hiding' }],
        });
        expect(width($grid)).toBeCloseTo(550, 0);

        await new Promise((resolve) => {
            $grid.igGridHiding('hideColumn', 4, resolve);
        });

        expect(width($grid)).toBeCloseTo(400, 0);
        for (const key of ['ID', 'ProductName', 'UnitPrice', 'Discontinued']) {
            expect(width(parts($grid).header(key)), key).toBeCloseTo(100, 0);
        }
    });

    // Bug 221802: the column headers were resized when a grid in a hidden container (a tab) was shown.
    it('keeps the header width when its container is hidden and shown again', async () => {
        const $hidden = $('<div style="display: none; width: 300px; height: 500px;"></div>').appendTo(fixture());
        const $grid = await createGrid({
            height: 200,
            width: '100%',
            dataSource: Array.from({ length: 10 }, (_, index) => ({ ProductID: index + 1, Name: `Name ${index + 1}` })),
            primaryKey: 'ProductID',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '50%' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '50%' },
            ],
        }, { parent: $hidden[0] });
        const p = parts($grid);
        // The grid checks the size of its container every resizeTimeout (300 ms).
        const settle = () => delay(2 * $grid.data('igGrid').resizeTimeout);

        $hidden.show();
        await settle();
        const shown = width(p.headersTable());
        expect(shown).toBeGreaterThan(200);
        $hidden.hide();
        await settle();
        $hidden.show();
        await settle();

        expect(width(p.headersTable())).toBeCloseTo(shown, 0);
    });

    // Bug 233927: a column with width "*" that was hidden initially kept a zero width when shown.
    it('sizes a column with width "*" that is shown after being hidden initially', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autofitLastColumn: false,
            width: '100%',
            height: '400px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '*' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '*', hidden: true },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'number', width: '*' },
            ],
            dataSource: Array.from({ length: 10 }, (_, index) => ({ ProductID: index * 2, Name: `Looooooooong Name ${index}`, ProductNumber: index * 3 })),
        });

        $grid.igGrid('showColumn', 'Name');

        await expect.poll(() => width(parts($grid).header('Name'))).toBeGreaterThan(100);
        expect(width($grid.children('colgroup').children('col').eq(1))).toBeGreaterThan(100);
    });

    // Bug 251622: with height 100% the grid grew a little every time the page changed.
    it('keeps its height when a grid 100% high changes the page', async () => {
        const $grid = await createGrid({
            primaryKey: 'ID',
            height: '100%',
            dataSource: Array.from({ length: 200 }, (_, index) => ({ ID: index, Name: `Name ${index}`, Age: 45 })),
            features: [{ name: 'Paging', type: 'local', pageSize: 10 }],
        });
        const initial = height(parts($grid).container());

        $grid.igGridPaging('pageIndex', 1);
        $grid.igGridPaging('pageIndex', 2);

        expect(height(parts($grid).container())).toBeCloseTo(initial, 0);
    });

    // Bug 237292 and others: the icons features add to the headers made them taller.
    describe('header height', () => {
        const ds = () => [
            { ProductID: 1, UnitsInStock: 0, ProductDescription: 'Laptop', UnitPrice: '$ 1000', Seller: 'Petko' },
            { ProductID: 2, UnitsInStock: 15, ProductDescription: 'Hamburger', UnitPrice: '$ 10', Seller: 'Petko' },
            { ProductID: 3, UnitsInStock: 43, ProductDescription: 'Beer', UnitPrice: '$ 1000', Seller: 'Todor' },
        ];
        const columns = () => [
            { key: 'ProductID', headerText: ' ', dataType: 'number', width: '20%' },
            { key: 'UnitsInStock', headerText: 'Stock', dataType: 'number', width: '20%' },
            { key: 'ProductDescription', headerText: 'Description', dataType: 'string', width: '20%' },
            { key: 'UnitPrice', headerText: 'Price', dataType: 'string', width: '20%' },
            { key: 'Seller', headerText: 'Seller', dataType: 'string', width: '20%' },
        ];
        const headerHeight = ($grid) => height($grid.igGrid('headersTable').children('thead'));
        const grid = (options) => createGrid({ primaryKey: 'ProductID', autoGenerateColumns: false, columns: columns(), dataSource: ds(), ...options });

        it.each([
            ['a width and a height', {}],
            ['continuous virtualization', { virtualization: true, virtualizationMode: 'continuous' }],
            ['a sorted column', { features: [{ name: 'Sorting' }] }, ($grid) => $grid.igGridSorting('sortColumn', 'UnitsInStock', 'ascending')],
            ['Hiding', { features: [{ name: 'Hiding' }] }],
            ['Summaries', { features: [{ name: 'Summaries' }] }],
            ['ColumnMoving', { features: [{ name: 'ColumnMoving' }] }],
            ['the feature chooser (Summaries and Hiding)', { features: [{ name: 'Summaries' }, { name: 'Hiding' }] }],
        ])('is the same with %s as in a plain grid', async (_, options, act = () => {}) => {
            const baseline = headerHeight(await grid());
            expect(baseline).toBeGreaterThan(20);
            const $grid = await grid({ width: '600px', height: '200px', ...options });

            act($grid);

            expect(Math.abs(headerHeight($grid) - baseline)).toBeLessThan(4);
        });
    });
});
