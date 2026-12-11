// igCurrencyEditor: the regional settings, set on the editor (the regional option) or for the whole
// page ($.ig.util.changeGlobalRegional, which each regional file calls when it loads). The editor takes
// its symbol, patterns, separators and decimal places from the currency settings (currencySymbol,
// currencyPositivePattern, currencyMaxDecimals, …): German shows "1.234,50 €", Japanese "¥1,235".
// The language changes the titles of its buttons.
import { afterEach, describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText, retype } from '../numeric-editor/numeric-editor.js';

// The German locale strings, and the German and Japanese regional settings. Each regional file makes
// itself the page's regional settings when it loads; en-US is set back.
const $ = await loadEditors({ modules: ['modules/i18n/infragistics.ui.editors-de'], regional: ['de', 'ja'] });
$.ig.util.changeGlobalRegional('en-US');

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

    // Known bug CURRENCY-REGIONAL-ZERO-DECIMALS, #2401 (tests/README.md): a regional value of 0 counts as
    // not set, so the editor takes the page's two decimal places over the Japanese settings' none.
    it('shows yen without decimal places with regional "ja" on a page with other regional settings (CURRENCY-REGIONAL-ZERO-DECIMALS)', () => {
        const editor = createEditor('igCurrencyEditor', { regional: 'ja', value: 1234.5 });
        expect(editor.call('currencySymbol')).toBe('¥');

        expect(editor.option('maxDecimals')).toBe(0);
        expect(editor.value()).toBe(1235);
        expect(editor.text()).toBe('¥1,235');
    });

    // Known bug NUMERIC-REVERT-GROUP-SEPARATOR, #2399 (tests/README.md): to go back to its value, the
    // editor reads the hidden input ("1234.5") with its own separators, where "." groups digits.
    it.each([
        ['text that is not a number is entered', (editor) => enterText(editor, '-')],
        ['the value method is given null', (editor) => editor.value(null)],
    ])('keeps its value when %s, with the German separators (NUMERIC-REVERT-GROUP-SEPARATOR)', async (_, act) => {
        const editor = createEditor('igCurrencyEditor', { regional: 'de', value: 1234.5 });

        await act(editor);

        expect(editor.value()).toBe(1234.5);
        expect(editor.hiddenInput().val()).toBe('1234.5');
        expect(editor.text()).toBe('1.234,50 €');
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
