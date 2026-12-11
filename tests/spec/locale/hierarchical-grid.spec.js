// igHierarchicalGrid in other languages, with the resources of seven languages loaded side by side:
// the titles of the expanders in the root grid and in the child grids, and of the column headers of
// a feature the child grids inherit, in a grid created with the `language` option and after the
// option changes at runtime. Every text is read from the loaded resources of that language.
import { describe, expect, it } from 'vitest';
import { customersWithLayouts } from '../grid/hierarchical/grids.js';
import { childGrid, clickExpander, expandButton, parentRow } from '../grid/hierarchical/hierarchy.js';
import { headerCell } from '../grid/sorting/sorting.js';
import { loadLanguages, texts } from './locale.js';

await loadLanguages({ modules: ['igHierarchicalGrid', 'igGridSorting'] });

/** The languages every case runs in: Japanese ships with English (CLAUDE.md), German is the language of the old page. */
const LANGUAGES = [
    { name: 'Japanese', language: 'ja' },
    { name: 'German', language: 'de' },
];

/** The customers with their addresses as child grids; the root and the child grids sort by their headers. */
const customersGrid = (options) => customersWithLayouts({ features: [{ name: 'Sorting', inherit: true }], ...options });

const title = ($row) => expandButton($row).attr('title');
const sortingTitle = ($grid, key) => headerCell($grid, key).attr('title');

describe('igHierarchicalGrid in other languages', () => {
    it.each(LANGUAGES)('titles the expanders and the headers of the root grid and of a child grid in $name, in a grid created in it', async ({ language }) => {
        const $grid = await customersGrid({ language });
        const t = texts(language, 'HierarchicalGrid');
        const sorting = texts(language, 'GridSorting');
        expect(title(parentRow($grid, 1)), 'a collapsed row').toBe(t('expandTooltip'));
        expect(sortingTitle($grid, 'CustomerID'), 'a header of the root grid').toBe(sorting('unsortedColumnTooltip'));

        await clickExpander($grid, parentRow($grid, 1));

        expect(title(parentRow($grid, 1)), 'the row once expanded').toBe(t('collapseTooltip'));
        const $child = childGrid($grid, 1, 'CustomerAddresses');
        expect(title(parentRow($child, 832)), 'a collapsed row of the child grid').toBe(t('expandTooltip'));
        expect(sortingTitle($child, 'AddressID'), 'a header of the child grid').toBe(sorting('unsortedColumnTooltip'));
        await clickExpander($grid, parentRow($child, 832));
        expect(title(parentRow($child, 832)), 'the row of the child grid once expanded').toBe(t('collapseTooltip'));
    });

    it.each(LANGUAGES)('titles the expanders and the headers of the root grid and of the child grids in $name after the language changes to it', async ({ language }) => {
        const $grid = await customersGrid();
        await clickExpander($grid, parentRow($grid, 1));
        const $child = childGrid($grid, 1, 'CustomerAddresses');
        const en = texts('en', 'HierarchicalGrid');
        expect([title(parentRow($grid, 1)), title(parentRow($grid, 2)), title(parentRow($child, 832))])
            .toEqual([en('collapseTooltip'), en('expandTooltip'), en('expandTooltip')]);
        const unsorted = texts('en', 'GridSorting')('unsortedColumnTooltip');
        expect([sortingTitle($grid, 'CustomerID'), sortingTitle($child, 'AddressID')]).toEqual([unsorted, unsorted]);

        $grid.igHierarchicalGrid('option', 'language', language);

        const t = texts(language, 'HierarchicalGrid');
        const sorting = texts(language, 'GridSorting');
        expect(title(parentRow($grid, 1)), 'an expanded row').toBe(t('collapseTooltip'));
        expect(title(parentRow($grid, 2)), 'a collapsed row').toBe(t('expandTooltip'));
        expect(title(parentRow($child, 832)), 'a collapsed row of the child grid').toBe(t('expandTooltip'));
        expect(sortingTitle($grid, 'CustomerID'), 'a header of the root grid').toBe(sorting('unsortedColumnTooltip'));
        expect(sortingTitle($child, 'AddressID'), 'a header of the child grid').toBe(sorting('unsortedColumnTooltip'));

        await clickExpander($grid, parentRow($child, 832));
        expect(title(parentRow($child, 832)), 'the row of the child grid once expanded').toBe(t('collapseTooltip'));
        await clickExpander($grid, parentRow($grid, 2));
        expect(title(parentRow($grid, 2)), 'the second row once expanded').toBe(t('collapseTooltip'));
        const $created = childGrid($grid, 2, 'CustomerAddresses');
        expect(title(parentRow($created, 297)), 'a row of a child grid created after the change').toBe(t('expandTooltip'));
        expect(sortingTitle($created, 'AddressID'), 'a header of a child grid created after the change').toBe(sorting('unsortedColumnTooltip'));
    });
});
