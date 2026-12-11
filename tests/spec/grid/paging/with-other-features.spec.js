// igGridPaging together with other grid features: filtering, updating, column fixing and the
// multi-row layout.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite, renderedRecordIds, rowTexts } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';
import { pager } from './pager.js';

const $ = await loadIgnite({ modules: ['igGridPaging', 'igGridFiltering', 'igGridUpdating', 'igGridColumnFixing'] });

const pageIndex = ($grid) => $grid.igGridPaging('pageIndex');

describe('igGridPaging with igGridFiltering', () => {
    // Bug 181395: binding again after filtering went back to the first page.
    it('keeps the page index of the filtered view when the grid binds again', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: productColumns(),
            dataSource: products(),
            height: '400px',
            features: [{ name: 'Paging', pageSize: 5 }, { name: 'Filtering' }],
        });

        $grid.igGridFiltering('filter', [{ fieldName: 'ID', expr: 2, cond: 'greaterThan', logic: 'AND' }]);
        $grid.igGridPaging('pageIndex', 1);
        $grid.igGrid('dataBind');

        expect(pageIndex($grid)).toBe(1);
        expect(dataRows($grid).first().children().first().text()).toBe('8');
    });
});

describe('igGridPaging with igGridUpdating', () => {
    /** 25 products, six to a page: five pages, the last holding only product 25. */
    function editableGrid() {
        return createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            columns: productColumns(),
            dataSource: products(),
            height: '400px',
            features: [
                { name: 'Paging', pageSize: 6, currentPageIndex: 4 },
                { name: 'Updating', editMode: 'row', enableAddRow: true, enableDeleteRow: true },
            ],
        });
    }

    it('goes to the previous page when the only row of the last page is deleted', async () => {
        const $grid = await editableGrid();

        $grid.igGridUpdating('deleteRow', 25);

        expect(pageIndex($grid)).toBe(3);
        expect(pager($grid).pages()).toHaveLength(4);
    });

    it('goes to the last page, where the new row is, when a row is added', async () => {
        const $grid = await editableGrid();
        $grid.igGridUpdating('deleteRow', 25);

        // The grid is now on its last page (index 3), which is full; the new row starts a new page.
        $grid.igGridUpdating('addRow', { ID: 25, ProductName: 'Stuff' });
        expect(pageIndex($grid)).toBe(4);

        $grid.igGridUpdating('addRow', { ID: 26, ProductName: 'More Stuff' });
        expect(pageIndex($grid)).toBe(4);
        expect(renderedRecordIds($grid)).toEqual(['25', '26']);
    });

    // Bug 239693: committing a deletion that removes the current (last) page threw.
    it('commits a deletion that empties the last page and shows the page before it', async () => {
        const $grid = await createGrid({
            autoCommit: false,
            autoGenerateColumns: false,
            primaryKey: 'ProductID',
            defaultColumnWidth: '150px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Stock', key: 'UnitsInStock', dataType: 'number' },
            ],
            dataSource: [
                { ProductID: 1, UnitsInStock: 989 },
                { ProductID: 2, UnitsInStock: 853 },
                { ProductID: 3, UnitsInStock: 226 },
                { ProductID: 4, UnitsInStock: 480 },
            ],
            features: [{ name: 'Updating' }, { name: 'Paging', pageSize: 3 }],
        });
        $grid.igGridPaging('pageIndex', 1);
        $grid.igGridUpdating('deleteRow', 4);

        expect(() => $grid.igGrid('commit')).not.toThrow();
        expect(pageIndex($grid)).toBe(0);
    });
});

describe('igGridPaging with igGridColumnFixing', () => {
    // Work item 212827: shrinking a grid with fixed columns and paging collapsed its scroll area.
    it('keeps a visible scroll area when the grid is made smaller', async () => {
        const $grid = await createGrid({
            width: '910px',
            height: '600px',
            autoGenerateColumns: false,
            columns: productColumns(),
            dataSource: products(),
            features: [
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ID', isFixed: true }], showFixButtons: false },
                { name: 'Paging', type: 'local', pageSize: 20, pageSizeDropDownLocation: 'inpager' },
            ],
        });

        $grid.igGrid('option', { width: '300px', height: '300px' });

        expect($(`#${$grid.attr('id')}_scroll`).height()).toBeGreaterThan(0);
    });
});

