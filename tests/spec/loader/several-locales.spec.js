// igLoader with several locales, listed with spaces: the localization files of every module come in
// each of the languages, before the module.
import { describe, expect, it } from 'vitest';
import { callLoader, duplicates, loadLoader } from './loader.js';
import { LOCALIZED_RESOURCES, localizations } from './localization.js';

const $ = await loadLoader();
const loaded = await callLoader({ resources: LOCALIZED_RESOURCES, locale: 'en, fr, ja, de' });

const LANGUAGES = ['en', 'fr', 'ja', 'de'];

describe('igLoader with several locales', () => {
    it('defines the widgets of the resources when ready fires, without errors', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining(['igRating', 'igTileManager', 'igLayoutManager', 'igSplitter', 'igZoombar']));
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the localization file of every module in each language, once', () => {
        const added = loaded.scripts.filter((script) => script.includes('/i18n/'));

        expect(added.toSorted()).toEqual(LANGUAGES.flatMap(localizations).toSorted());
        expect(duplicates(loaded.scripts)).toEqual([]);
        expect(Object.keys($.ig.locale).toSorted()).toEqual(LANGUAGES.toSorted());
    });

    it('adds the modules and their style sheets once', () => {
        expect(loaded.scripts).toEqual(expect.arrayContaining([
            'modules/infragistics.templating.js',
            'modules/infragistics.ui.shared.js',
            'modules/infragistics.datasource.js',
        ]));
        expect(loaded.styles).toEqual(expect.arrayContaining([
            'themes/infragistics/infragistics.theme.css',
            'structure/modules/infragistics.ui.shared.css',
            'structure/modules/infragistics.ui.rating.css',
            'structure/modules/infragistics.ui.layout.css',
            'structure/modules/infragistics.ui.splitter.css',
            'structure/modules/infragistics.ui.tilemanager.css',
            'structure/modules/infragistics.ui.zoombar.css',
        ]));
        expect(duplicates(loaded.styles)).toEqual([]);
    });

    it('adds the localization files of a module before the module', () => {
        const position = (file) => loaded.scripts.indexOf(file);

        for (const [module, localization] of [
            ['modules/infragistics.util.js', 'infragistics.util'],
            ['modules/infragistics.ui.rating.js', 'infragistics.ui.rating'],
            ['modules/infragistics.ui.splitter.js', 'infragistics.ui.splitter'],
            ['modules/infragistics.ui.zoombar.js', 'infragistics.ui.zoombar'],
            ['modules/infragistics.ui.tilemanager.js', 'infragistics.ui.tilemanager'],
        ]) {
            for (const language of LANGUAGES) {
                expect(position(`modules/i18n/${localization}-${language}.js`), `${localization}-${language} before ${module}`)
                    .toBeLessThan(position(module));
            }
        }
    });
});
