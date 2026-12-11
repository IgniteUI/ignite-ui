// igGridRowSelectors checkboxes in a flat grid: a row's checkbox selects and deselects its row, the
// header checkbox selects the rows of the current page, and both show the selection made in other
// ways: across pages, in collapsed groups, for rows rendered with renderNewRow and for rows selected
// while the grid renders.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite } from '#harness';
import { pager } from '../paging/pager.js';
import { groupRows, toggleGroupRow } from '../groupby/group-rows.js';
import { productColumns, products } from './data.js';
import { checkboxOf, checkState, checkStates, clickCheckbox, clickHeaderCheckbox, headerCheckbox, selectionState } from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridPaging', 'igGridGroupBy'] });

/** The 60 products on pages of `pageSize`, with checkboxes and multiple selection. */
function pagedGrid({ pageSize = 25, rowSelectors = {}, selection = {} } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '600px',
        height: '400px',
        defaultColumnWidth: '90px',
        columns: productColumns(),
        dataSource: products(60),
        features: [
            { name: 'Paging', type: 'local', pageSize },
            { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: true, ...rowSelectors },
            { name: 'Selection', multipleSelection: true, mode: 'cell', ...selection },
        ],
    });
}

/** The selection state (see `selectionState`) of every rendered row. */
function selectionStates($grid) {
    return dataRows($grid).map((_, row) => selectionState(row)).get();
}

