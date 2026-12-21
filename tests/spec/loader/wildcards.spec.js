// igLoader loading every feature of a widget with `<widget>.*`: the tree grid's features (licensed)
// and the data chart's series and modules (the xplatform package).
import { describe, expect, it } from 'vitest';
import { callLoader, dependencyProblems, duplicates, loadLoader, unloadedStyles } from './loader.js';

// The features `igTreeGrid.*` and `igDataChart.*` list in the loader's resource map.
const TREE_GRID_FEATURES = [
    'filtering', 'hiding', 'paging', 'resizing', 'selection', 'rowselectors', 'sorting',
    'multicolumnheaders', 'tooltips', 'updating', 'columnfixing', 'columnmoving',
];
const DATA_CHART_MODULES = [
    'category', 'rangecategory', 'verticalcategory', 'financial', 'extendedfinancial', 'polar', 'radial',
    'scatter', 'stacked', 'annotation', 'interactivity', 'visualdata',
];

await loadLoader();
const loaded = await callLoader({ resources: 'igTreeGrid.*, igDataChart.*' });

describe('igLoader with wildcard resources', () => {
    it('defines the widget and every one of its features when ready fires', () => {
        // Creating a chart on jQuery 4 throws in the xplatform package
        // (Infragistics-Developer-Tools/dev-tools#4230), so the chart is only checked to be defined.
        expect(loaded.widgets).toEqual(expect.arrayContaining([
            'igTreeGrid',
            'igTreeGridFiltering', 'igTreeGridHiding', 'igTreeGridPaging', 'igTreeGridResizing', 'igTreeGridSelection',
            'igTreeGridRowSelectors', 'igTreeGridSorting', 'igTreeGridMultiColumnHeaders', 'igTreeGridTooltips',
            'igTreeGridUpdating', 'igTreeGridColumnFixing', 'igTreeGridColumnMoving',
            'igDataChart',
        ]));
    });

    it('fires ready after every script it added has loaded and run, without errors', () => {
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the script of every feature, after the grid feature it extends', () => {
        const expected = TREE_GRID_FEATURES.flatMap((feature) => [
            `modules/infragistics.ui.grid.${feature}.js`,
            `modules/infragistics.ui.treegrid.${feature}.js`,
        ]);
        expect(loaded.scripts).toEqual(expect.arrayContaining(['modules/infragistics.ui.treegrid.js', ...expected]));
        for (const feature of TREE_GRID_FEATURES) {
            expect(loaded.scripts.indexOf(`modules/infragistics.ui.treegrid.${feature}.js`))
                .toBeGreaterThan(loaded.scripts.indexOf(`modules/infragistics.ui.grid.${feature}.js`));
        }
    });

    it('adds the data chart, the modules it builds on and every series module', () => {
        expect(loaded.scripts).toEqual(expect.arrayContaining([
            'modules/infragistics.dv_core.js',
            'modules/i18n/infragistics.dvcommonwidget-en.js',
            'modules/infragistics.dvcommonwidget.js',
            'modules/infragistics.templating.js',
            'modules/infragistics.ui.chart.js',
            ...DATA_CHART_MODULES.map((name) => `modules/infragistics.datachart_${name}.js`),
        ]));
        expect(loaded.styles).toEqual(expect.arrayContaining([
            'structure/modules/infragistics.ui.html5.css',
            'structure/modules/infragistics.ui.chart.css',
        ]));
    });

    it('adds each script and style sheet once, after its localization file and the modules it depends on', async () => {
        expect(duplicates(loaded.scripts)).toEqual([]);
        expect(duplicates(loaded.styles)).toEqual([]);
        // Left out: the AMD wrapper of the tree grid's multi-column headers misspells a dependency
        // (`./infragistics.ui.grid.mullticolumnheaders`, listed in IgniteUI/igniteui-jquery#14), so its dependencies cannot be
        // read (the resource map names the right file); the wrapper of the annotation module names
        // the visual data modules, which it does not need to load and `igDataChart.*` loads after it.
        const unchecked = ['modules/infragistics.ui.treegrid.multicolumnheaders.js', 'modules/infragistics.datachart_annotation.js'];
        const checked = loaded.scripts.filter((script) => !unchecked.includes(script));
        expect(await dependencyProblems(checked)).toEqual([]);
        await expect.poll(() => unloadedStyles(loaded), { timeout: 5000 }).toEqual([]);
    });
});
