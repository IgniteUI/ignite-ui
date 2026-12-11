// igDatePicker: what its options change. The drop-down button it always has, the options it refuses at
// runtime and the list methods it does not support; datepickerOptions, which go to the calendar, and
// their minDate and maxDate, which become minValue and maxValue; readOnly, dropDownOnReadOnly and
// disabled; suppressKeyboard; and destroy.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, fixture } from '#harness';
import { createEditor } from '../editors.js';
import { MESSAGES, TODAY } from '../date-editor/date-editor.js';
import {
    calendar, calendarHidden, calendarShown, currentDay, loadDatePickers, nextMonth, openCalendar, pickDay, selectableDays,
    title, todayDay,
} from './date-picker.js';

const $ = await loadDatePickers({ today: TODAY });

/** The numbers from `from` to `to`, both included. */
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

/** The texts of the calendar's column headers: the days of the week, and the week number with showWeek. */
const weekdays = () => calendar().find('.ui-datepicker-calendar thead th').toArray().map((cell) => cell.textContent);

/** Whether a button of the editor looks disabled. */
const looksDisabled = (button) => button.hasClass('ui-state-disabled');

describe('igDatePicker buttons', () => {
    it.each([
        // buttonType, the clear button, the spin buttons
        ['dropdown', false, false],
        ['clear', true, false],
        ['spin', false, true],
        ['dropdown,clear', true, false],
        ['none', false, false],
    ])('with buttonType %s, has a drop-down button titled "Show calendar"', (buttonType, clear, spin) => {
        const editor = createEditor('igDatePicker', { buttonType, value: new Date(2010, 11, 10) });

        // The button methods of a button the editor does not have return the element (the widget
        // bridge's answer for undefined), so the buttons are counted in the container.
        const buttons = (selector) => editor.container().find(selector);
        expect(buttons('.ui-igedit-dropdown-button')).toHaveLength(1);
        expect(buttons('.ui-igedit-dropdown-button')[0]).toBe(editor.dropDownButton()[0]);
        expect(editor.dropDownButton().attr('title')).toBe('Show calendar');
        expect(buttons('.ui-igedit-cleararea')).toHaveLength(clear ? 1 : 0);
        expect(buttons('.ui-igedit-spinupperimage')).toHaveLength(spin ? 1 : 0);
        expect(buttons('.ui-igedit-spinlowerimage')).toHaveLength(spin ? 1 : 0);
    });
});

describe('igDatePicker options it refuses at runtime', () => {
    it.each([
        ['buttonType', 'clear'],
        ['buttonType', 'spin'],
        ['dropDownOnReadOnly', true],
        ['listItems', []],
    ])('refuses %s %j and keeps its own', (option, value) => {
        const editor = createEditor('igDatePicker');
        const before = editor.option(option);

        expect(() => editor.option(option, value)).toThrow(MESSAGES.runtimeOption(option));

        expect(editor.option(option)).toEqual(before);
    });

    it('takes the buttonType it has', () => {
        const editor = createEditor('igDatePicker');

        editor.option('buttonType', 'dropdown');

        expect(editor.option('buttonType')).toBe('dropdown');
    });
});

describe('igDatePicker list methods', () => {
    it.each([
        ['dropDownContainer', MESSAGES.noSuchMethodUseCalendar],
        ['findListItemIndex', MESSAGES.noSuchMethod],
        ['getSelectedListItem', MESSAGES.noSuchMethod],
        ['selectedListIndex', MESSAGES.noSuchMethod],
    ])('does not support %s', (method, message) => {
        const editor = createEditor('igDatePicker');

        expect(() => editor.call(method)).toThrow(message);
    });
});

