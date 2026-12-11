// $.ig.formatter with numbers: the default number format, the named formats (currency, percent,
// int, double) and custom ones ("0.00"), with the separators, symbols and patterns of the global
// regional settings.
import { describe, expect, it } from 'vitest';
import { loadFormatter, useRegional } from './formatter.js';

const $ = await loadFormatter();

describe('$.ig.formatter numbers (en-US)', () => {
    useRegional('en-US');

    it.each([
        [55, undefined, '55'],
        [55, 'number', '55'],
        [5555555, undefined, '5,555,555'],
        [-5555555, undefined, '-5,555,555'],
        [5555555.55, undefined, '5,555,555.55'],
        [5555555.55678, undefined, '5,555,555.56'],
    ])('formats %s with format %s as %s', (value, format, text) => {
        expect($.ig.formatter(value, 'number', format)).toBe(text);
    });

    it.each([
        [55, '$55.00'],
        [-55, '-$55.00'],
        [5555555.55678, '$5,555,555.56'],
    ])('formats %s as the currency %s', (value, text) => {
        expect($.ig.formatter(value, 'number', 'currency')).toBe(text);
    });

    it.each([
        [0.55, '55.00%'],
        [-0.55, '-55.00%'],
        [0.55789, '55.79%'],
    ])('formats %s as the percentage %s', (value, text) => {
        expect($.ig.formatter(value, 'number', 'percent')).toBe(text);
    });

    it('formats an integer with no decimals, and rounds a fraction to one', () => {
        expect($.ig.formatter(55, 'number', 'int')).toBe('55');
        expect($.ig.formatter(55.5, 'number', 'int')).toBe('56');
    });

    it('formats a double with every decimal it has, and none when it has none', () => {
        expect($.ig.formatter(55, 'number', 'double')).toBe('55');
        expect($.ig.formatter(55.123456789, 'number', 'double')).toBe('55.123456789');
    });

    it('formats with as many decimals as a custom format has zeros', () => {
        expect($.ig.formatter(55, 'number', '0.00')).toBe('55.00');
    });
});

describe('$.ig.formatter numbers (bg)', () => {
    useRegional('bg');

    it('formats a currency with the Bulgarian decimal separator, symbol and pattern', () => {
        expect($.ig.formatter(55, 'number', 'currency')).toBe('55,00 лв');
    });

    it('formats a custom format with the Bulgarian decimal separator', () => {
        expect($.ig.formatter(55, 'number', '0.00')).toBe('55,00');
    });

    it('formats a percentage with the Bulgarian decimal separator and pattern', () => {
        expect($.ig.formatter(0.55, 'number', 'percent')).toBe('55,00 %');
    });

    it('groups the thousands with the Bulgarian group separator', () => {
        expect($.ig.formatter(5555555.55, 'number')).toBe('5 555 555,55');
    });
});
