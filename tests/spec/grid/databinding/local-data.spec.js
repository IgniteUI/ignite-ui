// igGrid data binding to local data: an array of arrays, an array of objects, and the rows of the
// <table> the grid is created on.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, fixture, loadIgnite, rowTexts, track, uniqueId, waitForEvent } from '#harness';

const $ = await loadIgnite({ modules: ['igGrid'] });

const PRODUCTS = [
    ['1', '100', 'Laptop', '$ 1000'],
    ['2', '15', 'Hamburger', '$ 10'],
    ['3', '4356', 'Beer', '$ 345'],
    ['4', '32', 'mobile phone', '$ 555'],
    ['5', '65', 'trainers', '$ 10,100'],
    ['6', '25', 'coffee cup', '$ 5'],
    ['7', '98', 'BMW 323 CI', '$ 70,000'],
    ['8', '998', 'mouse', '$ 25'],
    ['9', '43', 'keyboard', '$ 100'],
    ['10', '69', 'fish', '$ 88'],
];

/** The 10 products as arrays of strings: id, units in stock, description, price. */
function productArrays() {
    return PRODUCTS.map((product) => [...product]);
}

/** The 10 products as objects, with numbers for the id and the units in stock. */
function productObjects() {
    return PRODUCTS.map(([id, units, description, price]) => ({
        ProductID: Number(id), UnitsInStock: Number(units), ProductDescription: description, UnitPrice: price,
    }));
}

/** Other values than `PRODUCTS`, so a test can tell which of the two the grid shows. */
const TABLE_ROWS = [
    ['1', '100', 'Laptop', '$ 1000'],
    ['2', '15', 'Hamburger', '$ 33'],
    ['3', '2000', 'mobile phone', '$ 5454'],
    ['4', '45', 'Beer', '$ 2323232'],
    ['5', '78', 'trainers', '$ 545454'],
];

/** The text of every data row, as `rowTexts` gives it. */
function shownRows($grid) {
    return dataRows($grid).map((_, row) => [rowTexts(row)]).get();
}

/** The header texts, in column order. */
function headerTexts($grid) {
    return $grid.igGrid('headersTable').find('thead th').map((_, th) => th.textContent.trim()).get();
}

/**
 * Creates an igGrid on a `<table>` whose `<tbody>` already holds `rows`, and resolves once it has
 * rendered. `createGrid` starts from an empty table.
 */
async function createGridOnTable(rows, options) {
    const body = rows.map((cells) => `<tr>${cells.map((text) => `<td>${text}</td>`).join('')}</tr>`).join('');
    const $table = $(`<table><tbody>${body}</tbody></table>`).attr('id', uniqueId('grid')).appendTo(fixture());
    track($table, 'igGrid');
    const rendered = waitForEvent($table, 'iggridrendered');
    $table.igGrid(options);
    await rendered;
    return $table;
}

describe('igGrid data binding to local data', () => {
    it('renders a row per array and a column per item with autoGenerateColumns', async () => {
        const $grid = await createGrid({ autoGenerateColumns: true, dataSource: productArrays() });

        expect(headerTexts($grid)).toEqual(['Column 1', 'Column 2', 'Column 3', 'Column 4']);
        expect(shownRows($grid)).toEqual(PRODUCTS);
    });

    it('renders a row per object with the values of the defined columns in their order', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '100px', dataType: 'number' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '80px', dataType: 'number' },
                { headerText: 'Product Description', key: 'ProductDescription', width: '150px', dataType: 'string' },
                { headerText: 'Unit Price', key: 'UnitPrice', width: '100px', dataType: 'string' },
            ],
            dataSource: productObjects(),
            width: '600px',
            height: '400px',
        });

        expect(headerTexts($grid)).toEqual(['Product ID', 'Units in Stock', 'Product Description', 'Unit Price']);
        expect(shownRows($grid)).toEqual(PRODUCTS);
    });

    describe('on a table that already has rows', () => {
        it('binds to those rows when no dataSource is given', async () => {
            const $grid = await createGridOnTable(TABLE_ROWS, { autoGenerateColumns: true });

            expect(headerTexts($grid)).toEqual(['Column 1', 'Column 2', 'Column 3', 'Column 4']);
            expect(shownRows($grid)).toEqual(TABLE_ROWS);
        });

        it('binds to the dataSource instead when one is given', async () => {
            const $grid = await createGridOnTable(TABLE_ROWS, { autoGenerateColumns: true, dataSource: productArrays() });

            expect(shownRows($grid)).toEqual(PRODUCTS);
        });
    });
});
