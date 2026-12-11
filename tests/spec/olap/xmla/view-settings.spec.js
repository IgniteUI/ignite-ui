// The view settings of the table view ($.ig.OlapTableView) of a result of igOlapXmlaDataSource:
// whether a parent's header and cell come before or after its children's, on the rows and on the
// columns, and how the row and column headers of several levels are laid out. The result is what
// the data source reads from a server for the members of `adventureWorks()` (data.js), built by
// `xmlaResult` (xmla.js): All Periods and its two years, with their values.
import { describe, expect, it } from 'vitest';
import { items, loadXmlaDataSource, tableGrid, tableHeaders } from '../olap.js';
import { xmlaResult } from './xmla.js';

const $ = await loadXmlaDataSource();

const CALENDAR = '[Date].[Calendar]';
const PERIODS = [[`${CALENDAR}.[All Periods]`], [`${CALENDAR}.[Calendar Year].&[CY 2002]`], [`${CALENDAR}.[Calendar Year].&[CY 2003]`]];

/** The table view of All Periods and its years on the rows or the columns, with `viewSettings`. */
function tableView(axis, viewSettings) {
    const cells = [1500, 600, 900].map((value) => ({ value, formatted: value.toLocaleString('en-US') }));
    const table = new $.ig.OlapTableView(xmlaResult({ columns: PERIODS, cells }), axis === 'columns', axis === 'rows', viewSettings);
    table.initialize();
    return table;
}

/** The cells of a table view in order, each as its formatted value and its place in the table. */
const cells = (table) => items(table.resultCells()).map((cell) => `${cell.formattedValue()} at ${cell.cellOrdinal()}`);

describe('OlapTableView: a parent in front of its children', () => {
    it.each([
        {
            axis: 'rows', setting: 'isParentInFrontForRows', headers: (table) => table.rowHeaders(),
            inFront: ['All Periods (row 0, column 0)', 'CY 2002 (row 1, column 0)', 'CY 2003 (row 2, column 0)'],
            after: ['CY 2002 (row 0, column 0)', 'CY 2003 (row 1, column 0)', 'All Periods (row 2, column 0)'],
            inFrontGrid: [['1500'], ['600'], ['900']], afterGrid: [['600'], ['900'], ['1500']],
        },
        {
            axis: 'columns', setting: 'isParentInFrontForColumns', headers: (table) => table.columnHeaders(),
            inFront: ['All Periods (rows 0-1, column 0)', 'All Periods (row 0, columns 1-2)', 'CY 2002 (row 1, column 1)', 'CY 2003 (row 1, column 2)'],
            after: ['All Periods (row 0, columns 0-1)', 'CY 2002 (row 1, column 0)', 'CY 2003 (row 1, column 1)', 'All Periods (rows 0-1, column 2)'],
            inFrontGrid: [['1500', '600', '900']], afterGrid: [['600', '900', '1500']],
        },
    ])('puts the header and cell of a parent on the $axis before its children with $setting, and after them without it', (
        { axis, setting, headers, inFront, after, inFrontGrid, afterGrid },
    ) => {
        const parentInFront = tableView(axis, { [setting]: true });
        expect(tableHeaders(headers(parentInFront))).toEqual(inFront);
        expect(cells(parentInFront)).toEqual(['1,500 at 0', '600 at 1', '900 at 2']);
        expect(tableGrid(parentInFront)).toEqual(inFrontGrid);

        const parentAfter = tableView(axis, { [setting]: false });
        expect(tableHeaders(headers(parentAfter))).toEqual(after);
        expect(cells(parentAfter)).toEqual(['1,500 at 2', '600 at 0', '900 at 1']);
        expect(tableGrid(parentAfter)).toEqual(afterGrid);
    });
});

describe('OlapTableView: header layouts', () => {
    it('puts the row headers of all levels in one column by default, and a column for each level with the standard layout', () => {
        const oneColumn = ['All Periods (row 0, column 0)', 'CY 2002 (row 1, column 0)', 'CY 2003 (row 2, column 0)'];
        const settings = { isParentInFrontForRows: true };

        expect(tableHeaders(tableView('rows', settings).rowHeaders())).toEqual(oneColumn);
        expect(tableHeaders(tableView('rows', { ...settings, rowHeadersLayout: 'superCompact' }).rowHeaders())).toEqual(oneColumn);
        expect(tableHeaders(tableView('rows', { ...settings, rowHeadersLayout: 'standard' }).rowHeaders())).toEqual([
            'All Periods (row 0, columns 0-1)', 'All Periods (rows 1-2, column 0)', 'CY 2002 (row 1, column 1)', 'CY 2003 (row 2, column 1)',
        ]);
    });

    it('puts the column headers of all levels in one row with compactColumnHeaders', () => {
        expect(tableHeaders(tableView('columns', { compactColumnHeaders: true }).columnHeaders())).toEqual([
            'CY 2002 (row 0, column 0)', 'CY 2003 (row 0, column 1)', 'All Periods (row 0, column 2)',
        ]);
        expect(tableHeaders(tableView('columns', { compactColumnHeaders: false }).columnHeaders())).toEqual([
            'All Periods (row 0, columns 0-1)', 'CY 2002 (row 1, column 0)', 'CY 2003 (row 1, column 1)', 'All Periods (rows 0-1, column 2)',
        ]);
    });
});
