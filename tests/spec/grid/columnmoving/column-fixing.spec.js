// igGridColumnMoving with igGridColumnFixing: moving inside the fixed and the unfixed area, and moving
// a column (or a group) from one area into the other, which fixes or unfixes it.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, rowTexts } from '#harness';
import { products, stock } from './data.js';
import { cellKeys, headerCell, headerKeys, headerRows, hiddenColumnIndicators, moveColumn } from './moving.js';

await loadIgnite({ modules: ['igGridColumnMoving', 'igGridColumnFixing', 'igGridMultiColumnHeaders', 'igGridHiding'] });

/** Each column of the `columns` option with whether it is fixed: `'ProductID fixed'`, `'Empty3'`. */
function fixedState($grid) {
    return $grid.igGrid('option', 'columns').map(({ key, fixed }) => (fixed ? `${key} fixed` : key));
}

/** The texts of the first data row's cells in the fixed area. */
function fixedRowTexts($grid) {
    return rowTexts($grid.igGrid('fixedTable').children('tbody').children('tr').first());
}

describe('igGridColumnMoving with igGridColumnFixing', () => {
    it('moves a column inside the fixed area and a group inside the unfixed area', async () => {
        const $grid = await createGrid({
            dataSource: stock(),
            primaryKey: 'ProductID',
            width: '600px',
            height: '250px',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Fixed Group', key: 'FG', group: [
                    { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '75px' },
                    { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '75px' },
                ] },
                { headerText: 'Empty 3', key: 'Empty3', dataType: 'string', width: '200px' },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '200px' },
                // Groups without a key get the identifiers '0' and '1', in order.
                { headerText: 'Multicolumn Header', group: [
                    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '200px' },
                    { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '200px' },
                ] },
                { headerText: 'Empty', group: [
                    { headerText: 'Empty 1', key: 'Empty1', dataType: 'string', width: '200px' },
                    { headerText: 'Empty 2', key: 'Empty2', dataType: 'string', width: '200px' },
                ] },
            ],
            features: [
                { name: 'ColumnMoving' },
                { name: 'MultiColumnHeaders' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'FG', isFixed: true }, { columnKey: 'Empty3', isFixed: true }] },
            ],
        });
        const unfixed = [['ProductDescription', '0', '1'], ['UnitPrice', 'DateAdded', 'Empty1', 'Empty2']];
        expect(headerRows($grid)).toEqual(unfixed);

        await moveColumn($grid, 'ProductID', 'UnitsInStock', true);

        expect(headerRows($grid, { fixed: true })).toEqual([['FG', 'Empty3'], ['UnitsInStock', 'ProductID']]);
        expect(cellKeys($grid, { fixed: true })).toEqual(['UnitsInStock', 'ProductID', 'Empty3']);
        expect(fixedRowTexts($grid)).toEqual(['385', '1', '']);
        expect(headerRows($grid)).toEqual(unfixed);

        await moveColumn($grid, '1', 'ProductDescription', false);

        expect(headerRows($grid)).toEqual([['1', 'ProductDescription', '0'], ['Empty1', 'Empty2', 'UnitPrice', 'DateAdded']]);
        expect(cellKeys($grid)).toEqual(['Empty1', 'Empty2', 'ProductDescription', 'UnitPrice', 'DateAdded']);
        expect(headerRows($grid, { fixed: true })).toEqual([['FG', 'Empty3'], ['UnitsInStock', 'ProductID']]);
    });

    /** Eight columns of stock with continuous virtualization; nothing fixed until a test fixes it. */
    function stockGrid() {
        return createGrid({
            virtualizationMode: 'continuous',
            dataSource: stock(),
            primaryKey: 'ProductID',
            width: '600px',
            height: '250px',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '130px' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '120px' },
                { headerText: 'Empty 3', key: 'Empty3', dataType: 'string', width: '120px' },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '200px' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '160px' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '110px' },
                { headerText: 'Empty 1', key: 'Empty1', dataType: 'string', width: '120px' },
                { headerText: 'Empty 2', key: 'Empty2', dataType: 'string', width: '170px' },
            ],
            features: [{ name: 'ColumnMoving' }, { name: 'ColumnFixing' }],
        });
    }

    // Bug 189706: a column moved into the fixed area could not be unfixed on its own.
    it('unfixes a column that was moved in front of a fixed column, and only that column', async () => {
        const $grid = await stockGrid();
        $grid.igGridColumnFixing('fixColumn', 'ProductID');
        await moveColumn($grid, 'UnitsInStock', 'ProductID', false, true);
        expect(headerKeys($grid, { fixed: true })).toEqual(['UnitsInStock', 'ProductID']);

        $grid.igGridColumnFixing('unfixColumn', 'UnitsInStock');

        expect($grid.igGrid('hasFixedColumns')).toBe(true);
        expect($grid.igGrid('isFixedColumn', 'ProductID')).toBe(true);
        expect($grid.igGrid('isFixedColumn', 'UnitsInStock')).toBe(false);
        expect(fixedState($grid).slice(0, 3)).toEqual(['ProductID fixed', 'UnitsInStock', 'Empty3']);
        expect(headerKeys($grid, { fixed: true })).toEqual(['ProductID']);
        expect(headerKeys($grid).slice(0, 2)).toEqual(['UnitsInStock', 'Empty3']);
    });

    // Bug 189717: moving a column from further right in front of a fixed column did not fix it.
    it('fixes a column from further right that is moved in front of a fixed column', async () => {
        const $grid = await stockGrid();
        $grid.igGridColumnFixing('fixColumn', 'ProductID');
        await moveColumn($grid, 'UnitsInStock', 'Empty3', true, true);

        await moveColumn($grid, 'ProductDescription', 'ProductID', false, true);

        expect($grid.igGrid('hasFixedColumns')).toBe(true);
        expect($grid.igGrid('isFixedColumn', 'ProductID')).toBe(true);
        expect($grid.igGrid('isFixedColumn', 'ProductDescription')).toBe(true);
        expect(fixedState($grid).slice(0, 4)).toEqual(['ProductDescription fixed', 'ProductID fixed', 'Empty3', 'UnitsInStock']);
        expect(headerKeys($grid, { fixed: true })).toEqual(['ProductDescription', 'ProductID']);
        expect(headerKeys($grid).slice(0, 2)).toEqual(['Empty3', 'UnitsInStock']);
        expect(fixedRowTexts($grid)).toEqual(['hcupquwaf oh', '1']);
    });

    // Bug 244574: after a group with a hidden column was moved into the fixed area, the hidden-column
    // indicator was in the wrong place and the group header had its indicator container twice.
    // Known bug JQ4-PUSH-HIDING, #97 (Tests/README.md): on jQuery 4 igGridHiding throws
    // "fHCells.push is not a function" when the group is moved into the fixed area.
    it('keeps the indicators of a group with a hidden column that is moved into the fixed area', async () => {
        const $grid = await createGrid({
            dataSource: products(),
            width: '800px',
            height: '600px',
            defaultColumnWidth: 200,
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', template: 'Product: ${Name}' },
                { headerText: 'Product Data', key: 'ProductData', group: [
                    { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool' },
                    { headerText: 'Sell Start Date', key: 'SellStartDate', dataType: 'date', hidden: true },
                ] },
                { headerText: 'Price', key: 'ListPrice', dataType: 'number' },
            ],
            features: [
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
                { name: 'ColumnMoving' },
                { name: 'MultiColumnHeaders' },
                { name: 'Hiding' },
            ],
        });

        await moveColumn($grid, 'ProductData', 'ProductID', false, true);
        await moveColumn($grid, 'ProductData', 'ProductID', true, true);

        expect(headerKeys($grid, { fixed: true })).toEqual(['ProductID', 'ProductData']);
        expect(headerCell($grid, 'ProductData').find('.ui-iggrid-indicatorcontainer')).toHaveLength(1);
        expect(hiddenColumnIndicators($grid, 'MakeFlag')).toEqual(['right']);
        expect(cellKeys($grid, { fixed: true })).toEqual(['ProductID', 'MakeFlag']);
    });

    // Bug 252722: with multi-column headers, the fixed cells showed the wrong values after a column was
    // moved in front of a fixed column.
    it('shows the moved column values in the fixed cells with multi-column headers', async () => {
        const $grid = await createGrid({
            width: '1500px',
            defaultColumnWidth: '130px',
            primaryKey: 'ProductID',
            dataSource: [{ ProductID: 1, ProductName: 'ProductName 1', StartDate: '2016/12/13', CODE_StartCode: 1, CODE_EndCode: 2 }],
            autoGenerateColumns: false,
            columns: [
                { key: 'ProductID', dataType: 'number', headerText: 'Id' },
                { key: 'ProductName', dataType: 'string', headerText: 'Name' },
                { headerText: 'Code', group: [
                    { key: 'CODE_StartCode', dataType: 'number', headerText: 'StartCode' },
                    { key: 'CODE_EndCode', dataType: 'number', headerText: 'EndCode' },
                ] },
                { key: 'StartDate', dataType: 'date', headerText: 'Date' },
            ],
            features: [
                { name: 'ColumnMoving' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
                { name: 'MultiColumnHeaders' },
            ],
        });

        await moveColumn($grid, 'ProductName', 'ProductID', false, true);

        expect(headerKeys($grid, { fixed: true })).toEqual(['ProductName', 'ProductID']);
        expect(fixedRowTexts($grid)).toEqual(['ProductName 1', '1']);
        expect(cellKeys($grid)).toEqual(['CODE_StartCode', 'CODE_EndCode', 'StartDate']);
    });
});
