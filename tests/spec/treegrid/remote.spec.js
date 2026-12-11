// igTreeGrid bound to remote data: the request it sends, and the schema it builds from its column
// definitions and the generated columns to transform the records it receives.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { employees, employeesOptions } from './data.js';
import { createTreeGrid, expectCollapsed, renderedIds, row, treeGridOf } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGrid'] });

const HIRED = '2024-03-05T10:20:30.000Z';

/** Andrew and the three other roots, and Andrew's four reports, with a date as text in `Date`. */
const records = () => employees().slice(0, 8).map((employee) => ({ ...employee, Date: HIRED }));

/** The type of a value, as igDataSource names column types. */
function typeOf(value) {
    return value instanceof Date ? 'date' : typeof value;
}

describe('igTreeGrid remote data', () => {
    it('transforms the records it receives with the schema of its defined and generated columns', async () => {
        const requests = [];
        await fakeRemote(http.get('/api/employees', ({ request }) => {
            requests.push(new URL(request.url));
            return HttpResponse.json(records());
        }));

        const $grid = await createTreeGrid({
            ...employeesOptions(),
            dataSource: '/api/employees',
            columns: [
                { headerText: 'Employee ID', key: 'employeeID', width: '200px', dataType: 'number' },
                { headerText: 'First Name', key: 'firstName', width: '220px', dataType: 'string' },
                { headerText: 'Last Name', key: 'lastName', width: '220px', dataType: 'string' },
                { headerText: 'Date', key: 'Date', width: '220px', dataType: 'date' },
            ],
            autoGenerateColumns: true,
            initialExpandDepth: 0,
        });
        const grid = treeGridOf($grid);

        expect(requests.map(({ pathname }) => pathname)).toEqual(['/api/employees']);
        expect(Object.fromEntries(['pk', 'fk', 'childDataKey', 'initialExpandDepth'].map((name) => [name, requests[0].searchParams.get(name)])))
            .toEqual({ pk: 'employeeID', fk: 'PID', childDataKey: 'employees', initialExpandDepth: '0' });

        const columns = grid.options.columns.map(({ key, dataType }) => [key, dataType]);
        expect(columns).toEqual([
            ['employeeID', 'number'], ['firstName', 'string'], ['lastName', 'string'], ['Date', 'date'],
            ['PID', 'number'], ['reportsTo', 'string'],
        ]);
        expect(grid.dataSource.schema().fields().map(({ name }) => name)).toEqual([
            ...columns.map(([key]) => key), 'employees', '__ig_options.expanded',
        ]);

        const roots = grid.dataSource.data();
        const andrewsReports = roots[0].employees;
        expect(roots.map(({ employeeID }) => employeeID)).toEqual([0, 1, 2, 3]);
        expect(andrewsReports.map(({ employeeID }) => employeeID)).toEqual([4, 5, 6, 7]);
        for (const record of [...roots, ...andrewsReports]) {
            expect(columns.map(([key]) => [key, typeOf(record[key])]), `types of record ${record.employeeID}`).toEqual(columns);
        }
        expect(roots[0].Date.getTime()).toBe(Date.parse(HIRED));

        expect(renderedIds($grid)).toEqual([0, 1, 2, 3]);
        expectCollapsed(row($grid, 0));
    });
});
