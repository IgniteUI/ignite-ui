// igScheduler as the specs see it: loading it with a fixed "today", creating it, reading its header,
// its selection and its data, and using it the way a user does: the date picker, the navigator, the
// view tabs, the popovers of a day and of an appointment, the appointment dialog and the dialog that
// confirms a delete.
//
// What igScheduler renders on its <div>:
// - A header (`.ui-igscheduler-header`) with the Today button, the navigator (previous, date range and
//   next buttons; the date range button holds the text of the selected date and the <input> of a
//   jQuery UI date picker, `getCalendar`) and a tab for each view (`.ui-igscheduler-tabs`, the selected
//   one with `.ui-igscheduler-tabs-selected`). In month view the date range button is disabled
//   (`.ui-igscheduler-navigator-disabled-date-range-button`).
// - A body with igSchedulerCore (from the xplatform package), which draws the views on canvases. In the
//   month view the selected day (`.ui-igscheduler-monthview-day-selected`) and the appointments
//   (`.ui-igscheduler-monthview-day-appointment`) are elements, the other days are not, and an overlay
//   (z-index 100) on top of the view takes the mouse and works out what is under it.
//   `getElementForDay` and `getElementForActivity` of igSchedulerCore find those elements.
// - On demand, appended to <body>: the date picker (`#ui-datepicker-div`, shared by every date picker
//   of the page), the popover of a day (`.ui-igscheduler-day-popover-content`) and of an appointment
//   (`.ui-igscheduler-appointment-popover-content`), both igPopovers, and two modal jQuery UI dialogs:
//   the appointment dialog, a form (`.ui-igscheduler-appointment-dialog-form`) with igEditors, an
//   igCombo of the resources and an igValidator whose messages are igNotifiers (`.ui-ignotify`), and
//   the delete confirmation (`.ui-igscheduler-delete-appointment-dialog-confirmation`).
import { afterAll, afterEach, beforeEach, expect, vi } from 'vitest';
import { clickExactly, delay, fixture, loadIgnite, press, track, trigger, uniqueId } from '#harness';

const jq = () => window.jQuery;

/** How long the specs wait for a popover, a dialog or the date picker to show or hide. */
const TIMEOUT = 5000;

/**
 * igScheduler with the widgets it builds its popovers and dialogs from: its AMD wrapper names only
 * igSchedulerCore and what that needs, not igPopover, igEditors, igCombo, igValidator or igButton.
 */
const SCHEDULER_MODULES = ['igScheduler', 'igCombo', 'igTextEditor', 'igButton'];

/**
 * "Today" in the specs: Wednesday, 12 April 2017, at noon. The old page's data is in April 2017, and
 * igSchedulerCore shows only dates within five years of today.
 */
export const TODAY = new Date(2017, 3, 12, 12, 0, 0);

/**
 * Loads igScheduler into the spec's page with `Date` faked to start at TODAY, for the whole file:
 * - igScheduler's default `selectedDate` is the time its script runs (`selectedDate: new Date()`);
 * - infragistics.util.js adds `dst` to `Date.prototype` when it runs. A fake `Date` installed later
 *   would be a new class without it, and the product would fail on the dates it creates.
 * Every test starts at TODAY again. Only `Date` is faked: the product's timers run as usual, and the
 * fake clock moves on with real time, because jQuery animations (popovers, the date picker) and the
 * double click of igSchedulerCore measure time with `Date`.
 */
export async function loadScheduler() {
    vi.useFakeTimers({ toFake: ['Date'], shouldAdvanceTime: true });
    vi.setSystemTime(TODAY);
    beforeEach(() => {
        vi.setSystemTime(TODAY);
    });
    // Before the harness destroys the test's scheduler (the setup file's afterEach runs after this one).
    trackCoreTimers();
    afterEach(settle);
    afterAll(() => {
        vi.useRealTimers();
    });
    const $ = await loadIgnite({ modules: SCHEDULER_MODULES });
    $(document).on('igschedulercorelayoutupdated', () => {
        lastLayout = performance.now();
    });
    return $;
}

/** igSchedulerCore is done laying out when it has not for this long (its refresh timers wait up to 100 ms). */
const QUIET_TIME = 150;
let lastLayout = -Infinity;

/** The script of igSchedulerCore, whose timers `settle` waits for. */
const CORE_SCRIPT = /infragistics\.scheduler\.core\.js/;

