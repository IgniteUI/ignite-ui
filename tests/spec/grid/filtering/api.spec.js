// The igGridFiltering API and options: the filter method, filters that survive binding and new
// columns, default expressions and their validation, and destroy.
import { describe, expect, it } from 'vitest';
import { columnTexts, dataRows, loadIgnite } from '#harness';
import { categorized, filteringGrid, mappedColumns, productColumns, stock, stockColumns } from './data.js';
import {
    appliedExpressions, conditionDropDown, filterButton, filterEditor, filterEditorElement, filterInput, filterRow,
    filterSummary,
} from './filter-row.js';

await loadIgnite({ modules: ['igGridFiltering'] });

describe('igGridFiltering filter method', () => {
    it('filters the grid and shows the filter in the filter row', async () => {
        const $grid = await filteringGrid();

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', cond: 'equals', expr: '1' }]);

        expect(columnTexts($grid)).toEqual(['1']);
        expect(filterEditor($grid, 'ProductID').value()).toBe(1);
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('Equals filter applied');
    });

    // Known bug FILTERING-NO-HEADER, #250 (Tests/README.md): without a header there is no filter row
    // and so no filter editors, but in simple mode _setEditorsWidth still asks every visible column's
    // editor provider for its editor, and rendering throws. 18.1 rendered the grid.
    it('renders a grid without a header in simple mode and filters it through the API', async () => {
        const $grid = await filteringGrid({ showHeader: false, filtering: { mode: 'simple' } });

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', cond: 'equals', expr: '1' }]);

        expect(columnTexts($grid)).toEqual(['1']);
    });

    // Bug 210666: filtering threw when the grid had a hidden column without a header text.
    it('filters a grid with a hidden column that has no header text', async () => {
        const columns = productColumns();
        columns[0] = { key: 'ProductID', width: 200, dataType: 'number', hidden: true };
        const $grid = await filteringGrid({ width: '700px', columns, filtering: { mode: 'simple' } });

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductDescription', expr: 'Beer', cond: 'equals', logic: 'AND' }]);

        expect(columnTexts($grid, 1)).toEqual(['Beer']);
    });

    // Bug 215721: filtering through the API threw when no column allowed filtering.
    it('filters through the API when no column allows filtering', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '100px', dataType: 'number', hidden: true },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '200px' },
                { headerText: 'In Stock', key: 'InStock', dataType: 'bool', width: '80px' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '150px', dataType: 'number' },
            ],
            filtering: {
                columnSettings: ['ProductID', 'ProductDescription', 'InStock', 'UnitsInStock'].map((columnKey) => ({ columnKey, allowFiltering: false })),
            },
        });

        $grid.igGridFiltering('filter', [{ fieldName: 'InStock', expr: false, cond: 'false', logic: 'AND' }]);

        expect(columnTexts($grid, 0)).toEqual(['Beer', 'fish']);
    });

    // Bug 241197: filtering by a date threw when the grid had a hidden date column.
    it('filters by a date when the grid has a hidden date column', async () => {
        const today = new Date();
        const $grid = await filteringGrid({
            width: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Date', key: 'Date', dataType: 'date' },
                { headerText: 'Report Date', key: 'ReportDate', dataType: 'date', hidden: true },
            ],
            dataSource: [
                { ProductID: 1, Date: '2012-04-23T18:25:43.511Z', ReportDate: '2012-04-23T18:25:43.511Z' },
                { ProductID: 2, Date: today, ReportDate: today },
            ],
        });

        $grid.igGridFiltering('filter', [{ fieldName: 'Date', expr: today, cond: 'on', logic: 'AND' }]);

        expect(columnTexts($grid)).toEqual(['2']);
    });

    // Bug 162227: filtering a column without a dataType threw.
    it('filters a column that has no dataType', async () => {
        const $grid = await filteringGrid({
            width: '100%',
            columns: productColumns().map(({ dataType, ...column }) => (column.key === 'DateAdded'
                ? { ...column, formatter: (value) => value.getFullYear() }
                : column)),
            filtering: { mode: 'advanced' },
        });

        $grid.igGridFiltering('filter', [{ fieldName: 'DateAdded', expr: '01/01/2005', cond: 'before' }]);

        expect(columnTexts($grid, 4)).toEqual(['2004', '2003', '2002', '2001']);
    });

    // Bug 264783: filtering by a custom condition threw before the advanced dialog had been created.
    it('filters by a custom condition before the advanced dialog has been opened', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ProductID',
            width: '1000px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '33%' },
                { headerText: 'Product Name', key: 'ProductName', dataType: 'string', width: '33%' },
                { headerText: 'Category', key: 'CategoryName', dataType: 'string', width: '34%' },
            ],
            dataSource: [
                { ProductID: 1, ProductName: 'Chai', CategoryName: 'Beverages' },
                { ProductID: 2, ProductName: 'BE-1001', CategoryName: 'Beverages' },
            ],
            filtering: {
                mode: 'advanced',
                columnSettings: [{
                    columnKey: 'ProductName',
                    conditionList: ['ProductName_BE'],
                    customConditions: {
                        BE: { labelText: 'BE', expressionText: 'BE-####', requireExpr: false, filterFunc: (value) => value.startsWith('BE') },
                    },
                }],
            },
        });

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductName', cond: 'ProductName_BE', expr: 'BE-####', logic: 'OR', type: 'string' }]);
        expect(columnTexts($grid)).toEqual(['2']);

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductName', cond: 'contains', expr: 'h', logic: 'OR', type: 'string' }]);
        expect(columnTexts($grid)).toEqual(['1']);
    });
});

