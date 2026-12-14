// igNumericEditor: what the user types. It takes digits, one decimal separator, the negative sign at
// the start (and after the exponent) and, with scientificFormat, one exponent character; it ignores
// other keys. It takes the typed text as its value when the focus leaves.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor typing', () => {
    it('fires textChanged with the text so far for each typed digit', async () => {
        const editor = createEditor('igNumericEditor', {
            buttonType: 'dropdown,spin,clear',
            width: 200,
            listWidth: 200,
            height: 20,
            listItems: [1, 2, 3],
            dropDownAnimationDuration: 0,
            revertIfNotValid: false,
            isLimitedToListValues: true,
        });
        await editor.focus();
        const events = recordEvents(editor.element, ['ignumericeditortextchanged']);

        await editor.type('1234');

        expect(events.map((event) => event.ui.text)).toEqual(['1', '12', '123', '1234']);
    });

    it('fires keypress with the key code of each typed digit', async () => {
        const editor = createEditor('igNumericEditor', {
            value: '123.6548',
            numericMaxDecimals: 15,
            numericMinDecimals: 3,
            width: 300,
            dataMode: 'double',
            numericGroups: [3, 2, 1],
        }, { tag: 'div' });
        await editor.focus();
        const events = recordEvents(editor.element, ['ignumericeditorkeypress']);

        await editor.type('36');

        expect(events.map((event) => event.ui.key)).toEqual([51, 54]);
        expect(editor.text()).toBe('36');
    });

    it.each([
        ['', { value: 10, numericMaxDecimals: 5, numericMinDecimals: 4 }, '12', 12, '12.0000'],
        [' rounded to maxDecimals', { value: '123.6548', numericMaxDecimals: 7, dataMode: 'float' }, '12.321654987', 12.321655, '12.321655'],
    ])('takes the typed number as its value when the focus leaves%s, and fires valueChanged with it', async (_, options, typed, value, text) => {
        const editor = createEditor('igNumericEditor', options);
        const events = recordEvents(editor.element, ['ignumericeditorvaluechanged']);

        await enterText(editor, typed);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
        expect(events.map((event) => event.ui.newValue)).toEqual([value]);
    });

    it('takes digits beyond maxLength, which it ignores', async () => {
        const editor = createEditor('igNumericEditor', { maxLength: 10 });
        expect(editor.option('maxLength')).toBeNull();

        await enterText(editor, '123456789012');

        expect(editor.value()).toBe(123456789012);
    });

    it('takes the digits that excludeKeys names, which it ignores', async () => {
        const editor = createEditor('igNumericEditor', { excludeKeys: '1, 3' }, { tag: 'div' });

        editor.value(123);
        expect(editor.value()).toBe(123);
        await enterText(editor, '3131');

        expect(editor.value()).toBe(3131);
    });

    it('ignores a second decimal separator', async () => {
        const editor = createEditor('igNumericEditor', { minValue: 10, maxValue: 99, decimalSeparator: '.', selectionOnFocus: 'atEnd', revertIfNotValid: true });
        await enterText(editor, '15.11');
        expect(editor.value()).toBe(15.11);

        await editor.focus();
        editor.setCaret(5);
        await editor.type('.');
        expect(editor.text()).toBe('15.11');
        editor.setCaret(1);
        await editor.type('.');
        expect(editor.text()).toBe('15.11');
        await editor.blur();

        expect(editor.value()).toBe(15.11);
    });

    it('takes no decimal separator in the long data mode', async () => {
        const editor = createEditor('igNumericEditor', { value: '123.6548', numericMaxDecimals: 15, dataMode: 'long' }, { tag: 'div' });
        expect(editor.value()).toBe(123);
        await editor.focus();
        editor.setCaret(3);

        await editor.type('.5');
        expect(editor.text()).toBe('1235');
        await editor.blur();

        expect(editor.value()).toBe(1235);
    });

    it('takes full-width digits, as an IME types them, as digits', async () => {
        const editor = createEditor('igNumericEditor');
        await editor.focus();

        // Not on the US keyboard, so they are inserted as text, without key events.
        await editor.type('２５');
        await editor.blur();

        expect(editor.text()).toBe('25');
        expect(editor.value()).toBe(25);
    });

    // An IME wraps the text it inserts in composition events. Real input cannot produce them (the
    // full-width digits above arrive without), so the test dispatches them around the typed text.
    it('takes full-width digits as digits when an IME composition ends, before the focus leaves', async () => {
        const editor = createEditor('igNumericEditor');
        await editor.focus();
        const field = editor.field()[0];

        field.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: '' }));
        await editor.type('２５');
        field.dispatchEvent(new CompositionEvent('compositionupdate', { bubbles: true, data: '２５' }));
        field.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '２５' }));

        // The editor takes the composed text on a timer.
        await expect.poll(() => editor.text()).toBe('25');
        expect(editor.focused()).toBe(true);
        await editor.blur();

        expect(editor.value()).toBe(25);
    });

    it('fires no keypress for a key it does not take', async () => {
        const editor = createEditor('igNumericEditor');
        await editor.focus();
        const events = recordEvents(editor.element, ['ignumericeditorkeypress']);

        await editor.type('1a.2.');

        expect(editor.text()).toBe('1.2');
        expect(events.map((event) => event.ui.key)).toEqual([49, 46, 50]);
    });
});