/** Timers igSchedulerCore has set that have neither run nor been cleared, by id. */
const coreTimers = new Set();

/**
 * Keeps `coreTimers`: notes each `setTimeout` that igSchedulerCore's script makes (it lays out and
 * refreshes its views on timers of 0 to 100 ms) until it runs or is cleared. A timer can run much
 * later than its delay while the machine is busy, as on CI, so waiting a fixed time is not enough.
 */
function trackCoreTimers() {
    const { setTimeout: set, clearTimeout: clear } = window;
    window.setTimeout = function (callback, ...rest) {
        if (typeof callback !== 'function' || !CORE_SCRIPT.test(new Error().stack)) {
            return set.call(this, callback, ...rest);
        }
        const id = set.call(this, function (...args) {
            coreTimers.delete(id);
            return callback.apply(this, args);
        }, ...rest);
        coreTimers.add(id);
        return id;
    };
    window.clearTimeout = function (id) {
        coreTimers.delete(id);
        return clear.call(this, id);
    };
}

/**
 * Waits until igSchedulerCore has no timer pending and has not laid out a view for QUIET_TIME,
 * counted from now at the earliest. igSchedulerCore lays out its views on timers that its `destroy`
 * does not cancel, and such a timer throws when it runs after `destroy` (a defect of the xplatform
 * package, Infragistics-Developer-Tools/dev-tools#4240). Runs after every test, and before a test
 * destroys a scheduler itself.
 */
export async function settle() {
    const start = performance.now();
    while (coreTimers.size > 0 || performance.now() - Math.max(lastLayout, start) < QUIET_TIME) {
        if (performance.now() - start > TIMEOUT) {
            throw new Error(`igSchedulerCore kept laying out its views for ${TIMEOUT} ms (${coreTimers.size} timers pending).`);
        }
        await delay(20);
    }
}

/** A local date from `2017-04-15` or `2017-04-15 11:30`. */
export function date(text) {
    const [, year, month, day, hours, minutes] = text.match(/^(\d{4})-(\d\d)-(\d\d)(?: (\d\d):(\d\d))?$/).map((part) => Number(part ?? 0));
    return new Date(year, month - 1, day, hours, minutes);
}

const pad = (value) => String(value).padStart(2, '0');

/** `2017-04-15`: the local day of a date. */
export function ymd(value) {
    return value ? `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}` : value;
}

/** `2017-04-15 11:30`: the local day and time of a date. */
export function ymdhm(value) {
    return value ? `${ymd(value)} ${pad(value.getHours())}:${pad(value.getMinutes())}` : value;
}

/** `date` moved by whole days, at the same local time. */
export function addDays(value, days) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate() + days, value.getHours(), value.getMinutes());
}

/** `date` moved by whole months. */
export function addMonths(value, months) {
    return new Date(value.getFullYear(), value.getMonth() + months, value.getDate(), value.getHours(), value.getMinutes());
}

/**
 * Creates an igScheduler on a `<div>` in the fixture, 1200×700 so that it fits the page, and resolves
 * once it has laid out its view and selected its date (on igSchedulerCore's first `layoutUpdated`).
 * `content` is HTML put into the `<div>` first, which `destroy` puts back.
 */
export async function createScheduler(options, { content } = {}) {
    const $ = jq();
    const $scheduler = $('<div></div>').attr('id', uniqueId('scheduler')).appendTo(fixture());
    if (content) {
        $scheduler.html(content);
    }
    track($scheduler, 'igScheduler');
    // Waits on the fixture: igScheduler unbinds every handler of its element when it has content.
    const parent = $scheduler.parent();
    const laidOut = new Promise((resolve) => {
        const handler = (event) => {
            if ($.contains($scheduler[0], event.target)) {
                parent.off('igschedulercorelayoutupdated', handler);
                resolve();
            }
        };
        parent.on('igschedulercorelayoutupdated', handler);
    });
    $scheduler.igScheduler({ width: '1200px', height: '700px', ...options });
    await laidOut;
    return $scheduler;
}

/** The igSchedulerCore element that draws the views. */
function coreOf($scheduler) {
    return $scheduler.children('.ui-igscheduler-body').children().first();
}

/** An option of igSchedulerCore. */
export function coreOption($scheduler, name) {
    return coreOf($scheduler).igSchedulerCore('option', name);
}

