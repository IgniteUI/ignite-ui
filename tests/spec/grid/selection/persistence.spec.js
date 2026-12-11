// igGridSelection with persist (the default): the selected rows and cells stay selected when the grid
// binds its data again, is sorted, filtered or grouped, shows another page and comes back, or scrolls
// with continuous virtualization and comes back, wherever the records move to. It works with a
// primary key and, without one, with the keys the feature generates for the records. Templates and
// columnCssClass stay on the selected cells (bug 223828).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { productColumns } from '../rowselectors/data.js';
import { productGrid } from './grids.js';
import { cellOf, clickCell, reportedSelection, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridSorting', 'igGridPaging', 'igGridGroupBy', 'igGridFiltering'] });

/** The product columns, with the Name column in a template as on the old page's templated grids. */
function templatedColumns() {
    const columns = productColumns();
    columns[1].template = "<span style='color: red;'>${Name}</span>";
    return columns;
}

/** The ProductID texts of the rows (by index) that `names` (`row <index>`) point to. */
function productIdsOf($grid, names) {
    return names.map((name) => Number(cellOf($grid, Number(name.replace('row ', '')), 'ProductID').text()));
}

describe.each([
    ['with a primary key', 'ProductID'],
    ['without a primary key (generated keys)', null],
])('igGridSelection persistence, %s', (_, primaryKey) => {
    function cellGrid(options = {}) {
        return productGrid({ primaryKey, selection: { mode: 'cell', multipleSelection: true, persist: true }, ...options });
    }

    function rowGrid(options = {}) {
        return productGrid({ primaryKey, selection: { mode: 'row', multipleSelection: true, persist: true }, ...options });
    }

    /**
     * The old page's row grid with Sorting, Paging (pages of 10), GroupBy and Filtering, of `count`
     * products, with products 2 and 4 (rows 1 and 3) selected with clicks, product 4 last.
     */
    async function featuresGridWithTwoRows(count) {
        const $grid = await rowGrid({
            count,
            height: null,
            features: [
                { name: 'Sorting' },
                { name: 'Paging', pageSize: 10 },
                { name: 'GroupBy', persist: false },
                { name: 'Filtering', persist: false },
            ],
        });
        await clickCell(cellOf($grid, 1, 'ReorderPoint'));
        await clickCell(cellOf($grid, 3, 'ReorderPoint'), { ctrl: true });
        expect(shownSelection($grid)).toEqual(['row 1', 'row 3']);
        return $grid;
    }

    /** Clicks a row, which must leave only that row selected and active. */
    async function expectOnlyClickedRowSelected($grid, index) {
        await clickCell(cellOf($grid, index, 'ReorderPoint'));
        expect(shownSelection($grid)).toEqual([`row ${index}`]);
        expect(shownActive($grid)).toEqual([`row ${index}`]);
        expect(reportedSelection($grid)).toEqual([`row ${index}`]);
    }

    describe('after dataBind', () => {
        it('keeps the selected cells', async () => {
            const $grid = await cellGrid();
            await clickCell(cellOf($grid, 1, 'Name'));
            await clickCell(cellOf($grid, 2, 'ReorderPoint'), { ctrl: true });

            $grid.igGrid('dataBind');

            expect(shownSelection($grid)).toEqual(['row 1 › Name', 'row 2 › ReorderPoint']);
            expect(reportedSelection($grid)).toEqual(['row 1 › Name', 'row 2 › ReorderPoint']);
        });

        it('keeps the selected rows', async () => {
            const $grid = await rowGrid();
            await clickCell(cellOf($grid, 1, 'Name'));
            await clickCell(cellOf($grid, 3, 'Name'), { ctrl: true });

            $grid.igGrid('dataBind');

            expect(shownSelection($grid)).toEqual(['row 1', 'row 3']);
            expect(shownActive($grid)).not.toContain('row 1');
            expect(reportedSelection($grid)).toEqual(['row 1', 'row 3']);
        });

        it('keeps the selected cells and rows, with their cell templates', async () => {
            const $cellGrid = await cellGrid({ columns: templatedColumns() });
            await clickCell(cellOf($cellGrid, 1, 'Name'));
            await clickCell(cellOf($cellGrid, 2, 'ReorderPoint'), { ctrl: true });
            const $rowGrid = await rowGrid({ columns: templatedColumns() });
            await clickCell(cellOf($rowGrid, 1, 'Name'));
            await clickCell(cellOf($rowGrid, 3, 'Name'), { ctrl: true });

            $cellGrid.igGrid('dataBind');
            $rowGrid.igGrid('dataBind');

            expect(shownSelection($cellGrid)).toEqual(['row 1 › Name', 'row 2 › ReorderPoint']);
            expect(cellOf($cellGrid, 1, 'Name').children('span').text()).toBe('Product 2');
            expect(shownSelection($rowGrid)).toEqual(['row 1', 'row 3']);
            expect(cellOf($rowGrid, 3, 'Name').children('span').text()).toBe('Product 4');
        });
    });

    it('keeps the selected rows on the records after sorting, and clears them for a row clicked afterwards', async () => {
        const $grid = await featuresGridWithTwoRows(10);

        $grid.igGridSorting('sortColumn', 'ProductID', 'descending');

        // Products 10 … 1: product 4 is in row 6, product 2 in row 8.
        expect(shownSelection($grid)).toEqual(['row 6', 'row 8']);
        expect(productIdsOf($grid, shownSelection($grid))).toEqual([4, 2]);
        expect(shownActive($grid)).toEqual(['row 6']);
        expect(reportedSelection($grid)).toEqual(['row 6', 'row 8']);

        await expectOnlyClickedRowSelected($grid, 4);
    });

    it('keeps the selected rows on the records after filtering, and clears them for a row clicked afterwards', async () => {
        const $grid = await featuresGridWithTwoRows(10);

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', cond: 'greaterThan', expr: 1 }]);

        // Products 2 … 10: product 2 is in row 0, product 4 in row 2.
        expect(shownSelection($grid)).toEqual(['row 0', 'row 2']);
        expect(productIdsOf($grid, shownSelection($grid))).toEqual([2, 4]);
        expect(shownActive($grid)).toEqual(['row 2']);

        await expectOnlyClickedRowSelected($grid, 1);
    });

    it('keeps the selected rows on the records after grouping, and clears them for a row clicked afterwards', async () => {
        const $grid = await featuresGridWithTwoRows(10);

        $grid.igGridGroupBy('groupByColumn', 'ProductID');

        // A group row before each product: product 2 is in row 3, product 4 in row 7.
        expect(shownSelection($grid)).toEqual(['row 3', 'row 7']);
        expect(productIdsOf($grid, shownSelection($grid))).toEqual([2, 4]);
        expect(shownActive($grid)).toEqual(['row 7']);

        await expectOnlyClickedRowSelected($grid, 1);
    });

    it('shows no selection on the next page and the selected rows again on the first, and clears them for a row clicked afterwards', async () => {
        const $grid = await featuresGridWithTwoRows(25);

        $grid.igGridPaging('pageIndex', 1);

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual([]);

        $grid.igGridPaging('pageIndex', 0);

        expect(shownSelection($grid)).toEqual(['row 1', 'row 3']);
        expect(shownActive($grid)).toEqual(['row 3']);

        await expectOnlyClickedRowSelected($grid, 0);
    });

    it('shows no selection in rows rendered for other records with continuous virtualization, and the selected cells again when they are scrolled back', async () => {
        const $grid = await cellGrid({ count: 300, columns: templatedColumns(), rowVirtualization: true, virtualizationMode: 'continuous' });
        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(cellOf($grid, 2, 'ReorderPoint'), { ctrl: true });

        $grid.igGrid('virtualScrollTo', '5000px');
        await expect.poll(() => Number(cellOf($grid, 1, 'ProductID').text())).toBeGreaterThan(100);

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual([]);

        $grid.igGrid('virtualScrollTo', 0);
        await expect.poll(() => cellOf($grid, 1, 'ProductID').text()).toBe('2');

        expect(shownSelection($grid)).toEqual(['row 1 › Name', 'row 2 › ReorderPoint']);
        expect(reportedSelection($grid)).toEqual(['row 1 › Name', 'row 2 › ReorderPoint']);
    });
});

// Bug 223828.
it('keeps columnCssClass, the template and the selection on a selected cell after dataBind', async () => {
    const $grid = await createGrid({
        autoGenerateColumns: false,
        width: '400px',
        primaryKey: 'ProductID',
        columns: [
            { headerText: 'Name', key: 'Name', dataType: 'string', template: '<span style="color: green">${Name}</span>', columnCssClass: 'customClass' },
            { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
        ],
        dataSource: [{ Name: 'SomeName', ProductID: 1 }],
        features: [{ name: 'Selection', mode: 'cell' }],
    });
    const state = () => {
        const $cell = $grid.igGrid('cellById', 1, 'Name');
        return { customClass: $cell.hasClass('customClass'), spans: $cell.children('span').length, selection: shownSelection($grid) };
    };
    $grid.igGridSelection('selectCellById', 1, 'Name');
    expect(state()).toEqual({ customClass: true, spans: 1, selection: ['row 0 › Name'] });

    $grid.igGrid('dataBind');

    expect(state()).toEqual({ customClass: true, spans: 1, selection: ['row 0 › Name'] });
});
