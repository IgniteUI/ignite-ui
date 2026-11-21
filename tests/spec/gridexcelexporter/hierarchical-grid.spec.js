// igGridExcelExporter: exporting an igHierarchicalGrid. Each record is followed by the records of
// its child layout, one outline level deeper, under a row with the layout's header texts.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createHierarchicalGrid } from '../grid/hierarchical/hierarchy.js';
import { categoryRecords, employeeOrders, foodCategories, projectPlan, projectPlanRows, suppliedCategories } from './data.js';
import { EXPORTER, excelDate, exportGrid, fillColor, outlineLevels, rgb, rowValues, sheetValues, tableSummary } from './excel.js';

await loadIgnite({
    modules: ['igHierarchicalGrid', 'igGridSorting', 'igGridFiltering', 'igGridPaging', 'igGridUpdating', 'igGridSelection', 'igGridColumnMoving',
        'igGridHiding', 'igGridResizing', 'igGridGroupBy', 'igGridTooltips', 'igGridCellMerging', 'igGridMultiColumnHeaders', 'igGridResponsive', EXPORTER],
});

const TASK_HEADERS = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];
const taskColumns = () => TASK_HEADERS.map((key) => ({ key, headerText: key }));

/** The categories grid of bug 210104, in the shape and with the features the MVC wrapper gives it. */
function categoriesGrid() {
    const sorting = { name: 'Sorting', sortUrlKey: 'sort', sortUrlKeyAscValue: 'asc', sortUrlKeyDescValue: 'desc' };
    const wrapperOptions = {
        autoGenerateColumns: false, autoGenerateLayouts: false, mergeUnboundColumns: false, responseDataKey: 'Records',
        generateCompactJSONResponse: false, enableUTCDates: true,
    };
    return createHierarchicalGrid({
        ...wrapperOptions,
        dataSource: categoryRecords(), dataSourceType: 'json',
        initialDataBindDepth: -1, renderCheckboxes: true, width: '1500', fixedHeaders: false, featureChooserIconDisplayMode: 'always',
        primaryKey: 'Id', localSchemaTransform: true,
        columns: [
            { headerText: 'Id', template: '<a style="color:blue">${Id}</a>', key: 'Id', dataType: 'string', width: '150px' },
            { headerText: 'Name', key: 'Name', width: '300px', dataType: 'string' },
            { headerText: 'Description', key: 'Description', dataType: 'string', width: '400px' },
            {
                headerText: 'Responsible Group Id',
                group: [
                    { headerText: 'Child 1', width: '100px', dataType: 'string', key: 'ResponsibleGroupId' },
                    { headerText: 'Child 2', width: '100px', dataType: 'string', key: 'ResponsibleGroupId' },
                ],
            },
            { headerText: 'Responsible Unit Id', key: 'ResponsibleUnitId', dataType: 'string', width: '200px' },
            { headerText: 'Created Date', dataType: 'date', key: 'CreatedDate', width: '300px', format: 'yyyy-MM-dd' },
            { headerText: 'Is Active', dataType: 'bool', key: 'IsActive', width: '100px' },
        ],
        columnLayouts: [{
            ...wrapperOptions,
            key: 'CategoryProperties', foreignKey: 'CategoryId', initialDataBindDepth: -1, initialExpandDepth: 2,
            columns: [
                { headerText: 'Id', key: 'Id' },
                { headerText: 'Name', key: 'Name' },
                { headerText: 'Category Id', key: 'CategoryId' },
                { headerText: 'Type Id', key: 'TypeId', hidden: true },
            ],
            features: [sorting, { name: 'Filtering' }],
        }],
        features: [
            { ...sorting, sortingDialogContainment: 'window', mode: 'multiple', persist: true },
            {
                name: 'Paging', recordCountKey: 'TotalRecordsCount', pageIndexUrlKey: 'page', pageSizeUrlKey: 'pageSize', pageSize: 10,
                pageSizeDropDownLocation: 'inpager', persist: true,
            },
            {
                name: 'Updating',
                columnSettings: [
                    { columnIndex: -1, columnKey: 'Name', editorType: 'combo', editorOptions: { mode: 'dropdown', dataSource: null } },
                    { columnIndex: -1, columnKey: 'Id', editorType: 'numeric' },
                ],
            },
            {
                name: 'Selection', allowMultipleRangeSelection: true, mouseDragSelect: true, skipChildren: true, activation: true,
                multipleSelection: true, multipleCellSelectOnClick: true, persist: true,
            },
            { name: 'ColumnMoving', columnMovingDialogContainment: 'window' },
            { name: 'Hiding', columnChooserContainment: 'window', columnChooserHideOnClick: true },
            { name: 'Resizing', deferredResizing: false, allowDoubleClickToResize: true },
            {
                name: 'Filtering', filterExprUrlKey: 'filter', filterLogicUrlKey: 'filterLogic', filterDialogContainment: 'window',
                advancedModeEditorsVisible: true, mode: 'advanced', persist: true,
            },
            {
                name: 'GroupBy', resultResponseKey: 'GroupBy', groupByUrlKey: 'sort', groupByUrlKeyAscValue: 'asc', groupByUrlKeyDescValue: 'desc',
                expansionIndicatorVisibility: true, groupByDialogContainment: 'window', modalDialogRootLevelHierarchicalGrid: 'Root', persist: true,
                columnSettings: ['Id', 'Name', 'Description', 'ResponsibleGroupId', 'ResponsibleUnitId', 'CreatedDate', 'IsActive']
                    .map((columnKey) => ({ columnIndex: -1, columnKey, allowGrouping: columnKey === 'CreatedDate' || columnKey === 'IsActive' })),
            },
            { name: 'Tooltips', visibility: 'always' },
            { name: 'CellMerging', initialState: 'merged' },
            { name: 'MultiColumnHeaders' },
            {
                name: 'Responsive', enableVerticalRendering: true,
                columnSettings: [{ columnIndex: -1, classes: 'hidden-tablet hidden-phone hidden-desktop', columnKey: 'ResponsibleUnitIdResponsibleUnitId' }],
            },
        ],
    });
}

