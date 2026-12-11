// igGridRowSelectors rendering in a flat grid: the header cell, a row selector cell at the start of
// every row with the row number and the checkbox as the options ask, the header checkbox (only with
// multiple selection), the width of the column, and igGrid's getCellText, whose column index counts
// the row selector cell.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { columnWidth, headerCell, headerCheckbox, numberOf, rowNumbers, rowSelectorCells, rowSelectorOf } from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection'] });

/** The products in a 600×400 grid with the row selectors `rowSelectors` and igGridSelection `selection`. */
function productGrid({ rowSelectors = {}, selection = {}, count = 30, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '400px',
        defaultColumnWidth: '90px',
        columns: productColumns(),
        dataSource: products(count),
        features: [
            { name: 'RowSelectors', ...rowSelectors },
            { name: 'Selection', ...selection },
        ],
        ...options,
    });
}

/** What a row selector cell holds, in order: `icon` (the row indicator), `number` and `checkbox`. */
function contents(cell) {
    return $(cell).children().map((_, child) => {
        const $child = $(child);
        if ($child.is('span.ui-icon-triangle-1-e')) {
            return 'icon';
        }
        if ($child.is('span.ui-iggrid-rowselector-row-number')) {
            return 'number';
        }
        if ($child.is("span[name='chk']")) {
            return 'checkbox';
        }
        return child.outerHTML;
    }).get();
}

describe('igGridRowSelectors rendering', () => {
    describe.each([
        { enableRowNumbering: false, enableCheckBoxes: false, cell: ['icon'], width: '55px' },
        { enableRowNumbering: false, enableCheckBoxes: true, cell: ['icon', 'checkbox'], width: '55px' },
        { enableRowNumbering: true, enableCheckBoxes: false, cell: ['icon', 'number'], width: '55px' },
        { enableRowNumbering: true, enableCheckBoxes: true, cell: ['icon', 'number', 'checkbox'], width: '70px' },
    ])('with enableRowNumbering: $enableRowNumbering and enableCheckBoxes: $enableCheckBoxes', ({ cell, width, ...rowSelectors }) => {
        it(`renders ${cell.join(', ')} in a ${width} cell at the start of every row`, async () => {
            const $grid = await productGrid({ rowSelectors });

            const $rows = dataRows($grid);
            expect($rows).toHaveLength(30);
            expect($rows.map((_, row) => $(row).children().first().is('th.ui-iggrid-rowselector-class')).get()).toEqual(Array(30).fill(true));
            expect(rowSelectorCells($grid).map((_, th) => contents(th).join(', ')).get()).toEqual(Array(30).fill(cell.join(', ')));
            expect(columnWidth($grid)).toBe(width);
            expect(columnWidth($grid.igGrid('headersTable'))).toBe(width);
            expect(headerCell($grid)).toHaveLength(1);
            expect(headerCell($grid).index()).toBe(0);
        });
    });

    it('numbers the rows from 1', async () => {
        const $grid = await productGrid({ rowSelectors: { enableRowNumbering: true } });

        expect(rowNumbers($grid)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
    });

    it('makes the column as wide as rowSelectorColumnWidth', async () => {
        const $grid = await productGrid({ rowSelectors: { enableCheckBoxes: true, rowSelectorColumnWidth: 50 } });

        expect(columnWidth($grid)).toBe('50px');
        expect(columnWidth($grid.igGrid('headersTable'))).toBe('50px');
        expect(rowSelectorOf(dataRows($grid).first()).outerWidth()).toBe(50);
    });

    describe('the header cell', () => {
        it('has a checkbox with checkboxes and multiple selection', async () => {
            const $grid = await productGrid({ rowSelectors: { enableCheckBoxes: true }, selection: { multipleSelection: true } });

            expect(headerCheckbox($grid)).toHaveLength(1);
            expect(headerCell($grid).children()).toHaveLength(1);
        });

        it('is empty with checkboxes and single selection', async () => {
            const $grid = await productGrid({ rowSelectors: { enableCheckBoxes: true, enableRowNumbering: true } });

            expect(headerCell($grid)).toHaveLength(1);
            expect(headerCell($grid).html()).toBe('');
        });

        it('is empty without checkboxes', async () => {
            const $grid = await productGrid({ rowSelectors: { enableRowNumbering: true }, selection: { multipleSelection: true } });

            expect(headerCell($grid)).toHaveLength(1);
            expect(headerCell($grid).html()).toBe('');
        });
    });

    it('renders with fixedHeaders: false, with the header cell in the grid table', async () => {
        const $grid = await productGrid({
            fixedHeaders: false,
            rowSelectors: { enableCheckBoxes: true, enableRowNumbering: false },
            selection: { mode: 'cell' },
        });

        expect($grid.children('thead').find('th.ui-iggrid-rowselector-header')).toHaveLength(1);
        expect(columnWidth($grid)).toBe('55px');
        expect(rowSelectorCells($grid)).toHaveLength(30);
        expect(numberOf(rowSelectorCells($grid).first())).toBe('');
    });

    describe('getCellText', () => {
        // The column index of getCellText is the index of the cell in the row, and the row
        // selector cell is the first cell.
        it('counts the row selector cell in the column index, by row index without a primary key', async () => {
            const $grid = await productGrid({ rowSelectors: { enableCheckBoxes: true, enableRowNumbering: true } });

            expect($grid.igGrid('getCellText', 2, 'Name')).toBe('Product 3');
            expect($grid.igGrid('getCellText', 2, 2)).toBe('Product 3');
        });

        it('counts the row selector cell in the column index, by primary key with one', async () => {
            const $grid = await productGrid({ primaryKey: 'ProductID', rowSelectors: { enableCheckBoxes: true } });

            expect($grid.igGrid('getCellText', 3, 'Name')).toBe('Product 3');
            expect($grid.igGrid('getCellText', 3, 2)).toBe('Product 3');
        });
    });
});
