// igGrid columns option set at runtime: the grid renders the new columns, keeps what does not depend
// on them (the caption), and resets the state of the features that does.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { parts } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridPaging', 'igGridFiltering', 'igGridSorting', 'igGridGroupBy', 'igGridColumnFixing', 'igGridMultiColumnHeaders'] });

function records() {
    return [
        { ProductID: 1, UnitsInStock: 385, ProductDescription: 5, UnitPrice: 358.74, DateAdded: '2004-06-20T20:18:20.469' },
        { ProductID: 2, UnitsInStock: 602, ProductDescription: 3, UnitPrice: 140.28, DateAdded: '2000-02-21T22:56:16.331' },
        { ProductID: 3, UnitsInStock: 608, ProductDescription: 3, UnitPrice: 567.43, DateAdded: '2002-04-21T09:06:07.142' },
        { ProductID: 4, UnitsInStock: 402, ProductDescription: 2, UnitPrice: 785.99, DateAdded: '2001-03-27T03:57:27.373' },
    ];
}

const ALL = () => [
    { headerText: 'ID', key: 'ProductID', dataType: 'number' },
    { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
    { headerText: 'Product Description', key: 'ProductDescription', dataType: 'number' },
    { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
    { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
];
const FIRST_THREE = () => ALL().slice(0, 3);
const LAST_TWO = () => ALL().slice(3);

function setterGrid(columns, options) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '200px',
        defaultColumnWidth: '100px',
        primaryKey: 'ProductID',
        columns,
        dataSource: records(),
        ...options,
    });
}

/** Checks that the headers are `columns` and the cells line up with them. */
function expectColumns($grid, columns) {
    const id = $grid.attr('id');
    const headers = $grid.igGrid('container').find('thead tr[data-header-row] th').not('[data-skip=true]');
    expect(headers.map((_, th) => $(th).text()).get()).toEqual(columns.map(({ headerText }) => headerText));
    const cells = dataRows($grid).not('[data-grouprow=true]').first().children('td').not('[data-skip=true]');
    expect(cells.map((_, td) => td.getAttribute('aria-describedby')).get()).toEqual(columns.map(({ key }) => `${id}_${key}`));
}

