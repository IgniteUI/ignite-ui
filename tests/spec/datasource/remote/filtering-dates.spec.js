// $.ig.RemoteDataSource with remote filtering by the conditions on dates: OData's $filter compares
// the day, month and year of a date, or the date with DateTime. The conditions relative to today
// (this, last and next month and year) read today from `new Date()`, so the spec fakes `Date`
// (nothing else) and sets today for each test: three days cover the product's special cases, one in
// the middle of a year, New Year's Day (last month is in the previous year) and one in December
// (next month is in the next year). The old page used the day it ran on. The dates are built in the
// page's time zone, so the expected days do not depend on the zone the spec runs in.
import { afterAll, describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { remoteService, wcfProducts } from './remote.js';

// Before the product loads, as in ../filtering/relative-dates.spec.js: infragistics.util.js adds to
// Date.prototype when it runs.
vi.useFakeTimers({ toFake: ['Date'] });
afterAll(() => {
    vi.useRealTimers();
});

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Binds a data source of products with remote filtering by `expressions`, and returns its $filter. */
async function filterOf(expressions) {
    const requests = await remoteService('/api/products', () => HttpResponse.json({ d: wcfProducts() }));
    const dataSource = new $.ig.RemoteDataSource({
        responseDataType: 'json',
        dataSource: '/api/products',
        filtering: { expressions },
        schema: { searchField: 'd', fields: [{ name: 'ProductID' }, { name: 'ReleaseDate', type: 'date' }] },
    });
    await dataBound(dataSource);
    expect(requests).toHaveLength(1);
    expect(Object.keys(requests[0].query)).toEqual(['$filter']);
    return requests[0].query.$filter;
}

describe('$.ig.RemoteDataSource remote filtering by dates with OData', () => {
    // igGridFiltering gives today and yesterday the date they stand for (_editorValueForCondition),
    // and the data source asks for that day. Today is another day, so a filter built from the clock
    // instead of the expression fails.
    it.each([
        { cond: 'on', filter: 'day(ReleaseDate) eq 5 and month(ReleaseDate) eq 3 and year(ReleaseDate) eq 2026' },
        { cond: 'notOn', filter: 'day(ReleaseDate) ne 5 or month(ReleaseDate) ne 3 or year(ReleaseDate) ne 2026' },
        { cond: 'after', filter: "ReleaseDate gt DateTime'2026-03-05T23:59:59'" },
        { cond: 'before', filter: "ReleaseDate lt DateTime'2026-03-05'" },
        { cond: 'today', filter: 'day(ReleaseDate) eq 5 and month(ReleaseDate) eq 3 and year(ReleaseDate) eq 2026' },
        { cond: 'yesterday', filter: 'day(ReleaseDate) eq 5 and month(ReleaseDate) eq 3 and year(ReleaseDate) eq 2026' },
    ])('encodes $cond 5 March 2026 in the OData filter', async ({ cond, filter }) => {
        vi.setSystemTime(new Date(2026, 6, 20, 10, 30));

        expect(await filterOf([{ fieldName: 'ReleaseDate', cond, expr: new Date(2026, 2, 5, 10, 30) }])).toBe(filter);
    });

    describe.each([
        { label: 'in the middle of a year', today: [2026, 5, 17], month: [6, 2026], last: [5, 2026], next: [7, 2026], year: 2026 },
        { label: "on New Year's Day", today: [2027, 0, 1], month: [1, 2027], last: [12, 2026], next: [2, 2027], year: 2027 },
        { label: 'in December', today: [2026, 11, 15], month: [12, 2026], last: [11, 2026], next: [1, 2027], year: 2026 },
    ])('$label', ({ today, month, last, next, year }) => {
        const monthFilter = ([m, y]) => `month(ReleaseDate) eq ${m} and year(ReleaseDate) eq ${y}`;

        it.each([
            { cond: 'thisMonth', filter: monthFilter(month) },
            { cond: 'lastMonth', filter: monthFilter(last) },
            { cond: 'nextMonth', filter: monthFilter(next) },
            { cond: 'thisYear', filter: `year(ReleaseDate) eq ${year}` },
            { cond: 'lastYear', filter: `year(ReleaseDate) eq ${year - 1}` },
            { cond: 'nextYear', filter: `year(ReleaseDate) eq ${year + 1}` },
        ])('encodes $cond in the OData filter', async ({ cond, filter }) => {
            vi.setSystemTime(new Date(...today, 10, 30));

            expect(await filterOf([{ fieldName: 'ReleaseDate', cond }])).toBe(filter);
        });
    });
});