describe('igGridFiltering filters across binding', () => {
    it('keeps the filter when the grid binds again', async () => {
        const $grid = await filteringGrid();
        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', cond: 'equals', expr: '1' }]);

        $grid.igGrid('dataBind');

        expect(dataRows($grid)).toHaveLength(1);
    });

    // Bug 247668: binding again reset the condition set in columnSettings.
    it('keeps the condition set for a column when the grid binds again', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ID',
            columns: [
                { headerText: '', key: 'ID', dataType: 'number', width: '200px' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
            ],
            dataSource: [{ ID: 1, Name: 'Tsanna' }, { ID: 2, Name: 'Vasya' }, { ID: 3, Name: 'Maya' }],
            filtering: { mode: 'simple', columnSettings: [{ columnKey: 'Name', condition: 'startsWith' }] },
        });

        $grid.igGrid('dataBind');

        expect(filterInput($grid, 'Name').attr('placeholder')).toBe('Starts with...');
    });

    // Bug 223840: setting new columns dropped the default filter.
    it('keeps the default filter when the columns are replaced', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ID',
            height: '800px',
            width: '800px',
            columns: mappedColumns(),
            dataSource: categorized(),
            filtering: { columnSettings: [{ columnKey: 'Description', defaultExpressions: [{ expr: '1', cond: 'equals' }] }] },
        });
        expect(dataRows($grid)).toHaveLength(33);

        $grid.igGrid('option', 'columns', mappedColumns({ withName: false }));

        expect($grid.igGrid('container').find('tr[data-header-row] th[role="columnheader"]')).toHaveLength(3);
        expect(filterSummary($grid).text()).toBe('33 matching records');
        expect(filterEditorElement($grid, 'Description').data('provider').getValue()).toBe(1);
        expect(dataRows($grid)).toHaveLength(33);
    });
});

describe('igGridFiltering default expressions', () => {
    // Bug 225657: default expressions of settings given by columnIndex were not applied.
    it('applies the default expressions of a column given by columnIndex', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ProductID',
            width: '800px',
            height: '300px',
            filtering: { columnSettings: [{ columnIndex: 2, defaultExpressions: [{ expr: 'L', cond: 'startsWith' }] }] },
        });

        expect(columnTexts($grid)).toEqual(['1']);
    });

    // Task 192664: conditionList is checked against the column type.
    it('throws when conditionList holds a condition of another type', async () => {
        await expect(filteringGrid({
            columns: stockColumns(),
            dataSource: stock(),
            filtering: { columnSettings: [{ columnKey: 'Name', conditionList: ['greaterThan'] }] },
        })).rejects.toThrow("The condition 'greaterThan' is not valid for the current configuration. "
            + 'It should be replaced with a condition suitable for string column type.');
    });

    // The old test put "empty" in the conditionList too, without showEmptyConditions, and threw for that.
    it('throws when a default expression has a condition that is not in conditionList', async () => {
        await expect(filteringGrid({
            columns: stockColumns(),
            dataSource: stock(),
            filtering: {
                columnSettings: [{
                    columnKey: 'Name',
                    conditionList: ['equals', 'startsWith', 'contains'],
                    defaultExpressions: [{ expr: 'value', cond: 'endsWith' }],
                }],
            },
        })).rejects.toThrow("defaultExpression for the 'Name' column contains a condition that is not allowed.");
    });
});

describe('igGridFiltering destroy', () => {
    // Bug 229852: destroy left parts of the UI behind.
    it('removes the filter row, the condition drop-down and the advanced dialog', async () => {
        const $grid = await filteringGrid({ columns: stockColumns(), dataSource: stock(), height: '340px', width: '450px' });
        expect(filterRow($grid)).toHaveLength(1);
        expect(conditionDropDown($grid)).toHaveLength(1);

        $grid.igGridFiltering('destroy');

        expect(filterRow($grid)).toHaveLength(0);
        expect(conditionDropDown($grid)).toHaveLength(0);
        expect($grid.igGrid('container').find('.ui-iggrid-filterdd, .ui-iggrid-dialog')).toHaveLength(0);
        expect($grid.data('igGridFiltering')).toBeUndefined();
        expect(appliedExpressions($grid)).toEqual([]);
    });
});
