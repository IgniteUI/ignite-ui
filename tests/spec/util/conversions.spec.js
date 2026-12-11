// The conversions of infragistics.util: numbers to strings with .NET-style custom formats
// ($.ig.util.numberToString1), CSS colors to their channels ($.ig.util.stringToColor), and copying
// between arrays ($.ig.util.arrayCopy1).
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('$.ig.util.numberToString1', () => {
    it.each([
        [Math.PI, '0', '3', 'drops the decimals'],
        [Math.PI, '0.0', '3.1', 'keeps one decimal, rounded down'],
        [Math.PI, '00', '03', 'pads the integer part with a leading zero'],
        [Math.PI, '00.00', '03.14', 'pads the integer part and keeps two decimals'],
        [Math.PI, '0.000', '3.142', 'keeps three decimals, rounded up'],
        [0.1, '00.00', '00.10', 'pads both parts with zeros'],
        [0.1, '00.0#', '00.1', 'keeps an optional decimal only when it is not zero'],
        [0.19, '00.0#', '00.19', 'keeps an optional decimal that is not zero'],
        [0.1, '#', '', 'writes nothing for an integer part of zero'],
        [1.1, '#', '1', 'drops the decimals with an optional digit'],
        [1.1, '0', '1', 'drops the decimals with a required digit'],
        [300, '0.#', '300', 'drops the decimal point when there are no decimals'],
    ])('formats %d with %s as %s: %s', (number, format, text) => {
        expect($.ig.util.numberToString1(number, format)).toBe(text);
    });
});

describe('$.ig.util.stringToColor', () => {
    it.each([
        ['nothing', null, { a: 0, r: 0, g: 0, b: 0 }],
        ['transparent', 'transparent', { a: 0, r: 0, g: 0, b: 0 }],
        ['a color name', 'papayawhip', { a: 255, r: 255, g: 239, b: 213 }],
        ['rgba()', 'rgba(13, 14, 15, 0.2)', { a: 51, r: 13, g: 14, b: 15 }],
        ['rgb()', 'rgb(13, 14, 15)', { a: 255, r: 13, g: 14, b: 15 }],
        ['six hex digits', '#beefed', { a: 255, r: 190, g: 239, b: 237 }],
        ['three hex digits', '#def', { a: 255, r: 221, g: 238, b: 255 }],
    ])('reads the channels of %s', (what, color, channels) => {
        expect($.ig.util.stringToColor(color)).toEqual(channels);
    });
});

describe('$.ig.util.arrayCopy1', () => {
    it('moves items towards the start of the same array', () => {
        const items = [0, 2, 3, 4, 5];

        $.ig.util.arrayCopy1(items, 1, items, 0, 4);

        expect(items).toEqual([2, 3, 4, 5, 5]);
    });

    it('moves items towards the end of the same array without overwriting the ones it has yet to move', () => {
        const items = [2, 3, 4, 5, 0];

        $.ig.util.arrayCopy1(items, 0, items, 1, 4);

        expect(items).toEqual([2, 2, 3, 4, 5]);
    });

    it('copies items to the start of another array', () => {
        const target = [6, 7, 8, 9, 10];

        $.ig.util.arrayCopy1([1, 2, 3, 4, 5], 1, target, 0, 4);

        expect(target).toEqual([2, 3, 4, 5, 10]);
    });

    it('copies items to the end of another array', () => {
        const target = [6, 7, 8, 9, 10];

        $.ig.util.arrayCopy1([1, 2, 3, 4, 5], 0, target, 1, 4);

        expect(target).toEqual([6, 1, 2, 3, 4]);
    });
});
