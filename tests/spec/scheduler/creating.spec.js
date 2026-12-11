// Creating an appointment through igScheduler's UI: a click on a day of the month view opens the day's
// popover (not after a click on one of its appointments), whose "Create appointment" button opens the
// appointment dialog for a new appointment.
import { describe, expect, it } from 'vitest';
import { clickExactly, delay } from '#harness';
import { appointments, resources } from './data.js';
import {
    appointmentData, appointmentDialog, appointmentPopover, appointmentsBetween, chooseResource, clickDialogButton, clickPopoverButton,
    clickSelectedDay, createScheduler, date, dayPopover, dialogBlockedByOssDefect, dialogContent, isShown, loadScheduler, messages,
    openAppointmentPopover, popoverContent, records, typeIn, waitHidden, waitShown,
} from './scheduler.js';

await loadScheduler();

// On jQuery 1.9 a scheduler cannot be destroyed once it opened its appointment dialog, a defect of the
// open-source igEditors (see dialogBlockedByOssDefect).
const dialogBlocked = dialogBlockedByOssDefect();

/** The scheduler of the old page for its UI tests (month and agenda views, its data) on 18 April 2017, a day without appointments. */
function scheduler() {
    return createScheduler({
        views: ['month', 'agenda'], viewMode: 'monthView', selectedDate: date('2017-04-18'), dataSource: appointments(), resources: resources(),
    });
}

/** Clicks the selected day, then "Create appointment" in its popover, and waits for the dialog. */
async function openNewInDialog($scheduler) {
    await clickSelectedDay($scheduler);
    await clickPopoverButton(await waitShown(dayPopover), 'Create appointment');
    return waitShown(appointmentDialog);
}

describe('igScheduler day popover', () => {
    it('opens the popover of a clicked day', async () => {
        const $scheduler = await scheduler();

        await clickSelectedDay($scheduler);

        expect(popoverContent(await waitShown(dayPopover))).toEqual({
            title: 'Create new appointment',
            text: [],
            buttons: ['Create appointment'],
        });
    });

    it('opens the popover of a clicked appointment, not that of its day, and the day\'s on the next click', async () => {
        const $scheduler = await scheduler();
        const appointment = $scheduler.igScheduler('createAppointment', {
            subject: 'Musical performance', start: date('2017-04-18 11:30'), end: date('2017-04-18 13:15'),
        });

        const $popover = await openAppointmentPopover($scheduler, appointment);
        // The day's popover would open on a 100 ms timer.
        await delay(200);

        expect(isShown(dayPopover())).toBe(false);

        // The appointment's popover covers the bottom of the day.
        await clickExactly($popover.find('.ui-igpopover-close-button'));
        await waitHidden(appointmentPopover);
        await clickSelectedDay($scheduler);

        expect(popoverContent(await waitShown(dayPopover)).title).toBe('Create new appointment');
    });
});

describe.skipIf(dialogBlocked)('igScheduler creating an appointment in the appointment dialog', () => {
    it('creates an appointment from the popover of a day', async () => {
        const $scheduler = await scheduler();
        const $dialog = await openNewInDialog($scheduler);
        expect(dialogContent()).toMatchObject({
            title: 'Create New Appointment',
            labels: ['Subject', 'Location', 'From', 'To', 'Resource', 'Recurring event', 'Description'],
            subject: '',
            location: '',
            resource: '',
            description: '',
            buttons: ['Close', 'Create', 'Cancel'],
        });
        expect(dialogContent().from).toMatch(/^4\/18\/2017 /);
        expect(dialogContent().to).toMatch(/^4\/18\/2017 /);

        await typeIn('subject', 'After Party');
        await typeIn('location', 'London');
        await typeIn('description', 'After Party at the city hall');
        await typeIn('from-date', '03/18/2017');
        await typeIn('from-time', '0900AM');
        await typeIn('to-time', '0600PM');
        await chooseResource('Lime');
        await clickDialogButton($dialog, 'Create');

        await waitHidden(appointmentDialog);
        expect(records($scheduler)).toHaveLength(13);
        const [created] = appointmentsBetween($scheduler, date('2017-03-18 09:00'), date('2017-04-18 18:00'))
            .filter((appointment) => appointment.subject() === 'After Party');
        expect(appointmentData(created)).toEqual({
            subject: 'After Party',
            location: 'London',
            description: 'After Party at the city hall',
            start: '2017-03-18 09:00',
            end: '2017-04-18 18:00',
            resourceId: 'lime',
        });
    });

    it('does not create an appointment that ends before it starts', async () => {
        const $scheduler = await scheduler();
        const $dialog = await openNewInDialog($scheduler);

        await typeIn('subject', 'After Party');
        await typeIn('from-date', '05/18/2017');
        await expect.poll(messages).toEqual(['The end date you entered occurs before the start date.']);
        await clickDialogButton($dialog, 'Create');

        expect(isShown(appointmentDialog())).toBe(true);
        expect(records($scheduler)).toHaveLength(12);
    });
});
