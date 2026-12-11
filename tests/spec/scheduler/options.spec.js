// igScheduler's options set at runtime: selectedDate, agendaViewSettings, monthViewSettings, width and
// appointmentDialogSuppress.
import { describe, expect, it } from 'vitest';
import { delay } from '#harness';
import { appointments, resources } from './data.js';
import {
    appointmentPopover, clickAppointment, clickNext, clickSelectedDay, coreOption, createScheduler, date, dayPopover, isShown,
    loadScheduler, selected, selection, waitShown,
} from './scheduler.js';

await loadScheduler();

/** The scheduler of the old page with all four views, in month view on 15 April 2017. */
function scheduler(options) {
    return createScheduler({
        views: ['month', 'agenda', 'week', 'day'],
        viewMode: 'monthView',
        selectedDate: date('2017-04-15'),
        dataSource: appointments(),
        resources: resources(),
        ...options,
    });
}

/** The settings of monthViewSettings that can change at runtime, and the option of igSchedulerCore each sets. */
const MONTH_VIEW_SETTINGS = {
    isHorizontalSeparatorVisibile: 'monthViewHorizontalSeparatorVisibility',
    isVerticalSeparatorVisibile: 'monthViewVerticalSeparatorVisibility',
    isWeekdayVisible: 'monthViewDayOfWeekHeaderVisibility',
    isWeekNumberVisible: 'monthViewWeekNumberVisibility',
    isPreviousMonthShown: 'monthViewLeadingDayVisibility',
    isNextMonthShown: 'monthViewTrailingDayVisibility',
};

/** igSchedulerCore's options for MONTH_VIEW_SETTINGS, by setting. */
function monthViewVisibility($scheduler) {
    return Object.fromEntries(Object.entries(MONTH_VIEW_SETTINGS).map(([setting, option]) => [setting, coreOption($scheduler, option)]));
}

/** Each of MONTH_VIEW_SETTINGS set to `value`. */
function allMonthViewSettings(value) {
    return Object.fromEntries(Object.keys(MONTH_VIEW_SETTINGS).map((setting) => [setting, value]));
}

describe('igScheduler options at runtime', () => {
    it('selects the selectedDate set at runtime', async () => {
        const $scheduler = await scheduler();

        $scheduler.igScheduler('option', 'selectedDate', date('2017-05-25'));

        await expect.poll(() => selection($scheduler)).toEqual(selected('2017-05-25', { monthView: true }));
    });

    it('sets the agenda to the interval of agendaViewSettings set at runtime', async () => {
        const $scheduler = await scheduler({ viewMode: 'agendaView' });

        $scheduler.igScheduler('option', 'agendaViewSettings', { dateRangeInterval: 1 });

        expect($scheduler.igScheduler('option', 'agendaViewSettings').dateRangeInterval).toBe(1);
        expect(selection($scheduler)).toEqual(selected('2017-04-15', { interval: 1 }));
        await clickNext($scheduler);
        expect(selection($scheduler)).toEqual(selected('2017-04-16', { interval: 1 }));
    });

    it('shows and hides the parts of the month view that monthViewSettings set at runtime name', async () => {
        const $scheduler = await scheduler({ monthViewSettings: allMonthViewSettings(true) });
        expect(monthViewVisibility($scheduler)).toEqual(Object.fromEntries(Object.keys(MONTH_VIEW_SETTINGS).map((setting) => [setting, 'visible'])));

        $scheduler.igScheduler('option', 'monthViewSettings', allMonthViewSettings(false));

        expect($scheduler.igScheduler('option', 'monthViewSettings')).toMatchObject(allMonthViewSettings(false));
        expect(monthViewVisibility($scheduler)).toEqual(Object.fromEntries(Object.keys(MONTH_VIEW_SETTINGS).map((setting) => [setting, 'collapsed'])));
    });

    // Bug 238123: setting the width at runtime changed only the width of the body.
    it('sets the width of the whole scheduler at runtime', async () => {
        const $scheduler = await scheduler();

        $scheduler.igScheduler('option', 'width', 530);

        expect($scheduler.igScheduler('option', 'width')).toBe(530);
        expect($scheduler.css('width')).toBe('530px');
        expect($scheduler.children('.ui-igscheduler-header').outerWidth()).toBeLessThanOrEqual(530);
        expect($scheduler.children('.ui-igscheduler-body').outerWidth()).toBeLessThanOrEqual(530);
    });

    // Bug 238355: appointmentDialogSuppress could not be set at runtime.
    it('opens no popovers while appointmentDialogSuppress is set at runtime, and opens them again once it is cleared', async () => {
        const $scheduler = await scheduler({ selectedDate: date('2017-04-18') });
        const appointment = $scheduler.igScheduler('createAppointment', {
            subject: 'Musical performance', start: date('2017-04-18 11:30'), end: date('2017-04-18 13:15'),
        });

        $scheduler.igScheduler('option', 'appointmentDialogSuppress', true);
        expect($scheduler.igScheduler('option', 'appointmentDialogSuppress')).toBe(true);
        await clickSelectedDay($scheduler);
        await clickAppointment($scheduler, appointment);
        // The popovers would open on a 100 ms timer.
        await delay(300);

        expect(isShown(dayPopover())).toBe(false);
        expect(isShown(appointmentPopover())).toBe(false);

        $scheduler.igScheduler('option', 'appointmentDialogSuppress', false);
        expect($scheduler.igScheduler('option', 'appointmentDialogSuppress')).toBe(false);
        await clickSelectedDay($scheduler);

        await waitShown(dayPopover);
    });
});
