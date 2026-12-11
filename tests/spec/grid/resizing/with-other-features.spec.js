// igGridResizing with other features and grid options: multi-column headers (a group's handle
// resizes the columns under it), column fixing in a grid created while hidden, igGridUpdating (a
// resize cancelled to keep a cell in edit mode) and a caption that follows the grid's width.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite, recordEvents } from '#harness';
import { colStyleWidths, columnTables, dragColumnEdgeTo, dragResizeHandleBy, headerCell, resizeHandle } from './resizing.js';
import { products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridResizing', 'igGridMultiColumnHeaders', 'igGridColumnFixing', 'igGridUpdating'] });

/** Product columns under two multi-column headers, ProductIdentifiers (40 + 200 + 150px) and ProductDetails. */
function groupedColumns() {
    return [
        {
            headerText: 'Product Identifiers', key: 'ProductIdentifiers', group: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '40px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '150px' },
            ],
        },
        { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '100px' },
        { headerText: 'Finished Goods', key: 'FinishedGoodsFlag', dataType: 'bool', width: '150px' },
        {
            headerText: 'Product Details', key: 'ProductDetails', group: [
                { headerText: 'Safety Stock Level', key: 'SafetyStockLevel', dataType: 'number', width: '150px' },
                { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number', width: '150px' },
                { headerText: 'Days To Manufacture', key: 'DaysToManufacture', dataType: 'number', width: '200px' },
                { headerText: 'Sell Start Date', key: 'SellStartDate', dataType: 'date', width: '150px' },
            ],
        },
    ];
}

function groupedGrid(deferredResizing) {
    return createGrid({
        autoGenerateColumns: false,
        width: '1200px',
        height: '500px',
        columns: groupedColumns(),
        dataSource: products(),
        features: [{ name: 'Resizing', deferredResizing }, { name: 'MultiColumnHeaders' }],
    });
}

/** The total width (px) of the first `count` columns in each of `columnTables`, by role. */
function widthOfFirstColumns($grid, count) {
    return Object.fromEntries(Object.entries(columnTables($grid)).map(([role, $table]) => [
        role, colStyleWidths($table).slice(0, count).reduce((sum, width) => sum + parseInt(width, 10), 0),
    ]));
}

describe('igGridResizing with multi-column headers', () => {
    it('resizes the columns of a group to where its handle is dropped, with deferredResizing', async () => {
        const $grid = await groupedGrid(true);

        // The group's three columns share the width evenly: 369 = 3 × 123.
        await dragColumnEdgeTo($grid, 'ProductIdentifiers', 369);

        expect(widthOfFirstColumns($grid, 3)).toEqual(Object.fromEntries(Object.keys(columnTables($grid)).map((role) => [role, 369])));
        expect(headerCell($grid, 'ProductIdentifiers')[0].offsetWidth).toBe(369);
    });

    it('resizes the columns of a group while its handle is dragged', async () => {
        const $grid = await groupedGrid(false);
        const groupWidths = [];
        $grid.on('iggridresizingcolumnresized', () => groupWidths.push(widthOfFirstColumns($grid, 3).body));

        await dragColumnEdgeTo($grid, 'ProductIdentifiers', 369);

        expect(widthOfFirstColumns($grid, 3)).toEqual(Object.fromEntries(Object.keys(columnTables($grid)).map((role) => [role, 369])));
        expect(groupWidths.length, 'resized events').toBeGreaterThan(1);
        expect(groupWidths[0], 'narrower after the first move').toBeLessThan(390);
        expect(groupWidths.at(-1)).toBe(369);
    });

    // Bug 223156: columns under multi-column headers could not be resized in Chrome.
    it('resizes a column under a multi-column header with the resize method', async () => {
        const $grid = await groupedGrid(false);

        $grid.igGridResizing('resize', 'Name', 400);

        expect(colStyleWidths($grid.igGrid('headersTable'))[1]).toBe('400px');
        expect(headerCell($grid, 'Name')[0].offsetWidth).toBe(400);
        expect($grid.igGrid('columnByKey', 'Name').width).toBe('400px');
    });
});

describe('igGridResizing with column fixing', () => {
    // Bug 219935: with multi-column headers and a fixed column, a grid created while it was hidden
    // could not be resized.
    it('resizes a fixed column of a grid with multi-column headers that was created while hidden', async () => {
        const $hidden = $('<div style="display: none"></div>').appendTo(fixture());
        const $grid = await createGrid({
            primaryKey: 'ID',
            dataSource: [
                { ID: 1, name: 'John Smith', age: 45, sex: 'male' },
                { ID: 2, name: 'Mary Johnson', age: 32, sex: 'female' },
                { ID: 3, name: 'Bob Ferguson', age: 27, sex: 'male' },
            ],
            autoGenerateColumns: false,
            width: 400,
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: 100 },
                {
                    headerText: 'PersonalData', key: 'PersonalData', group: [
                        { headerText: 'name', key: 'name', width: 100 },
                        { headerText: 'age', key: 'age', width: 100 },
                        { headerText: 'sex', key: 'sex', width: 100 },
                    ],
                },
            ],
            features: [
                { name: 'MultiColumnHeaders' },
                { name: 'Resizing' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ID', isFixed: true }] },
            ],
        }, { parent: $hidden[0] });

        $hidden.css('display', '');
        $grid.igGridColumnFixing('checkAndSyncHeights');

        for (const key of ['ID', 'PersonalData', 'name', 'age', 'sex']) {
            expect(resizeHandle($grid, key), `resize handle of ${key}`).toHaveLength(1);
        }

        await dragColumnEdgeTo($grid, 'ID', 130);

        expect(colStyleWidths($grid.igGrid('fixedBodyContainer').children('table'))).toEqual(['130px']);
        expect(headerCell($grid, 'ID')[0].offsetWidth).toBe(130);
    });
});