describe('igGridPaging with a multi-row layout', () => {
    // Every record spans eight rows; the first holds the ID and the unit price.
    const ROWS_PER_RECORD = 8;
    const formula = (text) => () => text;
    const layout = () => [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', rowIndex: 0, columnIndex: 0, width: '20%' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##', rowIndex: 0, columnIndex: 1, colSpan: 4 },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', rowIndex: 1, columnIndex: 0, colSpan: 2 },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', rowIndex: 1, columnIndex: 2, colSpan: 2 },
        { headerText: 'Unbound', key: 'Unbound', unbound: true, dataType: 'string', rowIndex: 1, columnIndex: 4, colSpan: 1, rowSpan: 2, formula: formula('Unbound Value') },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', rowIndex: 2, columnIndex: 0, colSpan: 3 },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool', rowIndex: 2, columnIndex: 3, width: '10%' },
        { headerText: 'Unbound 1', key: 'Unbound1', unbound: true, dataType: 'string', rowIndex: 3, columnIndex: 0, colSpan: 5, formula: formula('Unbound 1 Value') },
        { headerText: 'Unbound 2', key: 'Unbound2', unbound: true, dataType: 'string', rowIndex: 4, columnIndex: 0, colSpan: 4, formula: formula('Unbound 2 Value') },
        { headerText: 'Unbound 3', key: 'Unbound3', unbound: true, dataType: 'string', rowIndex: 4, columnIndex: 4, colSpan: 1, rowSpan: 2, formula: formula('Unbound 3 Value'), width: '20%' },
        { headerText: 'Unbound 4', key: 'Unbound4', unbound: true, dataType: 'string', rowIndex: 5, columnIndex: 0, colSpan: 2, rowSpan: 2, formula: formula('Unbound 4 Value'), width: '50%' },
        { headerText: 'Unbound 5', key: 'Unbound5', unbound: true, dataType: 'string', rowIndex: 5, columnIndex: 2, colSpan: 2, formula: formula('Unbound 5 Value') },
        { headerText: 'Unbound 6', key: 'Unbound6', unbound: true, dataType: 'string', rowIndex: 6, columnIndex: 2, colSpan: 3, formula: formula('Unbound 6 Value') },
        { headerText: 'Unbound 7', key: 'Unbound7', unbound: true, dataType: 'string', rowIndex: 7, columnIndex: 0, colSpan: 5 },
    ];

    /** 20 records (ids 0…19, price 20 × id), five to a page. */
    function multiRowGrid() {
        return createGrid({
            dataSource: Array.from({ length: 20 }, (_, i) => ({
                ProductID: i,
                UnitsInStock: 100 * i,
                ProductDescription: 'hcupquwaf oh',
                UnitPrice: 20 * i,
                DateAdded: '2004-06-20T20:18:20.469',
                InStock: true,
            })),
            width: '800px',
            autoGenerateColumns: false,
            autofitLastColumn: false,
            autoCommit: true,
            primaryKey: 'ProductID',
            columns: layout(),
            features: [{ name: 'Paging', pageSize: 5 }, { name: 'Updating', editMode: 'dialog' }],
        });
    }

    /** ID and unit price of the record whose first row is the `index`-th rendered row. */
    const firstRowOf = ($grid, index = 0) => rowTexts($grid.igGrid('rowAt', index));

    it('renders every row of the records on the page', async () => {
        const $grid = await multiRowGrid();
        const p = pager($grid);

        expect(dataRows($grid)).toHaveLength(5 * ROWS_PER_RECORD);
        expect(renderedRecordIds($grid)).toEqual(['0', '1', '2', '3', '4']);
        expect(firstRowOf($grid)).toEqual(['0', '0']);
        expect(p.pages()).toHaveLength(4);
        expect(p.label().text()).toBe('1 - 5 of 20 records');
    });

    it('shows the records of the page whose link is clicked', async () => {
        const $grid = await multiRowGrid();
        const p = pager($grid);

        await click(p.page(3).find('a'));

        expect(firstRowOf($grid)).toEqual(['10', '200']);
        expect(p.label().text()).toBe('11 - 15 of 20 records');
    });

    it('re-renders with a new page size and pages through the API', async () => {
        const $grid = await multiRowGrid();
        const p = pager($grid);

        $grid.igGridPaging('pageSize', 10);

        expect(dataRows($grid)).toHaveLength(10 * ROWS_PER_RECORD);
        expect(renderedRecordIds($grid)).toHaveLength(10);
        expect(firstRowOf($grid, 9 * ROWS_PER_RECORD)).toEqual(['9', '180']);
        expect(p.pages()).toHaveLength(2);
        expect(p.label().text()).toBe('1 - 10 of 20 records');

        $grid.igGridPaging('pageIndex', 1);

        expect(firstRowOf($grid)).toEqual(['10', '200']);
    });

    it('fills the page from the next one when its records are deleted', async () => {
        const $grid = await multiRowGrid();
        const p = pager($grid);

        for (const id of [0, 1, 2, 3, 4]) {
            $grid.igGridUpdating('deleteRow', id);
        }

        expect(dataRows($grid)).toHaveLength(5 * ROWS_PER_RECORD);
        expect(renderedRecordIds($grid)).toEqual(['5', '6', '7', '8', '9']);
        expect(firstRowOf($grid)).toEqual(['5', '100']);
        expect(p.pages()).toHaveLength(3);
        expect(p.label().text()).toBe('1 - 5 of 15 records');
    });

    it('goes to the new last page when a record is added', async () => {
        const $grid = await multiRowGrid();
        const p = pager($grid);

        $grid.igGridUpdating('addRow', {
            ProductID: 1000, UnitsInStock: 100, ProductDescription: 'hcupquwaf oh', UnitPrice: 120, DateAdded: '2004-06-20T20:18:20.469', InStock: true,
        });

        expect(pageIndex($grid)).toBe(4);
        expect(firstRowOf($grid)).toEqual(['1000', '120']);
        expect(p.pages()).toHaveLength(5);
        expect(p.label().text()).toBe('21 - 21 of 21 records');
    });
});
