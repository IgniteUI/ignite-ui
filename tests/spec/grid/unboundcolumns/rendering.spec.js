// How igGrid renders unbound columns, and the values it reads from them: a cell for every column in
// every row; dates from unboundValues in the column's format; bools from unboundValues as
// checkboxes; a formula named by the name of its function, rendered through a template; and values
// that a dataBound handler writes into the records.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite } from '#harness';
import { DATE_TEXTS, PRODUCT_KEYS, SIMPLE_NAMES, TOTALS, products, unboundDates } from './data.js';
import { cellKeys, checkboxStates, productsGrid, textsOf } from './unbound-columns.js';

await loadIgnite({ modules: ['igGrid'] });

/** The indexes of the rows of `products()`, which are their row ids: the grid has no primary key. */
const ROWS = products().map((_, index) => index);

/** The keys of the header cells, in order. */
function headerKeys($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return $grid.igGrid('headersTable').children('thead').children('tr').first().children('th')
        .map((_, th) => th.id.slice(prefix.length)).get();
}

describe('igGrid unbound columns', () => {
    it('renders a header and a cell in every row for each bound and unbound column, in order', async () => {
        const $grid = await productsGrid();

        expect($grid.igGrid('option', 'columns').map(({ key }) => key)).toEqual(PRODUCT_KEYS);
        expect(headerKeys($grid)).toEqual(PRODUCT_KEYS);
        expect(dataRows($grid)).toHaveLength(products().length);
        dataRows($grid).each((index, row) => {
            expect(cellKeys(row), `row ${index}`).toEqual(PRODUCT_KEYS);
        });
    });

    describe('with unboundValues', () => {
        it('getCellValue returns the date unboundValues gives each record, and nothing for the record after them', async () => {
            const $grid = await productsGrid();

            unboundDates().forEach((date, index) => {
                expect($grid.igGrid('getCellValue', index, 'UnboundDate'), `row ${index}`).toEqual(date);
            });
            // Called on the instance: the widget bridge returns the jQuery object for undefined.
            expect($grid.data('igGrid').getCellValue(6, 'UnboundDate') ?? null).toBeNull();
        });

        it('renders the dates in the format of the column, and an empty cell for the record after them', async () => {
            const $grid = await productsGrid();

            expect(textsOf($grid, 'UnboundDate')).toEqual([...DATE_TEXTS, '']);
            DATE_TEXTS.forEach((text, index) => {
                expect($grid.igGrid('getCellText', index, 'UnboundDate'), `row ${index}`).toBe(text);
            });
        });

        // Bug 126903: the records after the values of a bool column get false, not nothing.
        it('renders bools as checked and unchecked checkboxes, unchecked for the records after them', async () => {
            const $grid = await productsGrid();

            expect(checkboxStates($grid, 'IsPromotion'))
                .toEqual(['checked', 'unchecked', 'unchecked', 'checked', 'unchecked', 'unchecked', 'unchecked']);
            expect(ROWS.map((index) => $grid.igGrid('getCellValue', index, 'IsPromotion')))
                .toEqual([true, false, false, true, false, false, false]);
        });
    });

    describe('with a formula', () => {
        it('computes the value of every record with the function the formula names', async () => {
            const $grid = await productsGrid();

            expect(ROWS.map((index) => $grid.igGrid('getCellValue', index, 'Total'))).toEqual(TOTALS);
        });

        it('renders the values through the template of the column', async () => {
            const $grid = await productsGrid();

            const texts = TOTALS.map((total) => `Total: ${total}`);
            expect(textsOf($grid, 'Total')).toEqual(texts);
            expect(ROWS.map((index) => $grid.igGrid('getCellText', index, 'Total'))).toEqual(texts);
        });
    });

    it('shows the values a dataBound handler writes into the records for a column without values of its own', async () => {
        const $grid = await productsGrid();

        expect(textsOf($grid, 'SimpleName')).toEqual(SIMPLE_NAMES);
        expect(ROWS.map((index) => $grid.igGrid('getCellText', index, 'SimpleName'))).toEqual(SIMPLE_NAMES);
    });
});
