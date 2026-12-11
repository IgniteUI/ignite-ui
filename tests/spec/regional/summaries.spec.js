// igGridSummaries with the grid's regional option: the summaries of a column are formatted with the
// regional settings its cells use, and follow a change of the grid's regional option.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { products } from './data.js';
import { columnTexts, currencyText, dateAddedTexts, dateText, priceTexts, productsGrid } from './regional.js';
import { summaryTexts } from '../grid/summaries/summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** The default summaries of the prices, as the regional settings `name` show a currency. */
function priceSummaries(name) {
    const prices = products().map(({ UnitPrice }) => UnitPrice);
    const sum = prices.reduce((total, price) => total + price, 0);
    return [
        `Count = ${prices.length}`,
        `Min = ${currencyText(name, Math.min(...prices))}`,
        `Max = ${currencyText(name, Math.max(...prices))}`,
        `Sum = ${currencyText(name, sum)}`,
        `Avg = ${currencyText(name, sum / prices.length)}`,
    ];
}

/** The default summaries of the dates (count, earliest and latest), as the regional settings `name` show them. */
function dateSummaries(name) {
    const times = products().map(({ DateAdded }) => DateAdded.getTime());
    return [
        `Count = ${times.length}`,
        `Min = ${dateText(name, new Date(Math.min(...times)))}`,
        `Max = ${dateText(name, new Date(Math.max(...times)))}`,
        '',
        '',
    ];
}

describe('igGridSummaries with the regional option', () => {
    it("formats the summaries of a column with the regional settings of its cells, and follows a change of the grid's", async () => {
        const $grid = await productsGrid({
            regional: 'de',
            columns: { UnitPrice: { regional: 'en-GB' } },
            features: [{ name: 'Summaries' }],
        });
        expect(columnTexts($grid, 'UnitPrice')).toEqual(priceTexts('en-GB'));
        expect(columnTexts($grid, 'DateAdded')).toEqual(dateAddedTexts('de'));
        expect(summaryTexts($grid, 'UnitPrice')).toEqual(priceSummaries('en-GB'));
        expect(summaryTexts($grid, 'DateAdded')).toEqual(dateSummaries('de'));

        $grid.igGrid('option', 'regional', 'ja');

        expect(columnTexts($grid, 'UnitPrice')).toEqual(priceTexts('en-GB'));
        expect(columnTexts($grid, 'DateAdded')).toEqual(dateAddedTexts('ja'));
        expect(summaryTexts($grid, 'UnitPrice')).toEqual(priceSummaries('en-GB'));
        expect(summaryTexts($grid, 'DateAdded')).toEqual(dateSummaries('ja'));
    });
});
