// igScheduler's navigation: the month view follows a selectedDate set at runtime and moves a month
// with the next and previous buttons; the agenda moves by its interval of days.
import { describe, expect, it } from 'vitest';
import { appointments, resources } from './data.js';
import {
    addDays, addMonths, clickNext, clickPrevious, createScheduler, date, header, loadScheduler, selected, selection, TODAY, ymd,
} from './scheduler.js';

await loadScheduler();

/** The scheduler of the old page with all four views, on 15 April 2017 in month view. */
function monthViewScheduler(options) {
    return createScheduler({
        views: ['month', 'agenda', 'week', 'day'],
        viewMode: 'monthView',
        selectedDate: date('2017-04-15'),
        dataSource: appointments(),
        resources: resources(),
        ...options,
    });
}

describe('igScheduler navigation', () => {
    it('shows the month of a selectedDate set at runtime, for each of the next twelve months', async () => {
        const $scheduler = await monthViewScheduler();

        for (let month = 1; month <= 12; month += 1) {
            const day = addMonths(TODAY, month);
            $scheduler.igScheduler('option', 'selectedDate', day);

            await expect.poll(() => selection($scheduler), ymd(day)).toEqual(selected(ymd(day), { monthView: true }));
        }
    });

    it('moves the month view a month forward with the next button and back with the previous button', async () => {
        const $scheduler = await monthViewScheduler();
        const rendered = header($scheduler);

        for (let month = 1; month <= 12; month += 1) {
            await clickNext($scheduler);

            const day = ymd(addMonths(date('2017-04-15'), month));
            await expect.poll(() => selection($scheduler), day).toEqual(selected(day, { monthView: true }));
        }
        for (let month = 11; month >= 0; month -= 1) {
            await clickPrevious($scheduler);

            const day = ymd(addMonths(date('2017-04-15'), month));
            await expect.poll(() => selection($scheduler), day).toEqual(selected(day, { monthView: true }));
        }
        expect(header($scheduler)).toEqual(rendered);
    });

    it.each([7, 1])('moves the agenda by its interval of %i days with the next and previous buttons', async (interval) => {
        const $scheduler = await monthViewScheduler({ viewMode: 'agendaView', agendaViewSettings: { dateRangeInterval: interval } });

        for (let step = 1; step <= 12; step += 1) {
            await clickNext($scheduler);

            expect(selection($scheduler), `step ${step}`).toEqual(selected(ymd(addDays(date('2017-04-15'), step * interval)), { interval }));
        }
        for (let step = 11; step >= 0; step -= 1) {
            await clickPrevious($scheduler);

            expect(selection($scheduler), `step ${step}`).toEqual(selected(ymd(addDays(date('2017-04-15'), step * interval)), { interval }));
        }
    });
});
