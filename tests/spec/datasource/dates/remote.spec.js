// $.ig.DataSource reading the dates of a remote response: ISO 8601 strings in UTC become Date objects
// at the instants they name, also when the server reports its time zone offsets.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { eventFields, eventsService, expectedEvents, sentEvents } from './events.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const HOUR = 60 * 60 * 1000;

/** A data source bound to the events at /api/events (events.js), keyed by eventID. */
function eventsDataSource(fields = eventFields()) {
    return new $.ig.DataSource({
        dataSource: '/api/events',
        schema: { searchField: 'd.results', fields },
        responseDataKey: 'd.results',
        primaryKey: 'eventID',
    });
}

describe('$.ig.DataSource dates of remote data', () => {
    // The dates are instants around the changes of daylight saving time in the EU and the US. A
    // data source that shifted them by the local offset would show it only in a time zone that has
    // an offset: not in UTC, where CI runs.
    it('reads the dates the server sends in UTC as Date objects at those instants', async () => {
        await eventsService();
        const dataSource = eventsDataSource();

        await dataBound(dataSource);

        expect(dataSource.data()).toEqual(expectedEvents());
        expect(dataSource.dataView()).toEqual(expectedEvents());
    });

    it('returns the dates of a record found by its key as Date objects', async () => {
        await eventsService();
        const dataSource = eventsDataSource();

        await dataBound(dataSource);

        expect(dataSource.findRecordByKey(1)).toEqual(expectedEvents()[0]);
    });

    // The old page's server sent no offsets, so it could not see them applied. This server is four
    // hours behind UTC (New York on daylight saving time), unlike both the test machines (UTC in CI,
    // two or three hours ahead in Sofia), so a date shifted by its offset would show in either zone.
    it('keeps the dates as sent when the server reports its time zone offsets, and records the offset of each date', async () => {
        const serverOffset = -4 * HOUR;
        const [event] = sentEvents();
        await eventsService({
            events: [{ eventID: event.eventID, eventName: event.eventName, d1: event.d1 }],
            metadata: { timezoneOffset: serverOffset, timezoneOffsets: { [event.eventID]: { d1: serverOffset } } },
        });
        const dataSource = eventsDataSource(eventFields().slice(0, 3));

        await dataBound(dataSource);

        const [record] = dataSource.dataView();
        expect(record.d1).toEqual(expectedEvents()[0].d1);
        expect(record.igoffset_d1).toBe(serverOffset);
    });
});
