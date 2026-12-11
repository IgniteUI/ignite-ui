// igGrid's regional option: the regional settings the grid formats its currency and date cells with,
// named by the grid or by a column (the column's win), set when the grid is created or changed later.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { columnTexts, dateAddedTexts, priceTexts, productsGrid } from './regional.js';

const $ = await loadIgnite({ modules: ['igGrid'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** The texts of the price and date columns. */
const texts = ($grid) => ({ prices: columnTexts($grid, 'UnitPrice'), dates: columnTexts($grid, 'DateAdded') });

describe('igGrid regional option', () => {
    it('formats currencies and dates with the regional settings the grid names', async () => {
        const $grid = await productsGrid({ regional: 'de' });

        expect(texts($grid)).toEqual({ prices: priceTexts('de'), dates: dateAddedTexts('de') });
    });

    it('formats a column with the regional settings the column names', async () => {
        const $grid = await productsGrid({ columns: { UnitPrice: { regional: 'ja' }, DateAdded: { regional: 'bg' } } });

        expect(texts($grid)).toEqual({ prices: priceTexts('ja'), dates: dateAddedTexts('bg') });
    });

    it("formats a column with its own regional settings rather than the grid's", async () => {
        const $grid = await productsGrid({ regional: 'de', columns: { UnitPrice: { regional: 'bg' }, DateAdded: { regional: 'bg' } } });

        expect(texts($grid)).toEqual({ prices: priceTexts('bg'), dates: dateAddedTexts('bg') });
    });

    it('formats the cells again when the regional option changes', async () => {
        const $grid = await productsGrid();
        expect(texts($grid)).toEqual({ prices: priceTexts('en-US'), dates: dateAddedTexts('en-US') });

        $grid.igGrid('option', 'regional', 'bg');

        expect(texts($grid)).toEqual({ prices: priceTexts('bg'), dates: dateAddedTexts('bg') });

        $grid.igGrid('option', 'regional', 'ja');

        expect(texts($grid)).toEqual({ prices: priceTexts('ja'), dates: dateAddedTexts('ja') });
    });

    it("keeps a column's own regional settings when the grid's regional option changes", async () => {
        const $grid = await productsGrid({ regional: 'fr', columns: { DateAdded: { regional: 'de' } } });
        expect(texts($grid)).toEqual({ prices: priceTexts('fr'), dates: dateAddedTexts('de') });

        $grid.igGrid('option', 'regional', 'bg');

        expect(texts($grid)).toEqual({ prices: priceTexts('bg'), dates: dateAddedTexts('de') });

        $grid.igGrid('option', 'regional', 'ja');

        expect(texts($grid)).toEqual({ prices: priceTexts('ja'), dates: dateAddedTexts('de') });
    });
});
