// igGridSelection with other grid features. With Summaries, Sorting, Paging, GroupBy and Filtering on
// (and persist off): the selected cells report their index and row index, a click in the summaries
// footer takes the activation away, and sorting or paging clears the selection. With persist on, a
// selected row stays selected after paging back and a mouse button released over another row
// (bug 181394). The arrow keys in a filter editor throw nothing (bug 185796). A selected cell stays
// selected when its column is hidden and shown again (bug 184143), and is no longer reported once its
// row is deleted (bug 184288). Read-only igGridUpdating columns do not keep a cell from being
// selected (bug 172085).
import { describe, expect, it } from 'vitest';
import { createGrid, dragAndDrop, loadIgnite, press, waitForEvent } from '#harness';
import { pager } from '../paging/pager.js';
import { filterInput } from '../filtering/filter-row.js';
import { errorsDuring, productGrid } from './grids.js';
import { cellOf, clickCell, reportedActive, reportedSelection, shownActive, shownSelection } from './selection.js';

await loadIgnite({
    modules: ['igGridSelection', 'igGridSummaries', 'igGridSorting', 'igGridPaging', 'igGridGroupBy', 'igGridFiltering', 'igGridHiding', 'igGridUpdating'],
});

/**
 * The old page's grid with every feature: no height, 60 products on pages of 10, summaries in a
 * footer that is not fixed, sorting, grouping and filtering, and cell selection without persistence.
 */
function allFeaturesGrid() {
    return productGrid({
        height: null,
        fixedFooters: false,
        selection: { mode: 'cell', multipleSelection: true, persist: false },
        features: [
            { name: 'Summaries' },
            { name: 'Sorting', type: 'local' },
            { name: 'Paging', type: 'local', pageSize: 10 },
            { name: 'GroupBy', type: 'local', persist: false },
            { name: 'Filtering', persist: false },
        ],
    });
}

/** The five records of the old page's small grids: col1 1…5 (the primary key), col2 a date. */
function datedRecords() {
    return [1, 2, 3, 4, 5].map((col1) => ({ col1, col2: new Date('2013/12/19') }));
}

function datedGrid(features) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: 'col1',
        columns: [
            { headerText: 'col1', key: 'col1', dataType: 'number' },
            { headerText: 'col2', key: 'col2', dataType: 'date' },
        ],
        dataSource: datedRecords(),
        features,
    });
}

