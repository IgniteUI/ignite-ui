// The grids of the igGridSelection specs with igGridCellMerging: products whose values repeat in runs,
// merged physically (the first cell of a run spans the run and the other cells are hidden), with
// igGridSelection in cell mode and, for some, igGridColumnFixing.
//
// The 40 products come in four blocks of ten, after the old page's 1,000 records: its first three
// blocks and its last one. With every column merged, the runs are
//
//   UnitPrice           rows 2–10, 12–20, 22–30 and 32–39 ($ 1000; rows 1, 11, 21 and 31 are $ 10,
//                       so row 0 stands alone)
//   ProductDescription  rows 4–6, 16–17, 24–26 and 36–37
//   Country             rows 5–9 and 38–39
//
// and ProductID and UnitsInStock have none.
import { expect } from 'vitest';
import { createGrid } from '#harness';

const UNITS = [100, 15, 4356, 32, 65, 25, 98, 998, 43, 69];
const FANCY = 'fancy sport trainers for pro athletes';
const BMW = 'BMW 323 CI sport model RS';
const DESCRIPTIONS = {
    plain: ['Laptop', 'Hamburger', 'Beer', 'mobile phone', FANCY, FANCY, FANCY, 'mouse', 'keyboard', 'fish'],
    varied: ['Laptop', 'Hamburger', 'Beer', 'mobile phone', 'trainers', 'coffee cup', BMW, BMW, 'keyboard', 'fish'],
};
const BLOCKS = [
    { descriptions: DESCRIPTIONS.plain, countries: ['England', 'Germany', 'Belgium', 'France', 'Germany', 'Bulgaria', 'Bulgaria', 'Bulgaria', 'Bulgaria', 'Bulgaria'] },
    { descriptions: DESCRIPTIONS.varied, countries: ['France', 'Greece', 'Portugal', 'Russia', 'Greece', 'France', 'Italy', 'Poland', 'Holland', 'Bulgaria'] },
    { descriptions: DESCRIPTIONS.plain, countries: ['England', 'Germany', 'Belgium', 'France', 'Germany', 'England', 'Bulgaria', 'Belgium', 'Poland', 'Ukraine'] },
    { descriptions: DESCRIPTIONS.varied, countries: ['France', 'Greece', 'Portugal', 'Russia', 'Greece', 'France', 'Italy', 'Poland', 'Bulgaria', 'Bulgaria'] },
];

/** The 40 products described at the top of the file, with ids 1…40. */
export function mergingProducts() {
    return BLOCKS.flatMap(({ descriptions, countries }, block) => UNITS.map((units, i) => ({
        ProductID: block * 10 + i + 1,
        UnitsInStock: units,
        ProductDescription: descriptions[i],
        UnitPrice: i === 1 ? '$ 10' : '$ 1000',
        Country: countries[i],
    })));
}

const COLUMNS = {
    ProductID: { headerText: 'Product ID', dataType: 'number', width: 100 },
    UnitsInStock: { headerText: 'Units in Stock', dataType: 'number', width: 150 },
    ProductDescription: { headerText: 'Product Description', dataType: 'string', width: 150 },
    UnitPrice: { headerText: 'Unit Price', dataType: 'string', width: 150 },
    Country: { headerText: 'Country', dataType: 'string', width: 150 },
};

/** The columns of `mergingProducts()` with these keys, in this order. */
export function productColumns(keys) {
    return keys.map((key) => ({ key, ...COLUMNS[key] }));
}

/** The keys of the old page's usual column order. */
export const KEYS = ['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'Country'];

/**
 * A grid 500px high of `data` (`mergingProducts()` by default) in the columns `keys`, every column
 * merged physically, with igGridSelection in cell mode (single selection) and then `features`.
 */
export function mergingGrid({ keys = KEYS, data = mergingProducts(), features = [], ...options } = {}) {
    return createGrid({
        height: '500px',
        autoGenerateColumns: false,
        columns: productColumns(keys),
        dataSource: data,
        features: [
            { name: 'CellMerging', mergeType: 'physical', mergeOn: 'always' },
            { name: 'Selection', mode: 'cell' },
            ...features,
        ],
        ...options,
    });
}

/**
 * `mergingGrid` 700px wide with the columns `fixed` fixed (`direction` `left` or `right`), as the old
 * page fixed them: through igGridColumnFixing's column settings. The fixed part shows them in this
 * order; the check that it does, on the side of `direction`, keeps the tests' cell names honest.
 */
export async function fixedMergingGrid({ fixed, direction = 'left', ...options }) {
    const $grid = await mergingGrid({
        width: '700px',
        features: [{
            name: 'ColumnFixing',
            fixingDirection: direction,
            columnSettings: fixed.map((columnKey) => ({ columnKey, isFixed: true })),
        }],
        ...options,
    });
    const id = $grid.attr('id');
    const keys = ($row) => $row.children('td').map((_, cell) => cell.getAttribute('aria-describedby').slice(id.length + 1)).get();
    const $fixedRow = $grid.igGrid('fixedTable').children('tbody').children('tr').first();
    expect(keys($fixedRow), 'fixed columns').toEqual(fixed);
    const fixedLeft = $fixedRow[0].getBoundingClientRect().left;
    const unfixedLeft = $grid.children('tbody').children('tr')[0].getBoundingClientRect().left;
    expect(fixedLeft < unfixedLeft ? 'left' : 'right', 'side of the fixed columns').toBe(direction);
    return $grid;
}

/**
 * `'in view'` when a cell lies within the height of the grid's visible rows (with a pixel of
 * tolerance), else where it is.
 */
export function inView($grid, cell) {
    const container = $grid.igGrid('scrollContainer')[0];
    const top = container.getBoundingClientRect().top;
    const bottom = top + container.clientHeight;
    const rect = window.jQuery(cell)[0].getBoundingClientRect();
    return rect.top >= top - 1 && rect.bottom <= bottom + 1 ? 'in view' : `cell ${rect.top}–${rect.bottom}, rows in view ${top}–${bottom}`;
}
