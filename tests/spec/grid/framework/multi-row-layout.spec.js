// igGrid multi-row layout (columns with rowIndex/columnIndex/rowSpan/colSpan): the rows and cells it
// renders for a record and for the headers, column widths, navigation indexes, the API and events.
import { describe, expect, it } from 'vitest';
import { click, createGrid, hover, loadIgnite, recordEvents } from '#harness';
import { rightClick } from './framework.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

/** Ten records; the first two are the ones the old tests checked cell by cell. */
function records() {
    return [
        { ProductID: 1, UnitsInStock: 385, ProductDescription: 'hcupquwaf oh', UnitPrice: 358.74353459046387, DateAdded: '2004-06-20T20:18:20.469', InStock: true },
        { ProductID: 2, UnitsInStock: 602, ProductDescription: 'eliyoqfqfei', UnitPrice: 140.2894189303226, DateAdded: '2000-02-21T20:56:16.331', InStock: true },
        ...Array.from({ length: 8 }, (_, index) => ({
            ProductID: index + 3, UnitsInStock: 100 + index, ProductDescription: `product ${index + 3}`, UnitPrice: 10.5 + index, DateAdded: '2003-09-08T02:56:00.786', InStock: index % 2 === 0,
        })),
    ];
}

function mrlGrid(columns) {
    return createGrid({
        dataSource: records(),
        width: '800px',
        height: '600px',
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        columns,
        autofitLastColumn: false,
    });
}

/**
 * Row 0: ProductID, UnitPrice, DateAdded, InStock (two rows high).
 * Row 1: UnitsInStock, ProductDescription (two columns wide).
 */
function twoRowLayout(navigationIndexes = {}) {
    const nav = (key) => (key in navigationIndexes ? { navigationIndex: navigationIndexes[key] } : {});
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', rowIndex: 0, columnIndex: 0, ...nav('ProductID') },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', rowIndex: 1, columnIndex: 0, ...nav('UnitsInStock') },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', rowIndex: 1, columnIndex: 1, colSpan: 2, ...nav('ProductDescription') },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##', rowIndex: 0, columnIndex: 1, ...nav('UnitPrice') },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', rowIndex: 0, columnIndex: 2, ...nav('DateAdded') },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool', rowIndex: 0, columnIndex: 3, rowSpan: 2, ...nav('InStock') },
    ];
}

const unbound = (key, value, layout) => ({ headerText: key, key, unbound: true, dataType: 'string', formula: () => value, ...layout });

/**
 * Seven rows per record:
 * 0: ProductID (20%) | UnitPrice ×4
 * 1: UnitsInStock ×2 | DateAdded ×2 | Unbound (two rows high)
 * 2: ProductDescription ×3 | InStock (10%)
 * 3: Unbound1 ×5
 * 4: Unbound2 ×4 | Unbound3 (20%, two rows high)
 * 5: Unbound4 (50%, ×2, two rows high) | Unbound5 ×2
 * 6: Unbound6 ×3
 */
function sevenRowLayout({ unbound5Width } = {}) {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', rowIndex: 0, columnIndex: 0, width: '20%' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##', rowIndex: 0, columnIndex: 1, colSpan: 4 },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', rowIndex: 1, columnIndex: 0, colSpan: 2 },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', rowIndex: 1, columnIndex: 2, colSpan: 2 },
        unbound('Unbound', 'Unbound Value', { rowIndex: 1, columnIndex: 4, colSpan: 1, rowSpan: 2 }),
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', rowIndex: 2, columnIndex: 0, colSpan: 3 },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool', rowIndex: 2, columnIndex: 3, width: '10%' },
        unbound('Unbound1', 'Unbound 1 Value', { rowIndex: 3, columnIndex: 0, colSpan: 5 }),
        unbound('Unbound2', 'Unbound 2 Value', { rowIndex: 4, columnIndex: 0, colSpan: 4 }),
        unbound('Unbound3', 'Unbound 3 Value', { rowIndex: 4, columnIndex: 4, colSpan: 1, rowSpan: 2, width: '20%' }),
        unbound('Unbound4', 'Unbound 4 Value', { rowIndex: 5, columnIndex: 0, colSpan: 2, rowSpan: 2, width: '50%' }),
        unbound('Unbound5', 'Unbound 5 Value', { rowIndex: 5, columnIndex: 2, colSpan: 2, ...(unbound5Width ? { width: unbound5Width } : {}) }),
        unbound('Unbound6', 'Unbound 6 Value', { rowIndex: 6, columnIndex: 2, colSpan: 3 }),
    ];
}

