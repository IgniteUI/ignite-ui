// What the igDatePicker specs need beyond the editors' page object (../editors.js) and the date editor's
// helpers (../date-editor/date-editor.js): its calendar.
//
// igDatePicker is an igDateEditor with a drop-down calendar, jQuery UI's datepicker attached to the
// editor's field. jQuery UI has one calendar element for the whole page, `#ui-datepicker-div` in
// <body>, which each date picker fills and shows in turn (`getCalendar` returns it). The harness removes
// it from <body> after each test, like anything else a test leaves there, and jQuery UI appends it again
// the next time a picker is created: every call of `.datepicker()` does when it is missing.
//
// The calendar shows one month: a title ("December 2015", in the regional settings), links to the
// previous and the next month, and a table with a cell for each day. The days that can be picked have a
// link; the days past minValue and maxValue have a plain text cell, and the cells of other months are
// empty. The day of the value is the "current" day (`ui-datepicker-current-day`), today has
// `ui-datepicker-today`, and the day the keyboard moves (Ctrl and the arrow keys) is highlighted
// (`ui-datepicker-days-cell-over`). The calendar fades in and out (400 ms); the helpers here wait
// until it has finished.
import { afterEach, beforeEach, expect } from 'vitest';
import { clickExactly, hover } from '#harness';
import { outside } from '../editors.js';
import { loadDateEditors } from '../date-editor/date-editor.js';

/**
 * Loads the editors as `loadDateEditors` does (`request` is what it takes: `today`, `regional`, …) and
 * returns `$`. Each test starts and ends with the shared calendar settled:
 *
 * - before it, the calendar finishes the fade the previous test's cleanup started (destroying a
 *   picker with its calendar open fades it out), which would hold up the next picker's calendar, and
 *   longer than the fade with `today`, whose clock goes back to the same time for each test;
 * - after it, before the harness destroys the picker, the pointer moves off the calendar onto the
 *   button outside the editors: jQuery UI's hover handler of a calendar that is still fading out after
 *   its picker was destroyed throws a TypeError when the pointer is over it (Noticed, not logged, in the
 *   pull request of this port).
 */
export async function loadDatePickers(request = {}) {
    const $ = await loadDateEditors(request);
    beforeEach(() => {
        $.datepicker.dpDiv.stop(true, true);
    });
    afterEach(async () => {
        await hover(outside());
    });
    return $;
}

/** The calendar: jQuery UI's one datepicker element, shared by every date picker on the page. */
export function calendar() {
    return window.jQuery('#ui-datepicker-div');
}

/** Whether the calendar is open and has finished opening. */
export function calendarShown() {
    return calendar().is(':visible') && !calendar().is(':animated');
}

/** Whether the calendar is closed and has finished closing. */
export function calendarHidden() {
    return !calendar().is(':visible') && !calendar().is(':animated');
}

/** The calendar's title, the month and the year it shows ("December 2015"), with plain spaces. */
export function title() {
    return calendar().find('.ui-datepicker-title').text().replace(/\u00a0/g, ' ');
}

/** The cells of the days of the shown month, in order; other months' cells are left out. */
function dayCells() {
    return calendar().find('.ui-datepicker-calendar tbody td').not('.ui-datepicker-other-month');
}

/** The cell of day `day` (a number) of the shown month. */
export function dayCell(day) {
    return dayCells().filter((_, cell) => cell.textContent.trim() === String(day));
}

/** Whether day `day` of the shown month can be picked (it has a link; days past the limits do not). */
export function selectable(day) {
    return dayCell(day).find('a').length === 1;
}

/** The days of the shown month that can be picked, as numbers. */
export function selectableDays() {
    return dayCells().has('a').toArray().map((cell) => Number(cell.textContent.trim()));
}

/** The day of the value (a number), or null when the calendar shows none. */
export function currentDay() {
    const cell = dayCells().filter('.ui-datepicker-current-day');
    return cell.length ? Number(cell.text().trim()) : null;
}

/** Today's day of the month (a number), or null when the calendar does not show today's month. */
export function todayDay() {
    const cell = dayCells().filter('.ui-datepicker-today');
    return cell.length ? Number(cell.text().trim()) : null;
}

/** The day the keyboard has moved to (a number), the one Enter picks. */
export function highlightedDay() {
    const cell = dayCells().filter('.ui-datepicker-days-cell-over');
    return cell.length ? Number(cell.text().trim()) : null;
}

/**
 * Clicks the editor's drop-down button and waits until the calendar has opened. Clicked exactly: the
 * buttons of all the pickers on a page have the same title.
 */
export async function openCalendar(editor) {
    await clickExactly(editor.dropDownButton());
    await expect.poll(calendarShown, { message: 'the calendar did not open' }).toBe(true);
}

/** Clicks the editor's drop-down button while the calendar is open and waits until it has closed. */
export async function closeCalendar(editor) {
    await clickExactly(editor.dropDownButton());
    await expect.poll(calendarHidden, { message: 'the calendar did not close' }).toBe(true);
}

/**
 * Clicks day `day` of the shown month and waits until the calendar has closed. Clicked exactly: Vitest
 * finds a link by its text, and "1" is also in "10" to "31".
 */
export async function pickDay(day) {
    const link = dayCell(day).find('a');
    expect(link.length, `day ${day} cannot be picked`).toBe(1);
    await clickExactly(link);
    await expect.poll(calendarHidden, { message: 'the calendar did not close' }).toBe(true);
}

/** Clicks the link to the next month. */
export function nextMonth() {
    return clickExactly(calendar().find('.ui-datepicker-next'));
}

/** Clicks the link to the previous month. */
export function previousMonth() {
    return clickExactly(calendar().find('.ui-datepicker-prev'));
}
