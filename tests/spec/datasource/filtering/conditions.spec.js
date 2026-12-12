// $.ig.DataSource local filtering by one condition on a field of each type: strings, numbers,
// booleans, dates and times of day; the conditions that need no expression; what an empty
// expression and an unknown condition do. The date conditions relative to today are in
// relative-dates.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { values } from '../datasource.js';
import { PRODUCT_NAMES, TABLE_NAMES, productFields, products, productsDataSource, tableDataSource } from './filtering.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const except = (names, ...left) => names.filter((name) => !left.includes(name));

/** Filters the products table by one condition and returns the names of the records it keeps. */
function filterTable(fieldName, cond, expr) {
    const dataSource = tableDataSource();
    dataSource.filter([{ fieldName, cond, expr }]);
    return values(dataSource, 'col3');
}

describe('$.ig.DataSource local filtering of strings', () => {
    // Without regard to case by default: "l" finds Laptop.
    it.each([
        ['startsWith', 'l', ['Laptop', 'Laptop']],
        ['endsWith', 'r', ['Hamburger', 'Beer']],
        ['contains', 'm', ['Hamburger', 'mobile phone', 'BMW 323 CI', 'mouse']],
        ['doesNotContain', 'e', ['Laptop', 'BMW 323 CI', 'fish', 'Laptop']],
        ['equals', 'fish', ['fish']],
        ['doesNotEqual', 'Laptop', except(TABLE_NAMES, 'Laptop')],
    ])('keeps the records whose value %s "%s"', (cond, expr, expected) => {
        expect(filterTable('col3', cond, expr)).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering of numbers', () => {
    // The units (col2): Laptop 100 (twice), Hamburger 15, mobile phone 2000, Beer 45, trainers 78,
    // coffee cup 32, BMW 323 CI 987, mouse 434343, keyboard 2356, fish 33.
    it.each([
        ['equals', 987, ['BMW 323 CI']],
        ['doesNotEqual', 987, except(TABLE_NAMES, 'BMW 323 CI')],
        ['greaterThan', 100, ['mobile phone', 'BMW 323 CI', 'mouse', 'keyboard']],
        ['lessThan', 100, ['Hamburger', 'Beer', 'trainers', 'coffee cup', 'fish']],
        ['greaterThanOrEqualTo', 100, ['Laptop', 'mobile phone', 'BMW 323 CI', 'mouse', 'keyboard', 'Laptop']],
        ['lessThanOrEqualTo', 100, ['Laptop', 'Hamburger', 'Beer', 'trainers', 'coffee cup', 'fish', 'Laptop']],
    ])('keeps the records whose value %s %s', (cond, expr, expected) => {
        expect(filterTable('col2', cond, expr)).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering of booleans', () => {
    it.each([
        ['true', ['Laptop', 'coffee cup', 'BMW 323 CI']],
        ['false', ['Hamburger', 'mobile phone', 'Beer', 'trainers', 'mouse', 'keyboard', 'fish', 'Laptop']],
    ])('keeps the records whose value is %s', (cond, expected) => {
        expect(filterTable('col6', cond)).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering of dates', () => {
    // The dates (col5) are days at midnight from 7/23/2009 to 7/23/2011; both Laptops are on 7/23/2010,
    // mobile phone on 10/28/2010. The expression is a date's text, as Date.prototype.toString writes it.
    it.each([
        ['equals', '23 July 2010', new Date(2010, 6, 23), ['Laptop', 'Laptop']],
        ['doesNotEqual', '23 July 2010', new Date(2010, 6, 23), except(TABLE_NAMES, 'Laptop')],
        ['after', '28 October 2010', new Date(2010, 9, 28), ['Hamburger', 'Beer', 'BMW 323 CI', 'mouse']],
        ['before', '28 October 2010', new Date(2010, 9, 28), ['Laptop', 'trainers', 'coffee cup', 'keyboard', 'fish', 'Laptop']],
    ])('keeps the records whose date %s %s, given as text', (cond, _, date, expected) => {
        expect(filterTable('col5', cond, date.toString())).toEqual(expected);
    });

    it.each([
        ['on', ['Bread']],
        ['notOn', except(PRODUCT_NAMES, 'Bread')],
    ])('keeps the records whose date is %s the day of a Date expression', (cond, expected) => {
        const dataSource = productsDataSource();
        const breadReleased = new Date(products()[0].ReleaseDate);

        dataSource.filter([{ fieldName: 'ReleaseDate', expr: breadReleased, cond }]);

        expect(values(dataSource, 'Name')).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering of dates with a time of day', () => {
    // Two records on the same day an hour apart, and one each on the days before and after.
    const RELEASED = [
        [1, new Date(2010, 6, 23, 10, 0)],
        [2, new Date(2010, 6, 23, 11, 0)],
        [3, new Date(2010, 6, 24, 0, 0)],
        [4, new Date(2010, 6, 22, 23, 0)],
    ];

    it.each([
        ['equals', '10:00', [1]],
        ['doesNotEqual', '10:00', [2, 3, 4]],
        ['after', '10:01', [2, 3]],
        ['before', '11:00', [1, 4]],
    ])('keeps the records whose date and time %s 23 July 2010 %s, given as text', (cond, time, expected) => {
        const dataSource = productsDataSource({
            data: RELEASED.map(([ID, ReleaseDate]) => ({ ID, ReleaseDate })),
            fields: [{ name: 'ID', type: 'number' }, { name: 'ReleaseDate', type: 'date' }],
        });
        const [hours, minutes] = time.split(':').map(Number);

        dataSource.filter([{ fieldName: 'ReleaseDate', expr: new Date(2010, 6, 23, hours, minutes).toString(), cond }]);

        expect(values(dataSource, 'ID')).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering by the conditions that need no expression', () => {
    // Milk is not rated yet, only Havina Cola is discontinued, and Vint Soda has no description,
    // which the schema makes an empty string.
    const withGaps = () => productsDataSource({
        data: products().map((product) => (product.Name === 'Milk' ? { ...product, Rating: null } : product)),
        fields: [...productFields(), { name: 'Rating', type: 'number' }, { name: 'DiscontinuedDate', type: 'date' }],
    });

    // The expression is empty, which keeps every record for the other conditions.
    it.each([
        ['Name', 'a string', 'null', []],
        ['Name', 'a string', 'notNull', PRODUCT_NAMES],
        ['Description', 'a string', 'empty', ['Vint Soda']],
        ['Description', 'a string', 'notEmpty', except(PRODUCT_NAMES, 'Vint Soda')],
        ['Rating', 'a number', 'null', ['Milk']],
        ['Rating', 'a number', 'notNull', except(PRODUCT_NAMES, 'Milk')],
        ['Rating', 'a number', 'empty', ['Milk']],
        ['Rating', 'a number', 'notEmpty', except(PRODUCT_NAMES, 'Milk')],
        ['DiscontinuedDate', 'a date', 'null', except(PRODUCT_NAMES, 'Havina Cola')],
        ['DiscontinuedDate', 'a date', 'notNull', ['Havina Cola']],
        ['DiscontinuedDate', 'a date', 'empty', except(PRODUCT_NAMES, 'Havina Cola')],
        ['DiscontinuedDate', 'a date', 'notEmpty', ['Havina Cola']],
    ])('filters %s, %s, by %s', (fieldName, _, cond, expected) => {
        const dataSource = withGaps();

        dataSource.filter([{ fieldName, expr: '', cond }]);

        expect(values(dataSource, 'Name')).toEqual(expected);
    });
});

describe('$.ig.DataSource local filtering of times of day', () => {
    // The release times are on different days; only the time of day counts. They are local times.
    const RELEASE_TIMES = {
        'Bread': '2006-11-25T20:30:47',
        'Milk': '2007-01-25T15:30:47',
        'Vint Soda': '2000-12-25T17:23:57',
        'Havina Cola': '2007-01-25T15:30:47',
        'Fruit Punch': '2007-01-25T15:30:47',
        'Cranberry Juice': '2007-01-25T19:30:47',
        'Pink Lemonade': '2006-02-25T00:04:47',
        'DVD Player': '2001-04-25T15:30:47',
        'LCD HDTV': '2008-01-25T17:17:47',
    };

    const releaseTimes = () => productsDataSource({
        data: products().map((product) => ({ ...product, ReleaseHour: RELEASE_TIMES[product.Name] })),
        fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }, { name: 'ReleaseHour', type: 'time' }],
    });

    /** Filters the release times by one condition and returns the names of the products it keeps. */
    function filterTimes(cond, expr) {
        const dataSource = releaseTimes();
        dataSource.filter([{ fieldName: 'ReleaseHour', expr, cond }]);
        return values(dataSource, 'Name');
    }

    it.each([
        ['at', '20:30', ['Bread']],
        ['notAt', '20:30', except(PRODUCT_NAMES, 'Bread')],
        ['before', '15:30', ['Pink Lemonade']],
        ['atBefore', '15:30', ['Milk', 'Havina Cola', 'Fruit Punch', 'Pink Lemonade', 'DVD Player']],
        ['after', '15:30', ['Bread', 'Vint Soda', 'Cranberry Juice', 'LCD HDTV']],
        ['atAfter', '15:30', except(PRODUCT_NAMES, 'Pink Lemonade')],
    ])('keeps the records whose time is %s %s', (cond, expr, expected) => {
        expect(filterTimes(cond, expr)).toEqual(expected);
    });

    it('compares the time of day of a Date expression, not its date', () => {
        // 25 January 2007, 22:30: LCD HDTV and Bread were released on other days, at earlier times.
        expect(filterTimes('before', new Date(2007, 0, 25, 22, 30, 47))).toEqual(PRODUCT_NAMES);
    });

    it.each([
        ['null', null],
        ['a text that is not a time', 'this is not a time'],
    ])('keeps no record at a time that is %s', (_, expr) => {
        expect(filterTimes('at', expr)).toEqual([]);
    });

    it('throws for a condition it does not know', () => {
        expect(() => filterTimes('notRealCondition', '15:30'))
            .toThrow($.ig.locale.en.DataSourceLocale.errorUnrecognizedFilterCondition + 'notRealCondition');
    });
});

describe('$.ig.DataSource local filtering with an empty expression', () => {
    // The old page removed each filter this way.
    it.each([
        ['col3', 'startsWith', 'l'],
        ['col3', 'endsWith', 'r'],
        ['col3', 'contains', 'm'],
        ['col3', 'doesNotContain', 'e'],
        ['col3', 'equals', 'fish'],
        ['col3', 'doesNotEqual', 'Laptop'],
        ['col2', 'equals', 987],
        ['col2', 'doesNotEqual', 987],
        ['col2', 'greaterThan', 100],
        ['col2', 'lessThan', 100],
        ['col2', 'greaterThanOrEqualTo', 100],
        ['col5', 'equals', new Date(2010, 6, 23).toString()],
        ['col5', 'after', new Date(2010, 9, 28).toString()],
    ])('keeps every record of %s for %s, after a filter that kept fewer', (fieldName, cond, expr) => {
        const dataSource = tableDataSource();
        dataSource.filter([{ fieldName, cond, expr }]);
        expect(dataSource.dataView().length).toBeLessThan(TABLE_NAMES.length);

        dataSource.filter([{ fieldName, cond, expr: '' }]);

        expect(values(dataSource, 'col3')).toEqual(TABLE_NAMES);
    });
});
