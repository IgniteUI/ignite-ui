// igGridUpdating with a multi-row layout: "Add new row" spans every column of the layout, the row for
// adding records and the records igGridUpdating renders (from the row edit dialog, setCellValue,
// updateRow, addRow) have the cells and spans of the layout, a deleted record keeps them, and the
// delete button shows in the middle of the hovered record's rows. Deleting a record keeps the grid's
// width and the zebra stripes of the records.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, fixture, hoverExactly, loadIgnite, renderedRecordIds } from '#harness';
import { companies, companyColumns, multiRowGrid, multiRowLayouts } from './data.js';
import {
    addRowButton, cell, deleteButton, keyOf, layoutOf, newRows, replaceText, rowEditDialog, shownValues, waitForDialog,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating', 'igGridPaging'] });

/** What the cells of products 1, 2 and 5 show at first, but for InStock (see `shown`). */
const SHOWN = {
    1: { ProductID: '1', UnitsInStock: '385', ProductDescription: 'hcupquwaf oh', UnitPrice: '358.74', DateAdded: '6/20/2004' },
    2: { ProductID: '2', UnitsInStock: '602', ProductDescription: 'eliyoqfqfei', UnitPrice: '140.29', DateAdded: '2/21/2000' },
    5: { ProductID: '5', UnitsInStock: '338', ProductDescription: 'wdilltsp', UnitPrice: '157.42', DateAdded: '2/28/2006' },
};

/** How a bool shows in the layout: as a checkbox with `renderCheckboxes`, as text without. */
const bool = (layout, value) => (layout.options.renderCheckboxes ? (value ? '[x]' : '[ ]') : String(value));

/** What the cells of product `id` show in the layout (see `shownValues`), with `changes`. */
const shown = (layout, id, changes = {}) => ({ ...SHOWN[id], InStock: bool(layout, true), ...changes });

/** Whether each `<tr>` of `$rows` has the class. */
const rowsWithClass = ($rows, name) => $rows.toArray().map((tr) => tr.classList.contains(name));

/**
 * Checks that each cell of `$rows` lines up with the header of its column: the same left and right
 * edges, give or take a pixel.
 */
function expectUnderHeaders($grid, $rows) {
    for (const td of $rows.children('td').toArray()) {
        const key = keyOf($grid, td);
        const header = document.getElementById(`${$grid.attr('id')}_${key}`).getBoundingClientRect();
        const { left, right } = td.getBoundingClientRect();
        expect(Math.abs(left - header.left), `left edge of ${key}`).toBeLessThanOrEqual(1);
        expect(Math.abs(right - header.right), `right edge of ${key}`).toBeLessThanOrEqual(1);
    }
}

/**
 * The zebra stripes of the rendered records: each record's id, followed by " alt" when all of its rows
 * have the alternate record style (" mixed" when only some have it).
 */
function stripes($grid) {
    return renderedRecordIds($grid).map((id) => {
        const alt = rowsWithClass(dataRows($grid).filter(`[data-id='${id}']`), 'ui-ig-altrecord');
        return id + (alt.every(Boolean) ? ' alt' : alt.some(Boolean) ? ' mixed' : '');
    });
}

describe('igGridUpdating with a multi-row layout', () => {
    describe('rendering', () => {
        it.each(multiRowLayouts)('renders "Add new row" as one cell across the $breadth columns of the $name layout', async (layout) => {
            const $grid = await multiRowGrid(layout);

            const $addRow = $grid.igGrid('headersTable').find("thead > tr[data-add-row='true']");
            expect($addRow).toHaveLength(1);
            expect($addRow.children()).toHaveLength(1);
            const $td = $addRow.children().first();
            expect($td[0]).toBe(addRowButton($grid)[0]);
            expect($td[0].colSpan).toBe(layout.breadth);
            expect($td.find('span')).toHaveLength(2);
            expect($td.find('span').eq(0).hasClass('ui-iggrid-addrowicon')).toBe(true);
            expect($td.find('span').eq(1).text()).toBe('Add new row');
            // It reaches from the left edge of the headers to their right edge.
            const headers = $grid.igGrid('headersTable').find('th').toArray().map((th) => th.getBoundingClientRect());
            const { left, right } = $td[0].getBoundingClientRect();
            expect(Math.abs(left - Math.min(...headers.map((rect) => rect.left)))).toBeLessThanOrEqual(1);
            expect(Math.abs(right - Math.max(...headers.map((rect) => rect.right)))).toBeLessThanOrEqual(1);
        });

        it.each(multiRowLayouts)('shows the row for adding records with the cells, spans and read-only columns of the $name layout, under their headers', async (layout) => {
            const $grid = await multiRowGrid(layout, { editMode: 'row' });
            expect(newRows($grid)).toHaveLength(layout.rows);
            expect(newRows($grid).filter(':visible')).toHaveLength(0);
            expect(layoutOf($grid, newRows($grid))).toEqual(layout.cells);

            await clickExactly(addRowButton($grid));

            expect(newRows($grid).filter(':visible')).toHaveLength(layout.rows);
            expect(addRowButton($grid)[0]).not.toBeVisible();
            expect(layoutOf($grid, newRows($grid))).toEqual(layout.cells);
            expectUnderHeaders($grid, newRows($grid));
        });

        it.each([
            { layout: multiRowLayouts[0], id: 1, key: 'UnitPrice' },
            { layout: multiRowLayouts[1], id: 2, key: 'InStock' },
            { layout: multiRowLayouts[2], id: 3, key: 'UnitPrice' },
        ])('shows the delete button in the middle of the rows of record $id when its $key cell is hovered in the $layout.name layout', async ({ layout, id, key }) => {
            const $grid = await multiRowGrid(layout);
            const $rows = $grid.igGrid('rowById', id);

            await hoverExactly(cell($grid, id, key));

            expect(deleteButton($grid)[0]).toBeVisible();
            const button = deleteButton($grid)[0].getBoundingClientRect();
            const top = $rows.first()[0].getBoundingClientRect().top;
            const { bottom, left, right } = $rows.last()[0].getBoundingClientRect();
            expect(Math.abs((button.top + button.bottom) / 2 - (top + bottom) / 2)).toBeLessThanOrEqual(1);
            expect(button.left).toBeGreaterThanOrEqual(left);
            expect(button.right).toBeLessThanOrEqual(right);
        });
    });

    describe('row edit dialog', () => {
        it.each(multiRowLayouts)('renders the record added through the row edit dialog in the $name layout', async (layout) => {
            const $grid = await multiRowGrid(layout);
            const opened = waitForDialog($grid, 'modalDialogOpened');
            $grid.igGridUpdating('startAddRowEdit');
            await opened;
            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(rowEditDialog($grid).container()[0]).toBeVisible();
            await replaceText($grid, 'UnitsInStock', '1111');

            const closed = waitForDialog($grid, 'modalDialogClosed');
            $grid.igGridUpdating('endEdit', true);
            await closed;

            const $rows = $grid.igGrid('rowById', 6);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expectUnderHeaders($grid, $rows);
            expect(shownValues($grid, $rows)).toEqual({
                ProductID: '6', UnitsInStock: '1111', ProductDescription: '', UnitPrice: '', DateAdded: '', InStock: bool(layout, false),
            });
            expect($grid.igGrid('findRecordByKey', 6)).toMatchObject({ ProductID: 6, UnitsInStock: 1111 });
        });

        it.each([
            { layout: multiRowLayouts[0], id: 1 },
            { layout: multiRowLayouts[1], id: 2 },
            { layout: multiRowLayouts[2], id: 5 },
        ])('shows the value typed into the row edit dialog in record $id and keeps the $layout.name layout', async ({ layout, id }) => {
            const $grid = await multiRowGrid(layout);
            const opened = waitForDialog($grid, 'modalDialogOpened');
            $grid.igGridUpdating('startEdit', id);
            await opened;
            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(rowEditDialog($grid).container()[0]).toBeVisible();
            await replaceText($grid, 'UnitsInStock', '1111');

            const closed = waitForDialog($grid, 'modalDialogClosed');
            $grid.igGridUpdating('endEdit', true);
            await closed;

            const $rows = $grid.igGrid('rowById', id);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expect(shownValues($grid, $rows)).toEqual(shown(layout, id, { UnitsInStock: '1111' }));
            expect($grid.igGrid('findRecordByKey', id).UnitsInStock).toBe(1111);
        });
    });

    describe('API, without autoCommit', () => {
        it.each([
            { layout: multiRowLayouts[0], id: 1, key: 'UnitsInStock', value: 1111 },
            { layout: multiRowLayouts[1], id: 2, key: 'UnitsInStock', value: 1111 },
            { layout: multiRowLayouts[2], id: 5, key: 'ProductDescription', value: 'changed' },
        ])('shows the value setCellValue sets in $key of record $id, every row of it modified, in the $layout.name layout', async ({ layout, id, key, value }) => {
            const $grid = await multiRowGrid(layout, {}, { autoCommit: false });

            $grid.igGridUpdating('setCellValue', id, key, value);

            const $rows = $grid.igGrid('rowById', id);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expect(shownValues($grid, $rows)).toEqual(shown(layout, id, { [key]: String(value) }));
            expect(rowsWithClass($rows, 'ui-iggrid-modifiedrecord')).toEqual(Array(layout.rows).fill(true));
            expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'cell', rowId: id, col: key, value }]);
        });

        it.each([
            { layout: multiRowLayouts[0], id: 1 },
            { layout: multiRowLayouts[1], id: 2 },
            { layout: multiRowLayouts[2], id: 5 },
        ])('shows the values updateRow sets in record $id, every row of it modified, in the $layout.name layout', async ({ layout, id }) => {
            const $grid = await multiRowGrid(layout, {}, { autoCommit: false });

            $grid.igGridUpdating('updateRow', id, { UnitsInStock: 1111, ProductDescription: 'changed' });

            const $rows = $grid.igGrid('rowById', id);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expect(shownValues($grid, $rows)).toEqual(shown(layout, id, { UnitsInStock: '1111', ProductDescription: 'changed' }));
            expect(rowsWithClass($rows, 'ui-iggrid-modifiedrecord')).toEqual(Array(layout.rows).fill(true));
            expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'row', rowId: id, row: { UnitsInStock: 1111, ProductDescription: 'changed' } }]);
        });

        it.each(multiRowLayouts)('renders the record addRow adds in the $name layout, every row of it modified', async (layout) => {
            const $grid = await multiRowGrid(layout, {}, { autoCommit: false });

            $grid.igGridUpdating('addRow', {
                ProductID: 10, UnitsInStock: 1000, ProductDescription: 'new', UnitPrice: 140.29, DateAdded: new Date(2010, 11, 12, 12), InStock: false,
            });

            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '10']);
            const $rows = $grid.igGrid('rowById', 10);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expectUnderHeaders($grid, $rows);
            expect(shownValues($grid, $rows)).toEqual({
                ProductID: '10', UnitsInStock: '1000', ProductDescription: 'new', UnitPrice: '140.29', DateAdded: '12/12/2010', InStock: bool(layout, false),
            });
            expect(rowsWithClass($rows, 'ui-iggrid-modifiedrecord')).toEqual(Array(layout.rows).fill(true));
            expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'newrow', rowId: 10 }]);
        });

        it.each([
            { layout: multiRowLayouts[0], id: 1 },
            { layout: multiRowLayouts[1], id: 2 },
            { layout: multiRowLayouts[2], id: 5 },
        ])('keeps showing record $id after deleteRow in the $layout.name layout, every row of it deleted', async ({ layout, id }) => {
            const $grid = await multiRowGrid(layout, {}, { autoCommit: false });

            $grid.igGridUpdating('deleteRow', id);

            const $rows = $grid.igGrid('rowById', id);
            expect(layoutOf($grid, $rows)).toEqual(layout.cells);
            expect(rowsWithClass($rows, 'ui-iggrid-deletedrecord')).toEqual(Array(layout.rows).fill(true));
            expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'deleterow', rowId: id }]);
        });
    });

    describe('deleting records', () => {
        // Bug 229384: a grid wider than its columns changed its width when a record was deleted.
        it('keeps the width of a grid wider than its columns when a record is deleted', async () => {
            const $parent = $('<div></div>').css('width', '1200px').appendTo(fixture());
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'company',
                columns: companyColumns(),
                dataSource: companies(28),
                autoCommit: true,
                width: '100%',
                autofitLastColumn: false,
                features: [{ name: 'Updating' }, { name: 'Paging', pageSize: 5 }],
            }, { parent: $parent });
            const width = $grid[0].getBoundingClientRect().width;

            $grid.igGridUpdating('deleteRow', 'Company 1');

            expect(renderedRecordIds($grid)).toEqual(['Company 2', 'Company 3', 'Company 4', 'Company 5', 'Company 6']);
            expect($grid[0].getBoundingClientRect().width).toBe(width);
        });

        // Bug 230028: deleting a record broke the zebra stripes of a multi-row layout.
        it.each(multiRowLayouts)('stripes the records of the $name layout alternately, all rows of a record alike, after records are deleted, added and rolled back', async (layout) => {
            const $grid = await multiRowGrid(layout);
            expect(stripes($grid)).toEqual(['1', '2 alt', '3', '4 alt', '5']);

            $grid.igGridUpdating('deleteRow', 2);
            expect(stripes($grid)).toEqual(['1', '3 alt', '4', '5 alt']);

            for (const id of [12, 13]) {
                $grid.igGridUpdating('addRow', { ProductID: id, UnitsInStock: 31, ProductDescription: 'Description', UnitPrice: 44 });
            }
            expect(stripes($grid)).toEqual(['1', '3 alt', '4', '5 alt', '12', '13 alt']);

            // Without autoCommit, a deleted record stays until the change is committed.
            $grid.igGrid('option', 'autoCommit', false);
            $grid.igGridUpdating('deleteRow', 1);
            expect(stripes($grid)).toEqual(['1', '3 alt', '4', '5 alt', '12', '13 alt']);

            for (const id of [23, 24, 25]) {
                $grid.igGridUpdating('addRow', { ProductID: id, UnitsInStock: 31, ProductDescription: 'Description', UnitPrice: 44 });
            }
            expect(stripes($grid)).toEqual(['1', '3 alt', '4', '5 alt', '12', '13 alt', '23', '24 alt', '25']);

            $grid.igGrid('rollback', 24, true);
            expect(stripes($grid)).toEqual(['1', '3 alt', '4', '5 alt', '12', '13 alt', '23', '25 alt']);
        });
    });
});
