// The global language: `$.ig.util.changeGlobalLanguage(language)` switches every widget that was
// created without a `language` option to that language, with the resources of seven languages loaded
// side by side. Every text is read from the loaded resources of that language and checked where the
// user sees it, in the title of an add row or an expander.
import { afterEach, describe, expect, it } from 'vitest';
import { childGrid, clickExpander as clickHierarchicalExpander, expandButton, parentRow } from '../grid/hierarchical/hierarchy.js';
import { customersWithLayouts } from '../grid/hierarchical/grids.js';
import { clickExpander, employeesTreeGrid, expander, row } from '../treegrid/treegrid.js';
import { loadLanguages, productsGrid, texts } from './locale.js';

const $ = await loadLanguages({ modules: ['igGridUpdating', 'igTreeGridUpdating', 'igHierarchicalGrid'] });

/** The languages every case runs in: Japanese ships with English (CLAUDE.md), Bulgarian is what the old locale pages used most. */
const LANGUAGES = [
    { name: 'Japanese', language: 'ja' },
    { name: 'Bulgarian', language: 'bg' },
];

// The global language outlives the widgets: set it back for the next test.
afterEach(() => {
    $.ig.util.changeGlobalLanguage('en');
});

/** The add row igGridUpdating renders in the header of a grid (igGrid or igTreeGrid). */
const addRow = ($grid) => $grid.data('igGrid').headersTable().find('tr[data-add-row]').children('td');

describe('$.ig.util.changeGlobalLanguage', () => {
    it.each(LANGUAGES)('shows the add row of an igGrid in $name after the global language changes to it', async ({ language }) => {
        const $grid = await productsGrid({ features: [{ name: 'Updating' }] });
        const en = texts('en', 'GridUpdating');
        expect([addRow($grid).text(), addRow($grid).attr('title')]).toEqual([en('addRowLabel'), en('addRowTooltip')]);

        $.ig.util.changeGlobalLanguage(language);

        const t = texts(language, 'GridUpdating');
        expect([addRow($grid).text(), addRow($grid).attr('title')]).toEqual([t('addRowLabel'), t('addRowTooltip')]);
    });

    it('leaves a grid created with the language option in its language, and creates new grids in the global language', async () => {
        const $bulgarian = await productsGrid({ language: 'bg', features: [{ name: 'Updating' }] });

        $.ig.util.changeGlobalLanguage('ja');
        const $created = await productsGrid({ features: [{ name: 'Updating' }] });

        expect(addRow($bulgarian).attr('title'), 'the grid created in Bulgarian').toBe(texts('bg', 'GridUpdating')('addRowTooltip'));
        expect(addRow($created).attr('title'), 'the grid created after the change').toBe(texts('ja', 'GridUpdating')('addRowTooltip'));
    });

    it.each(LANGUAGES)('titles the expanders and the add row of an igTreeGrid in $name after the global language changes to it', async ({ language }) => {
        // Collapsed from the start: the rows under a record are rendered when it first expands.
        const $grid = await employeesTreeGrid({ initialExpandDepth: 0, features: [{ name: 'Updating' }] });
        const title = (id) => expander(row($grid, id)).attr('title');
        expect(title(0)).toBe(texts('en', 'TreeGrid')('expandTooltip'));

        $.ig.util.changeGlobalLanguage(language);

        const t = texts(language, 'TreeGrid');
        expect(title(0), 'a collapsed row rendered before the change').toBe(t('expandTooltip'));
        await clickExpander($grid, row($grid, 0));
        expect(title(0), 'the row once expanded').toBe(t('collapseTooltip'));
        expect(title(4), 'a child row rendered when its parent expanded').toBe(t('expandTooltip'));
        await clickExpander($grid, row($grid, 0));
        expect(title(0), 'the row once collapsed again').toBe(t('expandTooltip'));
        expect(addRow($grid).attr('title')).toBe(texts(language, 'TreeGridUpdating')('addRowTooltip'));
    });

    it.each(LANGUAGES)('titles the expanders of an igHierarchicalGrid and its child grids in $name after the global language changes to it', async ({ language }) => {
        const $grid = await customersWithLayouts();
        const title = ($row) => expandButton($row).attr('title');
        expect(title(parentRow($grid, 1))).toBe(texts('en', 'HierarchicalGrid')('expandTooltip'));

        $.ig.util.changeGlobalLanguage(language);

        const t = texts(language, 'HierarchicalGrid');
        expect(title(parentRow($grid, 1)), 'a row rendered before the change').toBe(t('expandTooltip'));
        await clickHierarchicalExpander($grid, parentRow($grid, 1));
        expect(title(parentRow($grid, 1)), 'the row once expanded').toBe(t('collapseTooltip'));
        const $child = childGrid($grid, 1, 'CustomerAddresses');
        expect(title(parentRow($child, 832)), 'a row of a child grid rendered after the change').toBe(t('expandTooltip'));
    });
});
