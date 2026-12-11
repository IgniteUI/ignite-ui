// The table view of an OLAP result ($.ig.OlapTableView) sorting the members of a level
// (`levelSortDirections`) and the rows by the values of a column (`columnSortDirections`), on the
// sales of an igOlapFlatDataSource: name1 sold 100 in the US, name2 11 in BG, name3 230 in FR.
//
// The table views lay their row headers out `standard`, as the old page's expected values do: an
// expanded member's header spans the rows of its children, and its total row comes below them.
// (The default layout is now superCompact.) The data source holds a cell's value as text.
import { describe, expect, it } from 'vitest';
import { regionSales, salesCube } from '../data.js';
import { columnSortBlockedByXplatformDefect, flatDataSource, loadFlatDataSource, tableGrid, tableHeaders, updated } from '../olap.js';

const $ = await loadFlatDataSource();

const STANDARD = { rowHeadersLayout: 'standard' };

/**
 * The result of a data source of the sales with `axes` (its `rows` and `columns`) and the measure
 * Value, after expanding the first member of `expand` (an axis name), if given.
 */
async function salesResult(axes, expand) {
    const dataSource = await flatDataSource({ dataSource: regionSales(), measures: '[Measures].[Value]', metadata: salesCube(), ...axes });
    if (!expand) {
        return dataSource.result();
    }
    dataSource.expandTupleMember(expand, 0, 0);
    return updated(dataSource);
}