describe('igGridRowSelectors checkboxes', () => {
    it('select the rows they are checked in, and keep them selected after paging away and back', async () => {
        const $grid = await pagedGrid();
        const { button } = pager($grid);

        await clickCheckbox(dataRows($grid).eq(0));
        await clickCheckbox(dataRows($grid).eq(2));
        await click(button('next'));
        expect(selectionStates($grid)).toEqual(Array(25).fill('not selected'));
        await click(button('prev'));

        const expected = Array(25).fill('not selected');
        expected[0] = expected[2] = 'selected';
        expect(selectionStates($grid)).toEqual(expected);
        expect($grid.igGridSelection('selectedRows').map(({ id }) => id)).toEqual([1, 3]);
    });

    it('deselect a selected row when unchecked', async () => {
        const $grid = await pagedGrid();

        await clickCheckbox(dataRows($grid).eq(1));
        expect(selectionState(dataRows($grid).eq(1))).toBe('selected');
        await clickCheckbox(dataRows($grid).eq(1));

        expect(selectionStates($grid)).toEqual(Array(25).fill('not selected'));
        expect($grid.igGridSelection('selectedRows')).toEqual([]);
    });

    describe('the header checkbox with paging', () => {
        // Bug 187898
        it('is unchecked when the grid renders', async () => {
            const $grid = await pagedGrid({ pageSize: 20, rowSelectors: { enableRowNumbering: false } });

            expect(checkState(headerCheckbox($grid))).toBe('off');
        });

        // Bug 243849
        it('is unchecked in a grid without records', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '500px',
                columns: [{ key: 'p', headerText: 'Column', dataType: 'string' }],
                dataSource: [],
                features: [
                    { name: 'Selection', multipleSelection: true },
                    { name: 'RowSelectors', enableCheckBoxes: true },
                    { name: 'Paging' },
                ],
            });

            expect(checkState(headerCheckbox($grid))).toBe('off');
        });

        // Bugs 185769 and 186213: checking the header checkbox on the second page deselected the
        // rows of the first.
        it.each([
            ['the pager buttons', ($grid, page) => click(pager($grid).button(page === 1 ? 'next' : 'prev'))],
            ['pageIndex', ($grid, page) => $grid.igGridPaging('pageIndex', page)],
        ])('selects the rows of each page it is checked on, changing pages with %s', async (_, goTo) => {
            const $grid = await pagedGrid({ pageSize: 20, rowSelectors: { enableRowNumbering: false } });

            await clickHeaderCheckbox($grid);
            expect(selectionStates($grid)).toEqual(Array(20).fill('selected'));
            await goTo($grid, 1);
            expect(checkState(headerCheckbox($grid))).toBe('off');
            await clickHeaderCheckbox($grid);
            expect(selectionStates($grid)).toEqual(Array(20).fill('selected'));
            await goTo($grid, 0);

            expect(selectionStates($grid)).toEqual(Array(20).fill('selected'));
            expect(checkState(headerCheckbox($grid))).toBe('on');
            expect($grid.igGridSelection('selectedRows')).toHaveLength(40);
        });

        it('deselects the rows of the current page when unchecked', async () => {
            const $grid = await pagedGrid({ pageSize: 20 });

            await clickHeaderCheckbox($grid);
            await clickHeaderCheckbox($grid);

            expect(selectionStates($grid)).toEqual(Array(20).fill('not selected'));
            expect(checkState(headerCheckbox($grid))).toBe('off');
            expect($grid.igGridSelection('selectedRows')).toEqual([]);
        });
    });

    // Bug 253773
    it('selects with the header checkbox the records of collapsed groups, which show checked when expanded', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '800px',
            primaryKey: 'ProductID',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '15%' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '40%' },
            ],
            dataSource: [
                { ProductID: 1, Name: 'Adjustable Race' },
                { ProductID: 2, Name: 'Adjustable Race' },
                { ProductID: 3, Name: 'BB Ball Bearing' },
                { ProductID: 4, Name: 'BB Ball Bearing' },
            ],
            features: [
                { name: 'RowSelectors', enableCheckBoxes: true },
                { name: 'Selection', multipleSelection: true },
                { name: 'GroupBy', initialExpand: false, columnSettings: [{ columnKey: 'Name', isGroupBy: true }] },
            ],
        });
        expect(dataRows($grid).not("[data-grouprow='true']")).toHaveLength(0);

        await clickHeaderCheckbox($grid);
        await toggleGroupRow(groupRows($grid).eq(0));
        let $row = $grid.igGrid('rowById', 1);
        expect(selectionState($row)).toBe('selected');
        expect(selectionState($grid.igGrid('rowById', 2))).toBe('selected');

        await clickCheckbox($row);
        expect(selectionState($grid.igGrid('rowById', 1))).toBe('not selected');
        await toggleGroupRow(groupRows($grid).eq(1));

        $row = $grid.igGrid('rowById', 3);
        expect(selectionState($row)).toBe('selected');
        expect(selectionState($grid.igGrid('rowById', 4))).toBe('selected');
        expect($grid.igGridSelection('selectedRows').map(({ id }) => id).sort((a, b) => a - b)).toEqual([2, 3, 4]);
    });

    it('select a row rendered with renderNewRow', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '300px',
            dataSource: [],
            columns: [{ key: 'Name', headerText: 'Name', dataType: 'string' }],
            features: [{ name: 'Selection' }, { name: 'RowSelectors', enableCheckBoxes: true }],
        });

        $grid.igGrid('renderNewRow', { Name: 'Name 1' });
        const $row = dataRows($grid).first();
        expect(checkboxOf($row)).toHaveLength(1);
        await clickCheckbox($row);

        expect(selectionState(dataRows($grid).first())).toBe('selected');
    });

    // Bug 216216
    it('show a row selected with selectRow in rowsRendered as checked', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'id',
            columns: [
                { headerText: 'id', key: 'id', dataType: 'number', hidden: true },
                { headerText: 'name', key: 'name', dataType: 'string' },
            ],
            dataSource: [
                { id: 2, name: 'Company2' },
                { id: 3, name: 'Company3' },
                { id: 1, name: 'Company1' },
                { id: 4, name: 'Company4' },
            ],
            features: [
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
            ],
            rowsRendered: (event) => {
                $(event.target).igGridSelection('selectRow', 1);
            },
        });

        expect(checkStates($grid)).toEqual(['off', 'on', 'off', 'off']);
        expect(selectionState($grid.igGrid('rowById', 3))).toBe('selected');
    });
});
