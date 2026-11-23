// igScheduler's destroy: it puts back the element it was created on, with its content, and takes away
// its widget, its handlers and what it added to the page, also with its popovers and dialogs open.
import { describe, expect, it } from 'vitest';
import { appointments, resources } from './data.js';
import {
    appointmentDialog, appointmentsBetween, clickPopoverButton, createScheduler, date, deleteDialog, dialogBlockedByOssDefect,
    loadScheduler, occurrenceDialog, openAppointmentPopover, settle, waitShown,
} from './scheduler.js';

const $ = await loadScheduler();

// On jQuery 1.9 a scheduler cannot be destroyed once it opened its appointment dialog, a defect of the
// open-source igEditors (see dialogBlockedByOssDefect).
const dialogBlocked = dialogBlockedByOssDefect();

/** The content of the old page's scheduler element, which destroy puts back. */
const CONTENT = '<span id="initDom"> This is the initial DOM of the scheduler element. Will be restored on destroy.</span>';

/**
 * igScheduler's own handlers outside its element: `click` on the document (it hides its popovers)
 * and `resize` on the window. Handlers with a namespace belong to other widgets (`resize.popover` is
 * igPopover's).
 */
function pageHandlers() {
    const count = (target, type) => ($._data(target, 'events')?.[type] ?? []).filter((handler) => !handler.namespace).length;
    return { documentClick: count(document, 'click'), windowResize: count(window, 'resize') };
}

/** The elements in <body> that were not there before (`before`), but for the page's one date picker. */
function addedToBody(before) {
    return $('body').children().get()
        .filter((element) => !before.includes(element) && element.id !== 'ui-datepicker-div')
        .map((element) => `${element.tagName.toLowerCase()}.${element.className.split(/\s+/).join('.')}`);
}

/**
 * Creates the old page's scheduler in month view on 18 April 2017, on an element with CONTENT, with
 * `dataSource` (the old page's data by default). Resolves with the scheduler and what the page had
 * before it (the children of <body> and the handlers of `pageHandlers`).
 */
async function schedulerWithContent(dataSource = appointments()) {
    const before = { body: $('body').children().get(), handlers: pageHandlers() };
    const $scheduler = await createScheduler({
        views: ['month'], viewMode: 'monthView', selectedDate: date('2017-04-18'), dataSource, resources: resources(),
    }, { content: CONTENT });
    return { $scheduler, before };
}

/** Creates an appointment on the scheduler's selected day, 18 April 2017. */
function createAppointment($scheduler) {
    return $scheduler.igScheduler('createAppointment', {
        subject: 'Musical performance', description: 'This is happening today !', location: 'Sofia',
        start: date('2017-04-18 11:30'), end: date('2017-04-18 13:15'),
    });
}

/**
 * Destroys the scheduler once igSchedulerCore is done laying out (see settle) and reads what it left:
 * the error `destroy` threw, the element, its widget and events, what is left in <body> and the
 * handlers of `pageHandlers`.
 */
async function destroy($scheduler, before) {
    await settle();
    let error = null;
    try {
        $scheduler.igScheduler('destroy');
    } catch (thrown) {
        error = `${thrown.name}: ${thrown.message}`;
    }
    const html = $scheduler[0].outerHTML;
    return {
        error,
        // The start of it: a scheduler's markup is long.
        html: html.length > 300 ? `${html.slice(0, 300)}…` : html,
        widget: $scheduler.data('igScheduler'),
        events: $._data($scheduler[0], 'events'),
        addedToBody: addedToBody(before.body),
        handlers: pageHandlers(),
    };
}

/** What `destroy` reads for a scheduler `$scheduler` that was destroyed completely. */
function destroyed($scheduler, before) {
    return {
        error: null,
        html: `<div id="${$scheduler.attr('id')}">${CONTENT}</div>`,
        widget: undefined,
        events: undefined,
        addedToBody: [],
        handlers: before.handlers,
    };
}

describe('igScheduler destroy', () => {
    it('restores its element and leaves nothing behind, with the delete confirmation open', async () => {
        const { $scheduler, before } = await schedulerWithContent();
        await clickPopoverButton(await openAppointmentPopover($scheduler, createAppointment($scheduler)), 'Delete');
        await waitShown(deleteDialog);

        expect(await destroy($scheduler, before)).toEqual(destroyed($scheduler, before));
    });

    it.skipIf(dialogBlocked)('restores its element and leaves nothing behind, with the appointment dialog open', async () => {
        const { $scheduler, before } = await schedulerWithContent();
        await clickPopoverButton(await openAppointmentPopover($scheduler, createAppointment($scheduler)), 'Open appointment');
        await waitShown(appointmentDialog);

        expect(await destroy($scheduler, before)).toEqual(destroyed($scheduler, before));
    });

    // Last in the file: until the fix, destroy stops halfway and leaves a modal dialog in the page.
    // Known bug SCHEDULER-DESTROY-OCCURRENCE, #294 (Tests/README.md): once the dialog that asks to edit
    // an occurrence or the series has been opened, destroy throws on a misspelled name of its button.
    it('restores its element and leaves nothing behind, with the dialog that asks to edit an occurrence or the series open', async () => {
        const { $scheduler, before } = await schedulerWithContent([{
            id: 'daily', subject: 'Daily meeting', start: date('2017-04-17 10:00'), end: date('2017-04-17 11:00'), recurrence: 'FREQ=DAILY;COUNT=3',
        }]);
        const [occurrence] = appointmentsBetween($scheduler, date('2017-04-18'), date('2017-04-19'));
        await clickPopoverButton(await openAppointmentPopover($scheduler, occurrence), 'Open appointment');
        await waitShown(occurrenceDialog);

        expect(await destroy($scheduler, before)).toEqual(destroyed($scheduler, before));
    });
});