describe('igGridResizing with igGridUpdating', () => {
    // Bug 251090: a resize could not be cancelled to keep the cell being edited, and what the user
    // had typed.
    it('keeps the cell in edit mode when columnResizing cancels the resize', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ProductID',
            autoCommit: true,
            width: '1000px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string' },
                { headerText: 'Safety Stock Level', key: 'SafetyStockLevel', dataType: 'number' },
            ],
            dataSource: products().slice(0, 6),
            features: [
                { name: 'Updating', editMode: 'cell' },
                {
                    name: 'Resizing',
                    deferredResizing: true,
                    columnResizing: (_, ui) => !ui.owner.element.igGridUpdating('isEditing'),
                },
            ],
        });
        const width = headerCell($grid, 'Name')[0].offsetWidth;
        const fired = recordEvents($grid, ['iggridresizingcolumnresizing', 'iggridresizingcolumnresized']);
        $grid.igGridUpdating('startEdit', 1, 'Name');
        $grid.igGridUpdating('setCellValue', 1, 'Name', 'test');

        await dragResizeHandleBy($grid, 'Name', 30);

        expect(fired.map(({ type }) => type), 'events').toEqual(['iggridresizingcolumnresizing']);
        expect(headerCell($grid, 'Name')[0].offsetWidth, 'Name width').toBe(width);
        expect($grid.igGridUpdating('isEditing'), 'still editing').toBe(true);
    });
});

describe('igGridResizing with a caption', () => {
    it('keeps the caption as wide as a grid without a width when its columns are resized', async () => {
        const captionHtml = '<span>Caption test</span>';
        const $grid = await createGrid({
            caption: captionHtml,
            autoGenerateColumns: false,
            height: '400px',
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '100px' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '100px' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '100px' },
            ],
            dataSource: products().slice(0, 1),
            features: [{ name: 'Resizing' }],
        });
        const $container = $grid.igGrid('container');
        const $caption = $(`#${$grid.attr('id')}_caption`);

        $grid.igGridResizing('resize', 'Name', 400);

        expect($container.children().first().attr('id')).toBe(`${$grid.attr('id')}_caption`);
        expect($caption.html()).toBe(captionHtml);
        expect(Math.round($caption.outerWidth()), 'caption').toBe(700);
        expect($container.outerWidth(), 'grid').toBe(700);

        $grid.igGridResizing('resize', 'Name', 50);

        expect(Math.round($caption.outerWidth()), 'caption').toBe(350);
        expect($container.outerWidth(), 'grid').toBe(350);
        expect(Math.round($container.outerHeight()), 'grid height').toBe(400);
    });
});
