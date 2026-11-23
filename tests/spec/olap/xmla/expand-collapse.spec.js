// $.ig.OlapResultView, through which igOlapXmlaDataSource expands and collapses the members of its
// result without asking the server for what it already has, and the table view ($.ig.OlapTableView)
// of what it shows: extending an axis with the children of a member, collapsing a member, expanding
// it again from what the view keeps, on the columns, on the rows, and with members on both. The
// results are what the data source reads from a server for the members of `adventureWorks()`
// (data.js), built by `xmlaResult` (xmla.js); `extend` takes the result of the statement the data
// source sends for the children of a member.
import { describe, expect, it } from 'vitest';
import { axisTuples, items, loadXmlaDataSource, resultGrid, tableHeaders } from '../olap.js';
import { xmlaResult } from './xmla.js';

const $ = await loadXmlaDataSource();

const CALENDAR = '[Date].[Calendar]';
const ALL_PERIODS = `${CALENDAR}.[All Periods]`;
const CY_2002 = `${CALENDAR}.[Calendar Year].&[CY 2002]`;
const CY_2003 = `${CALENDAR}.[Calendar Year].&[CY 2003]`;
const [H1_2002, H2_2002, H1_2003, H2_2003] = ['H1 CY 2002', 'H2 CY 2002', 'H1 CY 2003', 'H2 CY 2003']
    .map((name) => `${CALENDAR}.[Calendar Semester].&[${name}]`);
const TERRITORIES = '[Sales Territory].[Sales Territory]';
const ALL_TERRITORIES = `${TERRITORIES}.[All Sales Territories]`;
const [EUROPE, NORTH_AMERICA, PACIFIC] = ['Europe', 'North America', 'Pacific'].map((name) => `${TERRITORIES}.[Group].&[${name}]`);
const PRODUCTS = '[Product].[Product Categories]';
const ALL_PRODUCTS = `${PRODUCTS}.[All Products]`;
const [ACCESSORIES, BIKES, CLOTHING] = ['Accessories', 'Bikes', 'Clothing'].map((name) => `${PRODUCTS}.[Category].&[${name}]`);
const ORDERS = '[Measures].[Internet Order Count]';
const CUSTOMERS = '[Measures].[Customer Count]';

/** A view that shows all of a result, which has hierarchies on its columns, its rows or both. */
const viewOf = (result, { columns, rows }) => new $.ig.OlapResultView(result, result, columns, rows);

/** The tuples of an axis of what a view shows (see `axisTuples`). */
const tuples = (view, axisIndex) => axisTuples(view.visibleResult(), axisIndex);

/** The values a view shows, a row for each tuple of the rows (see `resultGrid`). */
const values = (view) => resultGrid(view.visibleResult());

/**
 * The headers of the table view of what a view shows (see `tableHeaders`), with the parents in front
 * of their children.
 */
function headers(view) {
    const settings = { isParentInFrontForColumns: true, isParentInFrontForRows: true };
    const table = new $.ig.OlapTableView(view.visibleResult(), view.hasColumns(), view.hasRows(), settings);
    table.initialize();
    return { columns: tableHeaders(table.columnHeaders()), rows: tableHeaders(table.rowHeaders()) };
}

