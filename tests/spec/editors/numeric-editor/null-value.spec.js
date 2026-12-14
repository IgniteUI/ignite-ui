// igNumericEditor: an empty or invalid value, by allowNullValue, nullValue and revertIfNotValid: when
// it stays empty, becomes nullValue, goes back to the last value or becomes 0 or a limit.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor allowNullValue and nullValue', () => {
    it('has an empty value without a value, and takes null as its value only with allowNullValue', () => {
        const editor = createEditor('igNumericEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');

        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });

    // #779
    it('starts with nullValue with allowNullValue', () => {
        const editor = createEditor('igNumericEditor', { allowNullValue: true, nullValue: 0 });

        expect(editor.value()).toBe(0);
        expect(editor.text()).toBe('0');
    });

    // #779
    it('ignores a nullValue that is not a number, on creation, clear and null', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear', nullValue: 'abc', allowNullValue: true });
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');

        editor.value(5);
        await editor.clear();
        expect(editor.value()).toBe('');

        editor.value(5);
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.value('');
        expect(editor.value()).toBe('');
    });

    // #779
    it('takes nullValue even outside minValue and maxValue, on creation and clear', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear', nullValue: 5, maxValue: -3, allowNullValue: true });
        expect(editor.value()).toBe(5);

        editor.value(-5);
        await editor.clear();
        expect(editor.value()).toBe(5);

        editor.value('');
        expect(editor.value()).toBe('');
    });

    // #1834: an initial null was replaced with minValue.
    it('keeps null within minValue and maxValue with allowNullValue, and puts numbers within them', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'int', allowNullValue: true, maxValue: 100, minValue: 5, value: null, width: 190 });
        expect(editor.value()).toBeNull();
        expect(editor.displayValue()).toBe('');

        editor.value(3);
        expect(editor.value()).toBe(5);
        expect(editor.displayValue()).toBe('5');

        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.displayValue()).toBe('');

        editor.value(3);
        expect(editor.value()).toBe(5);
        expect(editor.displayValue()).toBe('5');
    });

    it('starts with minValue for null without allowNullValue', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'int', allowNullValue: false, maxValue: 100, minValue: 5, value: null, width: 190 });

        expect(editor.value()).toBe(5);
        expect(editor.displayValue()).toBe('5');
    });

    it('starts empty with allowNullValue and a fractional minValue', () => {
        const editor = createEditor('igNumericEditor', { allowNullValue: true, maxValue: 24, minValue: 0.25 });

        expect(editor.value()).toBeNull();
        expect(editor.displayValue()).toBe('');
    });

    it.each([
        // options, value, text
        [{ allowNullValue: true, nullValue: null, revertIfNotValid: false }, null, ''],
        [{ allowNullValue: true, nullValue: null, revertIfNotValid: true }, null, ''],
        [{ allowNullValue: false, revertIfNotValid: true }, 1, '1'],
        [{ allowNullValue: false, revertIfNotValid: false }, 0, '0'],
        [{ allowNullValue: true, nullValue: 10, revertIfNotValid: false }, 10, '10'],
    ])('with %j, takes %j for null set after an edit', async (options, value, text) => {
        const editor = createEditor('igNumericEditor', options);
        editor.call('setFocus');
        editor.value(1);
        await editor.blur();

        editor.value(null);

        expect(editor.value()).toBe(value);
        expect(editor.displayValue()).toBe(text);
        expect(editor.text()).toBe(text);
    });

    // #665
    it('becomes null when the user deletes its text, with allowNullValue and a null nullValue', async () => {
        const editor = createEditor('igNumericEditor', { allowNullValue: true, nullValue: null, value: 0 });

        await enterText(editor, '');
        expect(editor.value()).toBeNull();

        await enterText(editor, '34');
        expect(editor.value()).toBe(34);

        await enterText(editor, '');
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});

describe('igNumericEditor text that is not a number', () => {
    // A negative sign alone is what a user can type that is not a number.
    it.each([
        ['null with allowNullValue', { allowNullValue: true, revertIfNotValid: false, minValue: 1 }, null],
        ['null with allowNullValue, before revertIfNotValid', { allowNullValue: true, revertIfNotValid: true, minValue: 1 }, null],
        ['the last value with revertIfNotValid', { allowNullValue: false, revertIfNotValid: true, minValue: 1, value: 7 }, 7],
        ['a minValue above 0', { allowNullValue: false, revertIfNotValid: false, minValue: 1, value: 7 }, 1],
        ['a maxValue below 0', { allowNullValue: false, revertIfNotValid: false, minValue: -5, maxValue: -2, value: -3 }, -2],
        ['0 between minValue and maxValue', { allowNullValue: false, revertIfNotValid: false, minValue: -5, maxValue: 2, value: 1 }, 0],
    ])('becomes %s when the focus leaves', async (_, options, expected) => {
        const editor = createEditor('igNumericEditor', options);

        await enterText(editor, '-');

        expect(editor.value()).toBe(expected);
    });
});
