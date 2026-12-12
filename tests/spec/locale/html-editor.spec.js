// igHtmlEditor in other languages: its language option at creation and at runtime, the global
// language and its locale option, with the resources of seven languages loaded side by side. The texts
// are the titles of its toolbar buttons and drop-downs, the items of its drop-downs and the title of
// its view source button.
//
// Known bug HTMLEDITOR-JQUERY4, #2304 (tests/README.md): with jQuery 4 the editor cannot be created
// (it calls $.camelCase, which jQuery 4 removed, and its toolbars call hasOwnProperty on a .data()
// object, which has no prototype in jQuery 4), so every test of this file fails on that line.
import { afterEach, describe, expect, it } from 'vitest';
import { fixture, track, uniqueId } from '#harness';
import { HTML_EDITOR_BUTTONS, HTML_EDITOR_DROP_DOWNS, comboParts, htmlEditorParts } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { languageChanges, resetGlobalLanguage } from './languages.js';

const $ = await loadLanguages({ modules: ['igHtmlEditor'] });

afterEach(resetGlobalLanguage);

/**
 * Creates an igHtmlEditor in the fixture. Not with `mount`: where the editor cannot be created (see
 * the note at the top), the harness would also fail on destroying the half-created editor.
 */
function createHtmlEditor(options = {}) {
    const $element = $('<div></div>').attr('id', uniqueId('htmleditor')).appendTo(fixture());
    $element.igHtmlEditor(options);
    return track($element, 'igHtmlEditor');
}

const CHANGES = languageChanges('igHtmlEditor');

/**
 * What the editor shows of its language: the titles of its toolbar buttons (by toolbar and item, see
 * HTML_EDITOR_BUTTONS) and of the buttons that collapse its toolbars, the titles of its drop-down
 * buttons, the items of the formats drop-down and the title of the view source button.
 */
function shownTexts($editor) {
    const parts = htmlEditorParts($editor);
    const buttons = {};
    const collapseButtons = {};
    for (const [toolbar, items] of Object.entries(HTML_EDITOR_BUTTONS)) {
        buttons[toolbar] = Object.fromEntries(Object.keys(items).map((item) => [item, parts.item(toolbar, item).attr('title')]));
        collapseButtons[toolbar] = parts.collapseButton(toolbar).attr('title');
    }
    return {
        buttons,
        collapseButtons,
        dropDownButtons: HTML_EDITOR_DROP_DOWNS.map((name) => comboParts(parts.dropDown(name)).dropDownButton().attr('title')),
        formats: comboParts(parts.dropDown('formatsList')).itemTexts(),
        viewSourceButton: parts.viewSourceButton().attr('title'),
    };
}

/** The same texts, read from the resources of `language`. */
function expectedTexts(language) {
    const t = texts(language, 'HtmlEditor');
    const collapse = texts(language, 'Toolbar')('collapseButtonTitle');
    const buttons = {};
    const collapseButtons = {};
    for (const [toolbar, items] of Object.entries(HTML_EDITOR_BUTTONS)) {
        buttons[toolbar] = Object.fromEntries(Object.entries(items).map(([item, key]) => [item, t(key)]));
        // The toolbar's own title for its collapse button, with the name the editor gives the toolbar.
        collapseButtons[toolbar] = collapse.replace('{0}', t(toolbar));
    }
    return {
        buttons,
        collapseButtons,
        dropDownButtons: HTML_EDITOR_DROP_DOWNS.map(() => texts(language, 'Combo')('dropDownButtonTitle')),
        // The drop-down shows the value of each format in the tag of its text (`<h1>Heading 1</h1>`).
        formats: localeList(language, 'formatsList').map((format) => format.value),
        viewSourceButton: t('viewSourceButtonTitle'),
    };
}

/** `texts` (of `shownTexts` or `expectedTexts`) without the titles of the drop-down buttons. */
function withoutDropDownButtons({ dropDownButtons, ...texts }) {
    return texts;
}

