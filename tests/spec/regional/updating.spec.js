// igGridUpdating with the grid's regional option: values set and records added through its API are
// formatted with the regional settings of their column, also after a change of the grid's.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { product } from './data.js';
import { cellText, currencyText, dateText, productsGrid } from './regional.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

describe('igGridUpdating with the regional option', () => {
    it("formats set values and added records with the regional settings of their column, also after a change of the grid's", async () => {
        const $grid = await productsGrid({
            regional: 'de',
            autoCommit: true,
            columns: { UnitPrice: { regional: 'en-GB' } },
            features: [{ name: 'Updating' }],
        });

        $grid.igGridUpdating('setCellValue', 1, 'UnitPrice', 123.456);

        expect(cellText($grid, 1, 'UnitPrice')).toBe(currencyText('en-GB', 123.456));
        expect(cellText($grid, 1, 'DateAdded')).toBe(dateText('de', product(1).DateAdded));

        $grid.igGrid('option', 'regional', 'bg');

        expect(cellText($grid, 1, 'UnitPrice')).toBe(currencyText('en-GB', 123.456));
        expect(cellText($grid, 1, 'DateAdded')).toBe(dateText('bg', product(1).DateAdded));

        const added = new Date(2017, 7, 11);
        $grid.igGridUpdating('addRow', { ProductID: 124, UnitPrice: 2000.1234, DateAdded: added });

        expect(cellText($grid, 124, 'UnitPrice')).toBe(currencyText('en-GB', 2000.1234));
        expect(cellText($grid, 124, 'DateAdded')).toBe(dateText('bg', added));
    });
});
