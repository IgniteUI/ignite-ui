// The igDatePicker Knockout binding's updateMode: it supports only "onchange" (the default, in any case),
// which writes the date into the observable when the field loses the focus. "immediate", which other
// editors' bindings support, and any other text are refused with an error.
import { afterEach, describe, expect, it } from 'vitest';
import { formatDate } from '../../editors/date-editor/date-editor.js';
import { bindView, cleanViews } from '../numeric-editor/numeric-editor.js';
import { bindSharedDate, expectAllToHold, loadKnockoutDateEditors, typeDate } from '../date-editor/date-editor.js';

const { $, ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

/**
 * Expects `bind` to throw the error with the locale text `expected`. `toThrow` with a text passes for
 * any error whose message contains it, so the text must be there, and the text of the binding's other
 * updateMode error, `other`, must not contain it.
 */
function expectLocaleError(bind, expected, other) {
    expect(expected).toMatch(/\S/);
    expect(other).toMatch(/\S/);
    expect(other).not.toContain(expected);
    expect(bind).toThrow(expected);
}

describe('igDatePicker Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onchange' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the date into the observable when the field loses the focus, not while the user types', async ({ updateMode }) => {
        const bound = bindSharedDate({ widget: 'igDatePicker', value: new Date(2012, 11, 12), options: { input: `, updateMode: '${updateMode}'` } });
        const [editor] = bound.editors;
        // As in the old test, the picker first gets a date of its own through the value method.
        editor.value('10/10/2010');
        expect(editor.value()).toEqual(new Date(2010, 9, 10));

        await typeDate(editor, '10/10/2009');

        expect(editor.text()).toBe('10/10/2009');
        expect(bound.model.dateValue()).toEqual(new Date(2012, 11, 12));

        await editor.blur();

        const date = new Date(2009, 9, 10);
        expect(bound.model.dateValue()).toEqual(date);
        expectAllToHold(bound, date, 'after the field lost the focus', { text: formatDate(date, 'M/d/yyyy') });
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };
        const { updateModeUnsupportedValue, updateModeNotSupported } = $.ig.Editor.locale;

        expectLocaleError(
            () => bindView(model, '<input data-ref="editor" data-bind="igDatePicker: { value: dateValue, width: \'160px\', updateMode: \'none\' }">'),
            updateModeUnsupportedValue,
            updateModeNotSupported,
        );
    });

    it('throws the locale error for updateMode "immediate", which it does not support', () => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };
        const { updateModeUnsupportedValue, updateModeNotSupported } = $.ig.Editor.locale;

        expectLocaleError(
            () => bindView(model, '<input data-ref="editor" data-bind="igDatePicker: { value: dateValue, width: \'160px\', updateMode: \'immediate\' }">'),
            updateModeNotSupported,
            updateModeUnsupportedValue,
        );
    });
});