/** The `ui-icon-…` class of an icon element. */
function iconOf($icon) {
    return ($icon.attr('class') || '').split(/\s+/).find((name) => /^ui-icon-/.test(name)) ?? null;
}

/**
 * What the header shows: the Today button, the navigator's buttons (their titles, and whether the
 * date range button is enabled), whether the date range button has its date picker, and the tabs
 * (icon, text, selected) in order.
 */
export function header($scheduler) {
    const $ = jq();
    const $today = $scheduler.igScheduler('todayButton');
    const $dateRange = $scheduler.igScheduler('dateRangeButton');
    return {
        widget: $scheduler.is('.ui-igscheduler.ui-widget.ui-corner-all.ui-state-default'),
        today: { icon: iconOf($today.children('span').first()), text: $today.text() },
        previous: $scheduler.igScheduler('previousButton').attr('title'),
        dateRange: {
            title: $dateRange.attr('title'),
            enabled: $dateRange.hasClass('ui-igscheduler-navigator-date-range-button') &&
                !$dateRange.hasClass('ui-igscheduler-navigator-disabled-date-range-button'),
        },
        datePicker: $scheduler.igScheduler('getCalendar').hasClass('hasDatepicker'),
        next: $scheduler.igScheduler('nextButton').attr('title'),
        tabs: $scheduler.find('.ui-igscheduler-tabs').map((index, tab) => ({
            icon: iconOf($(tab).children('span').first()),
            text: $(tab).text(),
            selected: $(tab).hasClass('ui-igscheduler-tabs-selected'),
        })).get(),
    };
}

/** The text of the date range button: `April 2017` in month view, `15 April 2017` in the others. */
function dateRangeText($scheduler) {
    return $scheduler.find('.date-range-button-text').text();
}

/**
 * The element of `day` in the month view, which is an element only while it is the selected day
 * (igSchedulerCore draws the others). Null otherwise.
 */
function monthViewDay($scheduler, day) {
    return coreOf($scheduler).igSchedulerCore('getElementForDay', day);
}

/**
 * What the scheduler selected: the `selectedDate` option, the text of the date range button, the
 * range of the agenda (igSchedulerCore's `agendaViewMinimumDate` and `agendaViewMaximumDate`) and,
 * in month view, the day number the month view shows as selected (null if it shows none).
 */
export function selection($scheduler) {
    const selectedDate = $scheduler.igScheduler('option', 'selectedDate');
    const result = {
        selectedDate: ymd(selectedDate),
        dateRange: dateRangeText($scheduler),
        agenda: [ymd(coreOption($scheduler, 'agendaViewMinimumDate')), ymd(coreOption($scheduler, 'agendaViewMaximumDate'))],
    };
    if ($scheduler.igScheduler('option', 'viewMode') === 'monthView') {
        const $day = jq()(monthViewDay($scheduler, selectedDate));
        result.monthViewDay = $day.hasClass('ui-igscheduler-monthview-day-selected') ? $day.text() : null;
    }
    return result;
}

/**
 * What `selection` reads for a scheduler that selected `day` (`2017-04-15`), with an agenda of
 * `interval` days (7 by default), in month view or another.
 */
export function selected(day, { interval = 7, monthView = false } = {}) {
    const value = date(day);
    const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const month = `${names[value.getMonth()]} ${value.getFullYear()}`;
    const result = {
        selectedDate: day,
        dateRange: monthView ? month : `${pad(value.getDate())} ${month}`,
        agenda: [day, ymd(addDays(value, interval))],
    };
    if (monthView) {
        result.monthViewDay = String(value.getDate());
    }
    return result;
}

/**
 * The view as the header and the date picker show it: the `viewMode` option and igSchedulerCore's,
 * the selected tab, whether the date range button is enabled and the date format of the date picker.
 */
export function viewState($scheduler) {
    const $dateRange = $scheduler.igScheduler('dateRangeButton');
    return {
        viewMode: $scheduler.igScheduler('option', 'viewMode'),
        coreViewMode: coreOption($scheduler, 'viewMode'),
        selectedTab: $scheduler.find('.ui-igscheduler-tabs-selected').text(),
        dateRangeEnabled: $dateRange.hasClass('ui-igscheduler-navigator-date-range-button') &&
            !$dateRange.hasClass('ui-igscheduler-navigator-disabled-date-range-button'),
        dateFormat: $scheduler.igScheduler('getCalendar').datepicker('option', 'dateFormat'),
    };
}

