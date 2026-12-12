// What the igDateEditor specs need beyond the editors' page object (../editors.js): the messages of the
// date editors, a fixed "today", the texts and submitted values a test expects for a date, and dragging
// text onto the field. igDatePicker is an igDateEditor with a calendar, and the Knockout bindings of
// both create these editors, so their specs can use this module too.
//
// igDateEditor holds a Date. `dateInputFormat` is the format of the edit text, the text the field shows
// while it has focus: a mask in which every field of the date has a fixed number of positions (two for
// M, d, H, h, m and s, whether or not the format has one letter or two; four for yyyy, two for yy, three
// for fff, two for ff and tt, one for f and t), "_" in the empty ones. `dateDisplayFormat` (the input
// format when it is not set) is the format of the display text, without focus. Both take a pattern or
// the name of a pattern of the regional settings: "date", "dateLong", "time", "timeLong", "dateTime"
// (en-US: "M/d/yyyy", "dddd, MMMM dd, yyyy", "h:mm tt", "h:mm:ss tt", "M/d/yyyy h:mm tt").
//
// The value is a Date (`dataMode` "date", the default), or the display or edit text ("displayModeText",
// "editModeText"). The hidden input next to the field holds what a form submits: in "date" mode the
// date as ISO 8601 text in local time with the offset from UTC ("2016-11-11T10:00:00+05:00"), or in UTC
// with `enableUTCDates` ("2016-11-11T05:00:00.000Z"); in the text modes the text.
//
// The editor shows and edits the date in the browser's time zone, or, with `displayTimeOffset`, at that
// offset from UTC in minutes. The tests run in UTC on CI and in the developer's time zone otherwise, so
// they build dates in the page and work out what the editor shows for them with `formatDate`.
import { afterAll, beforeEach, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { delay, dragAndDrop, fixture } from '#harness';
import { loadEditors } from '../editors.js';

/** The English messages of the date editors. */
export const MESSAGES = {
    maxExceeded: (limit) => `Entry exceeded the maximum value of ${limit} and was set to the maximum value`,
    minExceeded: (limit) => `Entry was less than the minimum value of ${limit} and was set to the minimum value`,
    required: 'This field is required',
    invalidDate: 'Invalid date',
    validDate: 'A valid date should be entered',
    runtimeOption: (option) => `Runtime changes are not allowed for the following option: ${option}`,
    noSuchMethod: 'The date editor does not support this method.',
    noSuchMethodUseCalendar: "The date editor does not support this method. Use 'getCalendar' one instead.",
    offsetRange: 'The displayTimeOffset option should be between -720 and 840, which represents the offset in minutes, '
        + 'according to the UTC, of all the timezones from the westernmost (−12:00) to the easternmost (+14:00).',
    centuryThreshold: 'centuryThreshold property shoud be between 0 and 99.',
    spinDeltaType: 'A different type of spinDelta is required. A positive number or an object, defining different time period deltas, should be entered.',
    spinDeltaNegative: 'The spinDelta option cannot be negative. A positive number should be entered.',
    spinDeltaPeriodType: (period, max) => `A different type of spinDelta is required for the ${period}. A positive number between 0 and ${max} should be entered.`,
    spinDeltaPeriodRange: (period, max) => `The spinDelta option for ${period} should be between 0 and ${max}`,
};

/** The "today" of `loadDateEditors({ today: TODAY })`: a Wednesday in the middle of a month, at noon. */
export const TODAY = new Date(2017, 3, 12, 12, 0, 0);

/**
 * Loads the editors (see `loadEditors`; `request` is what it takes) and returns `$`.
 *
 * - `today`: a Date. `Date` is faked from it for the whole file, and every test starts at it again,
 *   for what the editors take from the current date (the date of a time typed into an empty editor,
 *   the first spin of an empty one). Only `Date` is faked, and its clock runs on with real time.
 *   infragistics.util.js adds to `Date.prototype` when it runs, so the fake is installed first.
 * - `regional`: the regional settings to load as well (`['ja', 'de']`). Each regional file makes itself
 *   the page's settings when it loads; this sets en-US back.
 */
export async function loadDateEditors({ today, ...request } = {}) {
    if (today) {
        vi.useFakeTimers({ toFake: ['Date'], shouldAdvanceTime: true });
        vi.setSystemTime(today);
        beforeEach(() => {
            vi.setSystemTime(today);
        });
        afterAll(() => {
            vi.useRealTimers();
        });
    }
    const $ = await loadEditors(request);
    if (request.regional?.length) {
        $.ig.util.changeGlobalRegional('en-US');
    }
    return $;
}

/** A new Date `days` days after `date` (before it, when negative), at the same time of day. */
export function addDays(date, days) {
    const result = new Date(date.getTime());
    result.setDate(result.getDate() + days);
    return result;
}

/** `date` at midnight, local time. */
export function dayOf(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/**
 * A time of day the browser's time zone skips in `year`: half past the hour that a change to daylight
 * saving time leaves out (in Europe/Sofia, 03:30 on the last Sunday of March), as the fields
 * `{ year, month, day, hours, minutes }` of a wall clock. In a time zone without such a change (UTC,
 * where CI runs) there is none, and it gives 03:30 on the last Sunday of March.
 */
export function skippedLocalTime(year = 2016) {
    for (let day = new Date(year, 0, 1); day.getFullYear() === year; day = addDays(day, 1)) {
        for (let hours = 0; hours < 24; hours++) {
            const time = new Date(year, day.getMonth(), day.getDate(), hours, 30);
            if (time.getHours() !== hours) {
                return { year, month: day.getMonth(), day: day.getDate(), hours, minutes: 30 };
            }
        }
    }
    const lastSunday = 31 - new Date(Date.UTC(year, 2, 31)).getUTCDay();
    return { year, month: 2, day: lastSunday, hours: 3, minutes: 30 };
}

/**
 * A moment whose time of day the browser's time zone shows twice in `year`: the second of two moments
 * an hour apart that the change back from daylight saving time gives the same local time (in
 * Europe/Sofia, 03:00 EET on the last Sunday of October, an hour after 03:00 EEST). In a time zone
 * without such a change there is none, and it gives 01:30 UTC on the last Sunday of October.
 */
export function repeatedLocalTime(year = 2016) {
    const hour = 3600000;
    for (let time = new Date(year, 0, 1).getTime(); new Date(time).getFullYear() === year; time += hour / 2) {
        const first = new Date(time);
        const second = new Date(time + hour);
        if (formatDate(first, 'yyyyMMddHHmm') === formatDate(second, 'yyyyMMddHHmm')) {
            return second;
        }
    }
    const lastSunday = 31 - new Date(Date.UTC(year, 9, 31)).getUTCDay();
    return new Date(Date.UTC(year, 9, lastSunday, 1, 30));
}

const EN_US = {
    monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
        'November', 'December'],
    monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    am: 'AM',
    pm: 'PM',
};

const pad = (number, length = 2) => String(number).padStart(length, '0');

/**
 * The fields of `date` as a clock shows them: in local time, or, with `offset`, at that offset from
 * UTC in minutes (what an editor with `displayTimeOffset: offset` shows).
 */
export function clockOf(date, offset = null) {
    if (offset === null) {
        return {
            year: date.getFullYear(), month: date.getMonth(), day: date.getDate(), weekday: date.getDay(),
            hours: date.getHours(), minutes: date.getMinutes(), seconds: date.getSeconds(), ms: date.getMilliseconds(),
        };
    }
    const shifted = new Date(date.getTime() + offset * 60000);
    return {
        year: shifted.getUTCFullYear(), month: shifted.getUTCMonth(), day: shifted.getUTCDate(), weekday: shifted.getUTCDay(),
        hours: shifted.getUTCHours(), minutes: shifted.getUTCMinutes(), seconds: shifted.getUTCSeconds(), ms: shifted.getUTCMilliseconds(),
    };
}

/**
 * `date` as text in `pattern`, in local time or, with `offset`, at that offset from UTC in minutes,
 * with the en-US names. The pattern letters are the editors': yyyy, yy, MMMM, MMM, MM, M, dddd, ddd,
 * dd, d, HH, H, hh, h, mm, m, ss, s, fff (milliseconds), ff (tenths of a second as two digits: 10 ms
 * steps), f (hundreds of milliseconds), tt and t (AM or PM, and its first letter).
 */
export function formatDate(date, pattern, { offset = null } = {}) {
    const clock = clockOf(date, offset);
    const hours12 = clock.hours % 12 || 12;
    const meridiem = clock.hours < 12 ? EN_US.am : EN_US.pm;
    const tokens = {
        yyyy: pad(clock.year, 4),
        yy: pad(clock.year % 100),
        MMMM: EN_US.monthNames[clock.month],
        MMM: EN_US.monthNamesShort[clock.month],
        MM: pad(clock.month + 1),
        M: String(clock.month + 1),
        dddd: EN_US.dayNames[clock.weekday],
        ddd: EN_US.dayNamesShort[clock.weekday],
        dd: pad(clock.day),
        d: String(clock.day),
        HH: pad(clock.hours),
        H: String(clock.hours),
        hh: pad(hours12),
        h: String(hours12),
        mm: pad(clock.minutes),
        m: String(clock.minutes),
        ss: pad(clock.seconds),
        s: String(clock.seconds),
        fff: pad(clock.ms, 3),
        ff: pad(Math.floor(clock.ms / 10)),
        f: String(Math.floor(clock.ms / 100)),
        tt: meridiem,
        t: meridiem.charAt(0),
    };
    return pattern.replace(/yyyy|yy|MMMM|MMM|MM|M|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|fff|ff|f|tt|t/g, (token) => tokens[token]);
}

/**
 * What an editor in dataMode "date" submits for `date` without `enableUTCDates`: ISO 8601 text in
 * local time with the offset from UTC, "2016-11-11T10:00:00+05:00" (no milliseconds).
 */
export function localISOString(date) {
    const offset = -date.getTimezoneOffset();
    const sign = offset >= 0 ? '+' : '-';
    const local = formatDate(date, 'yyyy-MM-ddTHH:mm:ss');
    return `${local}${sign}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
}

// Dragging text onto the field: the same as in the igPercentEditor specs (pull request #2409, not on this
// branch), which handle text aligned to the right too. A drop goes through the same code as a paste
// (`_pasteHandler`), with the text in the drag's own data. The specs use it for text that comes from
// outside: the clipboard is shared with the spec files that run at the same time, and a copy in one
// spoils a paste in another.

/**
 * A piece of the page the user can drag `text` from: a draggable element in the fixture that puts
 * `text` on the drag's data, as dragging selected text does.
 */
export function textSource(text) {
    const $ = window.jQuery;
    return $('<span draggable="true"></span>')
        .text(`drag "${text}"`)
        .css({ display: 'inline-block', margin: '24px', padding: '4px' })
        .on('dragstart', (event) => event.originalEvent.dataTransfer.setData('text/plain', text))
        .appendTo(fixture());
}

/**
 * The point in the field where a drop puts the caret in front of character `index` of `shown`, the
 * text the field shows at that moment, in whole pixels from the field's top left corner (Playwright
 * measures from the outer edge of the border).
 */
function caretPoint(field, shown, index) {
    const style = getComputedStyle(field);
    const context = document.createElement('canvas').getContext('2d');
    context.font = style.font;
    const width = (text) => context.measureText(text).width;
    const right = style.textAlign === 'right' || style.textAlign === 'end';
    // Where the character starts inside the border: after the text before it, or, for text aligned
    // to the right, before the text from it to the end.
    const start = right
        ? field.clientWidth - parseFloat(style.paddingRight) - width(shown.slice(index))
        : parseFloat(style.paddingLeft) + width(shown.slice(0, index));
    // A pixel or two into the character, so the point cannot round to the boundary before it.
    return { x: field.clientLeft + Math.ceil(start) + 1, y: field.clientTop + Math.floor(field.clientHeight / 2) };
}

/**
 * Drags `text` from a new piece of the page and drops it into the editor's field in front of
 * character `index` (the start, by default). `shown` is the text the field shows while the text is
 * dragged over it: the edit text, as an editor without focus enters edit mode when a drag enters it.
 * Resolves once the editor has handled the drop: like a paste, it reads the field on a 10 ms timer.
 */
export async function dropText(editor, text, { index = 0, shown = editor.text() } = {}) {
    const field = editor.field()[0];
    await dragAndDrop(textSource(text), field, { targetPosition: caretPoint(field, shown, index) });
    await delay(10);
}

/** Presses the mouse on `source` and starts dragging it, onto `target`. Release with `releaseMouse`. */
export async function dragOnto(source, target) {
    await userEvent.pointer({ target: node(source), keys: '[MouseLeft>]' });
    await userEvent.pointer({ target: node(target) });
}

/** Releases the left mouse button where the pointer is. */
export function releaseMouse() {
    return userEvent.pointer('[/MouseLeft]');
}

function node(element) {
    return element?.jquery ? element[0] : element;
}
