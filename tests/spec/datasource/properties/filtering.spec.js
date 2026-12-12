// $.ig.DataSource local filtering by the options that shape it (enableUTCDates, preciseDateFormat,
// customConditions), by the conditions of a boolean field, and with local sorting and paging:
// clearLocalFilter and clearLocalSorting.
import { describe, expect, it, onTestFinished } from 'vitest';
import { loadIgnite } from '#harness';
import { ids, productsDataSource } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const locale = (key) => $.ig.util.getLocaleValue('DataSourceLocale', key);

/**
 * A bound data source of `records` with the schema of the old page: `ID` a number, `Date` a date,
 * `isActive` a boolean, read without a schema transform. `options` add to these.
 */
function recordsDataSource(records, options = {}) {
    return new $.ig.DataSource({
        dataSource: records,
        localSchemaTransform: false,
        schema: { fields: [{ name: 'ID', type: 'number' }, { name: 'Date', type: 'date' }, { name: 'isActive', type: 'boolean' }] },
        ...options,
    }).dataBind();
}

/** The IDs of the records that `expressions` leave in the data source's view. */
function filtered(dataSource, expressions) {
    return ids(dataSource.filter(expressions, 'AND', true).dataView());
}

describe('$.ig.DataSource local filtering', () => {
    describe('of dates', () => {
        // Instants around the UTC day of NOON, 15 May 2024. In any time zone but UTC, some of them
        // are on another local day than NOON.
        const NOON = new Date(Date.UTC(2024, 4, 15, 12));
        const INSTANTS = [
            Date.UTC(2024, 4, 15, 0, 30),
            Date.UTC(2024, 4, 15, 23, 30),
            Date.UTC(2024, 4, 14, 23, 30),
            Date.UTC(2024, 4, 16, 0, 30),
            Date.UTC(2024, 4, 15, 4),
            Date.UTC(2024, 4, 15, 20),
        ];
        const dayOf = (date, utc) => (utc ?
            [date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()] :
            [date.getFullYear(), date.getMonth(), date.getDate()]).join('-');

        it.each([
            [true, 'UTC'],
            [false, 'local time'],
        ])('with enableUTCDates %s, on matches the records on the day of the date in %s', (enableUTCDates) => {
            const records = INSTANTS.map((time, i) => ({ ID: i + 1, Date: new Date(time) }));
            const expected = ids(records.filter((record) => dayOf(record.Date, enableUTCDates) === dayOf(NOON, enableUTCDates)));

            const dataSource = recordsDataSource(records, { enableUTCDates });

            expect(filtered(dataSource, [{ fieldName: 'Date', cond: 'on', expr: NOON }])).toEqual(expected);
        });

        it('on matches the time of day down to the milliseconds when preciseDateFormat names them', () => {
            const at = NOON.getTime() + 25 * 60000 + 30 * 1000 + 120;
            const records = [0, 1, 1000, 60000, 3600000].map((offset, i) => ({ ID: i + 1, Date: new Date(at + offset) }));
            const dataSource = recordsDataSource(records, { enableUTCDates: true });

            expect(filtered(dataSource, [{ fieldName: 'Date', cond: 'on', expr: new Date(at), preciseDateFormat: 'dd/MM/yyyy hh:mm:ss:ff' }])).toEqual([1]);
        });
    });

    describe('of a boolean field', () => {
        const records = () => [{ ID: 1 }, { ID: 2, isActive: true }, { ID: 3, isActive: false }];

        it.each([
            ['null', []],
            ['notNull', [1, 2, 3]],
            ['empty', [1]],
            ['notEmpty', [2, 3]],
        ])('%s keeps the records %j: a record without a value is empty, but not null', (cond, expected) => {
            expect(filtered(recordsDataSource(records()), [{ fieldName: 'isActive', cond }])).toEqual(expected);
        });

        it('throws for a condition it does not know', () => {
            const dataSource = recordsDataSource(records());

            expect(() => dataSource.filter([{ fieldName: 'isActive', cond: 'nonExistentCondition' }], 'AND', true))
                .toThrow(new Error(`${locale('errorUnrecognizedFilterCondition')}nonExistentCondition`));
        });
    });

    describe('by custom conditions', () => {
        const records = () => [{ ID: 1 }, { ID: 2 }, { ID: 3 }];
        const custom = (customConditions) => recordsDataSource(records(), { filtering: { customConditions } });

        it('keeps the records the filterFunc of a condition accepts', () => {
            const dataSource = custom({
                Over: { labelText: 'Over 1', expressionText: 'Over 1', requireExpr: false, filterFunc: (value) => value > 1 },
                Under: { labelText: 'Under 2', expressionText: 'Under 2', requireExpr: false, filterFunc: (value) => value < 2 },
            });

            expect(filtered(dataSource, [{ fieldName: 'ID', cond: 'Over' }])).toEqual([2, 3]);
            dataSource.clearLocalFilter();
            expect(filtered(dataSource, [{ fieldName: 'ID', cond: 'Under' }])).toEqual([1]);
        });

        it('passes the expression to the filterFunc of a condition that requires one', () => {
            const dataSource = custom({
                ValueGreaterThan: { labelText: 'Greater than', expressionText: 'Greater than', requireExpr: true, filterFunc: (value, expr) => value > expr },
            });

            expect(filtered(dataSource, [{ fieldName: 'ID', cond: 'ValueGreaterThan', expr: 2 }])).toEqual([3]);
        });

        it('calls the global function whose name is the filterFunc', () => {
            window.idIsOdd = (value) => value % 2 === 1;
            onTestFinished(() => delete window.idIsOdd);
            const dataSource = custom({ Odd: { labelText: 'Odd', expressionText: 'Odd', requireExpr: false, filterFunc: 'idIsOdd' } });

            expect(filtered(dataSource, [{ fieldName: 'ID', cond: 'Odd' }])).toEqual([1, 3]);
        });

        it('throws when the filterFunc is neither a function nor the name of one', () => {
            const dataSource = custom({ Error: { labelText: 'Error', expressionText: 'Error', requireExpr: false, filterFunc: 'noSuchFunction' } });

            expect(() => dataSource.filter([{ fieldName: 'ID', cond: 'Error' }], 'AND', true))
                .toThrow(new Error(locale('errorUnexpectedCustomFilterFunction')));
        });
    });

    describe('with local sorting and paging', () => {
        /** The three products, paged by one, with local filtering and sorting of all the data. */
        const pagedProducts = (sorting = {}) => productsDataSource({
            paging: { type: 'local', enabled: true, pageSize: 1 },
            filtering: { type: 'local' },
            sorting: { type: 'local', applyToAllData: true, enabled: true, ...sorting },
        });

        it('pages the sorted and filtered records', () => {
            const dataSource = pagedProducts();

            dataSource.sort([{ fieldName: 'ID' }], 'desc');
            dataSource.filter([{ fieldName: 'ID', expr: 2, cond: 'lessThan' }], 'AND', true);

            expect(ids(dataSource.filteredData())).toEqual([1, 0]);
            expect(ids(dataSource.dataView())).toEqual([1]);

            dataSource.pageIndex(1);

            expect(ids(dataSource.dataView())).toEqual([0]);
        });

        it('shows the first page for a page index past the last page of the filtered records', () => {
            const dataSource = pagedProducts();
            dataSource.sort([{ fieldName: 'ID' }], 'desc');
            dataSource.filter([{ fieldName: 'ID', expr: 2, cond: 'lessThan' }], 'AND', true);

            dataSource.pageIndex(2);

            expect(ids(dataSource.dataView())).toEqual([1]);
            expect(dataSource.pageIndex()).toBe(0);
            expect(ids(dataSource.filteredData())).toEqual([1, 0]);
        });

        it('clearLocalFilter brings back every record, sorted, from the first page', () => {
            const dataSource = pagedProducts();
            dataSource.sort([{ fieldName: 'ID' }], 'desc');
            dataSource.filter([{ fieldName: 'ID', expr: 2, cond: 'lessThan' }], 'AND', true);
            dataSource.pageIndex(1);

            dataSource.clearLocalFilter();

            expect(ids(dataSource.filteredData())).toEqual([2, 1, 0]);
            expect(dataSource.pageIndex()).toBe(0);
            expect(ids(dataSource.dataView())).toEqual([2]);
        });

        it('clearLocalFilter sorts by the sorting expressions of the settings', () => {
            const dataSource = pagedProducts({ expressions: [{ fieldName: 'ID', dir: 'desc' }] });
            dataSource.pageIndex(1);

            dataSource.clearLocalFilter();

            expect(dataSource.pageIndex()).toBe(0);
            expect(ids(dataSource.dataView())).toEqual([2]);
        });

        it('clearLocalSorting keeps the filter', () => {
            const dataSource = pagedProducts();
            dataSource.sort([{ fieldName: 'ID' }], 'desc');
            dataSource.filter([{ fieldName: 'ID', expr: 2, cond: 'lessThan' }], 'AND', true);

            dataSource.clearLocalSorting();

            expect(ids(dataSource.filteredData()).sort()).toEqual([0, 1]);
            expect(dataSource.dataView()).toHaveLength(1);
            expect([0, 1]).toContain(dataSource.dataView()[0].ID);
        });
    });
});