describe.each([
    {
        axis: 'columns', columns: true, rows: false,
        collapsedHeaders: ['All Periods (row 0, columns 0-1)', 'Internet Order Count (row 1, column 0)', 'Customer Count (row 1, column 1)'],
        expandedHeaders: [
            'All Periods (rows 0-1, columns 0-1)', 'All Periods (row 0, columns 2-5)', 'CY 2002 (row 1, columns 2-3)', 'CY 2003 (row 1, columns 4-5)',
            'Internet Order Count (row 2, column 0)', 'Customer Count (row 2, column 1)', 'Internet Order Count (row 2, column 2)',
            'Customer Count (row 2, column 3)', 'Internet Order Count (row 2, column 4)', 'Customer Count (row 2, column 5)',
        ],
    },
    {
        axis: 'rows', columns: false, rows: true,
        collapsedHeaders: ['All Periods (rows 0-1, column 0)', 'Internet Order Count (row 0, column 1)', 'Customer Count (row 1, column 1)'],
        expandedHeaders: [
            'All Periods (rows 0-1, column 0)', 'CY 2002 (rows 2-3, column 0)', 'CY 2003 (rows 4-5, column 0)',
            'Internet Order Count (row 0, column 1)', 'Customer Count (row 1, column 1)', 'Internet Order Count (row 2, column 1)',
            'Customer Count (row 3, column 1)', 'Internet Order Count (row 4, column 1)', 'Customer Count (row 5, column 1)',
        ],
    },
])('OlapResultView: a member with measures on the $axis', ({ axis, columns, rows, collapsedHeaders, expandedHeaders }) => {
    const ALL = [[ALL_PERIODS, ORDERS], [ALL_PERIODS, CUSTOMERS]];
    const YEARS = [[CY_2002, ORDERS], [CY_2002, CUSTOMERS], [CY_2003, ORDERS], [CY_2003, CUSTOMERS]];
    // The only axis of a result is Axis0, whether it is shown on the columns or the rows.
    const allPeriods = () => viewOf(xmlaResult({ columns: ALL, cells: [300, 30] }), { columns, rows });

    it('adds the children of a member, hides them when it is collapsed and shows them again from what it keeps when it is expanded', () => {
        const view = allPeriods();
        expect(headers(view)[axis]).toEqual(collapsedHeaders);

        const extended = view.extend(xmlaResult({ columns: YEARS, cells: [100, 10, 200, 20] }), 'Axis0');
        expect(tuples(extended, 0)).toEqual([...ALL, ...YEARS]);
        expect(values(extended)).toEqual([['300', '30', '100', '10', '200', '20']]);
        expect(headers(extended)[axis]).toEqual(expandedHeaders);

        const collapsed = extended.collapseTupleMember('Axis0', 0, 0);
        expect(tuples(collapsed, 0)).toEqual(ALL);
        expect(values(collapsed)).toEqual([['300', '30']]);
        expect(headers(collapsed)[axis]).toEqual(collapsedHeaders);

        const expanded = collapsed.expandTupleMember('Axis0', 0, 0);
        expect(tuples(expanded, 0)).toEqual([...ALL, ...YEARS]);
        expect(values(expanded)).toEqual([['300', '30', '100', '10', '200', '20']]);
        expect(headers(expanded)[axis]).toEqual(expandedHeaders);
    });

    it('collapses a member that came expanded in the result', () => {
        const view = viewOf(xmlaResult({ columns: [...ALL, ...YEARS], cells: [300, 30, 100, 10, 200, 20] }), { columns, rows });
        expect(headers(view)[axis]).toEqual(expandedHeaders);

        const collapsed = view.collapseTupleMember('Axis0', 0, 0);

        expect(tuples(collapsed, 0)).toEqual(ALL);
        expect(values(collapsed)).toEqual([['300', '30']]);
        expect(headers(collapsed)[axis]).toEqual(collapsedHeaders);
    });

    it('cannot expand a member whose children it does not have', () => {
        const view = allPeriods();

        // Null: the data source then asks the server for the children.
        expect(view.expandTupleMember('Axis0', 0, 0)).toBeNull();
        expect(tuples(view, 0)).toEqual(ALL);
    });
});