describe('igGrid columns set at runtime', () => {
    // Bug 226810: the columns were not applied when the grid's own columns array was passed.
    it('renders the grid\'s own columns array in a new order', async () => {
        const $grid = await setterGrid(ALL());
        const columns = $grid.data('igGrid').options.columns;
        columns.push(columns.shift());

        $grid.igGrid('option', 'columns', columns);

        expect(columns.map(({ key }) => key)).toEqual(['UnitsInStock', 'ProductDescription', 'UnitPrice', 'DateAdded', 'ProductID']);
        expectColumns($grid, columns);
    });

    it('renders a different set of columns and keeps the caption', async () => {
        const $grid = await setterGrid(FIRST_THREE(), { caption: 'Test caption' });

        $grid.igGrid('option', 'columns', LAST_TWO());

        expectColumns($grid, LAST_TWO());
        expect(parts($grid).caption()).toHaveLength(1);
        expect(parts($grid).caption().text()).toBe('Test caption');
        expect($grid.igGrid('container').children().first()[0]).toBe(parts($grid).caption()[0]);
    });

    it('shows the horizontal scrollbar for columns wider than the grid and hides it for narrower ones', async () => {
        const $grid = await setterGrid(FIRST_THREE());
        const p = parts($grid);
        const wide = ALL().map((column) => ({ ...column, width: '200px' }));

        $grid.igGrid('option', 'columns', wide);
        expectColumns($grid, wide);
        expect(p.hscroller().is(':visible')).toBe(true);
        expect(p.hscrollerInner().css('width')).toBe('1000px');

        const narrow = FIRST_THREE().slice(0, 2).map((column) => ({ ...column, width: '100px' }));
        $grid.igGrid('option', 'columns', narrow);
        expectColumns($grid, narrow);
        expect(p.hscroller().is(':visible')).toBe(false);
    });

    it('hides a column the new columns define as hidden', async () => {
        const $grid = await setterGrid(ALL());
        const columns = ALL();
        columns[0].hidden = true;

        $grid.igGrid('option', 'columns', columns);

        expectColumns($grid, ALL().slice(1));
    });

    it('creates the filter editor for the new data type of a column', async () => {
        const $grid = await setterGrid(ALL(), { features: [{ name: 'Filtering' }] });
        const editor = () => $grid.igGrid('container').find(`.ui-iggrid-filtercell[aria-describedby='${$grid.attr('id')}_ProductID'] span[data-filter-editor='true']`);
        expect(editor().data('igNumericEditor')).toBeDefined();

        $grid.igGrid('option', 'columns', [{ headerText: 'ID', key: 'ProductID', dataType: 'string' }]);

        expectColumns($grid, [{ headerText: 'ID', key: 'ProductID' }]);
        expect(editor().data('igTextEditor')).toBeDefined();
        expect(editor().data('igNumericEditor')).toBeUndefined();
    });

    it('renders multi-column headers set at runtime', async () => {
        const $grid = await setterGrid(ALL(), { features: [{ name: 'MultiColumnHeaders' }] });
        const group = [
            { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
            { headerText: 'Product Description', key: 'ProductDescription', dataType: 'number' },
            { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
        ];

        $grid.igGrid('option', 'columns', [
            { headerText: 'ID', key: 'ProductID', dataType: 'number' },
            { headerText: 'Product Information', key: 'ProductInfo', group },
            { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
        ]);

        const level = (n) => $grid.igGrid('container').find(`thead tr[data-mch-level='${n}'] th`).map((_, th) => $(th).text()).get();
        expect(level(1)).toEqual(['ID', 'Product Information', 'Date Added']);
        expect(level(0)).toEqual(['Units in Stock', 'Product Description', 'Unit Price']);
    });

    it('generates columns for the other fields after the new ones with autoGenerateColumns', async () => {
        const $grid = await setterGrid(FIRST_THREE(), { autoGenerateColumns: true, features: [{ name: 'MultiColumnHeaders' }] });

        $grid.igGrid('option', 'columns', LAST_TWO());

        expect(parts($grid).headerTexts()).toEqual(['Unit Price', 'Date Added', 'ProductID', 'UnitsInStock', 'ProductDescription']);
    });

    it('renders the new columns with localSchemaTransform: false', async () => {
        const $grid = await setterGrid(FIRST_THREE(), { localSchemaTransform: false, features: [{ name: 'MultiColumnHeaders' }] });

        $grid.igGrid('option', 'columns', ALL());

        expectColumns($grid, ALL());
    });

    it('renders a new unbound column with its formula', async () => {
        const $grid = await setterGrid(ALL());

        $grid.igGrid('option', 'columns', [
            ...ALL().slice(0, 4),
            { headerText: 'Total', key: 'TotalUC', width: '200px', unbound: true, formula: (data) => data.UnitPrice * data.UnitsInStock },
        ]);

        const $cells = dataRows($grid).first().children('td');
        expect($cells).toHaveLength(5);
        expect(parts($grid).headerTexts().at(-1)).toBe('Total');
        expect($cells.last().attr('aria-describedby')).toBe(`${$grid.attr('id')}_TotalUC`);
        expect(Number($cells.last().text())).toBeCloseTo(358.74 * 385, 2);
    });

    // Bug 223815: the paging, filtering, sorting and grouping state survived new columns.
    it('resets the page, filter, sorting and grouping', async () => {
        const $grid = await setterGrid(FIRST_THREE(), {
            height: '400px',
            features: [{ name: 'Paging', pageSize: 2 }, { name: 'Filtering' }, { name: 'Sorting' }, { name: 'GroupBy' }],
        });
        // Setting the columns renders the grid's container again.
        const container = () => $grid.igGrid('container');
        $grid.igGridPaging('pageIndex', 1);
        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: 1, cond: 'equals', logic: 'OR' }]);
        $grid.igGridSorting('sortColumn', 'UnitsInStock', 'descending');
        expect(container().find('thead th[aria-sort]')).toHaveLength(1);
        $grid.igGridGroupBy('groupByColumn', 'UnitsInStock');
        expect($grid.find('tr[data-grouprow=true]').length).toBeGreaterThan(0);

        $grid.igGrid('option', 'columns', ALL());

        expectColumns($grid, ALL());
        expect($(`#${$grid.attr('id')}_pager li.ui-iggrid-pagecurrent`).text().trim()).toBe('1');
        expect(container().find(`#${$grid.attr('id')}_groupbyarea li.ui-iggrid-groupedcolumnlabel`)).toHaveLength(0);
        expect($grid.find('tr[data-grouprow=true]')).toHaveLength(0);
        expect(container().find('thead th[aria-sort]')).toHaveLength(0);
        expect(container().find(`thead td[aria-describedby='${$grid.attr('id')}_ProductID'] span[data-filter-editor='true']`).igNumericEditor('value')).toBeNull();
        // A page of two of the four records: no filter left.
        expect(dataRows($grid)).toHaveLength(2);
    });

    // Bug 223784: the initial grouping, sorting, filtering and page were not applied again.
    it('applies the initial page, filter, sorting and grouping of the features again', async () => {
        const $grid = await setterGrid(FIRST_THREE(), {
            height: '400px',
            features: [
                { name: 'Filtering', columnSettings: [{ columnKey: 'ProductID', defaultExpressions: [{ expr: 1, cond: 'greaterThan' }] }] },
                { name: 'Paging', pageSize: 2, currentPageIndex: 1 },
                { name: 'Sorting', columnSettings: [{ columnKey: 'UnitsInStock', allowSorting: true, currentSortDirection: 'ascending' }] },
                { name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] },
            ],
        });
        const id = $grid.attr('id');
        // Setting the columns renders the grid's container again.
        const container = () => $grid.igGrid('container');
        $grid.igGridPaging('pageIndex', 0);
        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: 2, cond: 'equals', logic: 'OR' }]);
        $grid.igGridSorting('clearSorting');
        $grid.igGridGroupBy('ungroupAll');

        $grid.igGrid('option', 'columns', ALL());

        expectColumns($grid, ALL());
        expect($(`#${$grid.attr('id')}_pager li.ui-iggrid-pagecurrent`).text().trim()).toBe('2');
        const $grouped = container().find(`#${id}_groupbyarea li.ui-iggrid-groupedcolumnlabel`);
        expect($grouped).toHaveLength(1);
        expect($grouped.attr('data-key')).toBe('ProductID');
        expect(container().find('thead th[aria-sort]')).toHaveLength(1);
        expect(container().find(`thead th#${id}_UnitsInStock[aria-sort='ascending']`)).toHaveLength(1);
        expect(container().find(`thead td[aria-describedby='${id}_ProductID'] span[data-filter-editor='true']`).igNumericEditor('value')).toBe(1);
        expect(container().find(`thead #${id}_dd_ProductID_button`).attr('title')).toBe('Greater than filter applied');
    });

    // Bug 223758: fixing a column after new columns were set threw.
    it('unfixes the columns, and fixes them again', async () => {
        const $grid = await setterGrid(FIRST_THREE(), { height: '400px', features: [{ name: 'ColumnFixing' }] });
        const fixedContainer = () => $(`#${$grid.attr('id')}_mainFixedContainer`);
        $grid.igGridColumnFixing('fixColumn', 'ProductID');
        expect(fixedContainer()).toHaveLength(1);

        $grid.igGrid('option', 'columns', ALL());

        expectColumns($grid, ALL());
        expect(fixedContainer()).toHaveLength(0);
        $grid.igGridColumnFixing('fixColumn', 'ProductID');
        expect(fixedContainer()).toHaveLength(1);
        expect($grid.igGrid('isFixedColumn', 'ProductID')).toBe(true);
    });

    // Bug 223901: a multi-row layout was not replaced by new columns.
    it('replaces a multi-row layout by plain columns', async () => {
        const $grid = await setterGrid([
            { headerText: 'Product ID', key: 'ProductID', width: '200px', dataType: 'number', rowIndex: 0, columnIndex: 0, colSpan: 2 },
            { headerText: 'Units in Stock', key: 'UnitsInStock', width: '200px', dataType: 'number', rowIndex: 1, columnIndex: 0, colSpan: 1 },
            { headerText: 'Unit Price', key: 'UnitPrice', width: '200px', dataType: 'string', rowIndex: 1, columnIndex: 1, colSpan: 1 },
            { headerText: 'Product Description', key: 'ProductDescription', width: '200px', dataType: 'string', rowIndex: 0, columnIndex: 2, rowSpan: 2 },
        ], { height: '400px' });
        expect($grid.igGrid('container').find('thead tr[data-header-row]')).toHaveLength(2);

        $grid.igGrid('option', 'columns', ALL());

        expectColumns($grid, ALL());
        expect($grid.igGrid('container').find('thead tr[data-header-row]')).toHaveLength(1);
        expect($grid.find("tbody tr[data-id='1']")).toHaveLength(1);
    });
});
