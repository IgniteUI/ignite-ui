// igLoader with the locale option: the localization files of every module it loads come in that
// language, and only in that language.
import { describe, expect, it } from 'vitest';
import { callLoader, duplicates, loadLoader } from './loader.js';
import { LOCALIZED_RESOURCES, localizations } from './localization.js';

const $ = await loadLoader();
const loaded = await callLoader({ resources: LOCALIZED_RESOURCES, locale: 'fr' });

describe('igLoader with a locale', () => {
    it('defines the widgets of the resources when ready fires, without errors', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining(['igRating', 'igTileManager', 'igLayoutManager', 'igSplitter', 'igZoombar']));
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the localization file of every module in that language, and none in English', () => {
        const added = loaded.scripts.filter((script) => script.includes('/i18n/'));

        expect(added.toSorted()).toEqual(localizations('fr').toSorted());
        expect(Object.keys($.ig.locale)).toEqual(['fr']);
        expect(Object.keys($.ig.locale.fr)).toEqual(expect.arrayContaining(['Rating', 'Splitter', 'Zoombar', 'TileManager']));
    });

    it('adds the modules and their style sheets once', () => {
        expect(loaded.scripts).toEqual(expect.arrayContaining([
            'modules/infragistics.templating.js',
            'modules/infragistics.ui.shared.js',
            'modules/infragistics.ui.rating.js',
            'modules/infragistics.datasource.js',
            'modules/infragistics.ui.layoutmanager.js',
            'modules/infragistics.ui.splitter.js',
            'modules/infragistics.ui.zoombar.js',
            'modules/infragistics.ui.tilemanager.js',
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
        expect(duplicates(loaded.scripts)).toEqual([]);
        expect(duplicates(loaded.styles)).toEqual([]);
    });
});
