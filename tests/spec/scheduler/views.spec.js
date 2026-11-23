// igScheduler's views: what it renders with one view or with all four, with and without a data
// source, and how it switches between the views with the viewMode option and with its tabs.
import { describe, expect, it } from 'vitest';
import { clickExactly, delay } from '#harness';
import { appointments, resources } from './data.js';
import {
    clickTab, createScheduler, date, datePicker, header, isShown, loadScheduler, pickDay, records, selected, selection, viewState,
} from './scheduler.js';

await loadScheduler();

/** The views of the old page's schedulers, by the short names it used. */
const ALL_VIEWS = ['month', 'agenda', 'week', 'day'];

/** The tab of each view: its icon and its text. */
const TABS = {
    monthView: { icon: 'ui-icon-calendar', text: 'Month' },
    agendaView: { icon: 'ui-icon-note', text: 'Agenda' },
    weekView: { icon: 'ui-icon-week', text: 'Week' },
    dayView: { icon: 'ui-icon-day', text: 'Day' },
};

/** What `header` reads for a scheduler with `views` (by their full names) that shows `viewMode`. */
function expectedHeader(views, viewMode) {
    return {
        widget: true,
        today: { icon: 'ui-icon-calendar-day', text: 'Today' },
        previous: 'Previous',
        dateRange: { title: 'Date Range', enabled: viewMode !== 'monthView' },
        datePicker: true,
        next: 'Next',
        tabs: views.map((view) => ({ ...TABS[view], selected: view === viewMode })),
    };
}

/**
 * What `viewState` reads in `view`: its tab is selected, and the date range button and the date
 * picker show a month in month view and a day in the others; in month view the button is disabled.
 */
function expectedState(view) {
    return {
        viewMode: view,
        coreViewMode: view,
        selectedTab: TABS[view].text,
        dateRangeEnabled: view !== 'monthView',
        dateFormat: view === 'monthView' ? 'MM yy' : 'dd MM yy',
    };
}

describe('igScheduler views', () => {
    it.each(['monthView', 'agendaView', 'weekView', 'dayView'])('renders a scheduler with only the %s, on today', async (view) => {
        const $scheduler = await createScheduler({
            views: [view.replace('View', '')], viewMode: view, dataSource: appointments(), resources: resources(),
        });

        expect(header($scheduler)).toEqual(expectedHeader([view], view));
        expect(selection($scheduler)).toEqual(selected('2017-04-12', { monthView: view === 'monthView' }));
    });

    it('renders a scheduler without a data source', async () => {
        const $scheduler = await createScheduler({ views: ['month'], viewMode: 'monthView', selectedDate: date('2017-04-15') });

        expect(header($scheduler)).toEqual(expectedHeader(['monthView'], 'monthView'));
        expect(selection($scheduler)).toEqual(selected('2017-04-15', { monthView: true }));
        expect(records($scheduler)).toEqual([]);
    });

    it('renders a tab for each of its views, in their order', async () => {
        const $scheduler = await createScheduler({
            views: ALL_VIEWS, viewMode: 'monthView', selectedDate: date('2017-04-15'), dataSource: appointments(), resources: resources(),
        });

        expect(header($scheduler)).toEqual(expectedHeader(['monthView', 'agendaView', 'weekView', 'dayView'], 'monthView'));
    });

    // The selected date is not in today's week: igSchedulerCore's week view selects today a moment after
    // it shows today's week, and the next view then takes that date (a defect of the xplatform package).
    it('switches views with the viewMode option and keeps the selected date', async () => {
        const $scheduler = await createScheduler({
            views: ALL_VIEWS, viewMode: 'monthView', selectedDate: date('2017-04-20'), dataSource: appointments(), resources: resources(),
        });
        expect(viewState($scheduler)).toEqual(expectedState('monthView'));
        expect(selection($scheduler)).toEqual(selected('2017-04-20', { monthView: true }));

        for (const view of ['agendaView', 'monthView', 'weekView', 'dayView']) {
            $scheduler.igScheduler('option', 'viewMode', view);

            expect(viewState($scheduler), view).toEqual(expectedState(view));
            await expect.poll(() => selection($scheduler), view).toEqual(selected('2017-04-20', { monthView: view === 'monthView' }));
        }
    });

    it('switches views with the tabs and keeps the selected date', async () => {
        const $scheduler = await createScheduler({
            views: ALL_VIEWS, viewMode: 'monthView', selectedDate: date('2017-04-20'), dataSource: appointments(), resources: resources(),
        });

        for (const view of ['agendaView', 'monthView', 'weekView', 'dayView']) {
            await clickTab($scheduler, TABS[view].text);

            expect(viewState($scheduler), view).toEqual(expectedState(view));
            await expect.poll(() => selection($scheduler), view).toEqual(selected('2017-04-20', { monthView: view === 'monthView' }));
        }
    });

    it('opens the date picker from the date range button in every view but the month view', async () => {
        const $scheduler = await createScheduler({
            views: ALL_VIEWS, viewMode: 'monthView', selectedDate: date('2017-04-15'), dataSource: appointments(), resources: resources(),
        });

        await clickExactly($scheduler.igScheduler('dateRangeButton'));
        // The date picker would start to fade in at once.
        await delay(100);
        expect(datePicker().is(':visible')).toBe(false);

        await clickTab($scheduler, 'Agenda');
        await clickExactly($scheduler.igScheduler('dateRangeButton'));
        await expect.poll(() => isShown(datePicker())).toBe(true);
        await pickDay(15);
    });
});
