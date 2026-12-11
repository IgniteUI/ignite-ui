// $.ig.DataSource dates in transactions: the transaction logs keep Date objects, saveChanges sends
// them to the server as local times with their offsets or, with enableUTCDates, as UTC times, and the
// committed records hold Date objects.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { changesSaved, DATE_FIELDS, eventFields, eventsService, saveService, utc } from './events.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const NEW_ID = 37;

/**
 * The event the specs add. Its dates are the old page's instants around the changes of daylight
 * saving time in 2016, so that in a zone with daylight saving time some have one offset from UTC and
 * some another (in Sofia: +02:00 for d1, d5 and d6, +03:00 for d2, d3 and d4). They are instants, and
 * the local times saveChanges sends carry their offsets, so none of them is ambiguous in any zone.
 */
function newEvent() {
    return {
        eventID: NEW_ID,
        eventName: 'added event',
        d1: utc('2016-03-26', 3),
        d2: utc('2016-03-27', 4),
        d3: utc('2016-05-27', 4),
        d4: utc('2016-10-26', 2),
        d5: utc('2016-10-30', 24),
        d6: utc('2016-12-26', 0),
    };
}

/** The date the specs give event 1 with updateRow and event 2 with setCellValue. It has milliseconds. */
const updated = () => utc('2016-07-14', 9, 30, 15, 250);

/**
 * Binds a data source to the events (events.js) with an updateUrl, then changes d1 of event 1 with
 * updateRow, adds the new event with addRow and changes d1 of event 2 with setCellValue, none of them
 * committed. Returns the data source and the posts the server receives.
 */
async function editedDataSource(options = {}) {
    await eventsService();
    const posts = await saveService();
    const dataSource = new $.ig.DataSource({
        dataSource: '/api/events',
        schema: { searchField: 'd.results', fields: eventFields() },
        responseDataKey: 'd.results',
        primaryKey: 'eventID',
        updateUrl: '/api/save',
        ...options,
    });
    await dataBound(dataSource);

    dataSource.updateRow(1, { d1: updated() });
    dataSource.addRow(NEW_ID, newEvent());
    dataSource.setCellValue(2, 'd1', updated());
    return { dataSource, posts };
}

/**
 * The dates of the one post the server received, each with the date it stands for: d1 of the
 * updated row, the six dates of the new row, the value of the cell.
 */
function sentDates(posts) {
    expect(posts).toHaveLength(1);
    const [[row, added, cell]] = posts;
    expect(posts[0]).toMatchObject([
        { type: 'row', rowId: 1 },
        { type: 'newrow', rowId: NEW_ID },
        { type: 'cell', rowId: 2, col: 'd1' },
    ]);
    return [
        ['row d1', row.row.d1, updated()],
        ...DATE_FIELDS.map((field) => [`new row ${field}`, added.row[field], newEvent()[field]]),
        ['cell', cell.value, updated()],
    ];
}

const pad = (number) => String(number).padStart(2, '0');

/** The page's offset from UTC on `date`, as ISO 8601 writes it: +02:00, -03:30, +00:00 in UTC. */
function offsetOf(date) {
    const minutes = -date.getTimezoneOffset();
    return `${minutes < 0 ? '-' : '+'}${pad(Math.floor(Math.abs(minutes) / 60))}:${pad(Math.abs(minutes) % 60)}`;
}

describe('$.ig.DataSource dates in transactions', () => {
    it.each([false, true])('keeps the dates of a row update, a new row and a cell as Date objects in the transaction logs (enableUTCDates: %s)', async (enableUTCDates) => {
        const { dataSource } = await editedDataSource({ enableUTCDates });

        const expected = [
            { type: 'row', rowId: 1, row: { d1: updated() } },
            { type: 'newrow', rowId: NEW_ID, row: newEvent() },
            { type: 'cell', rowId: 2, col: 'd1', value: updated() },
        ];
        expect(dataSource.pendingTransactions()).toMatchObject(expected);
        expect(dataSource.allTransactions()).toMatchObject(expected);
    });

    // In UTC, where CI runs, the local time is the UTC time and the offset +00:00, so there this
    // checks the format and the instant only. That each date carries its own offset (+02:00 in winter
    // and +03:00 in summer in Sofia) can only be seen in a zone with daylight saving time.
    // Known bug LOCAL-ISO-OFFSET, #2341 (tests/README.md): in a zone whose offset is negative and not
    // a whole number of hours (America/St_Johns), the offset is written one hour off, and this test
    // fails there. No CI job runs in such a zone.
    it('sends the dates to the server as local times with the offset from UTC of each date', async () => {
        const { dataSource, posts } = await editedDataSource();

        await changesSaved(dataSource);

        for (const [what, text, date] of sentDates(posts)) {
            expect(text, what).toMatch(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?[+-]\d\d:\d\d$/);
            // The same instant, to the second.
            expect(Math.floor(new Date(text).getTime() / 1000), what).toBe(Math.floor(date.getTime() / 1000));
            expect(text.slice(-6), what).toBe(offsetOf(date));
        }
    });

    it('sends the dates to the server as UTC times with milliseconds when enableUTCDates is true', async () => {
        const { dataSource, posts } = await editedDataSource({ enableUTCDates: true });

        await changesSaved(dataSource);

        for (const [what, text, date] of sentDates(posts)) {
            expect(text, what).toMatch(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/);
            expect(new Date(text).getTime(), what).toBe(date.getTime());
        }
    });

    it.each([false, true])('holds the dates as Date objects in the records once the server has accepted the changes (enableUTCDates: %s)', async (enableUTCDates) => {
        const { dataSource } = await editedDataSource({ enableUTCDates });

        await changesSaved(dataSource);

        const record = (id) => dataSource.dataView().find((event) => event.eventID === id);
        expect(record(1).d1).toEqual(updated());
        expect(record(2).d1).toEqual(updated());
        expect(record(NEW_ID)).toEqual(newEvent());
    });
});