describe('igNumericEditor typing the negative sign', () => {
    it('takes it at the start, once', async () => {
        const editor = createEditor('igNumericEditor', { value: 3.33 });
        await editor.focus();

        editor.setCaret(0);
        await editor.type('-');
        expect(editor.text()).toBe('-3.33');

        editor.setCaret(0);
        await editor.type('-');
        expect(editor.text()).toBe('-3.33');

        editor.setCaret(1);
        await editor.type('-');
        expect(editor.text()).toBe('-3.33');
    });

    it('takes nothing in front of it', async () => {
        const editor = createEditor('igNumericEditor', { value: 3.33 });
        await editor.focus();
        await retype(editor, '-3');

        editor.setCaret(0);
        await editor.type('.');
        expect(editor.text()).toBe('-3');

        editor.setCaret(0);
        await editor.type('a7');
        expect(editor.text()).toBe('-3');
    });

    it('does not take it in an unsigned data mode', async () => {
        const editor = createEditor('igNumericEditor', { value: 5, dataMode: 'ushort' });
        await editor.focus();

        editor.setCaret(0);
        await editor.type('-');
        expect(editor.text()).toBe('5');

        await editor.type('7');
        expect(editor.text()).toBe('75');

        editor.setCaret(1);
        await editor.type('-');
        expect(editor.text()).toBe('75');
    });

    it('takes it at the start and after the exponent in scientific format, once each', async () => {
        const editor = createEditor('igNumericEditor', { value: 0, scientificFormat: 'E' });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        // Over the whole text.
        await editor.type('-');
        expect(editor.text()).toBe('-');
        await editor.type('1');
        expect(editor.text()).toBe('-1');
        await editor.type('E');
        expect(editor.text()).toBe('-1E');
        await editor.type('-');
        expect(editor.text()).toBe('-1E-');
        await editor.type('-');
        expect(editor.text()).toBe('-1E-');

        editor.setCaret(3);
        await editor.type('-');
        expect(editor.text()).toBe('-1E-');

        editor.setCaret(4);
        await editor.type('7');
        expect(editor.text()).toBe('-1E-7');
        await editor.type('-');
        expect(editor.text()).toBe('-1E-7');

        await retype(editor, '-1E1');
        editor.setCaret(3);
        await editor.type('-');
        expect(editor.text()).toBe('-1E-1');
    });

    it('takes the negativeSign the options set, at the start and after the exponent', async () => {
        const editor = createEditor('igNumericEditor', { value: 55, negativeSign: '^' });
        await editor.focus();

        editor.setCaret(0);
        await editor.type('^');
        expect(editor.text()).toBe('^55');

        editor.setCaret(0);
        await editor.type('^');
        expect(editor.text()).toBe('^55');

        editor.option('scientificFormat', 'e');
        editor.setCaret(3);
        await editor.type('e');
        expect(editor.text()).toBe('^55e');

        await editor.type('^');
        expect(editor.text()).toBe('^55e^');
    });
});

describe('igNumericEditor typing the exponent', () => {
    it('takes one E, but not over the whole text', async () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', value: 1e-7, scientificFormat: 'E+' });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        await editor.type('E');
        expect(editor.text()).toBe('1E-7');

        editor.setCaret(0);
        await editor.type('E');
        expect(editor.text()).toBe('1E-7');

        await retype(editor, '1');
        await editor.type('E');
        expect(editor.text()).toBe('1E');
        await editor.type('E');
        expect(editor.text()).toBe('1E');
    });

    it('takes one e with scientificFormat "e", but not E', async () => {
        const editor = createEditor('igNumericEditor', { dataMode: 'double', value: 1e-27, scientificFormat: 'e' });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        await editor.type('e');
        expect(editor.text()).toBe('1e-27');

        editor.setCaret(4);
        await editor.type('e');
        expect(editor.text()).toBe('1e-27');

        await retype(editor, '255');
        editor.setCaret(2);
        await editor.type('E');
        expect(editor.text()).toBe('255');
        await editor.type('e');
        expect(editor.text()).toBe('25e5');
        await editor.type('e');
        expect(editor.text()).toBe('25e5');
    });

    // #745: the exponent character of a scientificFormat set at runtime could not be typed.
    it('takes the exponent character of the scientificFormat set at runtime, and only that one', async () => {
        const editor = createEditor('igNumericEditor');
        expect(editor.option('includeKeys')).toBe('0123456789.-');

        editor.option('scientificFormat', 'e');
        expect(editor.option('includeKeys')).toBe('0123456789.-e');
        await editor.focus();
        await retype(editor, '2e3');
        expect(editor.text()).toBe('2e3');

        editor.option('scientificFormat', 'E');
        expect(editor.option('includeKeys')).toBe('0123456789.-E');
        await retype(editor, '2e3');
        expect(editor.text()).toBe('23');
        await retype(editor, '2E3');
        expect(editor.text()).toBe('2E3');
        await editor.blur();

        expect(editor.value()).toBe(2000);
    });
});
