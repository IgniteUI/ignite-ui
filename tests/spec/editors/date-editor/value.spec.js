// igDateEditor: its value. What it takes as a value (a Date, or text the Date constructor reads, not
// read with dateInputFormat), what value() returns in each dataMode, what the field shows and the
// hidden input submits, empty and null values, nullValue and the clear button.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { loadDateEditors, localISOString } from './date-editor.js';

await loadDateEditors();

describe('igDateEditor value', () => {
    // Bug 208280: in dataMode "date" the editor submits the date as ISO 8601 text in local time.
    it('takes a date as text, shows it in dateInputFormat and submits it as ISO 8601 text in local time', () => {
        const editor = createEditor('igDateEditor', {
            value: '10/10/2010',
            buttonType: 'clear,spin',
            textAlign: 'right',
            selectionOnFocus: 'browserDefault',
            placeholder: 'empty',
            dateInputFormat: 'dateTime',
        });

        expect(editor.value()).toEqual(new Date(2010, 9, 10));
        expect(editor.displayValue()).toBe('10/10/2010 12:00 AM');
        expect(editor.text()).toBe('10/10/2010 12:00 AM');
        expect(editor.hiddenInput().val()).toBe(localISOString(new Date(2010, 9, 10)));
    });

    it('takes a two-digit year in its value as one of the 20th century, and shows it in the format M/d/yy', () => {
        const editor = createEditor('igDateEditor', { value: '1/9/90', dateInputFormat: 'M/d/yy' });

        expect(editor.value()).toEqual(new Date(1990, 0, 9));
        expect(editor.displayValue()).toBe('1/9/90');
    });

    it.each([
        ['an option', (editor, value) => editor.option('value', value)],
        ['the value method', (editor, value) => editor.value(value)],
    ])('keeps its value when %s sets the same date again', (_, set) => {
        const date = new Date(2017, 0, 10, 15, 18, 56, 1);
        const editor = createEditor('igDateEditor', { value: date });

        set(editor, new Date(date.getTime()));

        expect(editor.value()).toEqual(date);
    });

    it('keeps its value when the value option sets the same text again in dataMode "displayModeText"', () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'MM/dd/yyyy', value: '01/10/2017', dataMode: 'displayModeText' });

        editor.option('value', '01/10/2017');

        expect(editor.option('value')).toBe('01/10/2017');
        expect(editor.call('getSelectedDate')).toEqual(new Date(2017, 0, 10));
    });

    it('is empty when it is created with text that is not a date', () => {
        const editor = createEditor('igDateEditor', { value: 'day//month//year' });

        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });

    it('stays empty when the value method sets text that is not a date', () => {
        const editor = createEditor('igDateEditor');

        editor.value('month/day/year');

        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });

    it.each([
        // revertIfNotValid, value after
        [true, new Date(2017, 0, 10)],
        [false, ''],
    ])('with revertIfNotValid %s, goes back to its value or becomes empty when the value method sets text that is not a date', (revertIfNotValid, after) => {
        const editor = createEditor('igDateEditor', { value: new Date(2017, 0, 10), revertIfNotValid });

        editor.value('month/day/year');

        expect(editor.value()).toEqual(after);
        expect(editor.displayValue()).toBe(after ? '1/10/2017' : '');
    });

    // #287: insert did not work without focus when the editor had a value.
    it('takes the date that insert gives it without focus', () => {
        const editor = createEditor('igDateEditor');

        editor.call('insert', '02022020');
        expect(editor.value()).toEqual(new Date(2020, 1, 2));
        expect(editor.text()).toBe('2/2/2020');

        editor.call('insert', '05/11/2016');
        expect(editor.value()).toEqual(new Date(2016, 4, 11));
        expect(editor.text()).toBe('5/11/2016');
        expect(editor.hiddenInput().val()).toBe(localISOString(new Date(2016, 4, 11)));
    });
});

