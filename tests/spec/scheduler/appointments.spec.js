// igScheduler's appointments API: createAppointment adds an appointment to the data source,
// getAppointmentsInRange finds it, editAppointment changes it and deleteAppointment removes it.
import { describe, expect, it } from 'vitest';
import { appointments, resources } from './data.js';
import {
    appointmentData, createScheduler, findAppointment, loadScheduler, records, TODAY, ymdhm,
} from './scheduler.js';

await loadScheduler();

/** The scheduler of the old page with all four views, in month view on today, with its data. */
function scheduler() {
    return createScheduler({
        views: ['month', 'agenda', 'week', 'day'], viewMode: 'monthView', dataSource: appointments(), resources: resources(),
    });
}

/** The record of the data source with `id`. */
function recordOf($scheduler, id) {
    return records($scheduler).find((record) => record.id === id);
}

describe('igScheduler appointments API', () => {
    it('creates an appointment that it finds in its time range, and deletes it', async () => {
        const $scheduler = await scheduler();
        const start = TODAY;
        const end = new Date(TODAY.getTime() + 1);

        const created = $scheduler.igScheduler('createAppointment', {
            subject: 'Musical performance', description: 'This is happening today !', location: 'Sofia', start, end,
        });

        expect(records($scheduler)).toHaveLength(13);
        const found = findAppointment($scheduler, created.id(), start, end);
        expect(appointmentData(found)).toMatchObject({
            subject: 'Musical performance', description: 'This is happening today !', location: 'Sofia',
            start: '2017-04-12 12:00', end: '2017-04-12 12:00',
        });
        expect(found.end().getTime() - found.start().getTime()).toBe(1);
        expect(recordOf($scheduler, created.id())).toMatchObject({ subject: 'Musical performance', location: 'Sofia' });

        $scheduler.igScheduler('deleteAppointment', found);

        expect(records($scheduler)).toHaveLength(12);
        expect(findAppointment($scheduler, created.id(), start, end)).toBeUndefined();
    });

    it('creates, edits and deletes appointments in the months ahead', async () => {
        const $scheduler = await scheduler();

        for (let month = 1; month <= 4; month += 1) {
            // On day 12 - month of the month, from 10:30:30 to 16:30:30.
            const start = new Date(2017, 3 + month, 12 - month, 10, 30, 30);
            const end = new Date(2017, 3 + month, 12 - month, 16, 30, 30);
            const created = $scheduler.igScheduler('createAppointment', { subject: `Event number ${month}`, location: 'Sofia', start, end });

            expect(records($scheduler), `month ${month}`).toHaveLength(13);
            expect(appointmentData(findAppointment($scheduler, created.id(), start, end)), `month ${month}`).toMatchObject({
                subject: `Event number ${month}`, location: 'Sofia', start: ymdhm(start), end: ymdhm(end),
            });

            $scheduler.igScheduler('editAppointment', findAppointment($scheduler, created.id(), start, end), {
                subject: `Updated event number ${month}`, location: 'Plovdiv', start, end,
            });

            expect(appointmentData(findAppointment($scheduler, created.id(), start, end)), `month ${month}`).toMatchObject({
                subject: `Updated event number ${month}`, location: 'Plovdiv', start: ymdhm(start), end: ymdhm(end),
            });
            expect(recordOf($scheduler, created.id()), `month ${month}`).toMatchObject({ subject: `Updated event number ${month}`, location: 'Plovdiv' });

            $scheduler.igScheduler('deleteAppointment', findAppointment($scheduler, created.id(), start, end));

            expect(records($scheduler), `month ${month}`).toHaveLength(12);
            expect(findAppointment($scheduler, created.id(), start, end), `month ${month}`).toBeUndefined();
        }
    });
});
