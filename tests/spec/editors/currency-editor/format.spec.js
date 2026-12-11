// igCurrencyEditor: how it shows its value while it does not have focus. It puts the number into a
// pattern, where "n" stands for the number and "$" for the currency symbol: positivePattern for a
// positive value or 0, negativePattern for a negative one (whose "-" becomes the negative sign). The
// en-US regional settings give "$n", "-$n", the dollar sign and two decimal places, minimum and
// maximum. Options set to null take the regional settings.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igCurrencyEditor display text', () => {
    it('shows its value with the dollar sign, groups and two decimal places by default', () => {
        const editor = createEditor('igCurrencyEditor', { value: 1234.5 });

        expect(editor.text()).toBe('$1,234.50');
        expect(editor.displayValue()).toBe('$1,234.50');
        expect(editor.option('minDecimals')).toBe(2);
        expect(editor.option('maxDecimals')).toBe(2);
    });

    it('rounds a typed value to two decimal places by default', async () => {
        const editor = createEditor('igCurrencyEditor');

        await enterText(editor, '1234.567');

        expect(editor.value()).toBe(1234.57);
        expect(editor.text()).toBe('$1,234.57');
    });

    it('shows a negative value with the negative pattern and the negative class', () => {
        const editor = createEditor('igCurrencyEditor', { value: -1234.5 });

        expect(editor.text()).toBe('-$1,234.50');
        expect(editor.field().hasClass('ui-igedit-negative')).toBe(true);
    });

    it('shows a negative value with a negativePattern of its own, and 0 with the positive pattern', () => {
        const editor = createEditor('igCurrencyEditor', { negativePattern: '($n)', currencySymbol: '€', value: -1234.5 });
        expect(editor.text()).toBe('(€1,234.50)');

        editor.value(0);
        expect(editor.text()).toBe('€0.00');
    });

    // #46: the symbol was missing in scientific format.
    it.each([
        ['e', 12345, '$1.2345e4'],
        ['E+', -12345, '-$1.2345E+4'],
    ])('shows the symbol with scientificFormat %s', (scientificFormat, value, text) => {
        const editor = createEditor('igCurrencyEditor', { scientificFormat, value });

        expect(editor.text()).toBe(text);
    });
});

describe('igCurrencyEditor currencySymbol', () => {
    // The field keeps the old symbol until the value changes or the focus leaves (see the pull request,
    // not logged), so the test sets a value after the option.
    it('shows the currencySymbol it is created with, and one set at runtime', () => {
        const editor = createEditor('igCurrencyEditor', { currencySymbol: '#' });

        editor.value(99);
        expect(editor.text()).toBe('#99.00');

        editor.option('currencySymbol', '@');
        expect(editor.displayValue()).toBe('@99.00');
        editor.value(17.32);
        expect(editor.text()).toBe('@17.32');
    });

    it('shows a symbol of several characters', () => {
        const editor = createEditor('igCurrencyEditor', { currencySymbol: 'EUR ', value: 5 });

        expect(editor.text()).toBe('EUR 5.00');
    });

    it('returns the symbol it shows from the currencySymbol method, and takes a new one from it', () => {
        const editor = createEditor('igCurrencyEditor', { value: 5 });
        expect(editor.call('currencySymbol')).toBe('$');
        expect(editor.option('currencySymbol')).toBeNull();

        editor.call('currencySymbol', '^');
        expect(editor.call('currencySymbol')).toBe('^');
        expect(editor.option('currencySymbol')).toBe('^');
        editor.value(44);
        expect(editor.text()).toBe('^44.00');
    });

    it('puts the symbol where its positivePattern has the $ sign', () => {
        const editor = createEditor('igCurrencyEditor', { positivePattern: '$=n=', currencySymbol: '*', value: '23' });
        expect(editor.text()).toBe('*=23.00=');
        expect(editor.call('currencySymbol')).toBe('*');

        editor.call('currencySymbol', '^');
        editor.value(44);
        expect(editor.text()).toBe('^=44.00=');
    });
});

describe('igCurrencyEditor positivePattern', () => {
    it('shows a positive value in its positivePattern, without the symbol when the pattern has no $ sign', () => {
        const editor = createEditor('igCurrencyEditor', { positivePattern: ')n(' });

        editor.value(4);
        expect(editor.text()).toBe(')4.00(');

        editor.option('positivePattern', '_n_');
        editor.value(9750.8);
        expect(editor.text()).toBe('_9,750.80_');
    });

    it('shows the symbol after the number with the pattern "n $"', () => {
        const editor = createEditor('igCurrencyEditor', { positivePattern: 'n $', currencySymbol: 'EUR', value: 1234.5 });

        expect(editor.text()).toBe('1,234.50 EUR');
    });
});

describe('igCurrencyEditor decimal places and separators', () => {
    it('shows up to 15 decimal places in the double data mode, which it takes for one it does not know', () => {
        const editor = createEditor('igCurrencyEditor', { dataMode: 'invalidMode', maxDecimals: 15 });
        expect(editor.option('dataMode')).toBe('double');

        editor.value('10.1234567890123456789');

        expect(editor.text()).toBe('$10.123456789012346');
    });

    it('raises maxDecimals to a minDecimals above it on creation, and pads the value to it', () => {
        const editor = createEditor('igCurrencyEditor', { minDecimals: 10, maxDecimals: 6 });
        expect(editor.option('maxDecimals')).toBe(10);

        editor.value(10.123456789012);
        expect(editor.text()).toBe('$10.1234567890');
        expect(editor.value()).toBe(10.123456789);

        editor.value(10.1);
        expect(editor.text()).toBe('$10.1000000000');
    });

    // #207132: the group separator could not be set to an empty string, and the decimal separator to a comma.
    it('shows its value with no group separator and a decimal comma set at runtime', () => {
        const editor = createEditor('igCurrencyEditor');

        editor.option('groupSeparator', '');
        editor.option('decimalSeparator', ',');
        editor.option('value', 1264.89);

        expect(editor.text()).toBe('$1264,89');
    });
});
