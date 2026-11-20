// igGrid columnCssClass and headerCssClass: which cells get the classes, with templates, after
// binding again, after moving columns, in fixed columns and with persisted selection.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['igGridColumnMoving', 'igGridColumnFixing', 'igGridSelection'] });

const HEADER_CLASS = 'blue-text';
const COLUMN_CLASS = 'red-background';

function records() {
    return [
        { ProductID: 1, UnitsInStock: 385, ProductDescription: 5, UnitPrice: 358.74, DateAdded: '2004-06-20T20:18:20.469' },
        { ProductID: 2, UnitsInStock: 602, ProductDescription: 3, UnitPrice: 140.28, DateAdded: '2000-02-21T22:56:16.331' },
        { ProductID: 3, UnitsInStock: 608, ProductDescription: 3, UnitPrice: 567.43, DateAdded: '2002-04-21T09:06:07.142' },
        { ProductID: 4, UnitsInStock: 402, ProductDescription: 2, UnitPrice: 785.99, DateAdded: '2001-03-27T03:57:27.373' },
    ];
}

/** UnitPrice has the column class (and `unitPrice` on top), DateAdded the header class. */
function columns(unitPrice = {}) {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'number' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: 'currency', columnCssClass: COLUMN_CLASS, ...unitPrice },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', headerCssClass: HEADER_CLASS },
    ];
}

function cssGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '200px',
        defaultColumnWidth: '100px',
        primaryKey: 'ProductID',
        columns: columns(),
        dataSource: records(),
        ...options,
    });
}

/** The header of a column and its data cells, in the table `$table` (the data table by default). */
function column($grid, key, $table = $grid) {
    const $header = $(`#${$grid.attr('id')}_${key}`);
    const $cells = $table.children('tbody').children('tr').children(`td[aria-describedby='${$grid.attr('id')}_${key}']`);
    return { $header, $cells, cellClasses: () => $cells.map((_, td) => $(td).hasClass(COLUMN_CLASS)).get(), cellHeaderClasses: () => $cells.map((_, td) => $(td).hasClass(HEADER_CLASS)).get() };
}

/** Checks that only the header of DateAdded has the header class and only the cells of UnitPrice the column class. */
function expectClasses($grid, $table) {
    const date = column($grid, 'DateAdded', $table);
    const price = column($grid, 'UnitPrice', $table);
    expect(date.$header.hasClass(HEADER_CLASS)).toBe(true);
    expect(date.$cells).toHaveLength(4);
    expect(date.cellHeaderClasses()).toEqual([false, false, false, false]);
    expect(price.$header.hasClass(COLUMN_CLASS)).toBe(false);
    expect(price.$cells).toHaveLength(4);
    expect(price.cellClasses()).toEqual([true, true, true, true]);
    if (!$table) {
        expect(column($grid, 'UnitsInStock').cellClasses()).toEqual([false, false, false, false]);
    }
}

describe('igGrid column CSS classes', () => {
    it('applies headerCssClass to the header only and columnCssClass to the data cells only', async () => {
        const $grid = await cssGrid();

        expectClasses($grid);
    });

    it('keeps the classes when the grid binds again', async () => {
        const $grid = await cssGrid();

        $grid.igGrid('dataBind');

        expectClasses($grid);
    });

    describe('with a column template', () => {
        const templated = (template) => cssGrid({ columns: columns({ headerCssClass: HEADER_CLASS, template }) });

        it('does not apply columnCssClass when the template renders the cell with a class of its own', async () => {
            const $grid = await templated("<td class='other-class'>${UnitPrice}</td>");
            const price = column($grid, 'UnitPrice');

            expect(price.$header.hasClass(HEADER_CLASS)).toBe(true);
            expect(price.$cells.map((_, td) => $(td).hasClass('other-class')).get()).toEqual([true, true, true, true]);
            expect(price.cellClasses()).toEqual([false, false, false, false]);
        });

        it('does not apply columnCssClass when the template renders the cell without a class', async () => {
            const $grid = await templated("<td><span class='other-class'>${UnitPrice}</span></td>");
            const price = column($grid, 'UnitPrice');

            expect(price.$header.hasClass(HEADER_CLASS)).toBe(true);
            expect(price.$cells.children('span.other-class')).toHaveLength(4);
            expect(price.cellClasses()).toEqual([false, false, false, false]);
        });

        it('applies columnCssClass when the template renders the content of the cell', async () => {
            const $grid = await templated("<span class='other-class'>${UnitPrice}</span>");
            const price = column($grid, 'UnitPrice');

            expect(price.$header.hasClass(HEADER_CLASS)).toBe(true);
            expect(price.$cells.children('span.other-class')).toHaveLength(4);
            expect(price.cellClasses()).toEqual([true, true, true, true]);
        });

        it('applies columnCssClass when the template renders the content of the cell in a grid with fixed row virtualization', async () => {
            const $grid = await cssGrid({
                rowVirtualization: true,
                virtualizationMode: 'fixed',
                columns: columns({ headerCssClass: HEADER_CLASS, template: "<span class='other-class'>${UnitPrice}</span>" }),
            });
            const price = column($grid, 'UnitPrice');

            expect(price.$header.hasClass(HEADER_CLASS)).toBe(true);
            expect(price.$cells.length).toBeGreaterThan(0);
            expect(price.cellClasses().every(Boolean)).toBe(true);
        });
    });

    it('keeps the classes on the right cells when columns are moved in the DOM and by rendering again', async () => {
        const $grid = await cssGrid();

        $grid.igGrid('moveColumn', 'UnitPrice', 'DateAdded', true, true);
        expect($grid.igGrid('option', 'columns').map(({ key }) => key).slice(-2)).toEqual(['DateAdded', 'UnitPrice']);
        expectClasses($grid);

        $grid.igGrid('moveColumn', 'DateAdded', 'ProductID', false, false);
        expect($grid.igGrid('option', 'columns')[0].key).toBe('DateAdded');
        expectClasses($grid);
    });

    it('applies the classes to fixed columns', async () => {
        const $grid = await cssGrid({
            defaultColumnWidth: '200px',
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'UnitPrice', isFixed: true }, { columnKey: 'DateAdded', isFixed: true }] }],
        });
        const $fixed = $grid.igGrid('fixedTable');
        expect($fixed.attr('id')).toBe(`${$grid.attr('id')}_fixed`);

        expectClasses($grid, $fixed);
    });

    it('keeps the classes of a cell whose selection is restored after binding again', async () => {
        const $grid = await cssGrid({ features: [{ name: 'Selection', mode: 'cell' }] });

        $grid.igGridSelection('selectCellById', 1, 'UnitPrice');
        $grid.igGrid('dataBind');

        expect($grid.igGrid('cellById', 1, 'UnitPrice').hasClass('ui-iggrid-selectedcell')).toBe(true);
        expectClasses($grid);
    });
});
