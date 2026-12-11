// igGridSorting with a custom compare function per column (columnSettings.compareFunc): the City
// column sorts by the employees' countries, alone and in either direction, in multiple sorting with
// another column that has a compare function and with one that has none, and as the initial sort.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeesGrid } from './data.js';
import { columnValues, headerDirection, sortByHeader, sortedBy, sortingExpressions, sortMarks } from './sorting.js';

await loadIgnite({ modules: ['igGridSorting'] });

/** Compares two employees by their country, whatever the values of the column. */
function byCountry(a, b, { recordX, recordY }) {
    return recordX.Country > recordY.Country ? 1 : recordX.Country < recordY.Country ? -1 : 0;
}

/** Compares the values of the column. */
function byValue(a, b) {
    return a > b ? 1 : a < b ? -1 : 0;
}

const ids = ($grid) => columnValues($grid, 'EmployeeID').map(Number);
const cities = ($grid) => columnValues($grid, 'City');
const countries = ($grid) => columnValues($grid, 'Country');

/** The employees in the UK, then those in the USA, each in the order of the data source. */
const UK_FIRST = [6, 9, 7, 5, 2, 4, 1, 8, 3];
const UK_FIRST_CITIES = ['London', 'London', 'London', 'London', 'Tacoma', 'Redmond', 'Seattle', 'Seattle', 'Kirkland'];
/** The employees in the USA, then those in the UK, each in the order of the data source. */
const USA_FIRST = [2, 4, 1, 8, 3, 6, 9, 7, 5];
const USA_FIRST_CITIES = ['Tacoma', 'Redmond', 'Seattle', 'Seattle', 'Kirkland', 'London', 'London', 'London', 'London'];

describe('igGridSorting with a compare function', () => {
    it('sorts a column by what its compare function compares, in either direction', async () => {
        const $grid = await employeesGrid({ sorting: { columnSettings: [{ columnKey: 'City', compareFunc: byCountry }] } });

        await sortByHeader($grid, 'City');

        expect(ids($grid)).toEqual(UK_FIRST);
        expect(cities($grid)).toEqual(UK_FIRST_CITIES);
        expect(countries($grid)).toEqual([...Array(4).fill('UK'), ...Array(5).fill('USA')]);
        expect(headerDirection($grid, 'City')).toBe('asc');

        await sortByHeader($grid, 'City');

        expect(ids($grid)).toEqual(USA_FIRST);
        expect(cities($grid)).toEqual(USA_FIRST_CITIES);
        expect(countries($grid)).toEqual([...Array(5).fill('USA'), ...Array(4).fill('UK')]);
        expect(sortMarks($grid)).toEqual(sortedBy('City', 'desc'));
    });

    it('sorts by two columns with compare functions in multiple sorting mode', async () => {
        const $grid = await employeesGrid({
            sorting: {
                mode: 'multi',
                columnSettings: [{ columnKey: 'City', compareFunc: byCountry }, { columnKey: 'BirthDate', compareFunc: byValue }],
            },
        });

        await sortByHeader($grid, 'City');
        await sortByHeader($grid, 'BirthDate');

        expect(sortingExpressions($grid)).toEqual([['City', 'asc'], ['BirthDate', 'asc']]);
        // By country, then from the oldest to the youngest.
        expect(ids($grid)).toEqual([5, 7, 6, 9, 4, 1, 2, 8, 3]);
        expect(cities($grid)).toEqual(['London', 'London', 'London', 'London', 'Redmond', 'Seattle', 'Tacoma', 'Seattle', 'Kirkland']);
    });

    // Bug 218405: with a compare function on one sorted column and none on the other, the rows were
    // sorted wrong.
    it('sorts by a column without a compare function within one with a compare function sorted after it', async () => {
        const $grid = await employeesGrid({
            sorting: { mode: 'multi', persist: false, columnSettings: [{ columnKey: 'City', compareFunc: byCountry }] },
        });

        await sortByHeader($grid, 'EmployeeID');
        await sortByHeader($grid, 'City');
        await sortByHeader($grid, 'EmployeeID');

        expect(sortingExpressions($grid)).toEqual([['EmployeeID', 'desc'], ['City', 'asc']]);
        expect(ids($grid)).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
    });

    // Bug 218407: the compare function was not used for the initial sort.
    it('sorts by the compare function of a column sorted from the start', async () => {
        const $grid = await employeesGrid({
            sorting: { columnSettings: [{ columnKey: 'City', currentSortDirection: 'desc', compareFunc: byCountry }] },
        });

        expect(ids($grid)).toEqual(USA_FIRST);
        expect(cities($grid)).toEqual(USA_FIRST_CITIES);
        expect(headerDirection($grid, 'City')).toBe('desc');
    });
});