describe('igDatePicker datepickerOptions', () => {
    it('passes datepickerOptions to the calendar, when it is created and at runtime', async () => {
        const editor = createEditor('igDatePicker', {
            value: new Date(2015, 9, 20),
            datepickerOptions: { minDate: new Date(2015, 9, 17), maxDate: new Date(2015, 9, 30) },
        });
        expect(editor.option('datepickerOptions')).toMatchObject({ minDate: new Date(2015, 9, 17), maxDate: new Date(2015, 9, 30) });
        await openCalendar(editor);
        expect(selectableDays()).toEqual(range(17, 30));
        expect(weekdays()[0]).toBe('Su');
        editor.call('hideDropDown');
        await expect.poll(calendarHidden).toBe(true);

        editor.option('datepickerOptions', { firstDay: 1, showWeek: true });

        expect(editor.option('datepickerOptions')).toMatchObject({ firstDay: 1, showWeek: true });
        await openCalendar(editor);
        expect(weekdays()).toEqual(['Wk', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
        // What the calendar had is kept.
        expect(selectableDays()).toEqual(range(17, 30));
    });

    // #84: minDate and maxDate of datepickerOptions set the limits of the editor.
    it('takes minDate and maxDate of datepickerOptions as minValue and maxValue, when it is created and one by one at runtime', async () => {
        const created = createEditor('igDatePicker', {
            datepickerOptions: { minDate: new Date(2017, 0, 11), maxDate: new Date(2017, 1, 1) },
        });
        expect(created.option('minValue')).toEqual(new Date(2017, 0, 11));
        expect(created.option('maxValue')).toEqual(new Date(2017, 1, 1));
        created.call('destroy');

        const editor = createEditor('igDatePicker', { value: new Date(2017, 0, 10), dateInputFormat: 'dateTime' });
        editor.option('datepickerOptions', { minDate: new Date(2017, 0, 11) });
        expect(editor.option('minValue')).toEqual(new Date(2017, 0, 11));
        expect(editor.value()).toEqual(new Date(2017, 0, 11));
        expect(editor.message()).toBe(MESSAGES.minExceeded('1/11/2017 12:00 AM'));

        editor.option('datepickerOptions', { maxDate: new Date(2017, 0, 20) });
        expect(editor.option('maxValue')).toEqual(new Date(2017, 0, 20));
        editor.value(new Date(2017, 0, 25));
        expect(editor.value()).toEqual(new Date(2017, 0, 20));
        await openCalendar(editor);
        expect(selectableDays()).toEqual(range(11, 20));
    });

    // Known bug DATEPICKER-OPTIONS-MAXDATE, #2450 (tests/README.md): maxDate of datepickerOptions given
    // without minDate when the picker is created does not become maxValue (the code checks minDate), so the
    // editor takes dates past it.
    it('takes maxDate of datepickerOptions given without minDate as maxValue when it is created (DATEPICKER-OPTIONS-MAXDATE)', () => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 0, 12), datepickerOptions: { maxDate: new Date(2017, 0, 20) } });

        editor.value(new Date(2017, 0, 25));

        expect(editor.option('maxValue')).toEqual(new Date(2017, 0, 20));
        expect(editor.value()).toEqual(new Date(2017, 0, 20));
    });

    // Known bug DATEPICKER-OPTIONS-MAXDATE, #2450 (tests/README.md): minDate and maxDate of datepickerOptions
    // set together at runtime, as the option's documentation shows: minDate goes to minValue, whose setter
    // gives the calendar the old maxValue as its maxDate, and the new maxDate is then lost, in the calendar
    // and as maxValue.
    it('takes minDate and maxDate of datepickerOptions set together at runtime as its limits, also in the calendar (DATEPICKER-OPTIONS-MAXDATE)', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 9, 20) });

        editor.option('datepickerOptions', { minDate: new Date(2015, 9, 19), maxDate: new Date(2015, 9, 25) });

        expect(editor.option('minValue')).toEqual(new Date(2015, 9, 19));
        expect(editor.option('maxValue')).toEqual(new Date(2015, 9, 25));
        editor.value(new Date(2015, 9, 28));
        expect(editor.value()).toEqual(new Date(2015, 9, 25));
        await openCalendar(editor);
        expect(selectableDays()).toEqual(range(19, 25));
    });

    it('shows the Today and Done buttons of showButtonPanel: Today shows the month of today, Done closes the calendar', async () => {
        const value = new Date(2015, 11, 12);
        const editor = createEditor('igDatePicker', { value, datepickerOptions: { showButtonPanel: true } });
        await openCalendar(editor);
        const button = (text) => calendar().find('.ui-datepicker-buttonpane button').filter((_, element) => element.textContent === text);

        await clickExactly(button('Today'));
        expect(title()).toBe('April 2017');
        expect(todayDay()).toBe(12);
        expect(currentDay()).toBeNull();

        await clickExactly(button('Done'));
        await expect.poll(calendarHidden).toBe(true);
        expect(editor.value()).toEqual(value);
    });
});

describe('igDatePicker readOnly, dropDownOnReadOnly and disabled', () => {
    it('disables the drop-down button when readOnly is set at runtime', async () => {
        const editor = createEditor('igDatePicker');

        editor.option('readOnly', true);

        expect(looksDisabled(editor.dropDownButton())).toBe(true);
        await click(editor.dropDownButton());
        expect(calendar().is(':visible')).toBe(false);
    });

    it('with readOnly and dropDownOnReadOnly, keeps only the drop-down button enabled', async () => {
        const editor = createEditor('igDatePicker', { readOnly: true, dropDownOnReadOnly: true, buttonType: 'spin, clear', value: new Date(2017, 3, 12) });

        expect(looksDisabled(editor.dropDownButton())).toBe(false);
        expect(looksDisabled(editor.spinUpButton())).toBe(true);
        expect(looksDisabled(editor.spinDownButton())).toBe(true);
        expect(looksDisabled(editor.clearButton())).toBe(true);
        expect(editor.field().prop('readOnly')).toBe(true);
        await openCalendar(editor);
    });

    it.each([
        ['readOnly without dropDownOnReadOnly', { readOnly: true, dropDownOnReadOnly: false }, false],
        ['disabled', { disabled: true }, true],
    ])('when %s, disables the drop-down button, which does not open the calendar', async (_, options, containerDisabled) => {
        const editor = createEditor('igDatePicker', options);

        expect(looksDisabled(editor.dropDownButton())).toBe(true);
        expect(looksDisabled(editor.container())).toBe(containerDisabled);
        await click(editor.dropDownButton());
        expect(calendar().is(':visible')).toBe(false);
    });
});

