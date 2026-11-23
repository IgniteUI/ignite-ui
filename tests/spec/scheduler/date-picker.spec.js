// igScheduler's date picker: in the agenda, week and day views the date range button opens a jQuery
// UI date picker on the selected date's month, and the day picked there becomes the selected date.
import { describe, expect, it } from 'vitest';
import { appointments, resources } from './data.js';
import {
    createScheduler, date, datePickerMonth, loadScheduler, moveDatePicker, openDatePicker, pickDay, selected, selection,
} from './scheduler.js';

await loadScheduler();

/**
 * What the old page did in today's month and the months before and after it, from two selected
 * dates: each pick opens the date picker (on the month it `opens`), moves it by `move` months, and
 * picks `day`, which is then `selected`.
 */
const STARTS = [
    {
        name: 'today, in April 2017, which starts on a Saturday',
        selectedDate: undefined,
        picks: [
            { opens: 'April 2017', move: 0, day: 30, selected: '2017-04-30' },
            { opens: 'April 2017', move: 1, day: 1, selected: '2017-05-01' },
            { opens: 'May 2017', move: -2, day: 31, selected: '2017-03-31' },
        ],
    },
    {
        name: '10 October 2017, in a month that starts on a Sunday and ends summer time in Europe on the 29th',
        selectedDate: '2017-10-10',
        picks: [
            { opens: 'October 2017', move: 0, day: 29, selected: '2017-10-29' },
            { opens: 'October 2017', move: 1, day: 30, selected: '2017-11-30' },
            { opens: 'November 2017', move: -2, day: 1, selected: '2017-09-01' },
        ],
    },
];

describe.each(['agendaView', 'weekView', 'dayView'])('igScheduler date picker in the %s', (view) => {
    it.each(STARTS)('selects the days picked in the date picker, from $name', async ({ selectedDate, picks }) => {
        const $scheduler = await createScheduler({
            views: [view.replace('View', '')],
            viewMode: view,
            dataSource: appointments(),
            resources: resources(),
            ...(selectedDate && { selectedDate: date(selectedDate) }),
        });

        for (const pick of picks) {
            await openDatePicker($scheduler);
            expect(datePickerMonth(), `opened for ${pick.selected}`).toBe(pick.opens);
            // In the week and day views the header of the view covers the date picker's next and
            // previous buttons (see moveDatePicker).
            await moveDatePicker(pick.move, { covered: view !== 'agendaView' });
            await pickDay(pick.day);

            expect(selection($scheduler)).toEqual(selected(pick.selected));
        }
    });
});