describe('igDateEditor getSelectedDate', () => {
    it.each(['date', 'displayModeText'])('returns the date in dataMode %s', (dataMode) => {
        const editor = createEditor('igDateEditor', { dataMode, value: new Date(2016, 9, 15, 10, 30) });

        expect(editor.call('getSelectedDate')).toEqual(new Date(2016, 9, 15, 10, 30));
    });

    // Known bug DATEEDITOR-SELECTED-DATE-EMPTY, #2418 (tests/README.md): getSelectedDate throws a TypeError
    // when the editor is empty.
    it.each(['date', 'displayModeText'])('returns null when it is empty, in dataMode %s (DATEEDITOR-SELECTED-DATE-EMPTY)', (dataMode) => {
        const editor = createEditor('igDateEditor', { dataMode, value: new Date(2016, 9, 15) });
        editor.value('');

        expect(editor.call('getSelectedDate')).toBeNull();
    });
});

describe('igDateEditor dataMode', () => {
    it.each([
        // dataMode, value(), what it submits
        ['displayModeText', '10/15/2016', '10/15/2016'],
        ['editModeText', '10/15/2016 12:00 AM', '10/15/2016 12:00 AM'],
    ])('in dataMode %s, returns and submits its text, and getSelectedDate returns the date', (dataMode, value, submitted) => {
        const editor = createEditor('igDateEditor', { dataMode, dateInputFormat: 'dateTime', dateDisplayFormat: 'date', value: '10/15/2016' });

        expect(editor.value()).toBe(value);
        expect(editor.call('getSelectedDate')).toEqual(new Date(2016, 9, 15));
        expect(editor.displayValue()).toBe('10/15/2016');
        expect(editor.hiddenInput().val()).toBe(submitted);
    });

    it('returns a Date, the display text or the edit text when dataMode is changed at runtime', async () => {
        const editor = createEditor('igDateEditor', { value: '3/1/2015' });

        editor.option('dataMode', 'displayModeText');
        expect(editor.value()).toBe('3/1/2015');

        editor.option('dataMode', 'editModeText');
        await editor.focus();
        await editor.blur();
        expect(editor.value()).toBe('03/01/2015');

        editor.option('dataMode', 'date');
        expect(editor.value()).toEqual(new Date(2015, 2, 1));
    });

    it('returns a Date for a dataMode it does not know', async () => {
        const editor = createEditor('igDateEditor', { revertIfNotValid: false, value: '3/1/2015' });

        editor.option('dataMode', 'data');
        await editor.focus();
        await editor.blur();

        expect(editor.value()).toEqual(new Date(2015, 2, 1));
        expect(editor.displayValue()).toBe('3/1/2015');

        editor.value(null);
        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
    });
});

describe('igDateEditor empty and null values', () => {
    it('returns "" when it is empty, and null for value(null) only with allowNullValue', () => {
        const editor = createEditor('igDateEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.displayValue()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });

    it('is empty when it is created with a null value and allowNullValue false', () => {
        const editor = createEditor('igDateEditor', { allowNullValue: false, value: null });

        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
    });

    it('ignores a nullValue that is not a valid date, when it is created, cleared and set to null', async () => {
        const editor = createEditor('igDateEditor', { buttonType: 'clear', nullValue: new Date('abc'), allowNullValue: true });
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');

        editor.value(new Date(2017, 5, 4));
        await editor.clear();
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');

        editor.value(new Date(2017, 5, 4));
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.value('');
        expect(editor.value()).toBe('');
    });

    it('with allowNullValue, puts nullValue into the field on clear, and into its value on blur or without focus', async () => {
        const value = new Date(2010, 9, 10);
        const nullValue = new Date(2009, 7, 8);
        const editor = createEditor('igDateEditor', { allowNullValue: true, nullValue, value, buttonType: 'clear' });
        await editor.focus();

        await editor.clear();
        expect(editor.text()).toBe('08/08/2009');
        expect(editor.focused()).toBe(true);
        // The value changes when the editor loses focus.
        expect(editor.value()).toEqual(value);

        await editor.blur();
        expect(editor.text()).toBe('8/8/2009');
        expect(editor.value()).toEqual(nullValue);

        editor.value(new Date(2017, 5, 4));
        await editor.clear();
        expect(editor.value()).toEqual(nullValue);
        expect(editor.text()).toBe('8/8/2009');
    });

    it('shows the clear button only while it has a value', async () => {
        const editor = createEditor('igDateEditor', { buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        editor.value(new Date(2017, 5, 4));
        expect(editor.clearButton().is(':visible')).toBe(true);

        await editor.clear();
        expect(editor.value()).toBe('');
        expect(editor.clearButton().is(':visible')).toBe(false);
    });
});