describe('igDatePicker suppressKeyboard', () => {
    // With suppressKeyboard the field does not get focus from the calendar, so that a touch device does
    // not show its on-screen keyboard.
    it.each([
        ['without', null],
        ['with', true],
    ])('with suppressKeyboard, leaves focus out of the field when the calendar opens, shows another month %s onChangeMonthYear, and picks a day', async (_, callback) => {
        const months = [];
        const editor = createEditor('igDatePicker', {
            suppressKeyboard: true,
            value: new Date(2017, 3, 12),
            datepickerOptions: callback ? { onChangeMonthYear: (year, month) => months.push([year, month]) } : null,
        });

        await openCalendar(editor);
        expect(editor.focused()).toBe(false);
        await nextMonth();
        expect(title()).toBe('May 2017');
        expect(editor.focused()).toBe(false);
        if (callback) {
            expect(months).toContainEqual([2017, 5]);
        }
        await pickDay(3);

        expect(editor.focused()).toBe(false);
        expect(editor.value()).toEqual(new Date(2017, 4, 3));
        expect(editor.text()).toBe('5/3/2017');
    });

    it.each([
        ['given when it is created', { suppressKeyboard: true }, null],
        ['set at runtime', {}, true],
    ])('with suppressKeyboard %s, takes focus out of the focused field when the calendar opens', async (_, options, runtime) => {
        const editor = createEditor('igDatePicker', { ...options, value: new Date(2017, 3, 12) });
        if (runtime !== null) {
            editor.option('suppressKeyboard', runtime);
        }
        await editor.focus();
        expect(editor.focused()).toBe(true);

        await openCalendar(editor);

        expect(editor.focused()).toBe(false);
        expect(editor.value()).toEqual(new Date(2017, 3, 12));
    });

    it('without suppressKeyboard, gives the field focus when the calendar opens, when a day is picked and when it closes', async () => {
        const editor = createEditor('igDatePicker', { value: new Date(2017, 3, 12) });

        await openCalendar(editor);
        expect(editor.focused()).toBe(true);
        await pickDay(14);
        expect(editor.focused()).toBe(true);
        await openCalendar(editor);
        await clickExactly(editor.dropDownButton());
        await expect.poll(calendarHidden).toBe(true);
        expect(editor.focused()).toBe(true);

        await editor.blur();
        expect(editor.focused()).toBe(false);
        expect(editor.value()).toEqual(new Date(2017, 3, 14));
    });
});

describe('igDatePicker destroy', () => {
    /** The jQuery event handlers on `element`, without the focus and blur handlers jQuery 3.4+ keeps of its own. */
    function handlers(element) {
        const events = $._data(element, 'events') ?? {};
        return Object.entries(events)
            .map(([type, list]) => [type, list.filter((handler) => handler.namespace !== false).map((handler) => handler.namespace)])
            .filter(([, list]) => list.length);
    }

    it.each(['input', 'div'])('created on %s with the calendar open, closes the calendar and gives the element back as it was', async (tag) => {
        const editor = createEditor('igDatePicker', { value: new Date(2015, 11, 12), buttonType: 'clear' }, { tag });
        await openCalendar(editor);
        const field = editor.field()[0];

        editor.call('destroy');

        expect(editor.element.igDatePicker('instance')).toBeUndefined();
        expect(editor.element.attr('class')).toBeUndefined();
        expect(handlers(editor.element[0])).toEqual([]);
        expect(editor.element[0].parentNode).toBe(fixture());
        expect(fixture().querySelector('.ui-igedit-container')).toBeNull();
        // The field's jQuery UI datepicker is gone with it.
        expect($.data(field, 'datepicker')).toBeUndefined();
        expect(handlers(field)).toEqual([]);
        if (tag === 'div') {
            expect(editor.element.children()).toHaveLength(0);
        } else {
            expect(field.classList.contains('hasDatepicker')).toBe(false);
        }
        // The handlers the editor bound on the shared calendar are gone; jQuery UI's own stay.
        expect(handlers(calendar()[0]).flatMap(([, namespaces]) => namespaces)).not.toContain('editorList');
        await expect.poll(calendarHidden).toBe(true);
        expect(calendarShown()).toBe(false);
    });
});
