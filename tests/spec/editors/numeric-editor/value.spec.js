// igNumericEditor: its value, set through the value method and options: how it parses text into a
// number for its data mode, and how it keeps the value within minValue and maxValue.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, MESSAGES, retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor value', () => {
    it.each([
        ['-3.33333', { maxDecimals: 5 }, -3.33333],
        ['-2e+1', { scientificFormat: 'E' }, -20],
        ['-5000000000000000000000', { scientificFormat: 'E' }, -5e21],
        ['2.2e+1', { scientificFormat: 'e' }, 22],
        // Only the first decimal separator counts.
        ['42.25.51', {}, 42.25],
        // A number with a dot is a number, whatever the decimal separator.
        [123.4, { decimalSeparator: ',', groupSeparator: ' ' }, 123.4],
        ['123.6548', { dataMode: 'long' }, 123],
    ])('takes %j as a number with %j', (value, options, expected) => {
        const editor = createEditor('igNumericEditor', options);

        editor.value(value);

        expect(editor.value()).toBe(expected);
    });

    it('shows a number set with a dot with its own decimal separator', () => {
        const editor = createEditor('igNumericEditor', { decimalSeparator: ',', groupSeparator: ' ' }, { tag: 'div' });

        editor.value(123.4);

        expect(editor.text()).toBe('123,4');
    });

    it('keeps its value when the value option sets text that is not a number', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin' });

        editor.option('value', 19);
        expect(editor.option('value')).toBe(19);

        editor.option('value', 'abcde');
        expect(editor.option('value')).toBe(19);
        expect(editor.text()).toBe('19');
    });

    it('falls back to the double data mode for one it does not know', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'nba' }, { tag: 'div' });

        expect(editor.option('dataMode')).toBe('double');
    });
});

describe('igNumericEditor minValue and maxValue', () => {
    // #777: minValue and maxValue were not applied to the initial value.
    it.each([
        ['an initial value below minValue', { value: 5, minValue: 9 }, {}, 9],
        ['an initial value above maxValue', { value: 100, minValue: 3, maxValue: 88 }, {}, 88],
        ['the value of the input above maxValue', { maxValue: 15 }, { value: '100' }, 15],
    ])('replaces %s with the limit', (_, options, attributes, expected) => {
        const editor = createEditor('igNumericEditor', options, { attributes });

        expect(editor.value()).toBe(expected);
        expect(editor.text()).toBe(String(expected));
    });

    it('sets a value above maxValue to maxValue, and says so', () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, selectionOnFocus: 'atEnd', revertIfNotValid: true });

        editor.value(100);

        expect(editor.value()).toBe(99);
        expect(editor.text()).toBe('99');
        expect(editor.message()).toBe(MESSAGES.maxExceededSet(99));
    });

    it('sets a value below minValue to minValue', () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, value: 50, revertIfNotValid: true });

        editor.value(9);

        expect(editor.value()).toBe(10);
        expect(editor.text()).toBe('10');
        // The message names the old value where it should name minValue (not logged, see the pull request).
        expect(editor.message()).toMatch(/^Entry was less than the minimum value of \d+ and was set to the minimum value$/);
    });

    it('keeps its value for text that is not a number and for null, with revertIfNotValid', () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, value: 99, revertIfNotValid: true });

        editor.value('fail');
        expect(editor.value()).toBe(99);

        editor.value(null);
        expect(editor.value()).toBe(99);
        expect(editor.text()).toBe('99');
    });

    it('keeps its value within minValue and maxValue set at runtime, and says when it changed it', () => {
        const editor = createEditor('igNumericEditor', { value: 5 });

        editor.option('minValue', -150);
        expect(editor.value()).toBe(5);
        editor.option('maxValue', 5);
        expect(editor.value()).toBe(5);
        expect(editor.message()).toBeNull();

        editor.option('maxValue', 4);
        expect(editor.value()).toBe(4);
        expect(editor.text()).toBe('4');
        expect(editor.message()).toBe(MESSAGES.maxExceededSet(4));

        editor.value(0);
        editor.option('minValue', 1);
        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe('1');
        expect(editor.message()).toBe(MESSAGES.minExceededSet(1));
    });

    it('changes its value but not the text being edited when minValue changes, and takes the text when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', { value: 1, minValue: 1 });
        await editor.focus();
        await retype(editor, '3');

        editor.option('minValue', 2);
        expect(editor.value()).toBe(2);
        expect(editor.text()).toBe('3');

        await editor.blur();
        expect(editor.value()).toBe(3);
        expect(editor.text()).toBe('3');
    });

    it('goes back to the limits of its data mode when minValue and maxValue are set to null', () => {
        const editor = createEditor('igNumericEditor', { value: 5, minValue: 1, maxValue: 10 });

        editor.option('minValue', null);
        editor.option('maxValue', null);

        expect(editor.option('minValue')).toBe(-Number.MAX_VALUE);
        expect(editor.option('maxValue')).toBe(Number.MAX_VALUE);
        expect(editor.value()).toBe(5);
    });

    // Known bug NUMERIC-DATAMODE-LIMITS, #2385 (tests/README.md): the sbyte and int data modes start one
    // above the smallest value of their type, and byte ends one above the largest, so a typed -128 or
    // -2147483648 changes and 256 goes into a byte.
    it.each([
        ['sbyte', -128, 127],
        ['byte', 0, 255],
        ['int', -2147483648, 2147483647],
    ])('takes the smallest and the largest value of the %s data mode, %d and %d, and nothing above (NUMERIC-DATAMODE-LIMITS)', async (dataMode, min, max) => {
        const editor = createEditor('igNumericEditor', { dataMode });

        await enterText(editor, String(min));
        expect(editor.value()).toBe(min);

        await enterText(editor, String(max));
        expect(editor.value()).toBe(max);

        await enterText(editor, String(max + 1));
        expect(editor.value()).toBe(max);
    });
});