/** Whether an element (or the first of a jQuery object) is shown and done animating. */
export function isShown($element) {
    return $element.length > 0 && $element.is(':visible') && !$element.is(':animated');
}

/** Waits until `get()` returns an element that is shown and done animating. */
export async function waitShown(get) {
    await expect.poll(() => isShown(get()), { timeout: TIMEOUT }).toBe(true);
    return get();
}

/** Waits until `get()` returns nothing or an element that is hidden. */
export async function waitHidden(get) {
    await expect.poll(() => get().is(':visible'), { timeout: TIMEOUT }).toBe(false);
}

// The navigator, the tabs and the date picker.

/** Clicks the next button of the navigator. */
export function clickNext($scheduler) {
    return clickExactly($scheduler.igScheduler('nextButton'));
}

/** Clicks the previous button of the navigator. */
export function clickPrevious($scheduler) {
    return clickExactly($scheduler.igScheduler('previousButton'));
}

/** Clicks the tab of a view by its text (`Agenda`). */
export function clickTab($scheduler, text) {
    const $tab = $scheduler.find('.ui-igscheduler-tabs').filter((index, tab) => jq()(tab).text() === text);
    return clickExactly($tab);
}

/** The jQuery UI date picker of the page. */
export function datePicker() {
    return jq()('#ui-datepicker-div');
}

/** The month the date picker shows: `April 2017`. */
export function datePickerMonth() {
    return datePicker().find('.ui-datepicker-title').text().replace(/\s+/g, ' ').trim();
}

/** Clicks the date range button and waits until the date picker has opened. */
export async function openDatePicker($scheduler) {
    await clickExactly($scheduler.igScheduler('dateRangeButton'));
    await waitShown(datePicker);
}

/**
 * Shows the month `offset` months after (or before, if negative) the one the date picker shows, with
 * its next and previous buttons. In the week and day views those buttons are under the header of the
 * view, whose overlay (z-index 100, over the date picker's 1) takes the click; with `{ covered: true }`
 * they are clicked with a synthetic event instead.
 */
export async function moveDatePicker(offset, { covered = false } = {}) {
    for (let step = 0; step < Math.abs(offset); step += 1) {
        const $button = datePicker().find(offset > 0 ? '.ui-datepicker-next' : '.ui-datepicker-prev');
        if (covered) {
            trigger($button, 'click');
        } else {
            await clickExactly($button);
        }
    }
}

/** Clicks a day of the month the date picker shows and waits until the date picker has closed. */
export async function pickDay(day) {
    const $link = datePicker().find('td[data-handler="selectDay"] a').filter((index, link) => jq()(link).text() === String(day));
    await clickExactly($link);
    await waitHidden(datePicker);
}

// The month view.

// igSchedulerCore takes a second press within 250 ms on the same spot for a double click; the
// helpers below leave more time than that between their clicks on the view.
const DOUBLE_CLICK_TIME = 250;
let lastClickOnView = -Infinity;

/**
 * Clicks an element of the view as a user does, at its centre or at `offset` (`{ x, y }` from its top
 * left corner). igSchedulerCore lays an overlay over the view that takes the mouse, so the click goes
 * to whatever is on top at that point.
 */
async function clickInView(element, offset) {
    if (!element) {
        throw new Error('The element of the view to click does not exist (is its day selected?).');
    }
    const wait = lastClickOnView + DOUBLE_CLICK_TIME + 100 - performance.now();
    if (wait > 0) {
        await delay(wait);
    }
    const box = element.getBoundingClientRect();
    const x = box.left + (offset?.x ?? box.width / 2);
    const y = box.top + (offset?.y ?? box.height / 2);
    const top = document.elementFromPoint(x, y);
    if (!top) {
        throw new Error('The element of the view to click is outside the page.');
    }
    const topBox = top.getBoundingClientRect();
    await clickExactly(top, { position: { x: Math.round(x - topBox.left), y: Math.round(y - topBox.top) } });
    lastClickOnView = performance.now();
}

/**
 * Clicks the selected day of the month view near its bottom, below the appointments it lists (a day
 * of the specs lists one at most).
 */
