// igCombo in other languages: its language option at creation and at runtime, the global language
// and its locale option, with the resources of seven languages loaded side by side. Texts are checked
// where the user sees them (button titles, the placeholder, the item shown when nothing matches), and
// error messages are checked on errors the combo throws.
import { afterEach, describe, expect, it } from 'vitest';
import { mount, type } from '#harness';
import { comboParts } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { dispose, languageChanges, resetGlobalLanguage, thrownMessage, uncaughtMessages } from './languages.js';

const $ = await loadLanguages({ modules: ['igCombo'] });

afterEach(resetGlobalLanguage);

const people = () => [
    { ID: 1, Name: 'John' },
    { ID: 2, Name: 'Mary' },
    { ID: 3, Name: 'Bob' },
];

const createCombo = (options = {}) => mount('igCombo', { dataSource: people(), textKey: 'Name', valueKey: 'ID', ...options });

const CHANGES = languageChanges('igCombo');

/** What the user sees of the combo's language before typing: button titles and the placeholder. */
function shownTexts($combo) {
    const parts = comboParts($combo);
    return {
        dropDownButtonTitle: parts.dropDownButton().attr('title'),
        clearButtonTitle: parts.clearButton().attr('title'),
        placeHolder: parts.input().attr('placeholder'),
    };
}

/** The same texts, read from the resources of `language`. */
function expectedTexts(language) {
    const t = texts(language, 'Combo');
    return {
        dropDownButtonTitle: t('dropDownButtonTitle'),
        clearButtonTitle: t('clearButtonTitle'),
        placeHolder: t('placeHolder'),
    };
}

/** Types text no item matches and returns the item the drop-down shows for that, once it is visible. */
async function noMatchItem($combo) {
    await type(comboParts($combo).input(), 'xyz');
    await expect.poll(() => comboParts($combo).noMatchItem().is(':visible')).toBe(true);
    return comboParts($combo).noMatchItem();
}

/** The errors of the old locale page, each with what makes the combo throw it. */
const ERRORS = [
    {
        key: 'notSuported',
        what: 'an option that cannot change at runtime',
        provoke: ($combo) => thrownMessage(() => $combo.igCombo('option', 'mode', 'dropdown')),
    },
    {
        key: 'errorIncorrectGroupingKey',
        what: 'a grouping key the data does not have',
        provoke: ($combo) => thrownMessage(() => $combo.igCombo('option', 'grouping', { key: 'Country' })),
    },
    {
        key: 'errorNoSupportedTextsType',
        what: 'a filter text that is neither a string nor an array',
        provoke: ($combo) => thrownMessage(() => $combo.igCombo('filter', 5)),
    },
    {
        key: 'errorUnrecognizedHighlightMatchesMode',
        what: 'an unknown highlightMatchesMode, when the user types',
        options: { highlightMatchesMode: 'anywhere' },
        // The combo highlights the matches of the typed text from its key handler, so the error
        // escapes to the window.
        async provoke($combo) {
            const messages = await uncaughtMessages(async (caught) => {
                await type(comboParts($combo).input(), 'J');
                await expect.poll(() => caught.length).toBeGreaterThan(0);
            });
            return messages[0];
        },
    },
];

describe('igCombo language', () => {
    it.each(CHANGES)('$way: titles its buttons, fills its placeholder and shows the item for no match in that language', async ({ language, apply }) => {
        const $combo = await apply(createCombo);

        expect(shownTexts($combo)).toEqual(expectedTexts(language));
        expect((await noMatchItem($combo)).text()).toBe(texts(language, 'Combo')('noMatchFoundText'));
    });

    it('changes the item for no match it shows when its language option or the global language changes', async () => {
        const $combo = createCombo();
        const $item = await noMatchItem($combo);
        expect($item.text()).toBe(texts('en', 'Combo')('noMatchFoundText'));

        $combo.igCombo('option', 'language', 'es');
        expect($item.text(), 'after the language option changes to Spanish').toBe(texts('es', 'Combo')('noMatchFoundText'));

        $.ig.util.changeGlobalLanguage('de');
        expect($item.text(), 'after the global language changes to German').toBe(texts('de', 'Combo')('noMatchFoundText'));
    });

    it.each(ERRORS)('throws its error for $what ("$key") in the language it is in, however it got it', async ({ key, options, provoke }) => {
        for (const { way, language, apply } of CHANGES) {
            const $combo = await apply((own) => createCombo({ ...options, ...own }));

            expect(await provoke($combo), way).toBe(texts(language, 'Combo')(key));

            dispose($combo, 'igCombo');
        }
    });

    it('leaves a combo created with the language option in its language, and creates new combos in the global language', () => {
        const $japanese = createCombo({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = createCombo();

        expect(shownTexts($japanese), 'the combo created in Japanese').toEqual(expectedTexts('ja'));
        expect(shownTexts($created), 'the combo created after the change').toEqual(expectedTexts('de'));
    });
});

describe('igCombo locale option', () => {
    it('titles the drop-down button with the text of its locale option, at creation and when it changes, and the rest in its language', () => {
        const $combo = createCombo({ language: 'ja', locale: { dropDownButtonTitle: 'Custom Title' } });
        expect(shownTexts($combo)).toEqual({ ...expectedTexts('ja'), dropDownButtonTitle: 'Custom Title' });

        $combo.igCombo('option', 'locale', { dropDownButtonTitle: 'Custom Title 2' });

        expect(shownTexts($combo)).toEqual({ ...expectedTexts('ja'), dropDownButtonTitle: 'Custom Title 2' });
    });
});
