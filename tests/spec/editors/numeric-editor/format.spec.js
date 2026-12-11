// igNumericEditor: the decimal and group separators it shows its value with, and the separators it
// refuses.
import { describe, expect, it } from 'vitest';
import { fixture, press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES } from './numeric-editor.js';

const $ = await loadEditors();

/** Creates an igNumericEditor with `options` on an input of its own, for options it must refuse. */
function create(options) {
    return $('<input>').appendTo(fixture()).igNumericEditor(options);
}

describe('igNumericEditor separators', () => {
    it('shows its value with the separators set at runtime, and parses text with them', async () => {
        const editor = createEditor('igNumericEditor', { value: 10, numericMaxDecimals: 5, numericMinDecimals: 4 });

        editor.option('groupSeparator', ' ');
        editor.option('decimalSeparator', ',');
        editor.option('value', 1264.89);
        expect(editor.text()).toBe('1 264,8900');

        // #207132: the group separator could not be set to an empty string.
        editor.option('groupSeparator', '');
        editor.option('value', 1264.89);
        expect(editor.displayValue()).toBe('1264,8900');

        // #208296: with "." as the group separator, text with the decimal separator was misread.
        editor.option('groupSeparator', '.');
        editor.option('value', '1264,89');
        expect(editor.text()).toBe('1.264,8900');
        expect(editor.value()).toBe(1264.89);

        // #207448: spinning with another decimal separator threw.
        await editor.focus();
        expect(editor.text()).toBe('1264,89');
        await press('{ArrowUp}');
        expect(editor.text()).toBe('1265,89');
        await editor.blur();
        expect(editor.value()).toBe(1265.89);
    });

    // #772: setting the group separator to null threw.
    it('goes back to the regional group separator when it is set to null', async () => {
        const editor = createEditor('igNumericEditor', { value: 12209, groupSeparator: ' ' });
        expect(editor.displayValue()).toBe('12 209');

        editor.option('groupSeparator', null);
        await editor.focus();
        await editor.blur();

        expect(editor.option('groupSeparator')).toBe(',');
        expect(editor.displayValue()).toBe('12,209');
    });

    // #769: the decimal separator must be one character.
    it.each([true, '.,'])('refuses %j as the decimal separator on creation', (decimalSeparator) => {
        expect(() => create({ decimalSeparator, value: 1.01 })).toThrow(MESSAGES.decimalSeparator);
    });

    // #769
    it.each(['true', '.,'])('refuses %j as the decimal separator at runtime and keeps its own', (decimalSeparator) => {
        const editor = createEditor('igNumericEditor', { decimalSeparator: '/', value: 1.01 });

        expect(() => editor.option('decimalSeparator', decimalSeparator)).toThrow(MESSAGES.decimalSeparator);

        expect(editor.option('decimalSeparator')).toBe('/');
    });

    // #852
    it('refuses the same decimal and group separator on creation', () => {
        expect(() => create({ decimalSeparator: ',', groupSeparator: ',', value: 1.1 })).toThrow(MESSAGES.sameSeparators);
    });

    // #852
    it.each([
        ['decimal', { decimalSeparator: ',', groupSeparator: '/' }, 'decimalSeparator'],
        ['group', { decimalSeparator: '/', groupSeparator: ',' }, 'groupSeparator'],
    ])('refuses a %s separator equal to the other one at runtime', (_, options, option) => {
        const editor = createEditor('igNumericEditor', { ...options, value: 1.01 });

        expect(() => editor.option(option, '/')).toThrow(MESSAGES.sameSeparators);
    });

    // #2387: until it was fixed, the separator it refused stayed set, and it then read its decimal
    // separator as a group separator (1.01 became 101).
    it.each([
        ['decimal', { decimalSeparator: ',', groupSeparator: '/' }, 'decimalSeparator', ','],
        ['group', { decimalSeparator: '/', groupSeparator: ',' }, 'groupSeparator', ','],
    ])('keeps its %s separator when it refuses one equal to the other, and its value', async (_, options, option, kept) => {
        const editor = createEditor('igNumericEditor', { ...options, value: 1.01 });
        expect(() => editor.option(option, '/')).toThrow(MESSAGES.sameSeparators);

        expect(editor.option(option)).toBe(kept);
        await editor.focus();
        await editor.blur();
        expect(editor.value()).toBe(1.01);
    });

    // #2387: null stands for the regional group separator, which is refused when it is the decimal
    // separator; the editor keeps its own.
    it('keeps its group separator when it refuses null for a regional one equal to the decimal separator', async () => {
        const editor = createEditor('igNumericEditor', { decimalSeparator: ',', groupSeparator: ' ', value: 1234.5 });
        expect(() => editor.option('groupSeparator', null)).toThrow(MESSAGES.sameSeparators);

        expect(editor.option('groupSeparator')).toBe(' ');
        expect(editor.text()).toBe('1 234,5');
        await editor.focus();
        expect(editor.text()).toBe('1234,5');
        await editor.blur();
        expect(editor.value()).toBe(1234.5);
        expect(editor.text()).toBe('1 234,5');
    });

    // #2387: igCurrencyEditor and igPercentEditor refuse the separators through igNumericEditor.
    it.each([
        ['igCurrencyEditor', 1.01, '$1,01'],
        ['igPercentEditor', 0.0101, '1,01%'],
    ])('%s keeps its decimal separator when it refuses one equal to the group separator, and its value', async (widget, value, text) => {
        const editor = createEditor(widget, { decimalSeparator: ',', groupSeparator: '/', value });
        expect(() => editor.option('decimalSeparator', '/')).toThrow(MESSAGES.sameSeparators);

        expect(editor.option('decimalSeparator')).toBe(',');
        await editor.focus();
        expect(editor.text()).toBe('1,01');
        await editor.blur();
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });
});