describe('OlapResultView: members on the columns and the rows', () => {
    const both = { columns: true, rows: true };

    it('adds the children of a member of the rows and keeps the columns, and collapses it again', () => {
        const columns = [[ALL_TERRITORIES, ORDERS], [ALL_TERRITORIES, CUSTOMERS]];
        const view = viewOf(xmlaResult({ columns, rows: [[ALL_PERIODS]], cells: [[300, 30]] }), both);

        const extended = view.extend(xmlaResult({ columns, rows: [[CY_2002], [CY_2003]], cells: [[100, 10], [200, 20]] }), 'Axis1');
        expect(tuples(extended, 0)).toEqual(columns);
        expect(tuples(extended, 1)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003]]);
        expect(values(extended)).toEqual([['300', '30'], ['100', '10'], ['200', '20']]);

        const collapsed = extended.collapseTupleMember('Axis1', 0, 0);
        expect(tuples(collapsed, 0)).toEqual(columns);
        expect(tuples(collapsed, 1)).toEqual([[ALL_PERIODS]]);
        expect(values(collapsed)).toEqual([['300', '30']]);
    });

    it('adds the children of a member of the columns and keeps the rows, and collapses it again', () => {
        const columns = [[ALL_TERRITORIES, ORDERS], [ALL_TERRITORIES, CUSTOMERS]];
        const rows = [[ALL_PERIODS], [CY_2002], [CY_2003]];
        const view = viewOf(xmlaResult({ columns, rows, cells: [[300, 30], [100, 10], [200, 20]] }), both);
        const groups = [[EUROPE, ORDERS], [EUROPE, CUSTOMERS], [NORTH_AMERICA, ORDERS], [NORTH_AMERICA, CUSTOMERS], [PACIFIC, ORDERS], [PACIFIC, CUSTOMERS]];

        const extended = view.extend(xmlaResult({
            columns: groups, rows, cells: [[90, 9, 150, 15, 60, 6], [30, 3, 50, 5, 20, 2], [60, 6, 100, 10, 40, 4]],
        }), 'Axis0');
        expect(tuples(extended, 0)).toEqual([...columns, ...groups]);
        expect(tuples(extended, 1)).toEqual(rows);
        expect(values(extended)).toEqual([
            ['300', '30', '90', '9', '150', '15', '60', '6'],
            ['100', '10', '30', '3', '50', '5', '20', '2'],
            ['200', '20', '60', '6', '100', '10', '40', '4'],
        ]);
        expect(headers(extended).columns.slice(0, 5)).toEqual([
            'All Sales Territories (rows 0-1, columns 0-1)', 'All Sales Territories (row 0, columns 2-7)',
            'Europe (row 1, columns 2-3)', 'North America (row 1, columns 4-5)', 'Pacific (row 1, columns 6-7)',
        ]);

        const collapsed = extended.collapseTupleMember('Axis0', 0, 0);
        expect(tuples(collapsed, 0)).toEqual(columns);
        expect(tuples(collapsed, 1)).toEqual(rows);
        expect(values(collapsed)).toEqual([['300', '30'], ['100', '10'], ['200', '20']]);
    });

    it('puts the cells of the children at the places of their tuples and leaves empty cells out', () => {
        const rows = [[ALL_PRODUCTS], [ACCESSORIES], [BIKES], [CLOTHING]];
        const cell = (value) => (value === null ? null : { value, formatted: value.toLocaleString('en-US') });
        const view = viewOf(xmlaResult({ columns: [[ALL_PERIODS]], rows, cells: [[1500], [200], [1000], [300]].map((row) => row.map(cell)) }), both);
        const cells = (resultView) => items(resultView.visibleResult().cells()).map((resultCell) => ({
            ordinal: resultCell.cellOrdinal(), value: resultCell.properties().item('Value'), formatted: resultCell.properties().item('FmtValue'),
        }));
        expect(cells(view)).toEqual([
            { ordinal: 0, value: '1500', formatted: '1,500' }, { ordinal: 1, value: '200', formatted: '200' },
            { ordinal: 2, value: '1000', formatted: '1,000' }, { ordinal: 3, value: '300', formatted: '300' },
        ]);

        // Accessories sold nothing in CY 2002, Clothing nothing in CY 2003.
        const extended = view.extend(xmlaResult({
            columns: [[CY_2002], [CY_2003]], rows, cells: [[700, 800], [null, 200], [400, 600], [300, null]].map((row) => row.map(cell)),
        }), 'Axis0');

        expect(tuples(extended, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003]]);
        expect(tuples(extended, 1)).toEqual(rows);
        expect(cells(extended)).toEqual([
            { ordinal: 0, value: '1500', formatted: '1,500' }, { ordinal: 1, value: '700', formatted: '700' }, { ordinal: 2, value: '800', formatted: '800' },
            { ordinal: 3, value: '200', formatted: '200' }, { ordinal: 5, value: '200', formatted: '200' },
            { ordinal: 6, value: '1000', formatted: '1,000' }, { ordinal: 7, value: '400', formatted: '400' }, { ordinal: 8, value: '600', formatted: '600' },
            { ordinal: 9, value: '300', formatted: '300' }, { ordinal: 10, value: '300', formatted: '300' },
        ]);
    });

    it('expands and collapses members of the second level, with the measures on the rows', () => {
        const measures = [[ORDERS], [CUSTOMERS]];
        const view = viewOf(xmlaResult({ columns: [[ALL_PERIODS], [CY_2002], [CY_2003]], rows: measures, cells: [[300, 100, 200], [30, 10, 20]] }), both);
        expect(tuples(view, 1)).toEqual(measures);

        const halves2002 = view.extend(xmlaResult({ columns: [[H1_2002], [H2_2002]], rows: measures, cells: [[40, 60], [4, 6]] }), 'Axis0');
        expect(tuples(halves2002, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003], [H1_2002], [H2_2002]]);
        expect(tuples(halves2002, 1)).toEqual(measures);
        expect(values(halves2002)).toEqual([['300', '100', '200', '40', '60'], ['30', '10', '20', '4', '6']]);
        // The table view shows the children under their parent.
        expect(headers(halves2002).columns).toEqual([
            'All Periods (rows 0-2, column 0)', 'All Periods (row 0, columns 1-4)', 'CY 2002 (rows 1-2, column 1)', 'CY 2002 (row 1, columns 2-3)',
            'H1 CY 2002 (row 2, column 2)', 'H2 CY 2002 (row 2, column 3)', 'CY 2003 (rows 1-2, column 4)',
        ]);

        const collapsed = halves2002.collapseTupleMember('Axis0', 1, 0);
        expect(tuples(collapsed, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003]]);
        expect(values(collapsed)).toEqual([['300', '100', '200'], ['30', '10', '20']]);

        const halves2003 = collapsed.extend(xmlaResult({ columns: [[H1_2003], [H2_2003]], rows: measures, cells: [[90, 110], [9, 11]] }), 'Axis0');
        expect(tuples(halves2003, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003], [H1_2003], [H2_2003]]);
        expect(values(halves2003)).toEqual([['300', '100', '200', '90', '110'], ['30', '10', '20', '9', '11']]);

        // What it kept of CY 2002 is still there.
        const both2002 = halves2003.expandTupleMember('Axis0', 1, 0);
        expect(tuples(both2002, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003], [H1_2003], [H2_2003], [H1_2002], [H2_2002]]);
        expect(values(both2002)).toEqual([['300', '100', '200', '90', '110', '40', '60'], ['30', '10', '20', '9', '11', '4', '6']]);
    });

    it('needs the children of a collapsed member of the columns again once the rows have changed', () => {
        const view = viewOf(xmlaResult({ columns: [[ALL_PERIODS]], rows: [[ALL_TERRITORIES]], cells: [[300]] }), both)
            .extend(xmlaResult({ columns: [[CY_2002], [CY_2003]], rows: [[ALL_TERRITORIES]], cells: [[100, 200]] }), 'Axis0')
            .collapseTupleMember('Axis0', 0, 0);

        // The data source asks for the children of a member of the rows with the columns it shows.
        const extended = view.extend(xmlaResult({ columns: [[ALL_PERIODS]], rows: [[EUROPE], [NORTH_AMERICA], [PACIFIC]], cells: [[90], [150], [60]] }), 'Axis1');

        expect(tuples(extended, 0)).toEqual([[ALL_PERIODS]]);
        expect(tuples(extended, 1)).toEqual([[ALL_TERRITORIES], [EUROPE], [NORTH_AMERICA], [PACIFIC]]);
        expect(values(extended)).toEqual([['300'], ['90'], ['150'], ['60']]);
        expect(extended.expandTupleMember('Axis0', 0, 0), 'the years of the new rows are not there').toBeNull();
    });
});