export function clickSelectedDay($scheduler) {
    const day = monthViewDay($scheduler, $scheduler.igScheduler('option', 'selectedDate'));
    if (!day) {
        throw new Error('The month view shows no selected day.');
    }
    const box = day.getBoundingClientRect();
    return clickInView(day, { x: box.width / 2, y: box.height - 10 });
}

/**
 * Clicks an appointment of the selected day in the month view, once the view shows it (it lays out
 * a new appointment on a timer).
 */
export async function clickAppointment($scheduler, appointment) {
    const element = () => coreOf($scheduler).igSchedulerCore('getElementForActivity', appointment,
        jq().ig.scheduler.SchedulerViewMode.monthView, appointment.start());
    await expect.poll(element, { timeout: TIMEOUT }).toBeTruthy();
    await clickInView(element());
}

// The popovers.

/** The popover of the appointment that was clicked. */
export function appointmentPopover() {
    return jq()('.ui-igpopover').has('.ui-igscheduler-appointment-popover-content');
}

/** The popover of the day that was clicked. */
export function dayPopover() {
    return jq()('.ui-igpopover').has('.ui-igscheduler-day-popover-content');
}

/** What a popover shows: its title, its text (each part apart) and its buttons. */
export function popoverContent($popover) {
    const $ = jq();
    return {
        title: $popover.find('.ui-igpopover-title').text(),
        text: $popover.find('.ui-igscheduler-appointment-popover-subject, .ui-igscheduler-appointment-popover-from-to')
            .map((index, part) => $(part).text()).get(),
        buttons: $popover.find('input').map((index, button) => button.value).get(),
    };
}

/** Clicks a button of a popover by its label. */
export function clickPopoverButton($popover, label) {
    return clickExactly($popover.find('input').filter((index, button) => button.value === label));
}

/** Clicks an appointment of the selected day and waits until its popover has opened. */
export async function openAppointmentPopover($scheduler, appointment) {
    await clickAppointment($scheduler, appointment);
    return waitShown(appointmentPopover);
}

// The dialogs.

/**
 * Whether a scheduler that opened its appointment dialog cannot be destroyed on this page's jQuery,
 * because of a defect of the open-source igEditors: on jQuery 1.9.1, destroying an igTextEditor that
 * an igValidator watches throws "NotFoundError: Failed to execute 'insertBefore' on 'Node'". The
 * editor takes its input out of its container with `.unwrap()`, whose `replaceWith` of jQuery 1.9.1
 * removes the container before it inserts the input in its place, next to the container's next
 * sibling; removing the container destroys the validator's igNotifier on it, which removes its popover,
 * that very sibling. igScheduler's `destroy` destroys the editors of its appointment dialog before the
 * validator, so it throws once the dialog was opened. The defect is in the open-source repository and
 * is reported there (https://github.com/IgniteUI/ignite-ui/issues/2309), not logged here. While it
 * lasts, the specs that open the appointment dialog skip themselves on jQuery 1.9 (the job lists them
 * as skipped), and they run again by themselves once
 * destroying such an editor no longer throws. Any other error fails the tests.
 */
export function dialogBlockedByOssDefect() {
    const $ = jq();
    const $form = $('<form><input type="text" /></form>').appendTo(fixture());
    const $input = $form.find('input');
    try {
        $input.igTextEditor();
        $form.igValidator({ fields: [{ selector: $input, required: true }] });
        $input.igTextEditor('destroy');
        return false;
    } catch (error) {
        return error.name === 'NotFoundError' && error.message.includes('insertBefore');
    } finally {
        if ($form.data('igValidator')) {
            $form.igValidator('destroy');
        }
        $form.remove();
    }
}

/**
 * The appointment dialog (its jQuery UI `.ui-dialog`), found by its form rather than by its class
 * `ui-igscheduler-appointment-dialog`, which a test checks (IgniteUI/igniteui-jquery#293).
 */
export function appointmentDialog() {
    return jq()('.ui-dialog').has('.ui-igscheduler-appointment-dialog-form');
}

/** The delete confirmation (its jQuery UI `.ui-dialog`). */
export function deleteDialog() {
    return jq()('.ui-dialog').has('.ui-igscheduler-delete-appointment-dialog-confirmation');
}

/**
 * The dialog that asks whether to edit an occurrence of a recurring appointment or the series (its
 * jQuery UI `.ui-dialog`), which "Open appointment" opens for an occurrence.
 */