/**
 * A list of `$.ig.locale.<language>.HtmlEditor` (`formatsList`, `fontNames`). Like `localeText`, it
 * refuses a list that is the English one in another language, which a check could not tell apart.
 */
function localeList(language, key) {
    const list = $.ig.locale[language]?.HtmlEditor?.[key];
    if (!list) {
        throw new Error(`$.ig.locale.${language}.HtmlEditor.${key} is not loaded.`);
    }
    if (language !== 'en' && JSON.stringify(list) === JSON.stringify($.ig.locale.en.HtmlEditor[key])) {
        throw new Error(`$.ig.locale.${language}.HtmlEditor.${key} is the English list: pick a language that differs.`);
    }
    return list;
}

/** The font names of `language` for this platform, as the editor lists them. */
function fontNames(language) {
    const names = localeList(language, 'fontNames');
    return (/^win/i.test(navigator.platform) ? names.win : names.mac).map((font) => font.text);
}

describe('igHtmlEditor language', () => {
    it.each(CHANGES)('$way: titles its buttons and drop-downs and lists its formats in that language', async ({ language, apply }) => {
        const $editor = await apply(createHtmlEditor);

        expect(shownTexts($editor)).toEqual(expectedTexts(language));
    });

    // The font names are the same as the English ones in every language loaded here but Japanese, and
    // the font sizes in all of them, so only the Japanese font names can show a change.
    it('lists the Japanese font names in its font drop-down when its language changes to Japanese', () => {
        const $editor = createHtmlEditor();
        const fonts = () => comboParts(htmlEditorParts($editor).dropDown('fontFamily')).itemTexts();
        expect(fonts()).toEqual(fontNames('en'));

        $editor.igHtmlEditor('option', 'language', 'ja');

        expect(fonts()).toEqual(fontNames('ja'));
    });

    it('lists the Japanese font names in its font drop-down when it is created in Japanese', () => {
        const $editor = createHtmlEditor({ language: 'ja' });

        expect(comboParts(htmlEditorParts($editor).dropDown('fontFamily')).itemTexts()).toEqual(fontNames('ja'));
    });

    // The font sizes are the same in every language loaded here: the check is that the list is there.
    // The drop-down shows the value of each size ("7.5 pt").
    it.each(CHANGES)('$way: keeps the font sizes in its font size drop-down', async ({ language, apply }) => {
        const $editor = await apply(createHtmlEditor);

        expect(comboParts(htmlEditorParts($editor).dropDown('fontSize')).itemTexts())
            .toEqual($.ig.locale[language].HtmlEditor.fontSizes.map((size) => size.value));
    });

    it('leaves an editor created with the language option in its language, and creates new editors in the global language', () => {
        const $japanese = createHtmlEditor({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = createHtmlEditor();

        // Not the titles of the drop-down buttons of the editor created in Japanese: they follow the
        // global language (listed in the pull request, not logged).
        expect(withoutDropDownButtons(shownTexts($japanese)), 'the editor created in Japanese').toEqual(withoutDropDownButtons(expectedTexts('ja')));
        expect(shownTexts($created), 'the editor created after the change').toEqual(expectedTexts('de'));
    });
});

describe('igHtmlEditor locale option', () => {
    it('titles the view source button with the text of its locale option, at creation and when it changes, and the rest in its language', () => {
        const $editor = createHtmlEditor({ language: 'ja', locale: { viewSourceButtonTitle: 'Custom' } });
        expect(shownTexts($editor)).toEqual({ ...expectedTexts('ja'), viewSourceButton: 'Custom' });

        $editor.igHtmlEditor('option', 'locale', { viewSourceButtonTitle: 'Custom 2' });

        // Not the titles of the drop-down buttons: a change of the locale option empties them (listed
        // in the pull request, not logged).
        expect(withoutDropDownButtons(shownTexts($editor))).toEqual(withoutDropDownButtons({ ...expectedTexts('ja'), viewSourceButton: 'Custom 2' }));
    });
});
