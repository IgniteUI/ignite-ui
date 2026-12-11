// igGridFiltering with the grid's regional option: the filter editors of the filter row and of the
// advanced filter dialog read and show values with the regional settings of their column (its own or
// the grid's), and follow a change of the grid's regional option.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press, type } from '#harness';
import { product } from './data.js';
import { columnTexts, currencyText, dateAddedTexts, dateText, priceTexts, productsGrid, settingsOf } from './regional.js';
import { filterEditorElement, filterInput } from '../grid/filtering/filter-row.js';
import { applyFilterDialog, openFilterDialog, valueEditor } from '../grid/filtering/filter-dialog.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** The products, German, with prices in British pounds, and filtering in the given mode. */
function filteringGrid(mode, { filtering = {}, ...options } = {}) {
    return productsGrid({
        regional: 'de',
        columns: { UnitPrice: { regional: 'en-GB' } },
        features: [{ name: 'Filtering', mode, ...filtering }],
        ...options,
    });
}

/** "Greater than" for the prices, so that a price typed with a decimal separator filters by its decimals. */
const pricesGreaterThan = { columnSettings: [{ columnKey: 'UnitPrice', condition: 'greaterThan' }] };

/**
 * 1358.8 as typed with the decimal separator of the regional settings `name`. Only product 4 costs
 * more; product 1 costs 1358.74, so a value read without its decimals lets it through, and one read
 * with the separator taken for a group separator (13588) lets none through.
 */
const typedPrice = (name) => `1358${settingsOf(name).currencyDecimalSeparator}8`;

/** A date typed into a date editor: the digits of the regional settings' date pattern; its mask adds the rest. */
const typedDate = (name, date) => dateText(name, date).replace(/\D/g, '');

/** The ids of the products the grid shows. */
const shownIds = ($grid) => columnTexts($grid, 'ProductID');

describe('igGridFiltering with the regional option: filter row', () => {
    it("reads a price typed into the filter editor with the column's regional settings and shows it with them", async () => {
        const $grid = await filteringGrid('simple', { filtering: pricesGreaterThan });

        await type(filterInput($grid, 'UnitPrice'), typedPrice('en-GB'));
        await press('{Tab}');

        await expect.poll(() => shownIds($grid)).toEqual(['4']);
        expect(filterInput($grid, 'UnitPrice').val()).toBe(currencyText('en-GB', 1358.8));
    });

    it("reads a date typed into the filter editor with the grid's regional settings, and shows it with new ones after a change", async () => {
        const $grid = await filteringGrid('simple');
        const { DateAdded } = product(3);

        await type(filterInput($grid, 'DateAdded'), typedDate('de', DateAdded));
        await press('{Tab}');

        await expect.poll(() => shownIds($grid)).toEqual(['3']);
        expect(filterInput($grid, 'DateAdded').val()).toBe(dateText('de', DateAdded));

        $grid.igGrid('option', 'regional', 'bg');

        expect(filterInput($grid, 'DateAdded').val()).toBe(dateText('bg', DateAdded));
        expect(shownIds($grid)).toEqual(['3']);
        expect(columnTexts($grid, 'DateAdded')).toEqual([dateText('bg', DateAdded)]);
    });

    // A fix of 2017: in a grid without a height the filter row is in the grid's own table, and a
    // change of the regional option wrote the cell values over the filter editors.
    it('keeps the filter editors when the regional option changes in a grid without a height', async () => {
        const $grid = await productsGrid({ regional: 'de', height: null, features: [{ name: 'Filtering', mode: 'simple' }] });
        const editors = () => ['UnitPrice', 'DateAdded'].map((key) => filterEditorElement($grid, key).data('provider')?.getEditor().widgetName);
        expect(editors()).toEqual(['igCurrencyEditor', 'igDatePicker']);

        $grid.igGrid('option', 'regional', 'bg');

        expect(editors()).toEqual(['igCurrencyEditor', 'igDatePicker']);
        expect([filterInput($grid, 'UnitPrice').val(), filterInput($grid, 'DateAdded').val()]).toEqual(['', '']);
        expect(columnTexts($grid, 'UnitPrice')).toEqual(priceTexts('bg'));
        expect(columnTexts($grid, 'DateAdded')).toEqual(dateAddedTexts('bg'));
    });
});

describe('igGridFiltering with the regional option: advanced filter dialog', () => {
    it("reads a price typed into the dialog with the column's regional settings and shows it with them", async () => {
        const $grid = await filteringGrid('advanced', { filtering: pricesGreaterThan });
        await openFilterDialog($grid, 'UnitPrice');

        await type(valueEditor($grid), typedPrice('en-GB'));
        await press('{Tab}');

        expect(valueEditor($grid).val()).toBe(currencyText('en-GB', 1358.8));

        await applyFilterDialog($grid);

        expect(shownIds($grid)).toEqual(['4']);
    });

    it("reads a date typed into the dialog with the grid's regional settings after a change", async () => {
        const $grid = await filteringGrid('advanced');
        const { DateAdded } = product(3);

        $grid.igGrid('option', 'regional', 'bg');
        await openFilterDialog($grid, 'DateAdded');
        await type(valueEditor($grid), typedDate('bg', DateAdded));
        await press('{Tab}');

        expect(valueEditor($grid).val()).toBe(dateText('bg', DateAdded));

        await applyFilterDialog($grid);

        expect(shownIds($grid)).toEqual(['3']);
    });
});
