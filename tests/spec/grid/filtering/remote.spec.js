// Remote filtering: the OData $filter igGridFiltering asks the server for.
import { describe, expect, it } from 'vitest';
import { createGrid, fakeRemote, HttpResponse, http, loadIgnite, press, type, waitForEvent } from '#harness';
import { filterInput } from './filter-row.js';

await loadIgnite({ modules: ['igGridFiltering'] });

/** Answers /api/stock with one record and returns the `$filter` of every request, in order. */
async function stockServer() {
    const filters = [];
    await fakeRemote(http.get('/api/stock', ({ request }) => {
        filters.push(new URL(request.url).searchParams.get('$filter'));
        return HttpResponse.json({ records: [{ Id: 1, Name: 'Testing 1', date: '2014-08-18', date1: '2014-08-18' }] });
    }));
    return filters;
}

/** Types a date (the editors' mask is MM/dd/yyyy) into a column's filter editor and waits for the response. */
async function filterByDate($grid, key, date) {
    const rendered = waitForEvent($grid, 'iggriddatarendered');
    await type(filterInput($grid, key), date);
    await press('{Enter}');
    await rendered;
}

describe('igGridFiltering remote filtering', () => {
    // Bugs 161067 and 171705: "after" missed the rest of the day, and "notOn" was not encoded.
    it('asks for dates after the end of the day and for dates not on a day', async () => {
        const filters = await stockServer();
        const filtering = [];
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Id', key: 'Id', dataType: 'number', width: 50 },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                { headerText: 'Date', key: 'date', dataType: 'date', width: 200 },
                { headerText: 'Date1', key: 'date1', dataType: 'date', width: 200 },
            ],
            dataSource: '/api/stock',
            responseDataKey: 'records',
            features: [{
                name: 'Filtering',
                type: 'remote',
                filterDelay: 0,
                caseSensitive: false,
                columnSettings: [{ columnKey: 'date', condition: 'after' }, { columnKey: 'date1', condition: 'notOn' }],
                dataFiltering: (event, ui) => filtering.push(ui.newExpressions),
            }],
        });
        expect(filters).toEqual([null]);

        await filterByDate($grid, 'date', '10/12/2014');

        const [after] = filtering.at(-1);
        expect(after).toMatchObject({ fieldName: 'date', cond: 'after' });
        expect(after.expr).toBeInstanceOf(Date);
        expect(after.expr.getTime()).toBeGreaterThan(new Date(2014, 9, 12, 23, 59, 59).getTime());
        expect(after.expr.getTime()).toBeLessThan(new Date(2014, 9, 13).getTime());
        expect(filters.at(-1)).toBe("date gt DateTime'2014-10-12T23:59:59'");

        await filterByDate($grid, 'date1', '10/12/2014');

        expect(filters.at(-1)).toBe("date gt DateTime'2014-10-12T23:59:59' and day(date1) ne 12 or month(date1) ne 10 or year(date1) ne 2014");
    });
});