export function occurrenceDialog() {
    return jq()('.ui-dialog').has('.ui-igscheduler-edit-appointment-dialog-confirmation');
}

/** A field of the appointment dialog: `subject`, `location`, `from-date`, `from-time`, `to-date`, `to-time`, `description`. */
function dialogField(name) {
    return appointmentDialog().find(`.ui-igscheduler-appointment-dialog-${name}`).filter('input, textarea');
}

/** The igCombo of the resources in the appointment dialog. */
function resourceCombo() {
    return appointmentDialog().find('.ui-igscheduler-resources-combo');
}

/** The labels of a dialog's buttons that are shown, the title bar's close button by its title. */
function dialogButtons($dialog) {
    return [
        $dialog.find('.ui-dialog-titlebar-close').attr('title'),
        ...$dialog.find('input[type="button"], input[type="submit"]').filter(':visible').map((index, button) => button.value).get(),
    ];
}

/**
 * What the appointment dialog shows: its title, the labels that are shown, the fields as the user
 * reads them (`from` and `to` as date and time) and the buttons.
 */
export function dialogContent() {
    const $ = jq();
    const $dialog = appointmentDialog();
    return {
        title: $dialog.find('.ui-dialog-title').text(),
        labels: $dialog.find('label').filter(':visible').map((index, label) => $(label).text()).get(),
        subject: dialogField('subject').val(),
        location: dialogField('location').val(),
        from: `${dialogField('from-date').val()} ${dialogField('from-time').val()}`,
        to: `${dialogField('to-date').val()} ${dialogField('to-time').val()}`,
        resource: resourceCombo().find('input.ui-igcombo-field').val(),
        description: dialogField('description').val(),
        buttons: dialogButtons($dialog),
    };
}

/** What the delete confirmation shows: its title, its question and its buttons. */
export function deleteDialogContent() {
    const $dialog = deleteDialog();
    return {
        title: $dialog.find('.ui-dialog-title').text(),
        text: $dialog.find('.ui-igscheduler-delete-appointment-dialog-confirmation').text(),
        buttons: dialogButtons($dialog),
    };
}

/** Clicks a button of a dialog by its label, or its close button for `Close`. */
export function clickDialogButton($dialog, label) {
    const $button = label === 'Close' ?
        $dialog.find('.ui-dialog-titlebar-close') :
        $dialog.find('input').filter((index, button) => button.value === label);
    return clickExactly($button);
}

/** Replaces the text of a field of the appointment dialog by typing `text` into it. */
export async function typeIn(name, text) {
    await clickExactly(dialogField(name));
    await press('{Control>}a{/Control}{Backspace}');
    if (text) {
        await press(text);
    }
    await press('{Tab}');
}

/** Picks a resource in the appointment dialog by its name: opens the combo and clicks the item. */
export async function chooseResource(name) {
    const $combo = resourceCombo();
    await clickExactly($combo.find('.ui-igcombo-button'));
    const $dropDown = await waitShown(() => $combo.igCombo('dropDown'));
    await clickExactly($dropDown.find('li').filter((index, item) => jq()(item).text() === name));
}

/** The validation messages shown in the page. */
export function messages() {
    const $ = jq();
    return $('.ui-ignotify').filter(':visible').map((index, message) => $(message).text()).get();
}

// The data.

/** The records of the scheduler's appointments (its ScheduleListDataSource's igDataSource). */
export function records($scheduler) {
    return $scheduler.igScheduler('option', 'dataSource').appointmentItemsSource().data();
}

/** The appointments between `start` and `end`, empty if there are none. */
export function appointmentsBetween($scheduler, start, end) {
    return $scheduler.igScheduler('getAppointmentsInRange', start, end) ?? [];
}

/** The appointment with `id` between `start` and `end`, or undefined. */
export function findAppointment($scheduler, id, start, end) {
    return appointmentsBetween($scheduler, start, end).find((appointment) => appointment.id() === id);
}

/** What an appointment holds, its times as `2017-04-15 11:30`. */
export function appointmentData(appointment) {
    return {
        subject: appointment.subject(),
        location: appointment.location(),
        description: appointment.description(),
        start: ymdhm(appointment.start()),
        end: ymdhm(appointment.end()),
        resourceId: appointment.resourceId(),
    };
}
