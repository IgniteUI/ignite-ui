// $.ig.DataSource sorting with the application's own logic: a compare function for a field, a
// conversion of the values before they are compared, and a function that does the whole sorting.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { people } from '../data.js';
import { values } from '../datasource.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A data source bound to the eight people (data.js) with local sorting and `options`. */
function peopleDataSource({ sorting, ...options } = {}) {
    return new $.ig.DataSource({ sorting: { type: 'local', ...sorting }, dataSource: people(), ...options }).dataBind();
}

describe('$.ig.DataSource custom sorting', () => {
    // The old page's compare function returned nothing, so the order it checked was the one an
    // earlier test had left in the shared array.
    it('orders the records by the compareFunc of the field, which gets the two records', () => {
        const dataSource = peopleDataSource();
        const byLastName = (x, y, { recordX, recordY }) => recordX.lastName.localeCompare(recordY.lastName);

        dataSource.sort([{ fieldName: 'firstName', compareFunc: byLastName }], 'asc');

        expect(values(dataSource, 'lastName')).toEqual(['Abdeali', 'Kartavov', 'Moore', 'Moore', 'Reed', 'Resig', 'Todorov', 'Toshev']);
    });

    it('compares the values the customConvertFunc returns', () => {
        const dataSource = peopleDataSource({ sorting: { customConvertFunc: (value) => value.slice(0, 1) } });

        dataSource.sort([{ fieldName: 'firstName' }], 'asc');

        // Only the first letters count, so Angel stays before Alex, as in the data.
        expect(values(dataSource, 'firstName')).toEqual(['Angel', 'Alex', 'Boris', 'Boris', 'Dave', 'John', 'Lubo', 'Murtaza']);
    });

    it('shows what the customFunc returns, which gets the records, the fields and the direction', () => {
        const sorted = people().slice(1, 2);
        const customFunc = vi.fn(() => sorted);
        const dataSource = peopleDataSource({ sorting: { customFunc } });
        const records = dataSource.data();
        const fields = [{ fieldName: 'firstName' }];

        dataSource.sort(fields, 'asc');

        expect(customFunc).toHaveBeenCalledExactlyOnceWith(records, fields, 'asc');
        expect(dataSource.dataView()).toBe(sorted);
    });

    // Bug 242579: with paging, the view did not show what the customFunc returned.
    it('shows the first page of what the customFunc returns with local paging', () => {
        const sorted = people().slice(0, 4).reverse();
        const dataSource = peopleDataSource({
            sorting: { customFunc: () => sorted },
            paging: { enabled: true, type: 'local', pageSize: 3 },
        });

        dataSource.sort([{ fieldName: 'firstName' }], 'asc');

        expect(dataSource.dataView()).toEqual(sorted.slice(0, 3));
    });
});