describe('igGridExcelExporter: an igHierarchicalGrid', () => {
    // Bug 210104: exporting every page of an igHierarchicalGrid with Paging threw. Bug 210768: the
    // table did not reach the last columns.
    it('exports every record of every page of a grid with all its features, with the child records under each, in one table', async () => {
        const $grid = await categoriesGrid();

        const { worksheet } = await exportGrid($grid, { fileName: 'hierGrid', columnsToSkip: ['ResponsibleGroupId', 'ResponsibleUnitId'] });

        const childHeaders = ['Id', 'Name', 'Category Id', 'Type Id'];
        const rows = sheetValues(worksheet, 4);
        const expected = categoryRecords().Records.flatMap((category) => [
            [String(category.Id), category.Name, category.Description],
            childHeaders,
            ...category.CategoryProperties.Records.map((property) => [property.Id, property.Name, property.CategoryId, property.TypeId]),
        ]);
        expect(rows.slice(1).map((values, index) => values.slice(0, expected[index].length))).toEqual(expected);
        expect(outlineLevels(worksheet)).toEqual([0, ...categoryRecords().Records.flatMap(() => [0, 1, 1, 1])]);
        expect(tableSummary(worksheet).range).toBe(`A1:F${expected.length + 1}`);
    });

    it('fills the header rows with the colors of the grid header, and the record rows with the colors of the grid rows', async () => {
        const $grid = await categoriesGrid();

        const { worksheet } = await exportGrid($grid, { columnsToSkip: ['ResponsibleGroupId', 'ResponsibleUnitId'] });

        const header = rgb(getComputedStyle($grid.igGrid('headersTable').find('th[role="columnheader"]')[0]).backgroundColor);
        const row = rgb(getComputedStyle($grid[0]).backgroundColor);
        const altRow = rgb(getComputedStyle($grid.children('tbody').children('tr.ui-iggrid-altrecord')[0]).backgroundColor);
        expect(altRow).not.toBe(row);
        const fills = sheetValues(worksheet, 4).map((_, index) => fillColor(worksheet, index, 0));
        // Rows 0, 2, 6, …: the header and the header of each child layout.
        expect(fills).toEqual(fills.map((_, index) => {
            if (index === 0 || index % 4 === 2) {
                return header;
            }
            return index % 2 === 0 ? altRow : row;
        }));
    });

    // Known bug EXCEL-JSON-DATES, #231 (Tests/README.md): since the fix for bug 260932 (ISO 8601
    // strings), a date the data holds as a "/Date(…)/" string, as the MVC wrapper sends it, is
    // exported as the text "NaN". The fix for bug 238473 had made such dates of child layouts dates.
    it('exports dates the data holds as /Date(…)/ strings as Excel dates', async () => {
        const created = (id) => 1448357320508 + id * 86400000;
        const $grid = await createHierarchicalGrid({
            autoGenerateColumns: false, autoGenerateLayouts: false, primaryKey: 'Id',
            dataSource: [0, 1].map((Id) => ({
                Id, CreatedDate: `/Date(${created(Id)})/`,
                Properties: [{ Id: 10 + Id, ChangedDate: `/Date(${created(10 + Id)})/` }],
            })),
            columns: [
                { headerText: 'Id', key: 'Id', dataType: 'number' },
                { headerText: 'Created Date', key: 'CreatedDate', dataType: 'date', format: 'yyyy-MM-dd' },
            ],
            columnLayouts: [{
                key: 'Properties', autoGenerateColumns: false, primaryKey: 'Id',
                columns: [
                    { headerText: 'Id', key: 'Id', dataType: 'number' },
                    { headerText: 'Changed Date', key: 'ChangedDate', dataType: 'date', format: 'yyyy-MM-dd' },
                ],
            }],
        });

        const { worksheet } = await exportGrid($grid);

        const dateAt = (row) => {
            const value = worksheet.rows(row).getCellValue(1);
            return typeof value === 'number' ? excelDate(value).getTime() : value;
        };
        expect([1, 3, 4, 6].map(dateAt)).toEqual([created(0), created(10), created(1), created(11)]);
    });

    // Bug 219038: a grid with an unbound column threw.
    it('exports a grid with an unbound column, and the records of its generated child layout', async () => {
        const $grid = await createHierarchicalGrid({
            width: '400px', dataSource: foodCategories(), autoGenerateColumns: false, autoGenerateLayouts: true,
            columns: [
                { key: 'Name', headerText: 'Column Name', dataType: 'string' },
                { key: 'CategoryName', headerText: 'Column Category Name', unbound: true },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet)).toEqual([
            ['Column Name', 'Column Category Name'],
            ...foodCategories().flatMap((category) => [
                [category.Name, null],
                ['Name', 'Quantity'],
                ...category.Products.map((product) => [product.Name, product.Quantity]),
            ]),
        ]);
        expect(outlineLevels(worksheet)).toEqual([0, ...foodCategories().flatMap(() => [0, 1, 1, 1])]);
        expect(tableSummary(worksheet)).toEqual({ name: 'Table1', style: 'TableStyleMedium1', range: 'A1:B9' });
    });

    // Bug 222576: the keys of a child layout's columns were exported instead of their header texts.
    // Bug 210768: the table did not reach the columns of a child layout wider than the root layout.
    it('exports the header texts of the child layout, and the table reaches its last column', async () => {
        const columns = (...keys) => keys.map(([key, headerText, dataType]) => ({ key, headerText, dataType, width: '20%' }));
        const $grid = await createHierarchicalGrid({
            width: '100%', autoGenerateColumns: false, autoGenerateLayouts: false, dataSource: employeeOrders(), responseDataKey: 'results',
            dataSourceType: 'json',
            columns: columns(['EmployeeID', 'Employee ID', 'number'], ['FirstName', 'First Name', 'string'], ['LastName', 'Last Name', 'string']),
            columnLayouts: [{
                key: 'Orders', responseDataKey: 'results', width: '100%', autoGenerateColumns: false, primaryKey: 'OrderID',
                columns: columns(['OrderID', 'Order ID', 'number'], ['CustomerID', 'Customer ID', 'string'], ['ShipName', 'Ship Name', 'string'],
                    ['ShipCountry', 'Ship Country', 'string']),
            }],
        });

        const { worksheet } = await exportGrid($grid);

        const rows = sheetValues(worksheet, 4);
        expect(rows[0].slice(0, 3)).toEqual(['Employee ID', 'First Name', 'Last Name']);
        expect(rows.slice(1)).toEqual(employeeOrders().results.flatMap((employee) => [
            [employee.EmployeeID, employee.FirstName, employee.LastName, null],
            ['Order ID', 'Customer ID', 'Ship Name', 'Ship Country'],
            ...employee.Orders.results.map((order) => [order.OrderID, order.CustomerID, order.ShipName, order.ShipCountry]),
        ]));
        expect(tableSummary(worksheet).range).toBe(`A1:D${rows.length}`);
    });

    // Bug 223981: the hidden columns of child layouts were exported with visibleColumnsOnly.
    it('leaves out the hidden columns of the child layout with hiding: visibleColumnsOnly', async () => {
        const $grid = await createHierarchicalGrid({
            width: '100%', height: '600px', dataSource: foodCategories(), autoGenerateColumns: false, autoGenerateLayouts: false,
            defaultChildrenDataProperty: 'Products',
            columns: [{ key: 'Name', headerText: 'Name', dataType: 'string', hidden: false }],
            columnLayouts: [{
                name: 'Products', height: '300px', childrenDataProperty: 'Products', autoGenerateColumns: false,
                columns: [
                    { headerText: 'Name', key: 'Name', dataType: 'string', hidden: true },
                    { key: 'Quantity', headerText: 'Quantity', dataType: 'number', hidden: false },
                ],
            }],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'visibleColumnsOnly' } });

        expect(sheetValues(worksheet, 2)).toEqual([
            ['Name', null],
            ...foodCategories().flatMap((category) => [
                [category.Name, null],
                ['Quantity', null],
                ...category.Products.map((product) => [product.Quantity, null]),
            ]),
        ]);
    });

    // Bug 229183: a column with a formatter, or with formatter: null, threw.
    it('exports the values of a formatter and of an unbound column formula', async () => {
        const $grid = await createHierarchicalGrid({
            width: '400px', primaryKey: 'Name', dataSource: suppliedCategories(), autoGenerateColumns: false, autoGenerateLayouts: true,
            columns: [
                { key: 'Name', headerText: 'Name', dataType: 'string', formatter: null },
                { key: 'Supplier', headerText: 'Supplier', formatter: (supplier) => supplier.Address },
                { key: 'CategoryName', headerText: 'Category Name', unbound: true, formula: () => 10 },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        const rows = sheetValues(worksheet);
        expect(rows[0]).toEqual(['Name', 'Supplier', 'Category Name']);
        expect([rows[1], rows[5]]).toEqual(suppliedCategories().map((category) => [category.Name, category.Supplier.Address, 10]));
        expect(tableSummary(worksheet).name).toBe('Table1');
    });

    // Bug 230402: the header row of a child layout was left out when its header texts were those of
    // the layout above.
    it.each([
        ['generated', { autoGenerateColumns: true, autoGenerateLayouts: true }],
        ['defined', {
            autoGenerateColumns: false, autoGenerateLayouts: false, columns: taskColumns(),
            columnLayouts: [{
                key: 'products', autoGenerateColumns: false, columns: taskColumns(),
                columnLayouts: [{ key: 'products', autoGenerateColumns: false, columns: taskColumns() }],
            }],
        }],
    ])('exports the header row of each level of %s layouts that have the same columns', async (_, options) => {
        const $grid = await createHierarchicalGrid({ width: '400px', dataSource: projectPlan(), ...options });

        const { worksheet } = await exportGrid($grid);

        const rows = sheetValues(worksheet);
        const levels = outlineLevels(worksheet);
        // The task rows of a level start under a header row: the root under row 0, the sub-tasks
        // of Project Plan under row 2, those of Design under row 8.
        expect([0, 2, 8].map((index) => [rows[index], levels[index]])).toEqual([[TASK_HEADERS, 0], [TASK_HEADERS, 1], [TASK_HEADERS, 2]]);
        const taskRows = rows.map((values, index) => ({ values, level: levels[index] })).filter(({ values }) => values[0] !== 'id');
        expect(taskRows).toEqual(projectPlanRows().map(({ task, depth }) => ({ values: TASK_HEADERS.map((key) => task[key]), level: depth })));
        expect(rowValues(worksheet, 3)).toEqual(TASK_HEADERS.map((key) => projectPlan()[0].products[0][key]));
    });
});
