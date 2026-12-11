// igLoader loading one resource, a feature of a widget, with everything it needs.
import { describe, expect, it } from 'vitest';
import { callLoader, dependencyProblems, duplicates, loadLoader, unloadedStyles } from './loader.js';

await loadLoader();
const loaded = await callLoader({ resources: 'igTreeGrid.Filtering' });

describe('igLoader with one resource', () => {
    it('defines the widget, its feature and the widgets they extend when ready fires', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining(['igTreeGrid', 'igTreeGridFiltering', 'igGrid', 'igGridFiltering']));
    });

    it('fires ready after every script it added has loaded and run, without errors', () => {
        expect(loaded.scripts).not.toHaveLength(0);
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the scripts in the order of its resource map', () => {
        // From the resource map in infragistics.loader.js: each entry's dependencies come before its
        // own scripts, in the order the entry lists them, and a localization file before its module.
        // The theme goes first (a style sheet only); regional settings are not loaded for en.
        expect(loaded.scripts).toEqual([
            // igTreeGrid needs igGrid, which needs igWidget (igUtil first), igDataSource,
            // igTemplating, igShared and igScroll.
            'modules/i18n/infragistics.util-en.js',
            'modules/infragistics.util.js',
            'modules/infragistics.util.jquery.js',
            'modules/infragistics.ui.widget.js',
            'modules/i18n/infragistics.datasource-en.js',
            'modules/infragistics.datasource.js',
            'modules/i18n/infragistics.templating-en.js',
            'modules/infragistics.templating.js',
            'modules/i18n/infragistics.shared-en.js',
            'modules/infragistics.ui.shared.js',
            'modules/i18n/infragistics.ui.scroll-en.js',
            'modules/infragistics.ui.scroll.js',
            'modules/i18n/infragistics.ui.grid-en.js',
            'modules/infragistics.ui.grid.framework.js',
            'modules/i18n/infragistics.ui.treegrid-en.js',
            'modules/infragistics.ui.treegrid.js',
            // The tree grid's Filtering needs the grid's, which needs igEditors (igValidator, which
            // needs igNotifier, which needs igPopover) and FeatureChooser (GridShared).
            'modules/i18n/infragistics.ui.popover-en.js',
            'modules/infragistics.ui.popover.js',
            'modules/i18n/infragistics.ui.notifier-en.js',
            'modules/infragistics.ui.notifier.js',
            'modules/i18n/infragistics.ui.validator-en.js',
            'modules/infragistics.ui.validator.js',
            'modules/i18n/infragistics.ui.editors-en.js',
            'modules/infragistics.ui.editors.js',
            'modules/infragistics.ui.grid.shared.js',
            'modules/infragistics.ui.grid.featurechooser.js',
            'modules/infragistics.ui.grid.filtering.js',
            'modules/infragistics.ui.treegrid.filtering.js',
        ]);
    });

    it('adds each script once, after its localization file and the modules it depends on', async () => {
        expect(duplicates(loaded.scripts)).toEqual([]);
        expect(await dependencyProblems(loaded.scripts)).toEqual([]);
    });

    it('adds the theme and the structure style sheets of the controls it loaded, which load', async () => {
        expect(loaded.styles).toEqual([
            'themes/infragistics/infragistics.theme.css',
            'structure/modules/infragistics.ui.shared.css',
            'structure/modules/infragistics.ui.scroll.css',
            'structure/modules/infragistics.ui.grid.css',
            'structure/modules/infragistics.ui.treegrid.css',
            'structure/modules/infragistics.ui.popover.css',
            'structure/modules/infragistics.ui.notifier.css',
            'structure/modules/infragistics.ui.validator.css',
            'structure/modules/infragistics.ui.editors.css',
        ]);
        // The loader does not wait for style sheets.
        await expect.poll(() => unloadedStyles(loaded), { timeout: 5000 }).toEqual([]);
    });
});
