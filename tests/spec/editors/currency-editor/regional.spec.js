// igCurrencyEditor: the regional settings, set on the editor (the regional option) or for the whole
// page ($.ig.util.changeGlobalRegional, which each regional file calls when it loads). The editor takes
// its symbol, patterns, separators and decimal places from the currency settings (currencySymbol,
// currencyPositivePattern, currencyMaxDecimals, …): German shows "1.234,50 €", Japanese "¥1,235".
// The language changes the titles of its buttons.
import { afterEach, describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, retype, selectedItems } from '../numeric-editor/numeric-editor.js';

// The German locale strings, and the German, Japanese and Arabic regional settings (Arabic gives the
// currency three decimal places). Each regional file makes itself the page's regional settings when it
// loads; en-US is set back.
const $ = await loadEditors({ modules: ['modules/i18n/infragistics.ui.editors-de'], regional: ['de', 'ja', 'ar'] });
$.ig.util.changeGlobalRegional('en-US');
const arabicSymbol = $.ig.regional.ar.currencySymbol;

describe('igCurrencyEditor regional option', () => {
    it('follows the language and the regional settings set at runtime', async () => {
        const editor = createEditor('igCurrencyEditor', { buttonType: 'spin', value: 1234567.123 });
        expect(editor.displayValue()).toBe('$1,234,567.12');
        expect(editor.spinUpButton().attr('title')).toBe('Increment');

        editor.option('language', 'de');
        expect(editor.spinUpButton().attr('title')).toBe('Erhöhen');

        editor.option('regional', 'de');
        expect(editor.displayValue()).toBe('1.234.567,12 €');
        expect(editor.text()).toBe('1.234.567,12 €');

        editor.call('setFocus');
        expect(editor.text()).toBe('1234567,12');

        editor.option('regional', 'en-US');
        expect(editor.text()).toBe('1234567.12');
        await editor.blur();
        expect(editor.text()).toBe('$1,234,567.12');
        expect(editor.value()).toBe(1234567.12);
    });

    it('shows its value in the German currency format, and reads typed numbers with the decimal comma', async () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'de', value: -1234.5 });
        expect(editor.text()).toBe('-1.234,50 €');
        expect(editor.call('currencySymbol')).toBe('€');

        await editor.focus();
        expect(editor.text()).toBe('-1234,5');
        await retype(editor, '1234,56');
        await editor.blur();

        expect(editor.value()).toBe(1234.56);
        expect(editor.text()).toBe('1.234,56 €');
        expect(editor.hiddenInput().val()).toBe('1234.56');
    });

    it('takes the currency symbol and patterns of its own options over the regional settings', () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'de', currencySymbol: 'EUR', positivePattern: '$ n', value: 1234.5 });

        expect(editor.text()).toBe('EUR 1.234,50');
    });

    // #2401: until it was fixed, a regional value of 0 counted as not set, so the editor took the page's
    // two decimal places over the Japanese settings' none.
    it('shows yen without decimal places with regional "ja" on a page with other regional settings', () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'ja', value: 1234.5 });
        expect(editor.call('currencySymbol')).toBe('¥');

        expect(editor.option('maxDecimals')).toBe(0);
        expect(editor.value()).toBe(1235);
        expect(editor.text()).toBe('¥1,235');
    });

    // #2401: the same for a typed amount, and for regional settings given as an object.
    it.each([
        ['"ja"', 'ja'],
        ['given as an object', { currencySymbol: '¥', currencyMinDecimals: 0, currencyMaxDecimals: 0 }],
    ])('rounds a typed amount to whole yen with the regional settings %s', async (_, regional) => {
        const editor = createEditor('igCurrencyEditor', { regional });

        await enterText(editor, '1234.56');

        expect(editor.option('minDecimals')).toBe(0);
        expect(editor.value()).toBe(1235);
        expect(editor.hiddenInput().val()).toBe('1235');
        expect(editor.text()).toBe('¥1,235');
    });

    // #2399: until it was fixed, the editor read the hidden input ("1234.5") with its own separators to go
    // back to its value, and "." groups digits in German (12345).
    it.each([
        ['text that is not a number is entered', (editor) => enterText(editor, '-')],
        ['the value method is given null', (editor) => editor.value(null)],
    ])('keeps its value when %s, with the German separators', async (_, act) => {
        const editor = createEditor('igCurrencyEditor', { regional: 'de', value: 1234.5 });

        await act(editor);

        expect(editor.value()).toBe(1234.5);
        expect(editor.hiddenInput().val()).toBe('1234.5');
        expect(editor.text()).toBe('1.234,50 €');
    });

    // #2399: the same with a list, where the item of its value stays selected too, and when a number is
    // not in the list (isLimitedToListValues).
    it.each([
        ['a number not in its list', '55'],
        ['text that is not a number', '-'],
    ])('keeps its value and its selected item when %s is entered, with the German separators', async (_, text) => {
        const editor = createEditor('igCurrencyEditor', {
            regional: 'de', listItems: [10, 1234.5, 99999], isLimitedToListValues: true, buttonType: 'dropdown', dropDownAnimationDuration: -1, value: 1234.5,
        });
        expect(selectedItems(editor)).toEqual(['1234,5']);

        await enterText(editor, text);

        expect(editor.value()).toBe(1234.5);
        expect(editor.hiddenInput().val()).toBe('1234.5');
        expect(editor.text()).toBe('1.234,50 €');
        expect(selectedItems(editor)).toEqual(['1234,5']);
    });

    // #2399: the same with "." as the group separator of its own options, for text that is not a number.
    it('keeps its value when the value method is given text that is not a number, with "." as its own group separator', () => {
        const editor = createEditor('igCurrencyEditor', { groupSeparator: '.', decimalSeparator: ',', value: 1.5 });

        editor.value('abc');

        expect(editor.value()).toBe(1.5);
        expect(editor.hiddenInput().val()).toBe('1.5');
        expect(editor.text()).toBe('$1,50');
    });

    it('takes three decimal places from the Arabic regional settings on creation', () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'ar', value: 1234.5671 });

        expect(editor.option('maxDecimals')).toBe(3);
        expect(editor.value()).toBe(1234.567);
        expect(editor.text()).toBe(`1,234.567 ${arabicSymbol}`);
    });

    // Known bug NUMERIC-REGIONAL-RUNTIME-DECIMALS, #2408 (tests/README.md): the editor reads its decimal
    // places from the regional settings only when it is created, so a regional set at runtime keeps the
    // old ones. (Arabic, not Japanese, because the yen's 0 decimal places also hit #2401.)
    it.each([
        ['from Arabic to en-US', 'ar', 'en-US', 1234.567, 2, '$1,234.57', '99.999', 100],
        ['from en-US to Arabic', 'en-US', 'ar', 1234.5, 3, `1,234.500 ${arabicSymbol}`, '1234.567', 1234.567],
    ])('takes the decimal places of regional settings set at runtime, %s (NUMERIC-REGIONAL-RUNTIME-DECIMALS)', async (_, from, to, value, decimals, text, typed, typedValue) => {
        const editor = createEditor('igCurrencyEditor', { regional: from, value });

        editor.option('regional', to);
        expect(editor.option('minDecimals')).toBe(decimals);
        expect(editor.option('maxDecimals')).toBe(decimals);
        expect(editor.text()).toBe(text);

        await enterText(editor, typed);
        expect(editor.value()).toBe(typedValue);
    });
});

describe('igCurrencyEditor and the regional settings of the page', () => {
    afterEach(() => {
        $.ig.util.changeGlobalRegional('en-US');
    });

    it('follows the regional settings of the page, unless it has regional settings of its own', () => {
        const editor = createEditor('igCurrencyEditor', { value: 1234.5 });
        const own = createEditor('igCurrencyEditor', { value: 1234.5, regional: 'en-US' });

        $.ig.util.changeGlobalRegional('de');
        expect(editor.text()).toBe('1.234,50 €');
        expect(own.text()).toBe('$1,234.50');

        $.ig.util.changeGlobalRegional('en-US');
        expect(editor.text()).toBe('$1,234.50');
    });

    it('shows yen without decimal places on a page with the Japanese regional settings', async () => {
        $.ig.util.changeGlobalRegional('ja');
        const editor = createEditor('igCurrencyEditor', { value: 1234.5 });
        expect(editor.option('maxDecimals')).toBe(0);
        expect(editor.value()).toBe(1235);
        expect(editor.text()).toBe('¥1,235');

        await enterText(editor, '-99.6');
        expect(editor.value()).toBe(-100);
        expect(editor.text()).toBe('-¥100');
    });
});