/**
 * The widths the grid set on the `<col>`s of the headers table. (The old test read the computed
 * width, which browsers no longer report as set for a `<col>`: the table stretches its columns.)
 */
function colGroupWidths($grid) {
    return $(`#${$grid.attr('id')}_headers`).find('colgroup').children().map((_, col) => col.style.width).get();
}

/** The width each column definition ended up with. */
function columnWidths($grid) {
    return $grid.data('igGrid').options.columns.map(({ width }) => width ?? null);
}

describe('igGrid multi-row layout', () => {
    it('renders the rows and cells of the layout, with their spans, for a record and for the headers', async () => {
        const $grid = await mrlGrid(twoRowLayout());

        for (const $rows of [$grid.find("tr[data-id='1']"), $grid.igGrid('headersTable').find('tr')]) {
            expect($rows).toHaveLength(2);
            expect($rows.eq(0).children()).toHaveLength(4);
            expect($rows.eq(1).children()).toHaveLength(2);
            expect($rows.eq(0).children().eq(3).attr('rowspan')).toBe('2');
            expect($rows.eq(1).children().eq(1).attr('colspan')).toBe('2');
        }
    });

    it('shows the hover style on every cell of the record under the pointer', async () => {
        const $grid = await mrlGrid(twoRowLayout());
        const $record = $grid.find("tr[data-id='2']");

        await hover($record.eq(1).children().first());

        expect($record.children().map((_, td) => $(td).hasClass('ui-state-hover')).get()).toEqual([true, true, true, true, true, true]);
        expect($grid.find("tr[data-id='1']").children('.ui-state-hover')).toHaveLength(0);
    });

    // Bug 240812
    it('throws when a column is hidden', async () => {
        const columns = twoRowLayout();
        columns[0].hidden = true;

        await expect(mrlGrid(columns)).rejects.toThrow($.ig.locale.en.Grid.multiRowLayoutHidingNotSupported);
    });

    describe('column widths', () => {
        // `colGroups`: the widths of the grid's columns (one per columnIndex), '' where the grid sets
        // none (the old test read '0px' there); `widths`: the width each column definition ends up
        // with, computed from the others where it has none (in pixels, as a number), or null where that
        // cannot be done.
        it.each([
            {
                name: 'pixels - basic: one cell over two',
                columns: [
                    { key: 'ProductID', rowIndex: 1, columnIndex: 0, width: '100px' },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 2, width: '300px' },
                    { key: 'UnitPrice', rowIndex: 1, columnIndex: 1 },
                ],
                colGroups: ['100px', '200px'],
                widths: ['100px', '300px', 200],
            },
            {
                name: 'pixels - basic: one cell over three',
                columns: [
                    { key: 'ProductID', rowIndex: 1, columnIndex: 0, width: '100px' },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 3, width: '300px' },
                    { key: 'UnitPrice', rowIndex: 1, columnIndex: 1, colSpan: 2 },
                ],
                colGroups: ['100px', '100px', '100px'],
                widths: ['100px', '300px', 200],
            },
            {
                name: 'pixels - basic: the spanning cell computed',
                columns: [
                    { key: 'ProductID', rowIndex: 1, columnIndex: 0, width: '100px' },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 3 },
                    { key: 'UnitPrice', rowIndex: 1, columnIndex: 1, colSpan: 2, width: '200px' },
                ],
                colGroups: ['100px', '100px', '100px'],
                widths: ['100px', 300, '200px'],
            },
            {
                name: 'pixels - basic: not enough widths',
                columns: [
                    { key: 'ProductID', rowIndex: 1, columnIndex: 0 },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 3 },
                    { key: 'UnitPrice', rowIndex: 1, columnIndex: 1, colSpan: 2, width: '200px' },
                ],
                colGroups: ['', '100px', '100px'],
                widths: [null, null, '200px'],
            },
            {
                name: 'pixels - basic 2: three rows',
                columns: [
                    { key: 'ProductID', rowIndex: 2, columnIndex: 0, width: '200px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, width: '300px', colSpan: 2 },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 4 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, width: '200px', colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 1, colSpan: 3 },
                ],
                colGroups: ['200px', '100px', '100px', '100px'],
                widths: ['200px', '300px', 500, '200px', 300],
            },
            {
                name: 'pixels - basic 2: the last row set',
                columns: [
                    { key: 'ProductID', rowIndex: 2, columnIndex: 0, width: '200px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, width: '300px', colSpan: 2 },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 4 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 1, colSpan: 3, width: '300px' },
                ],
                colGroups: ['200px', '100px', '100px', '100px'],
                widths: ['200px', '300px', 500, 200, '300px'],
            },
            {
                name: 'pixels - basic 2: not enough widths',
                columns: [
                    { key: 'ProductID', rowIndex: 2, columnIndex: 0, width: '200px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, width: '300px', colSpan: 2 },
                    { key: 'ProductDescription', rowIndex: 0, columnIndex: 0, colSpan: 4 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 1, colSpan: 3 },
                ],
                colGroups: ['200px', '100px', '', ''],
                widths: ['200px', '300px', null, null, null],
            },
            {
                name: 'pixels - simple: mixed strings and numbers',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '200px' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3 },
                    { key: 'UnitsInStock', rowIndex: 2, columnIndex: 3 },
                    { key: 'ProductDescription', rowIndex: 1, columnIndex: 0, colSpan: 3 },
                    { key: 'DateAdded', rowIndex: 2, columnIndex: 1, colSpan: 2, width: '600px' },
                    { key: 'InStock', rowIndex: 1, columnIndex: 3, width: 400 },
                    { key: 'Unbound', unbound: true, rowIndex: 2, columnIndex: 0 },
                ],
                colGroups: ['200px', '300px', '300px', '400px'],
                widths: ['200px', 1000, 400, 800, '600px', 400, '200px'],
            },
            {
                name: 'pixels - simple: numbers',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0 },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3, width: 1000 },
                    { key: 'UnitsInStock', rowIndex: 2, columnIndex: 3 },
                    { key: 'ProductDescription', rowIndex: 1, columnIndex: 0, colSpan: 3, width: 800 },
                    { key: 'DateAdded', rowIndex: 2, columnIndex: 1, colSpan: 2, width: 600 },
                    { key: 'InStock', rowIndex: 1, columnIndex: 3 },
                    { key: 'Unbound', unbound: true, rowIndex: 2, columnIndex: 0 },
                ],
                colGroups: ['200px', '300px', '300px', '400px'],
                widths: [200, 1000, 400, 800, 600, 400, 200],
            },
            {
                name: 'pixels - simple: equal spans',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0 },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3, width: 900 },
                    { key: 'UnitsInStock', rowIndex: 2, columnIndex: 3 },
                    { key: 'ProductDescription', rowIndex: 1, columnIndex: 0, colSpan: 3, width: 900 },
                    { key: 'DateAdded', rowIndex: 2, columnIndex: 1, colSpan: 2 },
                    { key: 'InStock', rowIndex: 1, columnIndex: 3 },
                    { key: 'Unbound', unbound: true, rowIndex: 2, columnIndex: 0 },
                ],
                colGroups: ['300px', '300px', '300px', '300px'],
                widths: [null, 900, null, 900, null, null, null],
            },
            {
                name: 'pixels - simple 2: five columns',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 2 },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 2, colSpan: 3, width: '800px' },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 4 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 0, colSpan: 2, width: '200px' },
                    { key: 'InStock', rowIndex: 2, columnIndex: 4, width: 300 },
                    { key: 'Unbound', unbound: true, rowIndex: 0, columnIndex: 3, colSpan: 2, width: '400px' },
                ],
                colGroups: ['100px', '100px', '400px', '100px', '300px'],
                widths: ['100px', 500, '800px', 700, '200px', 300, '400px'],
            },
            {
                name: 'pixels - simple 2: not enough widths',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 2 },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 2, colSpan: 3 },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 4 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 0, colSpan: 2, width: '200px' },
                    { key: 'InStock', rowIndex: 2, columnIndex: 4, width: 300 },
                    { key: 'Unbound', unbound: true, rowIndex: 0, columnIndex: 3, colSpan: 2, width: '400px' },
                ],
                colGroups: ['100px', '100px', '', '200px', '300px'],
                widths: ['100px', null, null, null, '200px', 300, '400px'],
            },
            {
                name: 'pixels - complex: widths from three rows',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, colSpan: 2 },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 3 },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3, width: '500px' },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2, width: 300 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 3, width: '200px' },
                ],
                colGroups: ['100px', '200px', '100px', '200px'],
                widths: ['100px', 300, 400, '500px', 300, '200px'],
            },
            {
                name: 'pixels - complex: other widths set',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, colSpan: 2, width: '200px' },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 3 },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3, width: '300px' },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 3, width: '100px' },
                ],
                colGroups: ['100px', '100px', '100px', '100px'],
                widths: ['100px', '200px', 300, '300px', 200, '100px'],
            },
            {
                name: 'pixels - complex: the first column of each row set',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, colSpan: 2, width: '300px' },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 3, width: '400px' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 3, width: '200px' },
                ],
                colGroups: ['100px', '200px', '100px', '200px'],
                widths: ['100px', '300px', '400px', 500, 300, '200px'],
            },
            {
                name: 'pixels - complex: not enough widths',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '100px' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, colSpan: 2, width: '300px' },
                    { key: 'ProductDescription', rowIndex: 2, columnIndex: 0, colSpan: 3, width: '400px' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, colSpan: 3 },
                    { key: 'DateAdded', rowIndex: 1, columnIndex: 2, colSpan: 2 },
                    { key: 'InStock', rowIndex: 2, columnIndex: 3 },
                ],
                colGroups: ['100px', '200px', '100px', ''],
                widths: ['100px', '300px', '400px', null, null, null],
            },
            {
                name: 'percent: two rows and an unbound row',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0, width: '20%' },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, width: '20%' },
                    { key: 'ProductDescription', rowIndex: 1, columnIndex: 1, colSpan: 2 },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1, width: '20%' },
                    { key: 'DateAdded', rowIndex: 0, columnIndex: 2, width: '20%' },
                    { key: 'InStock', rowIndex: 0, columnIndex: 3, rowSpan: 2 },
                    unbound('Unbound', 'Unbound Value', { width: '80%', rowIndex: 2, columnIndex: 0, colSpan: 4 }),
                ],
                colGroups: ['20%', '20%', '20%', '20%'],
                widths: ['20%', '20%', '40%', '20%', '20%', '20%', '80%'],
            },
            {
                name: 'percent: from fewer widths',
                columns: [
                    { key: 'ProductID', rowIndex: 0, columnIndex: 0 },
                    { key: 'UnitsInStock', rowIndex: 1, columnIndex: 0, width: '20%' },
                    { key: 'ProductDescription', rowIndex: 1, columnIndex: 1, colSpan: 2, width: '40%' },
                    { key: 'UnitPrice', rowIndex: 0, columnIndex: 1 },
                    { key: 'DateAdded', rowIndex: 0, columnIndex: 2 },
                    { key: 'InStock', rowIndex: 0, columnIndex: 3, rowSpan: 2, width: '20%' },
                    unbound('Unbound', 'Unbound Value', { rowIndex: 2, columnIndex: 0, colSpan: 4 }),
                ],
                colGroups: ['20%', '20%', '20%', '20%'],
                widths: ['20%', '20%', '40%', null, null, '20%', '80%'],
            },
            {
                name: 'percent: seven rows',
                columns: sevenRowLayout({ unbound5Width: '20%' }),
                colGroups: ['20%', '30%', '10%', '10%', '20%'],
                widths: ['20%', null, '50%', '20%', '20%', '60%', '10%', '90%', '70%', '20%', '50%', '20%', '40%'],
            },
            {
                name: 'percent: seven rows, not enough widths',
                columns: sevenRowLayout(),
                colGroups: ['20%', '30%', '', '10%', '20%'],
                widths: ['20%', null, '50%', null, '20%', null, '10%', null, null, '20%', '50%', null, null],
            },
        ])('in $name', async ({ columns, colGroups, widths }) => {
            const $grid = await mrlGrid(columns.map((column) => ({ headerText: column.key, dataType: column.unbound ? 'string' : undefined, ...column })));

            expect(colGroupWidths($grid)).toEqual(colGroups);
            expect(columnWidths($grid)).toEqual(widths);
        });
    });

    describe('navigation indexes', () => {
        /** The navigation index of every cell of record 1, row by row. */
        const navIndexes = ($grid) => $grid.igGrid('rowById', 1).map((_, tr) => [$(tr).children().map((__, td) => $(td).data('navindex')).get()]).get();

        it.each([
            ['all set', { ProductID: 0, UnitsInStock: 5, ProductDescription: 1, UnitPrice: 3, DateAdded: 2, InStock: 4 }, [[0, 3, 2, 4], [5, 1]]],
            // InStock repeats 0, which ProductID has: it gets the one that is left.
            ['one repeated', { ProductID: 0, UnitsInStock: 5, ProductDescription: 1, UnitPrice: 3, DateAdded: 2, InStock: 0 }, [[0, 3, 2, 4], [5, 1]]],
            // Without navigation indexes, the cells get them in the order of the browser's tab sequence.
            ['none set', {}, [[0, 1, 2, 3], [4, 5]]],
            ['some set', { UnitsInStock: 5, ProductDescription: 1, DateAdded: 2 }, [[0, 3, 2, 4], [5, 1]]],
        ])('renders the navigation indexes with %s', async (_, navigationIndexes, expected) => {
            const $grid = await mrlGrid(twoRowLayout(navigationIndexes));

            expect(navIndexes($grid)).toEqual(expected);
        });
    });

    describe('API', () => {
        it('rowAt and rowById return the rows of the layout', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const rowAt = (index) => $($grid.igGrid('rowAt', index));

            expect(rowAt(0).attr('data-id')).toBe('1');
            expect(rowAt(0).children('td').map((_, td) => $(td).text()).get()).toEqual(['1', '358.74']);
            expect(rowAt(1).attr('data-id')).toBe('1');
            expect(rowAt(1).children('td')).toHaveLength(3);
            expect(rowAt(1).children('td').first().text()).toBe('385');
            expect(rowAt(10).attr('data-id')).toBe('2');
            expect(rowAt(10).children('td').map((_, td) => $(td).text()).get()).toEqual(['Unbound 1 Value']);

            const $rows = $grid.igGrid('rowById', 1);
            expect($rows).toHaveLength(7);
            const texts = {};
            $rows.children('td').each((_, td) => {
                texts[$grid.igGrid('getColumnByTD', $(td)).column.key] = $(td).text();
            });
            expect(texts).toEqual({
                ProductID: '1', UnitPrice: '358.74', UnitsInStock: '385', DateAdded: $.ig.formatter(new Date('2004-06-20T20:18:20.469'), 'date'),
                Unbound: 'Unbound Value', ProductDescription: 'hcupquwaf oh', InStock: 'true',
                Unbound1: 'Unbound 1 Value', Unbound2: 'Unbound 2 Value', Unbound3: 'Unbound 3 Value', Unbound4: 'Unbound 4 Value', Unbound5: 'Unbound 5 Value', Unbound6: 'Unbound 6 Value',
            });
        });

        it('cellAt returns the same spanning cell for every column and row it covers', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const cellAt = (column, row) => $grid.igGrid('cellAt', column, row);

            expect($(cellAt(0, 0)).text()).toBe('1');
            // UnitPrice spans columns 1 to 4 of row 0; Unbound rows 1 and 2 of column 4.
            expect([cellAt(2, 0), cellAt(3, 0), cellAt(4, 0)]).toEqual([cellAt(1, 0), cellAt(1, 0), cellAt(1, 0)]);
            expect($(cellAt(1, 0)).text()).toBe('358.74');
            expect(cellAt(4, 2)).toBe(cellAt(4, 1));
            expect($(cellAt(4, 1)).text()).toBe('Unbound Value');
        });

        it('cellById, getCellText and getCellValue find the cells of a record by column key', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const date = new Date('2000-02-21T20:56:16.331');
            const expected = {
                ProductID: ['2', 2], UnitPrice: ['140.29', 140.2894189303226], UnitsInStock: ['602', 602], DateAdded: [$.ig.formatter(date, 'date'), date],
                Unbound: ['Unbound Value', 'Unbound Value'], ProductDescription: ['eliyoqfqfei', 'eliyoqfqfei'], InStock: ['true', true], Unbound1: ['Unbound 1 Value', 'Unbound 1 Value'],
            };
            expect($.ig.formatter(date, 'date')).toBe('2/21/2000');

            for (const [key, [text, value]] of Object.entries(expected)) {
                expect($($grid.igGrid('cellById', 2, key)).text(), `cellById ${key}`).toBe(text);
                expect($grid.igGrid('getCellText', 2, key), `getCellText ${key}`).toBe(text);
                expect($grid.igGrid('getCellValue', 2, key), `getCellValue ${key}`).toEqual(value);
            }
        });

        it('getElementInfo tells the record and column of a cell, and the record of a row', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const info = (element) => $grid.igGrid('getElementInfo', $(element));

            expect(info($grid.igGrid('cellAt', 0, 0))).toMatchObject({ rowId: 1, rowIndex: 0, recordIndex: 0, column: { key: 'ProductID' } });
            expect(info($grid.igGrid('cellAt', 1, 0))).toMatchObject({ rowId: 1, rowIndex: 0, recordIndex: 0, column: { key: 'UnitPrice' } });
            expect(info($grid.igGrid('cellAt', 2, 0))).toMatchObject({ rowId: 1, rowIndex: 0, recordIndex: 0, column: { key: 'UnitPrice' } });
            const rowInfo = info($grid.igGrid('rowAt', 8));
            expect(rowInfo).toMatchObject({ rowId: 2, rowIndex: 8, recordIndex: 1 });
            expect(rowInfo.column).toBeNull();
        });
    });

    describe('events', () => {
        it('cellClick tells the record, row and column of the clicked cell', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const fired = recordEvents($grid, ['iggridcellclick']);

            await click($grid.igGrid('cellAt', 4, 1));

            expect(fired).toHaveLength(1);
            expect(fired[0].ui).toMatchObject({ rowKey: 1, rowIndex: 1, colKey: 'Unbound' });
        });

        it('cellRightClick tells the record, row and column of the cell clicked with the right button', async () => {
            const $grid = await mrlGrid(sevenRowLayout());
            const fired = recordEvents($grid, ['iggridcellclick', 'iggridcellrightclick']);

            await rightClick($grid.igGrid('cellAt', 4, 1));

            expect(fired.map(({ type }) => type)).toEqual(['iggridcellrightclick']);
            expect(fired[0].ui).toMatchObject({ rowKey: 1, rowIndex: 1, colKey: 'Unbound' });
        });
    });
});
