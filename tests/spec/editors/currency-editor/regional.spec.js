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

    // #2408: until it was fixed, the editor read its decimal places from the regional settings only when
    // it was created, so a regional set at runtime kept the old ones. (Arabic, so that the test does not
    // also depend on the yen's 0 decimal places, #2401; Japanese is the next test.)
    it.each([
        ['from Arabic to en-US', 'ar', 'en-US', 1234.567, 2, '$1,234.57', '99.999', 100],
        ['from en-US to Arabic', 'en-US', 'ar', 1234.5, 3, `1,234.500 ${arabicSymbol}`, '1234.567', 1234.567],
    ])('takes the decimal places of regional settings set at runtime, %s', async (_, from, to, value, decimals, text, typed, typedValue) => {
        const editor = createEditor('igCurrencyEditor', { regional: from, value });

        editor.option('regional', to);
        expect(editor.option('minDecimals')).toBe(decimals);
        expect(editor.option('maxDecimals')).toBe(decimals);
        expect(editor.text()).toBe(text);

        await enterText(editor, typed);
        expect(editor.value()).toBe(typedValue);
    });

    // #2408: to Japanese, which has no decimal places (and needs #2401 as well), while the editor has
    // focus, and back to en-US.
    it('takes the decimal places of the Japanese regional settings set at runtime, also in edit mode, and those of en-US again', async () => {
        const editor = createEditor('igCurrencyEditor', { value: 1234.56 });
        await editor.focus();

        editor.option('regional', 'ja');
        expect(editor.option('maxDecimals')).toBe(0);
        expect(editor.value()).toBe(1235);
        expect(editor.text()).toBe('1235');
        await editor.blur();
        expect(editor.text()).toBe('¥1,235');

        editor.option('regional', 'en-US');
        expect(editor.option('minDecimals')).toBe(2);
        expect(editor.option('maxDecimals')).toBe(2);
        expect(editor.value()).toBe(1235);
        expect(editor.text()).toBe('$1,235.00');
    });

    // #2408: decimal places it is given keep their value; the others follow the regional settings.
    it.each([
        ['maxDecimals', { maxDecimals: 4 }, 3, `1,234.500 ${arabicSymbol}`],
        ['minDecimals and maxDecimals', { minDecimals: 1, maxDecimals: 4 }, 1, `1,234.5 ${arabicSymbol}`],
    ])('keeps the %s it is created with when regional changes at runtime', (_, options, minDecimals, text) => {
        const editor = createEditor('igCurrencyEditor', { ...options, value: 1234.5 });

        editor.option('regional', 'ar');

        expect(editor.option('minDecimals')).toBe(minDecimals);
        expect(editor.option('maxDecimals')).toBe(4);
        expect(editor.value()).toBe(1234.5);
        expect(editor.text()).toBe(text);
    });

    // #2408: the same for decimal places set at runtime; null takes the regional settings' again.
    it('keeps maxDecimals set at runtime when regional changes, and takes the regional settings\' again after it is set to null', () => {
        const editor = createEditor('igCurrencyEditor');
        editor.option('maxDecimals', 4);
        editor.value(1234.5678);

        editor.option('regional', 'ar');
        expect(editor.option('minDecimals')).toBe(3);
        expect(editor.option('maxDecimals')).toBe(4);
        expect(editor.value()).toBe(1234.5678);

        editor.option('maxDecimals', null);
        editor.option('regional', 'en-US');
        expect(editor.option('maxDecimals')).toBe(2);
        expect(editor.value()).toBe(1234.57);
        expect(editor.text()).toBe('$1,234.57');
    });

    // #2408: an editor without a value stays empty; minValue does not give it one.
    it('stays empty when regional changes at runtime, also with minValue above 0', () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'ar', allowNullValue: true, minValue: 10 });
        expect(editor.value()).toBeNull();

        editor.option('regional', 'en-US');

        expect(editor.option('maxDecimals')).toBe(2);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
        expect(editor.message()).toBeNull();
    });

    // #2408: the value is rounded again only when the decimal places change, so regional settings with the
    // same ones leave a value outside its list (which the value method takes) as it is.
    it('keeps a value outside its list when regional settings with the same decimal places are set at runtime', () => {
        const editor = createEditor('igCurrencyEditor', { listItems: [1, 2, 3], isLimitedToListValues: true, revertIfNotValid: false, value: 1 });
        editor.value(5);

        editor.option('regional', 'de');

        expect(editor.value()).toBe(5);
        expect(editor.text()).toBe('5,00 €');
    });
});

// #2408: igNumericEditor and igPercentEditor take their decimal places from the regional settings in the
// same way, from the numeric… and percent… settings (which the regional files set alike: 0 to 2 and 2).
describe('igNumericEditor and igPercentEditor decimal places from the regional option', () => {
    it.each([
        ['igNumericEditor', { numericMinDecimals: 4, numericMaxDecimals: 4 }, 1.5, '1.5000'],
        ['igPercentEditor', { percentMinDecimals: 4, percentMaxDecimals: 4 }, 0.015, '1.5000%'],
    ])('%s takes the decimal places of regional settings set at runtime', (widget, regional, value, text) => {
        const editor = createEditor(widget, { value });

        editor.option('regional', regional);

        expect(editor.option('minDecimals')).toBe(4);
        expect(editor.option('maxDecimals')).toBe(4);
        expect(editor.text()).toBe(text);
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

    // #2408: an editor without regional settings of its own takes the decimal places of the page's when
    // they change.
    it('takes the decimal places of the regional settings the page sets at runtime', () => {
        const editor = createEditor('igCurrencyEditor', { value: 1234.5 });

        $.ig.util.changeGlobalRegional('ar');
        expect(editor.option('maxDecimals')).toBe(3);
        expect(editor.text()).toBe(`1,234.500 ${arabicSymbol}`);

        $.ig.util.changeGlobalRegional('en-US');
        expect(editor.option('maxDecimals')).toBe(2);
        expect(editor.text()).toBe('$1,234.50');
    });
});
