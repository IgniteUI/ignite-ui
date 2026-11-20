// The resize method: resizing a column by index or key, to a width in pixels or in percent of the
// grid's width, within the column's minimum and maximum width.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import { colStyleWidths, columnWidthByTable } from './resizing.js';
import { products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridResizing'] });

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

/** A 400 × 400 grid with fixed headers and footers; ProductID can be 30px to 60px wide. */
function pixelGrid() {
    return createGrid({
        columns: pixelColumns(),
        autoGenerateColumns: false,
        dataSource: products(),
        width: '400px',
        height: '400px',
        fixedHeaders: true,
        fixedFooters: true,
        features: [{ name: 'Resizing', deferredResizing: true, columnSettings: [{ columnKey: 'ProductID', minimumWidth: 30, maximumWidth: 60 }] }],
    });
}

/** Nine columns of the products. */
function productColumns(widths) {
    const keys = [
        ['Product ID', 'ProductID', 'number'], ['Product Name', 'Name', 'string'], ['Product Number', 'ProductNumber', 'string'],
        ['Make Flag', 'MakeFlag', 'bool'], ['Finished Goods', 'FinishedGoodsFlag', 'bool'], ['Safety Stock Level', 'SafetyStockLevel', 'number'],
        ['Standard Cost', 'StandardCost', 'number'], ['Days To Manufacture', 'DaysToManufacture', 'number'], ['Sell Start Date', 'SellStartDate', 'date'],
    ];
    return widths.map((width, index) => {
        const [headerText, key, dataType] = keys[index];
        return { headerText, key, dataType, width };
    });
}

/** Every <col> width of a table, as a number (px or %, whatever the table uses). */
const colNumbers = ($table) => colStyleWidths($table).map((width) => parseFloat(width));

describe('igGridResizing resize method', () => {
    it('resizes a column by its index in every table', async () => {
        const $grid = await pixelGrid();

        $grid.igGridResizing('resize', 3, 30);

        expect(columnWidthByTable($grid, 3)).toEqual({ header: '30px', body: '30px', footer: '30px' });
    });

    it('resizes a column by its key in every table', async () => {
        const $grid = await pixelGrid();

        $grid.igGridResizing('resize', 'ProductNumber', 35);

        expect(columnWidthByTable($grid, 2)).toEqual({ header: '35px', body: '35px', footer: '35px' });
    });

    it('keeps the column within its minimum and maximum width', async () => {
        const $grid = await pixelGrid();

        $grid.igGridResizing('resize', 0, 70);
        expect(columnWidthByTable($grid, 0)).toEqual({ header: '60px', body: '60px', footer: '60px' });

        $grid.igGridResizing('resize', 0, 20);
        expect(columnWidthByTable($grid, 0)).toEqual({ header: '30px', body: '30px', footer: '30px' });
    });

    // Bug 185417: the column's width option turned from a number into a string.
    it('keeps the type of the width option: a number stays a number and "px" stays "px"', async () => {
        const $grid = await pixelGrid();

        $grid.igGridResizing('resize', 'ProductID', 55);
        $grid.igGridResizing('resize', 'Name', 45);

        const [productId, name] = $grid.igGrid('option', 'columns');
        expect(productId.width).toBe(55);
        expect(name.width).toBe('45px');
    });

    // Bug 185316: resizing a hidden column threw a TypeError.
    it('throws a clear error for a hidden column', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: 100 },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: 200 },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: 300, hidden: true },
            ],
            autoGenerateColumns: false,
            width: 'auto',
            dataSource: [],
            features: [{ name: 'Resizing', allowDoubleClickToResize: false }],
        });

        expect(() => $grid.igGridResizing('resize', 'ProductNumber', 600)).toThrow(new Error(
            'There is no visible column for the specified key. The showColumn() method should be used on the column before trying to resize it.',
        ));
    });

    // Bug 220563: with showHeader: false the resize method threw.
    it('resizes a column of a grid without a header', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            showHeader: false,
            width: '800px',
            height: '400px',
            autofitLastColumn: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '150px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '*' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '150px' },
            ],
            dataSource: products(),
            features: [{ name: 'Resizing' }],
        });

        $grid.igGridResizing('resize', 0, 200);

        expect($grid.igGrid('option', 'columns')[0].width).toBe('200px');
        expect(colStyleWidths($grid)[0]).toBe('200px');
    });

    describe('width in percent (task 208878)', () => {
        it('resizes a column to a share of a grid whose width is in %, within its minimum and maximum width', async () => {
            const parent = $('<div style="width: 800px"></div>').appendTo(fixture())[0];
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '100%',
                height: '500px',
                columns: productColumns(['15%', '25%', '15%', '5%', '5%', '5%', '5%', '5%', '20%']),
                dataSource: products(),
                features: [{ name: 'Resizing', columnSettings: [{ columnIndex: 0, minimumWidth: '10%', maximumWidth: '50%' }] }],
            }, { parent });
            const headers = $grid.igGrid('headersTable');
            /** The width option of ProductID, which is in %; its header <col> has the same width. */
            const productIdWidth = () => {
                const width = $grid.igGrid('option', 'columns')[0].width;
                expect(width).toMatch(/%$/);
                expect(parseFloat(colStyleWidths(headers)[0]), 'header <col> width').toBeCloseTo(parseFloat(width), 3);
                return parseFloat(width);
            };

            $grid.igGridResizing('resize', 0, '50%');
            expect(Math.abs(productIdWidth() - 50), '50%').toBeLessThanOrEqual(1);

            // Above the maximum of 50%.
            $grid.igGridResizing('resize', 0, '60%');
            expect(Math.abs(productIdWidth() - 50), '60% asked').toBeLessThanOrEqual(1);

            // Below the minimum of 10%.
            $grid.igGridResizing('resize', 0, '5%');
            expect(Math.abs(productIdWidth() - 10), '5% asked').toBeLessThanOrEqual(1);
        });

        it('resizes a column to a share of a grid whose width is in pixels, within its minimum and maximum width', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '1200px',
                height: '500px',
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                columns: productColumns(['40px', '200px', '150px', '100px', '150px', '150px', '150px', '100px', '150px']),
                dataSource: products(),
                features: [{ name: 'Resizing', columnSettings: [{ columnIndex: 0, minimumWidth: '20%', maximumWidth: '50%' }] }],
            });
            /**
             * Resizes ProductID to a width in % and returns that share (px) of the width the rows of
             * the virtual grid had before; their width follows the columns, so it changes every time.
             */
            const resizeTo = (width, share = parseFloat(width)) => {
                const rowsWidth = $grid.width();
                $grid.igGridResizing('resize', 0, width);
                return Math.floor((share * rowsWidth) / 100);
            };
            const productIdWidth = () => {
                const width = $grid.igGrid('option', 'columns')[0].width;
                expect(colStyleWidths($grid.igGrid('headersTable'))[0], 'header <col> width').toBe(width);
                return parseInt(width, 10);
            };

            let expected = resizeTo('30%');
            expect(productIdWidth(), '30%').toBe(expected);

            // Above the maximum of 50%.
            expected = resizeTo('60%', 50);
            expect(productIdWidth(), '60% asked').toBe(expected);

            // Below the minimum of 20%.
            expected = resizeTo('5%', 20);
            expect(productIdWidth(), '5% asked').toBe(expected);
        });

        // Bug 225962: resizing a column of a grid with widths in % changed the width of a column
        // that cannot be resized.
        it('leaves a column that cannot be resized alone and takes the width from the others evenly', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '100%',
                height: '500px',
                primaryKey: 'ProductID',
                columns: productColumns(['10%', '20%', '20%', '20%', '20%', '10%']),
                dataSource: products(),
                features: [{ name: 'Resizing', columnSettings: [{ columnKey: 'ProductID', allowResizing: false }] }],
            });

            $grid.igGridResizing('resize', 'Name', '30%');

            const widths = colNumbers($grid);
            expect(colStyleWidths($grid)[0], 'ProductID').toBe('10%');
            expect(Math.abs(widths[1] - 30), 'Name: 30%').toBeLessThanOrEqual(0.5);
            // Name took about 10% more, and each of the four columns after it gave a quarter of that.
            expect(widths.slice(2).map((width) => Math.round(width * 10) / 10)).toEqual([17.5, 17.5, 17.5, 7.5]);
            const given = widths.slice(2).map((width, index) => [20, 20, 20, 10][index] - width);
            expect(given.map((share) => share.toFixed(2)), 'given by each').toEqual(Array(4).fill((given[0]).toFixed(2)));
            expect(widths.reduce((sum, width) => sum + width, 0)).toBeCloseTo(100, 2);
        });
    });
});
