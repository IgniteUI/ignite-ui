// The parameters $.ig.DataSource adds to the URL of its request for remote sorting (of a child layout
// too) and remote filtering, under the URL keys its settings name or in the form of OData (remote
// summaries are in summaries.spec.js). The relative date conditions (last month, next month) are sent
// for the month of today, which the product reads from `new Date()`: the spec fakes `Date` (nothing
// else) and sets today.
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { productFields, products, service } from './properties.js';

// Before the product loads, as in ../filtering/relative-dates.spec.js: infragistics.util.js adds to
// Date.prototype when it runs.
vi.useFakeTimers({ toFake: ['Date'] });
afterAll(() => {
    vi.useRealTimers();
});

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Binds a data source of /api/products with `options` and returns the parameters of its request. */
async function requestParameters(options, response = []) {
    const requests = await service('/api/products', { respond: () => HttpResponse.json(response) });
    await dataBound(new $.ig.DataSource({ dataSource: '/api/products', ...options }));
    expect(requests).toHaveLength(1);
    return requests[0].searchParams;
}

describe('$.ig.DataSource remote requests', () => {
    describe('with remote sorting of a child layout', () => {
        const sorting = {
            type: 'remote',
            sortUrlKey: 'sort',
            sortUrlAscValueKey: 'asc',
            sortUrlDescValueKey: 'desc',
            expressions: [{ fieldName: 'ID', dir: 'desc', layout: 'Products' }, { fieldName: 'Name', dir: 'asc' }],
        };

        it.each([
            ['adds the layout when the URL does not name it', '/api/products'],
            ['does not add the layout again when the URL names it', '/api/products?layout=Products'],
        ])('sends each expression under the sortUrlKey with the primary key, and %s', async (_, url) => {
            const params = await requestParameters({ dataSource: url, primaryKey: 'ID', schema: { fields: productFields() }, sorting }, products());

            expect(params.get('sort(ID)')).toBe('desc');
            expect(params.get('sort(Name)')).toBe('asc');
            expect(params.get('pk')).toBe('ID');
            expect(params.getAll('layout')).toEqual(['Products']);
        });
    });

    describe('with remote filtering', () => {
        // A date in local time: the custom encoding sends its local date and time as if they were UTC.
        const ON = new Date(2025, 6, 23, 14, 45);
        const filtering = (filterExprUrlKey) => ({
            type: 'remote',
            filterExprUrlKey,
            expressions: [
                { fieldName: 'Date', expr: ON, cond: 'on' },
                { fieldName: 'Date2', cond: 'lastMonth' },
                { fieldName: 'Date3', cond: 'nextMonth' },
                { fieldName: 'Boolean', cond: 'true' },
                { fieldName: 'Boolean2', cond: 'false' },
                { fieldName: 'String', expr: 'A', cond: 'doesNotEqual' },
                { fieldName: 'Boolean3', expr: true, cond: 'doesNotEqual' },
            ],
        });

        it('sends each condition under the filterExprUrlKey', async () => {
            const params = await requestParameters({ filtering: filtering('filterKey') });

            expect(Object.fromEntries([...params].filter(([key]) => key.startsWith('filterKey')))).toEqual({
                'filterKey(Date)': `on(${Date.UTC(2025, 6, 23, 14, 45)})`,
                'filterKey(Date2)': 'lastMonth()',
                'filterKey(Date3)': 'nextMonth()',
                'filterKey(Boolean)': 'true()',
                'filterKey(Boolean2)': 'false()',
                'filterKey(String)': 'doesNotEqual(A)',
                'filterKey(Boolean3)': 'doesNotEqual(true)',
            });
        });

        describe.each([
            ['in the middle of a year', new Date(2026, 5, 17, 10, 30), '5 and year(Date2) eq 2026', '7 and year(Date3) eq 2026'],
            ['in January', new Date(2026, 0, 15, 10, 30), '12 and year(Date2) eq 2025', '2 and year(Date3) eq 2026'],
            ['in December', new Date(2026, 11, 15, 10, 30), '11 and year(Date2) eq 2026', '1 and year(Date3) eq 2027'],
        ])('%s', (_, today, lastMonth, nextMonth) => {
            beforeEach(() => {
                vi.setSystemTime(today);
            });

            it('sends the conditions as an OData $filter without a filterExprUrlKey', async () => {
                const params = await requestParameters({ filtering: filtering(null) });

                expect(params.get('$filter')).toBe([
                    'day(Date) eq 23 and month(Date) eq 7 and year(Date) eq 2025',
                    `month(Date2) eq ${lastMonth}`,
                    `month(Date3) eq ${nextMonth}`,
                    'Boolean eq true',
                    'Boolean2 eq false',
                    'tolower(String) ne \'a\'',
                    'Boolean3 ne true',
                ].join(' and '));
            });
        });
    });
});
