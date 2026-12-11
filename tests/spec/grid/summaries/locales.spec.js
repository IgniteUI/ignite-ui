// igGridSummaries with regional settings: the summaries are formatted with the grid's regional
// settings (its regional option or the global ones), French and Dutch here. Changing the global
// regional settings changes them for the whole page, so these tests have a spec file of their own and
// put en-US back after each test.
import { afterEach, describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products, timedColumns, timedProducts } from './data.js';
import { summaryTexts } from './summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries'], regional: ['fr', 'nl'] });

// Each regional file makes itself the global regional settings when it loads.
$.ig.util.changeGlobalRegional('en-US');

afterEach(() => {
    $.ig.util.changeGlobalRegional('en-US');
});

/** The products in a 500px high grid with summaries; `formats` gives columns a format. */
function grid({ formats = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns().map((column) => ({ ...column, ...(formats[column.key] && { format: formats[column.key] }) })),
        dataSource: products(),
        height: '500px',
        features: [{ name: 'Summaries' }],
        ...options,
    });
}

/** Sets the regional settings the way the test names: the grid's option or the global ones. */
const ways = (regional) => [
    ['the grid\'s regional option', { regional }],
    ['the global regional settings', { global: regional }],
];

describe('igGridSummaries with regional settings', () => {
    it.each(ways('fr'))('formats currencies, numbers and dates the French way with %s (autoFormat "dateandnumber")', async (_, { global, ...options }) => {
        if (global) {
            $.ig.util.changeGlobalRegional(global);
        }
        const $grid = await grid({ autoFormat: 'dateandnumber', formats: { ListPrice: 'currency' }, ...options });

        expect(summaryTexts($grid, 'ListPrice')).toEqual(['Count = 5', 'Min = 0,99 €', 'Max = 3 578,27 €', 'Sum = 5 192,28 €', 'Avg = 1 038,46 €']);
        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(['Count = 5', 'Min = 3', 'Max = 750', 'Sum = 1 200', 'Avg = 240']);
        expect(summaryTexts($grid, 'ProductID')[4]).toBe('Avg = 15,2');
        expect(summaryTexts($grid, 'SellStartDate')).toEqual(['Count = 5', 'Min = 01/06/1998', 'Max = 01/07/2003', '', '']);
    });

    // Bug 178392: a column format such as "0.00" ignored the Dutch separators.
    it.each(ways('nl'))('formats a column with the format "0.00" with the Dutch separators with %s', async (_, { global, ...options }) => {
        if (global) {
            $.ig.util.changeGlobalRegional(global);
        }
        const $grid = await grid({ formats: { ListPrice: '0.00' }, ...options });

        expect(summaryTexts($grid, 'ListPrice')).toEqual(['Count = 5', 'Min = 0,99', 'Max = 3.578,27', 'Sum = 5.192,28', 'Avg = 1.038,46']);
    });

    it('shows a time column without a format in 24 hours in French and with AM and PM in English, also in the summaries', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: timedColumns(null),
            dataSource: timedProducts(),
            primaryKey: 'ProductID',
            features: [{ name: 'Summaries' }],
        });
        const firstTime = () => dataRows($grid).first().children('td').last().text();

        $grid.igGrid('option', 'regional', 'fr');

        expect(firstTime()).toBe('12:01');
        expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Count = 4', 'Min = 12:01', 'Max = 13:07', '', '']);

        $grid.igGrid('option', 'regional', 'en-US');

        expect(firstTime()).toBe('12:01 PM');
        expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Count = 4', 'Min = 12:01 PM', 'Max = 1:07 PM', '', '']);
    });
});
