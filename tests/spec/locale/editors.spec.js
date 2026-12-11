// The editors in other languages: the language and locale options of an editor, and the global
// language, with the resources of seven languages loaded side by side. Every text is read from the
// loaded resources and checked where the user sees it: in the titles of the editor's buttons and the
// label of its input for screen readers.
import { afterEach, describe, expect, it } from 'vitest';
import { mount } from '#harness';
import { editorParts, editorTexts } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { resetGlobalLanguage, thrownMessage } from './languages.js';

const $ = await loadLanguages({ modules: ['igDatePicker'] });

afterEach(resetGlobalLanguage);

/**
 * The editors of the old locale page with the buttons it gave them, and the key of the label of their
 * input. All editors are in one module, so `igDatePicker` brings them all.
 */
const EDITORS = [
    { widget: 'igDatePicker', tag: 'input', options: { buttonType: 'spin,clear' }, buttons: ['calendarButton', 'spinUpButton', 'spinDownButton', 'clearButton'], label: 'ariaDatePickerFieldLabel' },
    { widget: 'igNumericEditor', tag: 'input', options: { dataMode: 'double', buttonType: 'spin,clear', maxValue: 80000 }, buttons: ['spinUpButton', 'spinDownButton', 'clearButton'], label: 'ariaNumericEditorFieldLabel' },
    { widget: 'igCurrencyEditor', tag: 'input', options: { buttonType: 'spin,clear' }, buttons: ['spinUpButton', 'spinDownButton', 'clearButton'], label: 'ariaCurrencyEditorFieldLabel' },
    { widget: 'igTextEditor', tag: 'div', options: { listItems: ['item1', 'item2'], buttonType: 'dropdown,spin,clear' }, buttons: ['dropDownButton', 'spinUpButton', 'spinDownButton', 'clearButton'], label: 'ariaTextEditorFieldLabel' },
    { widget: 'igDateEditor', tag: 'span', options: { value: new Date(2010, 9, 10), buttonType: 'clear' }, buttons: ['clearButton'], label: 'ariaDateEditorFieldLabel' },
    { widget: 'igMaskEditor', tag: 'span', options: { value: 'AAAAAAAA', buttonType: 'clear' }, buttons: ['clearButton'], label: 'ariaMaskEditorFieldLabel' },
];

/** The key of the text of each editor button in `$.ig.locale.<language>.Editor`. */
const BUTTON_TEXTS = {
    calendarButton: 'datePickerButtonTitle',
    spinUpButton: 'spinUpperTitle',
    spinDownButton: 'spinLowerTitle',
    clearButton: 'clearTitle',
    dropDownButton: 'buttonTitle',
};

/** What `editorTexts` should read for an editor of EDITORS in `language`. */
function expectedTexts({ buttons, label }, language) {
    const t = texts(language, 'Editor');
    return {
        ...Object.fromEntries(buttons.map((name) => [name, t(BUTTON_TEXTS[name])])),
        label: t(label),
    };
}

const datePicker = (options = {}) => mount('igDatePicker', { buttonType: 'spin,clear', ...options }, { tag: 'input' });
const numericEditor = (options = {}) => mount('igNumericEditor', { dataMode: 'double', buttonType: 'spin,clear', maxValue: 80000, ...options }, { tag: 'input' });

describe('igDatePicker and igNumericEditor language and locale options', () => {
    it('show the texts of English, the language loaded first, when created without a language', () => {
        const $picker = datePicker();
        const $numeric = numericEditor();

        expect(editorTexts($picker)).toEqual(expectedTexts(EDITORS[0], 'en'));
        expect(editorTexts($numeric)).toEqual(expectedTexts(EDITORS[1], 'en'));
    });

    it('titles the calendar and spin buttons of an igDatePicker in Japanese when its language option changes to ja', () => {
        const $picker = datePicker();

        $picker.igDatePicker('option', 'language', 'ja');

        expect(editorTexts($picker)).toEqual(expectedTexts(EDITORS[0], 'ja'));
    });

    it('titles the spin buttons of an igNumericEditor with the texts of its locale option, set to the Bulgarian texts', () => {
        const $numeric = numericEditor();

        $numeric.igNumericEditor('option', 'locale', $.ig.locale.bg.Editor);

        const t = texts('bg', 'Editor');
        expect([editorParts($numeric).spinUpButton().attr('title'), editorParts($numeric).spinDownButton().attr('title')])
            .toEqual([t('spinUpperTitle'), t('spinLowerTitle')]);
    });
});

describe('$.ig.util.changeGlobalLanguage and the editors', () => {
    it.each(EDITORS)('titles the buttons and labels the input of an $widget created without a language in German after the global language changes', (editor) => {
        const $editor = mount(editor.widget, editor.options, { tag: editor.tag });
        expect(editorTexts($editor)).toEqual(expectedTexts(editor, 'en'));

        $.ig.util.changeGlobalLanguage('de');

        expect(editorTexts($editor)).toEqual(expectedTexts(editor, 'de'));
    });

    it('throws the errors of an igCheckboxEditor created without a language in German after the global language changes', () => {
        // A checkbox shows no text of its own; its errors are in its language. Without a value option,
        // it takes only true or false as its value.
        const $checkbox = mount('igCheckboxEditor', {}, { tag: 'input' });

        $.ig.util.changeGlobalLanguage('de');

        expect(thrownMessage(() => $checkbox.igCheckboxEditor('value', 'maybe'))).toBe(texts('de', 'Editor')('cannotSetNonBoolValue'));
    });

    it('keeps the texts of the locale option of an igNumericEditor when the global language changes', () => {
        const $numeric = numericEditor();
        $numeric.igNumericEditor('option', 'locale', $.ig.locale.bg.Editor);

        $.ig.util.changeGlobalLanguage('de');

        expect(editorParts($numeric).spinUpButton().attr('title')).toBe(texts('bg', 'Editor')('spinUpperTitle'));
    });

    it('leaves an editor created with the language option in its language, and creates new editors in the global language', () => {
        const $japanese = datePicker({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = datePicker();

        expect(editorTexts($japanese), 'the editor created in Japanese').toEqual(expectedTexts(EDITORS[0], 'ja'));
        expect(editorTexts($created), 'the editor created after the change').toEqual(expectedTexts(EDITORS[0], 'de'));
    });
});

describe('the locale option of the editors', () => {
    it('titles the spin up button of an igCurrencyEditor with the text of its locale option, at creation and when it changes, and the other buttons in its language', () => {
        const $currency = mount('igCurrencyEditor', { buttonType: 'spin,clear', language: 'ja', locale: { spinUpperTitle: 'Custom Text' } }, { tag: 'input' });
        const parts = editorParts($currency);
        expect(parts.spinUpButton().attr('title')).toBe('Custom Text');
        expect(parts.spinDownButton().attr('title'), 'a text the locale option does not set').toBe(texts('ja', 'Editor')('spinLowerTitle'));

        $currency.igCurrencyEditor('option', 'locale', { spinUpperTitle: 'Custom Text 2' });

        expect(parts.spinUpButton().attr('title')).toBe('Custom Text 2');
        expect(parts.spinDownButton().attr('title'), 'a text the locale option does not set').toBe(texts('ja', 'Editor')('spinLowerTitle'));
    });
});
