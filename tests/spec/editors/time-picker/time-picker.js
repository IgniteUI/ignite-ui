// What the igTimePicker specs need beyond the editors' page object (../editors.js): the state of the
// drop-down list, and the times of day a test expects.
//
// igTimePicker is an igDateEditor that shows only the time of its value, a Date. The dates it builds
// itself (from typed text, from a string value, for its list items, and when it spins an empty field)
// are times of the current day, in local time. Its drop-down list (buttonType "dropdown", the
// default) has an item for every itemsDelta from minValue (midnight by default) to maxValue (the end
// of the day), shown in timeInputFormat.
//
// The tests run in UTC on CI and in local time on a developer's machine. The times of "today" a test
// expects are built here the way the picker builds them, as a clock counts (Date#setMinutes from
// midnight), so they also hold on a day whose daylight saving change skips or repeats an hour.
//
// `itemTexts`, `selectedItems` and `activeItems` are the same as in the igTextEditor specs (pull
// request #2351), which are not on this branch yet; they can move into ../editors.js once both are in.

const texts = ($items) => $items.toArray().map((item) => item.textContent);

/** The texts of the drop-down list's items, in order. */
export function itemTexts(editor) {
    return texts(editor.listItems());
}

/** The text of the selected item (the one that matches the value) in a list, `[]` for none. */
export function selectedItems(editor) {
    return texts(editor.listItems().filter('.ui-igedit-listitemselected'));
}

/** The text of the active item (the one Enter chooses) in a list, `[]` for none. */
export function activeItems(editor) {
    return texts(editor.listItems().filter('[data-active="true"]'));
}

/** How many items the open drop-down list shows at once: its height in items. */
export function rowsShown(editor) {
    return Math.round(editor.dropDown()[0].clientHeight / editor.listItems()[0].offsetHeight);
}

/** The button that closes the warning the editor shows. */
export function messageCloseButton(editor) {
    return editor.notifier().popover.find('.ui-igpopover-close-button');
}

/** Today at 00:00, local time. */
export function midnight() {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
}

/** A new Date `minutes` minutes after `date` (before it, when negative), counted as a clock counts. */
export function addMinutes(date, minutes) {
    const result = new Date(date.getTime());
    result.setMinutes(result.getMinutes() + minutes);
    return result;
}

/** The minutes since midnight of `time` ('HH:mm', 24-hour clock). */
function minutesOf(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

/** Today at `time` ('HH:mm', 24-hour clock), local time. */
export function today(time) {
    return addMinutes(midnight(), minutesOf(time));
}

/**
 * A day in the coming year at `time` ('HH:mm') whose offset from UTC is not today's: in a time zone
 * with daylight saving time, a day of the other period (summer time when today is in winter time).
 * Where the offset never changes (UTC, where CI runs) there is none, and it gives a day six months
 * from today.
 */
export function otherOffsetDay(time) {
    const [hours, minutes] = time.split(':').map(Number);
    const now = new Date();
    const day = (months) => new Date(now.getFullYear(), now.getMonth() + months, 15, hours, minutes);
    for (let months = 1; months < 12; months++) {
        if (day(months).getTimezoneOffset() !== today(time).getTimezoneOffset()) {
            return day(months);
        }
    }
    return day(6);
}

const pad = (number) => String(number).padStart(2, '0');

/**
 * The time of `date` as the editors show it in `format`, which may use HH and H (24-hour clock), hh
 * and h (12-hour clock), mm, tt (AM or PM) and t (A or P).
 */
export function formatTime(date, format) {
    const hours = date.getHours();
    const hours12 = hours % 12 || 12;
    const parts = {
        HH: pad(hours),
        H: String(hours),
        hh: pad(hours12),
        h: String(hours12),
        mm: pad(date.getMinutes()),
        tt: hours < 12 ? 'AM' : 'PM',
        t: hours < 12 ? 'A' : 'P',
    };
    return format.replace(/HH|H|hh|h|mm|tt|t/g, (token) => parts[token]);
}

/**
 * The times of today from `from` to `to` ('HH:mm', both included when they are on a step), every
 * `step` minutes, as texts in `format`: what a drop-down list from `from` to `to` with an itemsDelta
 * of `step` minutes lists.
 */
export function timeTexts(from, to, step, format = 'hh:mm tt') {
    const result = [];
    for (let minutes = minutesOf(from); minutes <= minutesOf(to); minutes += step) {
        result.push(formatTime(addMinutes(midnight(), minutes), format));
    }
    return result;
}
