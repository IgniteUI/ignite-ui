// Editing and deleting an appointment through igScheduler's UI: a click on an appointment in the
// month view shows it in a popover, whose "Open appointment" button opens the appointment dialog and
// whose "Delete" button asks before it deletes the appointment.
import { describe, expect, it } from 'vitest';
import { appointments, resources } from './data.js';
import {
    appointmentData, appointmentDialog, appointmentPopover, chooseResource, clickDialogButton, clickPopoverButton,
    createScheduler, date, dayPopover, deleteDialog, deleteDialogContent, dialogBlockedByOssDefect, dialogContent, findAppointment, isShown,
    loadScheduler, messages,
    openAppointmentPopover, popoverContent, records, selected, selection, typeIn, waitHidden, waitShown, ymd,
} from './scheduler.js';

await loadScheduler();

// On jQuery 1.9 a scheduler cannot be destroyed once it opened its appointment dialog, a defect of the
// open-source igEditors (see dialogBlockedByOssDefect).
const dialogBlocked = dialogBlockedByOssDefect();

/** What the old page created: an appointment without a resource, on Tuesday, 18 April 2017. */
const MUSICAL = {
    subject: 'Musical performance',
    description: 'This is happening today !',
    location: 'Sofia',
    start: '2017-04-18 11:30',
    end: '2017-04-18 13:15',
};

/**
 * The scheduler of the old page for its UI tests (month and agenda views, its data) on 18 April
 * 2017, with MUSICAL on that day. Resolves with the scheduler and the appointment.
 */
async function schedulerWithAppointment() {
    const $scheduler = await createScheduler({
        views: ['month', 'agenda'], viewMode: 'monthView', selectedDate: date('2017-04-18'), dataSource: appointments(), resources: resources(),
    });
    const appointment = $scheduler.igScheduler('createAppointment', { ...MUSICAL, start: date(MUSICAL.start), end: date(MUSICAL.end) });
    return { $scheduler, appointment };
}

/** Clicks the appointment, then "Open appointment" in its popover, and waits for the dialog. */
async function openInDialog($scheduler, appointment) {
    await clickPopoverButton(await openAppointmentPopover($scheduler, appointment), 'Open appointment');
    return waitShown(appointmentDialog);
}

/**
 * Where a dialog is: its width, and how far its centre is from the scheduler's (it is centred on the
 * scheduler when that is wider than 576px).
 */
function placement($dialog, $scheduler) {
    const dialog = $dialog[0].getBoundingClientRect();
    const scheduler = $scheduler[0].getBoundingClientRect();
    return {
        width: dialog.width,
        offset: Math.max(
            Math.abs((dialog.left + dialog.right) / 2 - (scheduler.left + scheduler.right) / 2),
            Math.abs((dialog.top + dialog.bottom) / 2 - (scheduler.top + scheduler.bottom) / 2),
        ),
    };
}

describe('igScheduler appointment popover', () => {
    it('shows a clicked appointment in a popover and selects its day', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();

        const $popover = await openAppointmentPopover($scheduler, appointment);

        expect(popoverContent($popover)).toEqual({
            title: 'Edit appointment',
            text: ['Musical performance', '11:30 AM - 1:15 PM'],
            buttons: ['Open appointment', 'Delete'],
        });
        expect(isShown(dayPopover())).toBe(false);
        expect(selection($scheduler)).toEqual(selected('2017-04-18', { monthView: true }));
        expect(ymd($scheduler.igScheduler('getCalendar').datepicker('getDate'))).toBe('2017-04-18');
    });
});

