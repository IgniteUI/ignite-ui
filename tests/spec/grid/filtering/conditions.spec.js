// What the filtering conditions match, by data type: time columns, dates with null values, UTC
// dates, and columns whose values come from a mapper.
import { describe, expect, it } from 'vitest';
import { columnTexts, dataRows, loadIgnite } from '#harness';
import { categorized, filteringGrid, mappedColumns, productColumns } from './data.js';
import { appliedExpressions, chooseCondition, DROP_DOWN_ANIMATION, filterEditor } from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'] });

const filter = ($grid, expressions) => $grid.igGridFiltering('filter', expressions);

describe('igGridFiltering conditions of a time column', () => {
    /** Products added at 12:00 AM, 12:01 AM, three at 1:05 AM and five at 12:07 PM. */
    const timeGrid = () => filteringGrid({
        columns: productColumns({ dateType: 'time', width: '200px' }),
        filtering: { showNullConditions: true, showEmptyConditions: true },
    });

    it.each([
        ['at', '12:00 AM', ['12:00 AM']],
        ['notAt', '12:00 AM', ['12:01 AM', '1:05 AM', '1:05 AM', '1:05 AM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM']],
        ['before', '12:07 AM', ['12:00 AM', '12:01 AM']],
        ['after', '12:07 AM', ['1:05 AM', '1:05 AM', '1:05 AM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM']],
        ['atAfter', '12:01 AM', ['12:01 AM', '1:05 AM', '1:05 AM', '1:05 AM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM']],
        ['atBefore', '12:01 AM', ['12:00 AM', '12:01 AM']],
    ])('matches the times %s %s', async (cond, expr, times) => {
        const $grid = await timeGrid();

        filter($grid, [{ fieldName: 'DateAdded', expr, cond }]);

        expect(columnTexts($grid, 4)).toEqual(times);
    });

    it.each([
        ['null', 0],
        ['notNull', 10],
        ['empty', 0],
        ['notEmpty', 10],
    ])('matches %s times', async (cond, count) => {
        const $grid = await timeGrid();

        filter($grid, [{ fieldName: 'DateAdded', cond }]);

        expect(dataRows($grid)).toHaveLength(count);
    });

    it('throws for a condition that does not exist', async () => {
        const $grid = await timeGrid();

        expect(() => filter($grid, [{ fieldName: 'DateAdded', expr: '12:01 AM', cond: 'notRealContition' }])).toThrow();
    });
});

describe('igGridFiltering conditions of a date column', () => {
    // Bug 192157: "Yesterday" threw for a column with null dates.
    it('filters by Yesterday when some dates are null', async () => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const $grid = await filteringGrid({
            columns: [
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Age', key: 'Age', dataType: 'number' },
                { headerText: 'BirthDate', key: 'BirthDate', dataType: 'date' },
            ],
            dataSource: [
                { Name: 'John Smith', Age: 45, BirthDate: new Date() },
                { Name: 'Mary Johnson', Age: 32, BirthDate: yesterday },
                { Name: 'Andrew Fuller', Age: 25, BirthDate: null },
            ],
            filtering: { filterDialogContainment: 'window' },
        });

        filter($grid, [{ fieldName: 'BirthDate', cond: 'yesterday' }]);

        expect(columnTexts($grid)).toEqual(['Mary Johnson']);
    });

    // Bug 244433: with dateDisplayType "utc", Today and Yesterday matched and showed local dates.
    it('matches Today and Yesterday and shows them in UTC for a column with dateDisplayType "utc"', async () => {
        const now = new Date();
        const todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0));
        const yesterdayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() - 1, 0, 0, 0, 0));
        const $grid = await filteringGrid({
            width: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Date', key: 'Date', dataType: 'date', dateDisplayType: 'utc', format: 'dd-MMM-yyyy' },
            ],
            dataSource: [
                { ProductID: 1, Date: todayUTC.toUTCString() },
                { ProductID: 2, Date: yesterdayUTC.toUTCString() },
            ],
        });
        const records = () => $grid.data('igGrid').dataSource.dataView().map((record) => record.ProductID);

        filter($grid, [{ fieldName: 'Date', cond: 'today' }]);
        expect(records()).toEqual([1]);
        expect(filterEditor($grid, 'Date').displayValue()).toBe($.ig.formatDate('dd-MMM-yyyy', todayUTC));

        filter($grid, [{ fieldName: 'Date', cond: 'yesterday' }]);
        expect(records()).toEqual([2]);
        expect(filterEditor($grid, 'Date').displayValue()).toBe($.ig.formatDate('dd-MMM-yyyy', yesterdayUTC));
    });
});

describe('igGridFiltering conditions of mapped columns', () => {
    /** 100 records with Description mapped to 0, 1, 2 in turn, filtered to Description 1 (33 records). */
    const mappedGrid = () => filteringGrid({
        primaryKey: 'ID',
        width: '800px',
        height: '800px',
        columns: mappedColumns(),
        dataSource: categorized(),
        filtering: {
            filterDropDownAnimationDuration: DROP_DOWN_ANIMATION,
            columnSettings: [{ columnKey: 'Description', defaultExpressions: [{ expr: '1', cond: 'equals' }] }],
        },
    });

    it('applies a default expression to the mapped values', async () => {
        const $grid = await mappedGrid();

        expect(dataRows($grid)).toHaveLength(33);
        expect(columnTexts($grid, 2)).toEqual(Array(33).fill('1'));
    });

    it('filters a column mapped to dates with a date editor and date conditions', async () => {
        const $grid = await mappedGrid();
        expect(filterEditor($grid, 'Category').widgetName).toBe('igDatePicker');

        await chooseCondition($grid, 'Category', 'Today');

        // Every record's category date is 1 October 2006.
        expect(appliedExpressions($grid).map(({ fieldName, cond }) => `${fieldName} ${cond}`)).toEqual(['Description equals', 'Category today']);
        expect(dataRows($grid)).toHaveLength(0);
    });
});
