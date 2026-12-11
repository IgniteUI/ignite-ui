// igCurrencyEditor: its value. While it has focus the field shows the plain number (the edit text: the
// decimal separator, but no symbol and no groups), and the editor takes the typed number as its value
// when the focus leaves. Text with the currency symbol, given to the value or insert method, is read
// as the number. The hidden input next to the field holds the plain number, which a form submits.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, MESSAGES, retype } from '../numeric-editor/numeric-editor.js';

const $ = await loadEditors();

describe('igCurrencyEditor value', () => {
    it('shows the plain number while it has focus, and the typed number with the symbol when the focus leaves', async () => {
        const editor = createEditor('igCurrencyEditor', { value: 1234.5 });

        await editor.focus();
        expect(editor.text()).toBe('1234.5');

        await retype(editor, '-98765.4');
        await editor.blur();
        expect(editor.value()).toBe(-98765.4);
        expect(editor.text()).toBe('-$98,765.40');
    });

    it('does not take the currency symbol typed into the field', async () => {
        const editor = createEditor('igCurrencyEditor');
        await editor.focus();

        await editor.type('$12');

        expect(editor.text()).toBe('12');
    });

    it.each([
        ['$50.34', {}, 50.34],
        ['-$1,264.89', {}, -1264.89],
        ['@1,264.89', { currencySymbol: '@' }, 1264.89],
        ['1,264.89 EUR', { currencySymbol: 'EUR', positivePattern: 'n $' }, 1264.89],
    ])('takes the text %j as a number with %j', (text, options, value) => {
        const editor = createEditor('igCurrencyEditor', options);

        editor.value(text);

        expect(editor.value()).toBe(value);
    });

    it('has an empty value and shows no symbol without a value, and takes null only with allowNullValue', () => {
        const editor = createEditor('igCurrencyEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');

        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');

        editor.value(5);
        expect(editor.text()).toBe('$5.00');
        editor.value(null);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});

describe('igCurrencyEditor insert', () => {
    // #287: insert did not replace a value the editor had outside edit mode.
    it('takes the text as its value outside edit mode, also over a value it has', () => {
        const editor = createEditor('igCurrencyEditor');

        editor.call('insert', '55');
        expect(editor.value()).toBe(55);
        expect(editor.text()).toBe('$55.00');

        editor.call('insert', '1.05');
        expect(editor.value()).toBe(1.05);
        expect(editor.text()).toBe('$1.05');
    });

    it('reads text with the symbol and groups outside edit mode', () => {
        const editor = createEditor('igCurrencyEditor', { value: 10 });

        editor.call('insert', '$1,234.5');

        expect(editor.value()).toBe(1234.5);
        expect(editor.text()).toBe('$1,234.50');
    });

    it('inserts the text at the caret in edit mode', async () => {
        const editor = createEditor('igCurrencyEditor', { value: 55 });
        await editor.focus();
        editor.setCaret(1);

        editor.call('insert', '7');
        expect(editor.text()).toBe('575');

        await editor.blur();
        expect(editor.value()).toBe(575);
        expect(editor.text()).toBe('$575.00');
    });

    // A paste goes the same way: the editor reads the field with the pasted text in it. Real paste is not
    // used here: spec files run side by side and share the clipboard, and another file's paste tests
    // (numeric-editor/paste.spec.js) then paste what this one copied.
    it('reads text with the symbol and groups over the selected text in edit mode', async () => {
        const editor = createEditor('igCurrencyEditor', { value: 1 });
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        editor.call('insert', '$1,234.56');
        expect(editor.text()).toBe('1234.56');

        await editor.blur();
        expect(editor.value()).toBe(1234.56);
        expect(editor.text()).toBe('$1,234.56');
    });
});

describe('igCurrencyEditor in a form', () => {
    it('submits the plain number under its inputName, without the symbol and groups', async () => {
        const form = $('<form></form>').appendTo(fixture());
        const editor = createEditor('igCurrencyEditor', { value: -1234.5, inputName: 'amount' }, { parent: form });
        expect(editor.text()).toBe('-$1,234.50');
        expect([...new FormData(form[0])]).toEqual([['amount', '-1234.5']]);

        await enterText(editor, '98765.4');

        expect(editor.text()).toBe('$98,765.40');
        expect([...new FormData(form[0])]).toEqual([['amount', '98765.4']]);
    });
});

describe('igCurrencyEditor minValue and maxValue', () => {
    it('keeps a number given to the value method within them', () => {
        const editor = createEditor('igCurrencyEditor', { minValue: 10, maxValue: 100 });

        editor.value(5000);
        expect(editor.value()).toBe(100);
        expect(editor.text()).toBe('$100.00');

        editor.value('5');
        expect(editor.value()).toBe(10);
    });

    // #2400: until it was fixed, the value method compared the text it was given, not its number, with
    // minValue and maxValue. Text that is not a plain number (with the symbol, group separators or a
    // decimal comma) never compared, so its number went past them.
    it.each([
        ['above maxValue', { maxValue: 100 }, '$5,000.00', 100],
        ['below minValue', { minValue: 10 }, '$5.00', 10],
    ])('keeps text with the symbol %s given to the value method within the limit', (_, options, text, limit) => {
        const editor = createEditor('igCurrencyEditor', options);

        editor.value(text);

        expect(editor.value()).toBe(limit);
        expect(editor.hiddenInput().val()).toBe(String(limit));
    });

    // #2400: until it was fixed, the same for the initial value.
    it('keeps an initial value given as text with the symbol within maxValue', () => {
        const editor = createEditor('igCurrencyEditor', { maxValue: 100, value: '$5,000.00' });

        expect(editor.value()).toBe(100);
        expect(editor.hiddenInput().val()).toBe('100');
    });

    // #2400: the same for the value option, with the warning a number above maxValue gives.
    it('keeps text with the symbol set as the value option within maxValue, and says so', () => {
        const editor = createEditor('igCurrencyEditor', { maxValue: 100 });

        editor.option('value', '$5,000.00');

        expect(editor.value()).toBe(100);
        expect(editor.text()).toBe('$100.00');
        expect(editor.message()).toBe(MESSAGES.maxExceededSet(100));
    });

    // #2400: text with "." between groups and a decimal comma, its own separators, also "1.234", which as
    // a JavaScript number would be 1.234 but which the editor reads as 1234.
    it.each([
        ['5.000,5', { maxValue: 100 }, 100],
        ['1.234', { maxValue: 100 }, 100],
        ['0,5', { minValue: 10 }, 10],
    ])('keeps the text %j given to the value method within %j, with "." between groups and a decimal comma', (text, limits, limit) => {
        const editor = createEditor('igCurrencyEditor', { groupSeparator: '.', decimalSeparator: ',', ...limits });

        editor.value(text);

        expect(editor.value()).toBe(limit);
        expect(editor.hiddenInput().val()).toBe(String(limit));
    });

    // #2400: the same for the initial value.
    it.each([
        ['$5.00', { minValue: 10 }, 10],
        ['1.234', { groupSeparator: '.', decimalSeparator: ',', maxValue: 100 }, 100],
    ])('keeps the initial value %j within the limit, with %j', (value, options, limit) => {
        const editor = createEditor('igCurrencyEditor', { ...options, value });

        expect(editor.value()).toBe(limit);
        expect(editor.hiddenInput().val()).toBe(String(limit));
    });
});
