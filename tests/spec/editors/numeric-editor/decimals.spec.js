// igNumericEditor: the decimal places of its value: minDecimals pads the shown value with zeros,
// maxDecimals rounds the value (or cuts it, without roundDecimals), and both have a range by data mode.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, MESSAGES } from './numeric-editor.js';

const $ = await loadEditors();

/** Creates an igNumericEditor with `options` on an input of its own, for options it must refuse. */
function create(options) {
    return $('<input>').appendTo(fixture()).igNumericEditor(options);
}

describe('igNumericEditor roundDecimals', () => {
    // #626: values with more decimal places than maxDecimals were cut, not rounded.
    it.each([
        // maxDecimals, typed, rounded, cut
        [0, '5.5', 6, 5],
        [0, '5.5784546', 6, 5],
        [0, '0.0001', 0, 0],
        [0, '0.9999999999', 1, 0],
        [1, '5.55', 5.6, 5.5],
        [1, '5.555', 5.6, 5.5],
        [1, '5.899', 5.9, 5.8],
        [1, '5.999', 6, 5.9],
        [2, '1.999', 2, 1.99],
        [2, '1.019', 1.02, 1.01],
        [2, '9.999', 10, 9.99],
        [2, '9.985', 9.99, 9.98],
        [3, '123.4567', 123.457, 123.456],
        [3, '123.4561', 123.456, 123.456],
        [3, '123.4597', 123.46, 123.459],
        [3, '123.4509', 123.451, 123.45],
        [4, '1.999', 1.999, 1.999],
        [4, '99.9999999', 100, 99.9999],
        [4, '34.555555', 34.5556, 34.5555],
        [4, '99.0000000001', 99, 99],
        [5, '0.9090999', 0.9091, 0.90909],
        [5, '23.555555', 23.55556, 23.55555],
        [5, '23.5555555', 23.55556, 23.55555],
        [5, '0.000009', 0.00001, 0],
        [6, '99.0000009', 99.000001, 99],
        [6, '5.5555555', 5.555556, 5.555555],
        [6, '99.0000001', 99, 99],
        [6, '1.000000000001', 1, 1],
        [7, '99.00000001', 99, 99],
        [7, '1.000000000001', 1, 1],
        [7, '5.55555555', 5.5555556, 5.5555555],
        [7, '1.23456789', 1.2345679, 1.2345678],
    ])('with maxDecimals %i, rounds typed %s to %d, or cuts it to %d without roundDecimals', async (maxDecimals, typed, rounded, cut) => {
        const rounding = createEditor('igNumericEditor', { maxDecimals });
        const cutting = createEditor('igNumericEditor', { maxDecimals, roundDecimals: false });

        await enterText(rounding, typed);
        await enterText(cutting, typed);

        expect(rounding.value()).toBe(rounded);
        expect(rounding.displayValue()).toBe(String(rounded));
        expect(cutting.value()).toBe(cut);
        expect(cutting.displayValue()).toBe(String(cut));
    });

    it('rounds its value again when maxDecimals goes down, and pads it when minDecimals goes above maxDecimals', () => {
        const editor = createEditor('igNumericEditor', { value: 12.5555555555, minDecimals: 2, maxDecimals: 5 });
        expect(editor.value()).toBe(12.55556);
        expect(editor.text()).toBe('12.55556');

        editor.option('maxDecimals', 3);
        expect(editor.value()).toBe(12.556);
        expect(editor.text()).toBe('12.556');

        editor.option('minDecimals', 7);
        expect(editor.value()).toBe(12.556);
        expect(editor.text()).toBe('12.5560000');
        expect(editor.option('maxDecimals')).toBe(7);
    });

    it('applies maxDecimals and minDecimals set in edit mode to the value at once and to the text when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', { value: 12.5555555555, minDecimals: 2, maxDecimals: 5 });
        expect(editor.text()).toBe('12.55556');

        editor.call('setFocus');
        editor.option('maxDecimals', 3);
        expect(editor.text()).toBe('12.55556');
        expect(editor.value()).toBe(12.556);
        await editor.blur();
        expect(editor.text()).toBe('12.556');
        expect(editor.value()).toBe(12.556);

        editor.call('setFocus');
        editor.option('minDecimals', 7);
        expect(editor.text()).toBe('12.556');
        await editor.blur();
        expect(editor.text()).toBe('12.5560000');
        expect(editor.value()).toBe(12.556);
        expect(editor.option('maxDecimals')).toBe(7);
    });

    it('rounds an initial value to maxDecimals in the float data mode', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'float', maxDecimals: 2, value: '2.124' });

        expect(editor.value()).toBe(2.12);
    });
});

describe('igNumericEditor minDecimals and maxDecimals', () => {
    it.each([null, undefined])('takes them from the regional settings when they are %s', (decimals) => {
        const editor = createEditor('igNumericEditor', { minDecimals: decimals, maxDecimals: decimals });

        expect(editor.option('minDecimals')).toBe(0);
        expect(editor.option('maxDecimals')).toBe(2);
    });

    const invalid = [NaN, 'abc', -5, '-7', '', 16, '105'];
    const modes = [['double', 15], ['float', 7]];

    it.each(modes.flatMap(([dataMode, max]) => invalid.map((decimals) => [dataMode, max, decimals])))(
        'with dataMode %s, refuses %j for both on creation (0…%i)',
        (dataMode, max, decimals) => {
            for (const option of ['minDecimals', 'maxDecimals']) {
                expect(() => create({ dataMode, [option]: decimals })).toThrow(MESSAGES.decimals(dataMode, option, max));
            }
        },
    );

    it.each(modes.flatMap(([dataMode, max]) => invalid.map((decimals) => [dataMode, max, decimals])))(
        'with dataMode %s, refuses %j for both at runtime and keeps them as they were (0…%i)',
        (dataMode, max, decimals) => {
            const editor = createEditor('igNumericEditor', { dataMode, minDecimals: 2, maxDecimals: 5 });

            expect(() => editor.option('minDecimals', decimals)).toThrow(MESSAGES.decimals(dataMode, 'minDecimals', max));
            expect(() => editor.option('maxDecimals', decimals)).toThrow(MESSAGES.decimals(dataMode, 'maxDecimals', max));
            expect(editor.option('minDecimals')).toBe(2);
            expect(editor.option('maxDecimals')).toBe(5);
        },
    );

    // #793: the editor was created with decimal places out of range.
    it.each([
        ['double', 'maxDecimals', 16, 15],
        ['double', 'minDecimals', -1, 15],
        ['double', 'maxDecimals', -16, 15],
        ['double', 'minDecimals', 150, 15],
        ['float', 'maxDecimals', 14, 7],
        ['float', 'minDecimals', 55, 7],
        ['float', 'maxDecimals', -13, 7],
        ['float', 'minDecimals', 77, 7],
    ])('with dataMode %s, refuses %s %i on creation (0…%i)', (dataMode, option, decimals, max) => {
        expect(() => create({ dataMode, [option]: decimals })).toThrow(MESSAGES.decimals(dataMode, option, max));
    });

    it('raises maxDecimals to a minDecimals set above it', () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', minDecimals: 2, maxDecimals: 5 });

        editor.option('minDecimals', 10);

        expect(editor.option('minDecimals')).toBe(10);
        expect(editor.option('maxDecimals')).toBe(10);
    });

    it('refuses an initial spinDelta with more decimal places than maxDecimals', () => {
        expect(() => create({ dataMode: 'float', maxDecimals: 2, value: '2.124', spinDelta: 2.516 }))
            .toThrow(MESSAGES.spinDeltaDecimals(2));
    });
});
