// Data and fake services of the $.ig.DataSource date specs: events on the days around the changes to
// and from daylight saving time in the EU and the US in 2015, 2016 and 2017, and on the first and last
// day of each year (the days of the old QUnit page). Each event has six dates on its day, at different
// hours, which the fake service sends as ISO 8601 strings in UTC.
//
// The expected dates are built here from numbers with Date.UTC, never parsed from the strings the
// service sends: parsing them would only repeat what the product does. They are instants, so they are
// the same in every time zone.
import { fakeRemote, http, HttpResponse } from '#harness';

/** The hour in UTC of each date field on the event's day. 24 is the midnight that ends the day. */
const HOURS = { d1: 3, d2: 4, d3: 1, d4: 2, d5: 24, d6: 0 };

/** The names of the date fields of an event: d1 … d6. */
export const DATE_FIELDS = Object.keys(HOURS);

// For each year and region: a day of standard time before the change to daylight saving time, the
// day of the change, a day of daylight saving time, the day of the change back, and a day of
// standard time after it.
const DST_DAYS = {
    2015: { EU: ['03-25', '03-29', '04-27', '10-25', '11-23'], US: ['03-04', '03-08', '05-15', '11-01', '12-06'] },
    2016: { EU: ['03-26', '03-27', '04-27', '10-30', '11-23'], US: ['03-12', '03-13', '05-15', '11-06', '12-06'] },
    2017: { EU: ['03-25', '03-26', '04-27', '10-29', '11-23'], US: ['03-11', '03-12', '05-15', '11-05', '12-06'] },
};
const PHASES = ['standard time', 'start of DST', 'DST', 'end of DST', 'standard time'];

/** [day, name] of each event, in eventID order. */
const DAYS = Object.entries(DST_DAYS).flatMap(([year, regions]) => [
    ...Object.entries(regions).flatMap(([region, days]) => days.map((day, i) => [`${year}-${day}`, `${region} ${PHASES[i]} ${year}`])),
    [`${year}-01-01`, `first day of ${year}`],
    [`${year}-12-31`, `last day of ${year}`],
]);

const pad = (number) => String(number).padStart(2, '0');

/** The instant `hour` o'clock UTC on `day` ('2016-03-27'). */
export function utc(day, hour, minutes = 0, seconds = 0, milliseconds = 0) {
    const [year, month, date] = day.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, date, hour, minutes, seconds, milliseconds));
}

/** The schema fields of an event: `eventID` (a number, the primary key), `eventName` and `d1` … `d6` (dates). */
export function eventFields() {
    return [
        { name: 'eventID', type: 'number' },
        { name: 'eventName', type: 'string' },
        ...DATE_FIELDS.map((name) => ({ name, type: 'date' })),
    ];
}

/** The 36 events as the service sends them: the dates are strings such as '2016-03-27T03:00:00Z'. */
export function sentEvents() {
    return DAYS.map(([day, eventName], i) => ({
        eventID: i + 1,
        eventName,
        ...Object.fromEntries(DATE_FIELDS.map((field) => [field, `${day}T${pad(HOURS[field])}:00:00Z`])),
    }));
}

/** The 36 events as the data source should hold them: the dates are Date objects. */
export function expectedEvents() {
    return DAYS.map(([day, eventName], i) => ({
        eventID: i + 1,
        eventName,
        ...Object.fromEntries(DATE_FIELDS.map((field) => [field, utc(day, HOURS[field])])),
    }));
}

/**
 * Serves `events` (the 36 events by default) at GET /api/events, in the shape
 * `{ status, d: { results }, Metadata }`, with `metadata` as the Metadata when it is given.
 */
export async function eventsService({ events = sentEvents(), metadata } = {}) {
    await fakeRemote(http.get('/api/events', () => HttpResponse.json({
        status: 'success',
        d: { results: events },
        ...(metadata && { Metadata: metadata }),
    })));
}

/**
 * Accepts the changes posted to /api/save, as a server does that answers `{ Success: true }`, and
 * returns the transactions of every post, as the server reads them from `ig_transactions`.
 */
export async function saveService() {
    const posts = [];
    await fakeRemote(http.post('/api/save', async ({ request }) => {
        posts.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
        return HttpResponse.json({ Success: true });
    }));
    return posts;
}

/** Calls `saveChanges` and resolves once the server has accepted the changes; rejects if it has not. */
export function changesSaved(dataSource) {
    return new Promise((resolve, reject) => {
        dataSource.saveChanges(resolve, (jqXHR, status, error) => reject(new Error(`saveChanges failed: ${status} ${error}`)));
    });
}