describe('igGridSelection with other features', () => {
    describe('with Summaries, Sorting, Paging, GroupBy and Filtering, without persist', () => {
        it('renders a page of rows with igGridSelection on the grid', async () => {
            const $grid = await allFeaturesGrid();

            expect($grid.data('igGridSelection')).toBeTypeOf('object');
            expect($grid.children('tbody').children('tr')).toHaveLength(10);
        });

        it('reports the index and row index of a clicked cell, and keeps it selected but no longer active after a click in the summaries footer', async () => {
            const $grid = await allFeaturesGrid();

            await clickCell(cellOf($grid, 3, 'ReorderPoint'));

            expect(shownSelection($grid)).toEqual(['row 3 › ReorderPoint']);
            expect(shownActive($grid)).toEqual(['row 3 › ReorderPoint']);
            const [cell] = $grid.igGridSelection('selectedCells');
            expect({ index: cell.index, rowIndex: cell.rowIndex, columnKey: cell.columnKey }).toEqual({ index: 2, rowIndex: 3, columnKey: 'ReorderPoint' });

            // A mousedown on a summary cell opens its summaries drop-down.
            const $summaryCell = $grid.children('tfoot').children('tr').first().children('td').first();
            const opened = waitForEvent($grid, 'iggridsummariesdropdownopened');
            await clickCell($summaryCell.children('.ui-iggrid-summaries-footer-text-container'));
            await opened;

            expect(shownSelection($grid)).toEqual(['row 3 › ReorderPoint']);
            expect(shownActive($grid)).toEqual([]);
            expect($summaryCell.is('.ui-iggrid-selectedcell, .ui-iggrid-activecell, [aria-selected=true]')).toBe(false);

            // Closed again, so that its animation does not outlive the grid.
            const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
            await clickCell($summaryCell.children('.ui-iggrid-summaries-footer-text-container'));
            await closed;
        });

        it('clears the selection when the grid is sorted, and selects a cell clicked afterwards', async () => {
            const $grid = await allFeaturesGrid();
            await clickCell(cellOf($grid, 5, 'ReorderPoint'));

            $grid.igGridSorting('sortColumn', 'ReorderPoint', 'asc');

            expect(shownSelection($grid)).toEqual([]);
            expect(shownActive($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await clickCell(cellOf($grid, 5, 'ReorderPoint'));

            expect(shownSelection($grid)).toEqual(['row 5 › ReorderPoint']);
            expect(shownActive($grid)).toEqual(['row 5 › ReorderPoint']);
        });

        it('clears the selection when the page changes, also when the page with the selected cell comes back', async () => {
            const $grid = await allFeaturesGrid();
            await clickCell(cellOf($grid, 1, 'Name'));

            $grid.igGridPaging('pageIndex', 1);

            expect(shownSelection($grid)).toEqual([]);
            expect(shownActive($grid)).toEqual([]);

            await clickCell(cellOf($grid, 1, 'Name'));
            expect(shownSelection($grid)).toEqual(['row 1 › Name']);

            $grid.igGridPaging('pageIndex', 0);

            expect(shownSelection($grid)).toEqual([]);
            expect(shownActive($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);
        });
    });

    // Bug 181394.
    it('keeps a selected row selected after the page changes back and the mouse button is released over another row', async () => {
        const $grid = await productGrid({
            primaryKey: 'ProductID',
            height: null,
            selection: { mode: 'row' },
            features: [{ name: 'Paging', pageSize: 5 }],
        });
        await clickCell(cellOf($grid, 1, 'Name'));
        await clickCell(pager($grid).button('next'));
        expect($grid.igGridPaging('pageIndex')).toBe(1);
        expect(shownSelection($grid)).toEqual([]);

        // The pager changes the page on mousedown: the button goes down on Prev and comes up over the
        // last row of the first page. The rows are rendered anew in between, so the pointer aims at a
        // point, not at a row.
        const last = cellOf($grid, 4, 'Name')[0].getBoundingClientRect();
        const body = document.body.getBoundingClientRect();
        await dragAndDrop(pager($grid).button('prev'), document.body, {
            targetPosition: { x: last.left + last.width / 2 - body.left, y: last.top + last.height / 2 - body.top },
            steps: 5,
            force: true,
        });

        expect($grid.igGridPaging('pageIndex')).toBe(0);
        expect(shownSelection($grid)).toEqual(['row 1']);
        expect(reportedSelection($grid)).toEqual(['row 1']);
    });

    // Bug 185796.
    it('throws nothing for the arrow keys in a filter editor', async () => {
        const $grid = await productGrid({
            selection: { mode: 'cell', multipleSelection: true },
            features: [{ name: 'Filtering' }],
        });

        const errors = await errorsDuring(async () => {
            await clickCell(filterInput($grid, 'ProductID'));
            await press('{ArrowRight}');
            await press('{ArrowLeft}');
        });

        expect(errors).toEqual([]);
        expect(document.activeElement).toBe(filterInput($grid, 'ProductID')[0]);
        expect(shownSelection($grid)).toEqual([]);
    });

    // Bug 184143.
    it('keeps a selected cell selected when its column is hidden and shown again', async () => {
        const $grid = await datedGrid([
            { name: 'Hiding' },
            { name: 'Selection', persist: false, mode: 'cell', multipleSelection: false },
        ]);
        $grid.igGridSelection('selectCellById', 1, 'col1');

        $grid.igGridHiding('hideColumn', 'col1');
        $grid.igGridHiding('showColumn', 'col1');

        expect(reportedSelection($grid)).toEqual(['row 0 › col1']);
        expect(shownSelection($grid)).toEqual(['row 0 › col1']);
    });

    describe('with igGridUpdating', () => {
        // Bug 184288.
        it('no longer reports a selected cell once its row is deleted', async () => {
            const $grid = await datedGrid([
                { name: 'Updating', enableAddRow: false, enableDeleteRow: false, editMode: 'cell' },
                { name: 'Selection', mode: 'cell' },
            ]);
            $grid.igGridSelection('selectCellById', 1, 'col1');
            expect(reportedSelection($grid)).toEqual(['row 0 › col1']);

            $grid.igGridUpdating('deleteRow', 1);

            expect($grid.igGridSelection('selectedCell')).toBeNull();
            expect(shownSelection($grid)).toEqual([]);
        });

        // Bug 172085: after a click on a read-only cell, the next click selected nothing.
        it('selects a clicked cell, and then another one, when every column is read-only', async () => {
            const keys = ['col1', 'col2', 'col3', 'col4'];
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'col1',
                width: '600px',
                columns: keys.map((key, i) => ({ headerText: String(i + 1), key, dataType: 'string' })),
                dataSource: [['B', 2], ['C', 3]].map(([letter, n]) => ({ col1: `${letter}-1`, col2: `${n}-2`, col3: `${n}-3`, col4: `${n}-4` })),
                features: [
                    { name: 'Updating', columnSettings: keys.map((columnKey) => ({ columnKey, readOnly: true })) },
                    { name: 'Selection', mode: 'cell', multipleSelection: true },
                ],
            });

            await clickCell(cellOf($grid, 0, 'col1'));

            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(shownSelection($grid)).toEqual(['row 0 › col1']);
            expect(reportedSelection($grid)).toEqual(['row 0 › col1']);

            await clickCell(cellOf($grid, 0, 'col2'));

            expect(shownSelection($grid)).toEqual(['row 0 › col2']);
            expect(shownActive($grid)).toEqual(['row 0 › col2']);
            expect(reportedSelection($grid)).toEqual(['row 0 › col2']);
            expect(reportedActive($grid)).toBe('row 0 › col2');
        });
    });
});
