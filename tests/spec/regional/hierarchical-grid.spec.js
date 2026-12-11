// igHierarchicalGrid's regional option: its child grids format their cells with it (a child column's
// own regional settings win), whether they are rendered at the start or when a row expands, and follow
// a change of it.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { categories, categoriesGridOptions } from './data.js';
import { columnTexts, currencyText, dateText } from './regional.js';
import { childGrid, clickExpander, createHierarchicalGrid, parentRow } from '../grid/hierarchical/hierarchy.js';

const $ = await loadIgnite({ modules: ['igHierarchicalGrid'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** The prices and dates the child grid of category `id` shows. */
const shown = ($hierarchicalGrid, id) => {
    const $child = childGrid($hierarchicalGrid, id, 'Products');
    return { prices: columnTexts($child, 'Price'), dates: columnTexts($child, 'Made') };
};

/** What `shown` should give with prices in `priceRegional` and dates in `dateRegional`. */
const expected = (id, priceRegional, dateRegional) => {
    const { Products } = categories().find((category) => category.ID === id);
    return {
        prices: Products.map(({ Price }) => currencyText(priceRegional, Price)),
        dates: Products.map(({ Made }) => dateText(dateRegional, Made)),
    };
};

describe('igHierarchicalGrid regional option', () => {
    it('formats a child grid a row expands to with it, and follows a change of it', async () => {
        const $grid = await createHierarchicalGrid(categoriesGridOptions({ regional: 'ja' }));

        await clickExpander($grid, parentRow($grid, 1));

        expect(shown($grid, 1)).toEqual(expected(1, 'ja', 'ja'));

        $grid.igHierarchicalGrid('option', 'regional', 'de');

        expect(shown($grid, 1)).toEqual(expected(1, 'de', 'de'));

        await clickExpander($grid, parentRow($grid, 2));

        expect(shown($grid, 2)).toEqual(expected(2, 'de', 'de'));
    });

    it('formats the child grids rendered at the start with it, and a child column with its own regional settings', async () => {
        const $grid = await createHierarchicalGrid(categoriesGridOptions({
            regional: 'ja',
            initialExpandDepth: 1,
            products: { Made: { format: 'date', regional: 'de' } },
        }));

        // The rows expand on a timer after the root grid has rendered.
        await expect.poll(() => childGrid($grid, 2, 'Products').length, { timeout: 5000 }).toBe(1);

        expect(shown($grid, 1)).toEqual(expected(1, 'ja', 'de'));
        expect(shown($grid, 2)).toEqual(expected(2, 'ja', 'de'));
    });

    it('formats a child grid a row expands to after the option was set with it, and a child column with its own regional settings', async () => {
        const $grid = await createHierarchicalGrid(categoriesGridOptions({ products: { Made: { format: 'date', regional: 'bg' } } }));

        $grid.igHierarchicalGrid('option', 'regional', 'de');
        await clickExpander($grid, parentRow($grid, 1));

        expect(shown($grid, 1)).toEqual(expected(1, 'de', 'bg'));
    });
});
