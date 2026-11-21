// igGridGroupBy with the grid's regional option: the group rows and group summaries of a column are
// formatted with the regional settings of its cells, and follow a change of the grid's regional option.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { products } from './data.js';
import { columnTexts, currencyText, dateText, productsGrid } from './regional.js';
import { groupRowTexts, summaryRows, summaryTexts } from '../grid/groupby/group-rows.js';

const $ = await loadIgnite({ modules: ['igGridGroupBy'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** The products in the order of their prices, the order grouping by price shows them in. */
const byPrice = () => products().sort((a, b) => a.UnitPrice - b.UnitPrice);

/**
 * The products, German, with prices in British pounds and dates in `dateFormat`, grouped by price
 * and then by date: every product makes a group of its own on both levels.
 */
async function groupedGrid({ dateFormat = 'date', groupBy = {} } = {}) {
    const $grid = await productsGrid({
        regional: 'de',
        columns: { UnitPrice: { regional: 'en-GB' }, DateAdded: { format: dateFormat } },
        features: [{ name: 'GroupBy', ...groupBy }],
    });
    $grid.igGridGroupBy('groupByColumn', 'UnitPrice');
    $grid.igGridGroupBy('groupByColumn', 'DateAdded');
    return $grid;
}

/** The group rows of both levels, and the price and date cells, as the grid shows them. */
const shown = ($grid) => ({
    priceGroups: groupRowTexts($grid, 0),
    dateGroups: groupRowTexts($grid, 1),
    prices: columnTexts($grid, 'UnitPrice'),
    dates: columnTexts($grid, 'DateAdded'),
});

/** What `shown` should give with prices in `priceRegional` and dates in `dateRegional` and `dateFormat`. */
const expected = (priceRegional, dateRegional, dateFormat) => ({
    priceGroups: byPrice().map(({ UnitPrice }) => `Unit Price: ${currencyText(priceRegional, UnitPrice)} (1)`),
    dateGroups: byPrice().map(({ DateAdded }) => `Date Added: ${dateText(dateRegional, DateAdded, dateFormat)} (1)`),
    prices: byPrice().map(({ UnitPrice }) => currencyText(priceRegional, UnitPrice)),
    dates: byPrice().map(({ DateAdded }) => dateText(dateRegional, DateAdded, dateFormat)),
});

/** The summaries of the prices and of the dates in each group summary row, top down. */
const shownSummaries = ($grid) => ({
    prices: summaryRows($grid).map((_, row) => [summaryTexts(row, 'UnitPrice')]).get(),
    dates: summaryRows($grid).map((_, row) => [summaryTexts(row, 'DateAdded')]).get(),
});

/**
 * What `shownSummaries` should give with prices in `priceRegional` and dates in `dateRegional`. A
 * summary row closes each group of each level, the date group's first: two per product, the same.
 */
const expectedSummaries = (priceRegional, dateRegional) => ({
    prices: byPrice().flatMap(({ UnitPrice }) => {
        const price = currencyText(priceRegional, UnitPrice);
        return Array(2).fill(['Count = 1', `Min = ${price}`, `Max = ${price}`, `Sum = ${price}`, `Avg = ${price}`]);
    }),
    dates: byPrice().flatMap(({ DateAdded }) => {
        const date = dateText(dateRegional, DateAdded);
        return Array(2).fill(['Count = 1', `Min = ${date}`, `Max = ${date}`]);
    }),
});

describe('igGridGroupBy with the regional option', () => {
    it("formats the group rows with the regional settings of their column, and follows a change of the grid's", async () => {
        const $grid = await groupedGrid({ dateFormat: 'dateLong' });
        expect(shown($grid)).toEqual(expected('en-GB', 'de', 'dateLong'));

        $grid.igGrid('option', 'regional', 'bg');

        expect(shown($grid)).toEqual(expected('en-GB', 'bg', 'dateLong'));
    });

    it('formats the group summaries with the regional settings of their column', async () => {
        const $grid = await groupedGrid({ groupBy: { groupSummaries: true } });

        expect(shown($grid)).toEqual(expected('en-GB', 'de', 'date'));
        expect(shownSummaries($grid)).toEqual(expectedSummaries('en-GB', 'de'));
    });

    // Known bug GROUP-SUMMARIES-REGIONAL, #229 (Tests/README.md): after a change of the regional
    // option, a grouped grid with group summaries writes the values of the records into the summary
    // rows and into the data rows of other records.
    it("formats the cells and the group summaries again when the grid's regional option changes", async () => {
        const $grid = await groupedGrid({ groupBy: { groupSummaries: true } });

        $grid.igGrid('option', 'regional', 'bg');

        expect(shown($grid)).toEqual(expected('en-GB', 'bg', 'date'));
        expect(shownSummaries($grid)).toEqual(expectedSummaries('en-GB', 'bg'));
    });
});