describe('OlapResultView: a hierarchy of three levels on the rows', () => {
    const ROWS = [[ALL_PERIODS], [CY_2002], [H1_2002], [H2_2002], [CY_2003], [H1_2003], [H2_2003]];
    const yearsView = () => viewOf(xmlaResult({ columns: ROWS, cells: [300, 100, 40, 60, 200, 90, 110] }), { columns: false, rows: true });
    const rowCaptions = (view) => headers(view).rows.map((header) => header.replace(/ \(.*/, ''));

    it('collapses a member of the middle level and expands it again', () => {
        const collapsed = yearsView().collapseTupleMember('Axis0', 1, 0);
        expect(tuples(collapsed, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003], [H1_2003], [H2_2003]]);
        expect(values(collapsed)).toEqual([['300', '100', '200', '90', '110']]);
        expect(rowCaptions(collapsed)).toEqual(['All Periods', 'CY 2002', 'CY 2003', 'H1 CY 2003', 'H2 CY 2003']);

        const expanded = collapsed.expandTupleMember('Axis0', 1, 0);
        expect(tuples(expanded, 0)).toEqual([[ALL_PERIODS], [CY_2002], [CY_2003], [H1_2003], [H2_2003], [H1_2002], [H2_2002]]);
        expect(values(expanded)).toEqual([['300', '100', '200', '90', '110', '40', '60']]);
        expect(rowCaptions(expanded)).toEqual(['All Periods', 'CY 2002', 'H1 CY 2002', 'H2 CY 2002', 'CY 2003', 'H1 CY 2003', 'H2 CY 2003']);

        // Collapsing the top member hides both levels under it.
        expect(tuples(expanded.collapseTupleMember('Axis0', 0, 0), 0)).toEqual([[ALL_PERIODS]]);
    });

    it('fails to collapse a tuple it does not have', () => {
        const view = yearsView();

        expect(() => view.collapseTupleMember('Axis0', 7, 0)).toThrow();
        expect(tuples(view, 0)).toEqual(ROWS);
    });

    it('stays as it is when an expanded member is expanded or a collapsed member is collapsed again', () => {
        const view = yearsView();

        expect(view.expandTupleMember('Axis0', 0, 0)).toBe(view);

        const collapsed = view.collapseTupleMember('Axis0', 0, 0);
        expect(tuples(collapsed, 0)).toEqual([[ALL_PERIODS]]);
        expect(collapsed.collapseTupleMember('Axis0', 0, 0)).toBe(collapsed);
    });
});
