// igNumericEditor: scientificFormat, which shows the value in E-notation ("e", "E", or "e+", "E+"
// with the plus sign of a positive exponent), and the conversions between E-notation and fixed-point
// notation that the value goes through without it.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES, retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor scientificFormat', () => {
    it('keeps a whole number as its value and shows it in E-notation', () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'e', value: 4 }, { tag: 'div' });

        expect(editor.value()).toBe(4);
        expect(editor.text()).toBe('4e+0');
    });

    it('shows its value in the scientificFormat set at runtime', async () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'e', buttonType: 'spin' }, { tag: 'div' });

        editor.option('value', '94');
        expect(editor.text()).toBe('9.4e1');

        editor.option('scientificFormat', 'E');
        editor.option('value', '6441');
        expect(editor.text()).toBe('6.441E3');

        editor.option('scientificFormat', 'E+');
        editor.option('value', '22');
        expect(editor.text()).toBe('2.2E+1');
        expect(editor.option('value')).toBe(22);

        await editor.focus();
        expect(editor.text()).toBe('2.2E1');
        await editor.blur();
        expect(editor.text()).toBe('2.2E+1');
    });

    it('refuses an unknown scientificFormat and keeps showing its value', () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E+', value: 22 });

        expect(() => editor.option('scientificFormat', 's')).toThrow(MESSAGES.scientificFormat);

        expect(editor.text()).toBe('2.2E+1');
    });

    // #2387: until it was fixed, the scientificFormat it refused stayed set; the display text then used
    // it, and the editor threw whenever it got the focus.
    it('keeps its scientificFormat when it refuses an unknown one, and can still be edited', async () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E+', value: 22 });
        expect(() => editor.option('scientificFormat', 's')).toThrow(MESSAGES.scientificFormat);

        expect(editor.option('scientificFormat')).toBe('E+');
        editor.value(33);
        expect(editor.text()).toBe('3.3E+1');
        await editor.focus();
        expect(editor.text()).toBe('3.3E1');
    });

    // #2387: the keys it takes stay those of its own format: its exponent character, and not the refused one.
    it('takes the exponent character of its own scientificFormat after it refuses an unknown one', async () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'e', value: 22 });
        expect(() => editor.option('scientificFormat', 's')).toThrow(MESSAGES.scientificFormat);
        await editor.focus();

        await retype(editor, '5s');
        expect(editor.text()).toBe('5');
        await editor.type('e2');
        expect(editor.text()).toBe('5e2');
        await editor.blur();

        expect(editor.value()).toBe(500);
        expect(editor.text()).toBe('5e2');
    });

    it.each(['e', 'e+', 'E', 'E+'])('with %s, spins up from 0 to 1', async (scientificFormat) => {
        const editor = createEditor('igNumericEditor', { scientificFormat, buttonType: 'spin', value: 0 });
        const e = scientificFormat[0];
        expect(editor.text()).toBe(`0${e}+0`);
        await editor.focus();
        expect(editor.text()).toBe(`0${e}0`);

        await press('{ArrowUp}');
        expect(editor.text()).toBe(`1${e}0`);
        await editor.blur();

        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe(`1${e}+0`);
    });

    it.each(['e', 'E+'])('with %s, spins up from 0 to 1 without the focus', (scientificFormat) => {
        const editor = createEditor('igNumericEditor', { scientificFormat, buttonType: 'spin', value: 0 }, { tag: 'div' });

        editor.call('spinUp');

        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe(`1${scientificFormat[0]}+0`);
    });

    it('spins by a spinDelta set in E-notation', async () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E', buttonType: 'spin' }, { tag: 'div' });
        editor.option('spinDelta', 1E1);
        await editor.focus();

        await press('{ArrowUp}');
        expect(editor.text()).toBe('1E1');
        await editor.blur();

        expect(editor.value()).toBe(10);
    });
});

describe('igNumericEditor E-notation and fixed-point notation', () => {
    it.each([
        // #761: a number with too many digits got a wrong value.
        ['a tiny double becomes 0', { dataMode: 'double', value: 1e-21 }, 0, '0', '0'],
        ['text in E-notation with another decimal separator', { dataMode: 'double', value: '1,11e+15', decimalSeparator: ',', groupSeparator: '' }, 1.11e+15, '1110000000000000', '1110000000000000'],
        ['text in E-notation', { dataMode: 'double', value: '1e-2' }, 0.01, '0.01', '0.01'],
        ['a small double within maxDecimals', { dataMode: 'double', value: 1e-7, maxDecimals: 7 }, 1e-7, '0.0000001', '0.0000001'],
        ['a huge double stays in E-notation', { dataMode: 'double', value: 1e21 }, 1e+21, '1e+21', '1e21'],
        ['a tiny number in the int data mode becomes 0', { dataMode: 'int', value: 1e-21 }, 0, '0', '0'],
        ['decimal places rounded to maxDecimals', { scientificFormat: 'e', value: 1.332e-7, maxDecimals: 2 }, 1.33e-7, '1.33e-7', '1.33e-7'],
        ['decimal places rounded, with another decimal separator', { scientificFormat: 'e+', decimalSeparator: ',', groupSeparator: ' ', value: 1.338e-7 }, 1.34e-7, '1,34e-7', '1,34e-7'],
        ['an int with e+', { scientificFormat: 'e+', value: 1, dataMode: 'int' }, 1, '1e+0', '1e0'],
        ['a positive exponent, which ignores maxDecimals, in the int data mode', { scientificFormat: 'E', value: 1234, dataMode: 'int', maxDecimals: 2 }, 1234, '1.234E3', '1.234E3'],
        ['a positive exponent, which ignores maxDecimals, in the double data mode', { scientificFormat: 'e', value: 1234, dataMode: 'double', maxDecimals: 2 }, 1234, '1.234e3', '1.234e3'],
        ['E+ with another decimal separator', { scientificFormat: 'E+', value: 123, dataMode: 'int', decimalSeparator: ',', groupSeparator: ' ' }, 123, '1,23E+2', '1,23E2'],
        ['E+ with a negative exponent', { dataMode: 'double', value: 1e-7, maxDecimals: 15, scientificFormat: 'E+' }, 1e-7, '1E-7', '1E-7'],
        ['a huge number in the int data mode becomes its maximum', { value: 1e+45, dataMode: 'int' }, 2147483647, '2,147,483,647', '2147483647'],
        ['a huge double keeps its decimal places', { value: 1.56547e+55, dataMode: 'double', scientificFormat: 'E+' }, 1.56547e+55, '1.56547E+55', '1.56547E55'],
        ['a tiny double rounds its decimal places', { value: 1.56547e-55, dataMode: 'double', scientificFormat: 'E+' }, 1.57e-55, '1.57E-55', '1.57E-55'],
        ['a tiny float cuts its decimal places without roundDecimals', { value: '1.5699e-51', dataMode: 'float', roundDecimals: false, scientificFormat: 'e' }, 1.56e-51, '1.56e-51', '1.56e-51'],
        ['text with more digits before the decimal separator', { value: '156.547e-53', dataMode: 'float', roundDecimals: false, scientificFormat: 'e' }, 1.56e-51, '1.56e-51', '1.56e-51'],
    ])('%s', async (_, options, value, displayText, editText) => {
        const editor = createEditor('igNumericEditor', options);
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);

        await editor.focus();
        expect(editor.text()).toBe(editText);

        await editor.blur();
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);
    });
});