describe.skipIf(dialogBlocked)('igScheduler editing an appointment in the appointment dialog', () => {
    it('opens the clicked appointment in the appointment dialog', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();

        const $dialog = await openInDialog($scheduler, appointment);

        expect(dialogContent()).toEqual({
            title: 'Edit Appointment',
            labels: ['Subject', 'Location', 'From', 'To', 'Resource', 'Recurring event', 'Description'],
            subject: 'Musical performance',
            location: 'Sofia',
            from: '4/18/2017 11:30 AM',
            to: '4/18/2017 1:15 PM',
            resource: '',
            description: 'This is happening today !',
            buttons: ['Close', 'Save', 'Cancel'],
        });
        const { width, offset } = placement($dialog, $scheduler);
        expect(width).toBeGreaterThanOrEqual(500);
        expect(width).toBeLessThanOrEqual(504);
        expect(offset).toBeLessThanOrEqual(2);
        await waitHidden(appointmentPopover);
    });

    // Known bug SCHEDULER-DIALOG-CLASS, #293 (Tests/README.md): igScheduler gives the dialog its class
    // with jQuery UI's dialogClass option, which jQuery UI 1.14 (the jQuery 3 and 4 lines) ignores.
    it('gives the appointment dialog its class, whose styles make it 500px wide', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();

        const $dialog = await openInDialog($scheduler, appointment);

        expect($dialog.hasClass('ui-igscheduler-appointment-dialog')).toBe(true);
        expect($dialog[0].getBoundingClientRect().width).toBe(500);
    });

    it.each(['Cancel', 'Close'])('leaves the appointment as it was when the dialog is closed with %s', async (button) => {
        const { $scheduler, appointment } = await schedulerWithAppointment();
        const $dialog = await openInDialog($scheduler, appointment);
        await typeIn('subject', 'After Party');
        await typeIn('location', 'London');

        await clickDialogButton($dialog, button);

        await waitHidden(appointmentDialog);
        expect(appointmentData(findAppointment($scheduler, appointment.id(), date(MUSICAL.start), date(MUSICAL.end))))
            .toEqual({ ...MUSICAL, resourceId: null });
        expect(records($scheduler)).toHaveLength(13);
    });

    it('saves the changes made in the appointment dialog', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();
        const $dialog = await openInDialog($scheduler, appointment);

        await typeIn('subject', 'After Party');
        await typeIn('location', 'London');
        await typeIn('description', 'After Party at the city hall');
        await typeIn('from-date', '03/18/2017');
        await chooseResource('Lime');
        await clickDialogButton($dialog, 'Save');

        await waitHidden(appointmentDialog);
        const saved = findAppointment($scheduler, appointment.id(), date('2017-03-18 11:30'), date('2017-04-18 13:15'));
        expect(appointmentData(saved)).toEqual({
            subject: 'After Party',
            location: 'London',
            description: 'After Party at the city hall',
            start: '2017-03-18 11:30',
            end: '2017-04-18 13:15',
            resourceId: 'lime',
        });
        expect(records($scheduler).find((record) => record.id === appointment.id())).toMatchObject({
            subject: 'After Party', location: 'London', resourceId: 'lime',
        });
    });

    it('does not save an appointment that ends before it starts', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();
        const $dialog = await openInDialog($scheduler, appointment);

        await typeIn('subject', 'After Party');
        await typeIn('from-date', '05/18/2017');
        await expect.poll(messages).toEqual(['The end date you entered occurs before the start date.']);
        await clickDialogButton($dialog, 'Save');

        expect(isShown(appointmentDialog())).toBe(true);
        expect(appointmentData(appointment)).toEqual({ ...MUSICAL, resourceId: null });

        await typeIn('from-date', '04/17/2017');
        await expect.poll(messages).toEqual([]);
        await clickDialogButton($dialog, 'Save');

        await waitHidden(appointmentDialog);
        expect(appointmentData(appointment)).toMatchObject({ subject: 'After Party', start: '2017-04-17 11:30', end: '2017-04-18 13:15' });
    });

    it('does not save an appointment without a subject', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();
        const $dialog = await openInDialog($scheduler, appointment);

        await typeIn('subject', '');
        await typeIn('location', 'London');
        await clickDialogButton($dialog, 'Save');

        await expect.poll(messages).toEqual(['This field is required']);
        expect(isShown(appointmentDialog())).toBe(true);
        expect(appointmentData(appointment)).toEqual({ ...MUSICAL, resourceId: null });
    });
});

describe('igScheduler deleting an appointment', () => {
    it('asks before it deletes an appointment', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();

        await clickPopoverButton(await openAppointmentPopover($scheduler, appointment), 'Delete');
        const $dialog = await waitShown(deleteDialog);

        expect(deleteDialogContent()).toEqual({
            title: 'Delete Appointment',
            text: 'Do you want to delete this appointment?',
            buttons: ['Close', 'Delete', 'Cancel'],
        });
        const { width, offset } = placement($dialog, $scheduler);
        expect(width).toBeGreaterThanOrEqual(500);
        expect(width).toBeLessThanOrEqual(504);
        expect(offset).toBeLessThanOrEqual(2);
        await waitHidden(appointmentPopover);
    });

    it('keeps the appointment when the delete is cancelled and deletes it when it is confirmed', async () => {
        const { $scheduler, appointment } = await schedulerWithAppointment();

        await clickPopoverButton(await openAppointmentPopover($scheduler, appointment), 'Delete');
        await clickDialogButton(await waitShown(deleteDialog), 'Cancel');

        await waitHidden(deleteDialog);
        expect(records($scheduler)).toHaveLength(13);
        expect(findAppointment($scheduler, appointment.id(), date(MUSICAL.start), date(MUSICAL.end))).toBeDefined();

        await clickPopoverButton(await openAppointmentPopover($scheduler, appointment), 'Delete');
        await clickDialogButton(await waitShown(deleteDialog), 'Delete');

        await waitHidden(deleteDialog);
        expect(records($scheduler)).toHaveLength(12);
        expect(findAppointment($scheduler, appointment.id(), date(MUSICAL.start), date(MUSICAL.end))).toBeUndefined();
    });
});
