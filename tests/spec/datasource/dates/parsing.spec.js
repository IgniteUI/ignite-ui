// $.ig.DataSource reading date strings of local data into Date objects, for a field of type "date".
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const HOUR = 60 * 60 * 1000;

describe('$.ig.DataSource date strings of local data', () => {
    // The old page compared the records' `text` and `value` properties, which neither side had, so
    // it checked nothing about the date.
    it.each([
        ['in UTC', '2010-03-27T08:10:10.000Z', () => Date.UTC(2010, 2, 27, 8, 10, 10)],
        ['with an offset from UTC', '2010-03-27T08:10:10.000+02:00', () => Date.UTC(2010, 2, 27, 8, 10, 10) - 2 * HOUR],
        // A time without an offset is a local time. In UTC, where CI runs, local time and UTC are the
        // same, so there this case cannot tell a local time from UTC; in any other zone it can. 08:10
        // on 27 March 2010 is not near a change of daylight saving time in the EU or the US.
        ['without an offset, as local time', '2010-03-27T08:10:10.000', () => new Date(2010, 2, 27, 8, 10, 10).getTime()],
    ])('reads an ISO 8601 date %s as a Date at that time', (_, text, expectedTime) => {
        const dataSource = new $.ig.DataSource({
            dataSource: [{ MyDateField: text }],
            schema: { fields: [{ name: 'MyDateField', type: 'date' }] },
        }).dataBind();

        expect(dataSource.type()).toBe('array');
        expect(dataSource.data()).toHaveLength(1);
        const [{ MyDateField: date }] = dataSource.data();
        expect(date).toBeInstanceOf(Date);
        expect(date.getTime()).toBe(expectedTime());
    });
});