describe('$.ig.OlapTableView: sorting the members of a level', () => {
    it('sorts the regions on the rows alphabetically, ascending and descending', async () => {
        // A result with only rows has one axis, Axis0.
        const view = new $.ig.OlapTableView(await salesResult({ rows: '[Region].[Region]' }, 'Axis0'), false, true, STANDARD);

        view.levelSortDirections([{ levelUniqueName: '[Region].[Region].[Region]', sortDirection: 'ascending', sortBehavior: 'alphabetical' }]);
        view.initialize();

        expect(view.columnHeaders()).toBeNull();
        expect(tableHeaders(view.rowHeaders())).toEqual([
            'All Regions (rows 0-2, column 0)', 'BG (row 0, column 1)', 'FR (row 1, column 1)', 'US (row 2, column 1)', 'All Regions (row 3, columns 0-1)',
        ]);
        expect(tableGrid(view)).toEqual([['11'], ['230'], ['100'], ['341']]);

        view.levelSortDirections([{ levelUniqueName: '[Region].[Region].[Region]', sortDirection: 'descending', sortBehavior: 'alphabetical' }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual([
            'All Regions (rows 0-2, column 0)', 'US (row 0, column 1)', 'FR (row 1, column 1)', 'BG (row 2, column 1)', 'All Regions (row 3, columns 0-1)',
        ]);
        expect(tableGrid(view)).toEqual([['100'], ['230'], ['11'], ['341']]);
    });

    it('sorts the regions on the columns alphabetically, ascending and descending', async () => {
        const view = new $.ig.OlapTableView(await salesResult({ columns: '[Region].[Region]' }, 'Axis0'), true, false, STANDARD);

        view.levelSortDirections([{ levelUniqueName: '[Region].[Region].[Region]', sortDirection: 'ascending', sortBehavior: 'alphabetical' }]);
        view.initialize();

        expect(view.rowHeaders()).toBeNull();
        expect(tableHeaders(view.columnHeaders())).toEqual([
            'All Regions (row 0, columns 0-2)', 'BG (row 1, column 0)', 'FR (row 1, column 1)', 'US (row 1, column 2)', 'All Regions (rows 0-1, column 3)',
        ]);
        expect(tableGrid(view)).toEqual([['11', '230', '100', '341']]);

        view.levelSortDirections([{ levelUniqueName: '[Region].[Region].[Region]', sortDirection: 'descending', sortBehavior: 'alphabetical' }]);
        view.initialize();

        expect(tableHeaders(view.columnHeaders())).toEqual([
            'All Regions (row 0, columns 0-2)', 'US (row 1, column 0)', 'FR (row 1, column 1)', 'BG (row 1, column 2)', 'All Regions (rows 0-1, column 3)',
        ]);
        expect(tableGrid(view)).toEqual([['100', '230', '11', '341']]);
    });

    it('sorts the members of a hierarchy with a single level', async () => {
        const view = new $.ig.OlapTableView(await salesResult({ rows: '[Name].[Name]', columns: '[Region].[Regions]' }), true, true, STANDARD);

        view.levelSortDirections([{ levelUniqueName: '[Region].[Regions].[Regions]', sortDirection: 'ascending' }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual(['All Names (row 0, column 0)']);
        expect(tableHeaders(view.columnHeaders())).toEqual(['BG (row 0, column 0)', 'FR (row 0, column 1)', 'US (row 0, column 2)']);
        expect(tableGrid(view)).toEqual([['11', '230', '100']]);
    });
});

// On jQuery 4 the table view cannot sort by a column at all, a defect of the xplatform package (see
// columnSortBlockedByXplatformDefect).
describe.skipIf(columnSortBlockedByXplatformDefect())('$.ig.OlapTableView: sorting the rows by the values of a column', () => {
    it('sorts the regions by the sales of all names, ascending and descending', async () => {
        const view = new $.ig.OlapTableView(await salesResult({ rows: '[Region].[Regions]', columns: '[Name].[Name]' }), true, true, STANDARD);

        view.columnSortDirections([{ tupleIndex: 0, sortDirection: 'ascending' }]);
        view.initialize();

        expect(tableHeaders(view.columnHeaders())).toEqual(['All Names (row 0, column 0)']);
        expect(tableHeaders(view.rowHeaders())).toEqual(['BG (row 0, column 0)', 'US (row 1, column 0)', 'FR (row 2, column 0)']);
        expect(tableGrid(view)).toEqual([['11'], ['100'], ['230']]);

        view.columnSortDirections([{ tupleIndex: 0, sortDirection: 'descending' }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual(['FR (row 0, column 0)', 'US (row 1, column 0)', 'BG (row 2, column 0)']);
        expect(tableGrid(view)).toEqual([['230'], ['100'], ['11']]);
    });

    it('sorts with the comparer of the sort direction', async () => {
        const view = new $.ig.OlapTableView(await salesResult({ rows: '[Region].[Regions]', columns: '[Name].[Name]' }), true, true, STANDARD);
        // Compares the values as text: '100' < '11' < '230'.
        const comparer = (value1, value2) => {
            if (value1.toString() < value2.toString()) {
                return -1;
            }
            return value1.toString() === value2.toString() ? 0 : 1;
        };

        view.columnSortDirections([{ tupleIndex: 0, sortDirection: 'ascending', comparer }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual(['US (row 0, column 0)', 'BG (row 1, column 0)', 'FR (row 2, column 0)']);
        expect(tableGrid(view)).toEqual([['100'], ['11'], ['230']]);

        view.columnSortDirections([{ tupleIndex: 0, sortDirection: 'descending', comparer }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual(['FR (row 0, column 0)', 'BG (row 1, column 0)', 'US (row 2, column 0)']);
        expect(tableGrid(view)).toEqual([['230'], ['11'], ['100']]);
    });

    it('sorts the names under All Names by a column of a hierarchy with a single level, keeping the total row last', async () => {
        const result = await salesResult({ rows: '[Name].[Name]', columns: '[Region].[Regions]' }, 'Axis1');
        const view = new $.ig.OlapTableView(result, true, true, STANDARD);

        // The BG column: only name2 sold there, and names without a value come first.
        view.columnSortDirections([{ tupleIndex: 1, sortDirection: 'ascending' }]);
        view.initialize();

        expect(tableHeaders(view.columnHeaders())).toEqual(['US (row 0, column 0)', 'BG (row 0, column 1)', 'FR (row 0, column 2)']);
        expect(tableHeaders(view.rowHeaders())).toEqual([
            'All Names (rows 0-2, column 0)', 'name1 (row 0, column 1)', 'name3 (row 1, column 1)', 'name2 (row 2, column 1)', 'All Names (row 3, columns 0-1)',
        ]);
        expect(tableGrid(view)).toEqual([['100', null, null], [null, null, '230'], [null, '11', null], ['100', '11', '230']]);
    });

    it('sorts by the column before it sorts by a level of the rows', async () => {
        const result = await salesResult({ rows: '[Name].[Name]', columns: '[Region].[Regions]' }, 'Axis1');
        const view = new $.ig.OlapTableView(result, true, true, STANDARD);

        // By the BG column, name1 and name3 come before name2; by name, name2 would come before name3.
        view.columnSortDirections([{ tupleIndex: 1, sortDirection: 'ascending' }]);
        view.levelSortDirections([{ levelUniqueName: '[Name].[Name].[Name]', sortDirection: 'ascending' }]);
        view.initialize();

        expect(tableHeaders(view.rowHeaders())).toEqual([
            'All Names (rows 0-2, column 0)', 'name1 (row 0, column 1)', 'name3 (row 1, column 1)', 'name2 (row 2, column 1)', 'All Names (row 3, columns 0-1)',
        ]);
        expect(tableGrid(view)).toEqual([['100', null, null], [null, null, '230'], [null, '11', null], ['100', '11', '230']]);
    });

    it('sorts the columns by a level and the rows by a column at once', async () => {
        const result = await salesResult({ rows: '[Name].[Name]', columns: '[Region].[Regions]' }, 'Axis1');
        const view = new $.ig.OlapTableView(result, true, true, STANDARD);

        // tupleIndex 0 is the first column of the result, US, which the level sorting moves last.
        view.columnSortDirections([{ tupleIndex: 0, sortDirection: 'ascending' }]);
        view.levelSortDirections([{ levelUniqueName: '[Region].[Regions].[Regions]', sortDirection: 'ascending' }]);
        view.initialize();

        expect(tableHeaders(view.columnHeaders())).toEqual(['BG (row 0, column 0)', 'FR (row 0, column 1)', 'US (row 0, column 2)']);
        expect(tableHeaders(view.rowHeaders())).toEqual([
            'All Names (rows 0-2, column 0)', 'name2 (row 0, column 1)', 'name3 (row 1, column 1)', 'name1 (row 2, column 1)', 'All Names (row 3, columns 0-1)',
        ]);
        expect(tableGrid(view)).toEqual([['11', null, null], [null, '230', null], [null, null, '100'], ['11', '230', '100']]);
    });
});
