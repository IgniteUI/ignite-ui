// igDatePicker: two pickers on a page share jQuery UI's one calendar, which opens below the field of the
// picker it is open for. Each test has two pickers, side by side: what they check is how the calendar and
// the focus go from one picker to the other, a read-only one among them, and how the validators of both
// pickers see that.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click } from '#harness';
import { createEditor } from '../editors.js';
import { MESSAGES, TODAY } from '../date-editor/date-editor.js';
import {
    calendar, calendarShown, closeCalendar, loadDatePickers, nextMonth, openCalendar, title,
} from './date-picker.js';

await loadDatePickers({ today: TODAY });

/** Whether the calendar is open below the field of `editor`, where it opens for that picker. */
function openBelow(editor) {
    const field = editor.field()[0].getBoundingClientRect();
    const box = calendar()[0].getBoundingClientRect();
    return calendarShown() && box.top >= Math.floor(field.bottom) && Math.round(box.left) === Math.round(field.left);
}

/** The message the validator of `editor` shows, or null when it shows none. */
function validatorMessage(editor) {
    const notifier = editor.element.igValidator('notifier');
    return notifier.isVisible() ? notifier.popover.text() : null;
}

/** The year list of the calendar (datepickerOptions changeYear). */
const yearList = () => calendar().find('select.ui-datepicker-year');

describe('igDatePicker pickers sharing the calendar', () => {
    // Bug 221368: the drop-down button of a picker with readOnly and dropDownOnReadOnly did not close its
    // calendar.
    it('opens and closes the calendar of a picker with readOnly and dropDownOnReadOnly with its button, also after another picker opened it', async () => {
        const readOnly = createEditor('igDatePicker', { readOnly: true, dropDownOnReadOnly: true });
        await openCalendar(readOnly);
        expect(readOnly.call('dropDownVisible')).toBe(true);
        await closeCalendar(readOnly);
        expect(readOnly.call('dropDownVisible')).toBe(false);

        const other = createEditor('igDatePicker');
        await openCalendar(other);
        expect(openBelow(other)).toBe(true);
        await openCalendar(readOnly);
        expect(readOnly.call('dropDownVisible')).toBe(true);
        expect(openBelow(readOnly)).toBe(true);
        await closeCalendar(readOnly);

        expect(readOnly.call('dropDownVisible')).toBe(false);
        expect(other.call('dropDownVisible')).toBe(false);
    });

    // Bug 215046 (the second old test of that title): the drop-down button of a second picker, clicked while
    // the calendar of the first was open, did not give it focus and the calendar.
    it('gives the calendar and focus to a second picker whose button is clicked while the calendar of the first is open', async () => {
        const first = createEditor('igDatePicker');
        const second = createEditor('igDatePicker');
        await openCalendar(first);
        expect(first.focused()).toBe(true);

        await openCalendar(second);

        expect(second.focused()).toBe(true);
        expect(second.call('dropDownVisible')).toBe(true);
        expect(openBelow(second)).toBe(true);
    });

    // #174: a picker whose validator validates on blur showed its message when focus left the field
    // for its open calendar (another month, the year list).
    it('validates a picker on blur when another picker opens the calendar, not while its own calendar is open, and calls beforeShow of datepickerOptions', async () => {
        const first = createEditor('igDatePicker', {
            dateDisplayFormat: 'dd/MM/yyyy',
            dateInputFormat: 'dateTime',
            validatorOptions: {
                onblur: true,
                onchange: false,
                required: true,
                notificationOptions: { direction: 'right', showIcon: 'true', mode: 'popover' },
            },
        });
        const shownFor = [];
        const second = createEditor('igDatePicker', {
            datepickerOptions: {
                changeYear: true,
                beforeShow(input) {
                    shownFor.push(input);
                },
            },
            validatorOptions: { onchange: false, required: true, notificationOptions: { mode: 'popover' } },
        });

        await openCalendar(first);
        expect(validatorMessage(first)).toBeNull();
        await nextMonth();
        expect(title()).toBe('May 2017');
        expect(calendarShown()).toBe(true);
        expect(validatorMessage(first)).toBeNull();

        // The button of the second picker is not under the message the first one shows on its right: the
        // message comes when the click has moved the focus.
        await openCalendar(second);
        expect(validatorMessage(first)).toBe(MESSAGES.required);
        expect(openBelow(second)).toBe(true);
        expect(shownFor).toEqual([second.field()[0]]);
        expect(validatorMessage(second)).toBeNull();

        await click(yearList());
        await userEvent.selectOptions(yearList()[0], '2015');
        expect(yearList().val()).toBe('2015');
        expect(calendarShown()).toBe(true);
        expect(validatorMessage(second)).toBeNull();

        await openCalendar(first);
        expect(validatorMessage(second)).toBe(MESSAGES.required);
        expect(openBelow(first)).toBe(true);
    });
});
