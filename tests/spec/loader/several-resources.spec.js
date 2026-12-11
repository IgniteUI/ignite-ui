// igLoader loading several resources in one call. Each resource loads on its own, so their scripts
// interleave; the dependencies they share are loaded once.
import { describe, expect, it } from 'vitest';
import { callLoader, dependencyProblems, duplicates, loadLoader, unloadedStyles } from './loader.js';

await loadLoader();
const loaded = await callLoader({ resources: 'igTreeGrid.Sorting, igHierarchicalGrid, igDialog' });

describe('igLoader with several resources', () => {
    it('defines the widgets of every resource when ready fires', () => {
        expect(loaded.widgets).toEqual(expect.arrayContaining([
            'igTreeGrid', 'igTreeGridSorting', 'igGrid', 'igGridSorting', 'igHierarchicalGrid', 'igDialog',
        ]));
    });

    it('fires ready after every script it added has loaded and run, without errors', () => {
        expect(loaded.pending).toEqual([]);
        expect(loaded.errors).toEqual([]);
    });

    it('adds the scripts of every resource', () => {
        expect(loaded.scripts).toEqual(expect.arrayContaining([
            'modules/infragistics.ui.treegrid.js',
            'modules/infragistics.ui.grid.sorting.js',
            'modules/infragistics.ui.treegrid.sorting.js',
            'modules/infragistics.ui.grid.hierarchical.js',
            'modules/i18n/infragistics.ui.dialog-en.js',
            'modules/infragistics.ui.dialog.js',
        ]));
    });

    it('adds the scripts and style sheets the resources share once', async () => {
        // All three need igWidget; the tree grid and the hierarchical grid both need igGrid.
        expect(loaded.scripts.filter((script) => script.endsWith('/infragistics.ui.widget.js'))).toHaveLength(1);
        expect(loaded.scripts.filter((script) => script.endsWith('/infragistics.ui.grid.framework.js'))).toHaveLength(1);
        expect(duplicates(loaded.scripts)).toEqual([]);
        expect(duplicates(loaded.styles)).toEqual([]);
        await expect.poll(() => unloadedStyles(loaded), { timeout: 5000 }).toEqual([]);
    });

    it('adds every script after its localization file and the modules it depends on', async () => {
        // Left out: the AMD wrapper of the hierarchical grid names every grid feature, which it does
        // not need to load. The resource map loads it with igGrid alone, so here it can run before
        // the grid features that the tree grid's sorting brings.
        const checked = loaded.scripts.filter((script) => script !== 'modules/infragistics.ui.grid.hierarchical.js');
        expect(await dependencyProblems(checked)).toEqual([]);
    });
});
