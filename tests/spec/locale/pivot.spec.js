// The texts of igPivotDataSelector and igPivotGrid in every language the product has.
//
// https://github.com/IgniteUI/ignite-ui/issues/2570: a replacement in the localization files had changed keys as well as
// texts (`measures` to `measuren`), so the data selector showed no caption for its measures in fifteen languages,
// English among them, and none for Defer Update in Japanese.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';

const LANGUAGES = ['bg', 'cs', 'da', 'de', 'en', 'es', 'fr', 'hu', 'it', 'ja', 'nb', 'nl', 'pl', 'pt', 'ro', 'ru', 'sv', 'tr', 'zh-Hans', 'zh-Hant'];

const $ = await loadIgnite({
    modules: [
        'igPivotDataSelector', 'igPivotGrid',
        ...LANGUAGES.flatMap((language) => ['pivotdataselector', 'pivotgrid'].map((control) => `modules/i18n/infragistics.ui.${control}-${language}`)),
    ],
});

/** The captions of a data selector in `language`: over its four drop areas and next to its check box. It needs no data source to show them. */
function captions(language) {
    const $selector = mount('igPivotDataSelector', { language });
    const $headers = $selector.find('.ui-igpivotdataselector-dropareas th');
    return [...$headers.get(), $selector.find('label')[0]].map((element) => element.textContent);
}

describe('igPivotDataSelector captions', () => {
    it('are the English texts', () => {
        expect(captions('en')).toEqual(['Filters', 'Columns', 'Rows', 'Measures', 'Defer Update']);
    });

    it('are the Japanese texts', () => {
        expect(captions('ja')).toEqual(['フィルター', '列', '行', 'メジャー', '更新を遅延する']);
    });

    it.each(LANGUAGES)('are all there in %s', (language) => {
        const { filters, columns, rows, measures, deferUpdate } = $.ig.locale[language].PivotDataSelector;

        expect(captions(language)).toEqual([filters, columns, rows, measures, deferUpdate]);
    });
});

describe('the localization files of the pivot controls', () => {
    it.each(['PivotDataSelector', 'PivotGrid'])('have the same texts of %s in every language', (collection) => {
        const keys = (language) => Object.keys($.ig.locale[language][collection]).sort();

        for (const language of LANGUAGES) {
            expect(keys(language), language).toEqual(keys('en'));
        }
    });
});
