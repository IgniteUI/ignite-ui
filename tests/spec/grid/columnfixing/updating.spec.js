// igGridColumnFixing with igGridUpdating: rows added, deleted and updated through the igGridUpdating
// API change in both parts, which stay aligned, also when an update gives a row more lines, and a
// row deleted without autoCommit is marked as deleted in both parts until the deletion is rolled back.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { bodyRows, expectSplitLayout } from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';

await loadIgnite({ modules: ['igGridColumnFixing', 'igGridUpdating'] });

/**
 * The old page's grid: 20 records in 300px and 1240px of columns in 800px, without fixed headers,
 * with Units in Stock fixed from the start.
 */
function grid(options) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        primaryKey: 'ProductID',
        dataSource: records(),
        width: '800px',
        height: '300px',
        fixedHeaders: false,
        features: [
            { name: 'ColumnFixing', columnSettings: [{ columnKey: 'UnitsInStock', isFixed: true }] },
            { name: 'Updating' },
        ],
        ...options,
    });
}

/**
 * Units in Stock fixed, the other columns unfixed. igGridUpdating adds its "Add new row" rows to the
 * headers, so the header rows are left out.
 */
const split = { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock'), headers: false };

/** The ProductIDs of the records the grid shows (the data view). */
const shownIds = ($grid) => $grid.data('igGrid').dataSource.dataView().map(({ ProductID }) => ProductID);

/** The row of the record in each part. */
function rowsOf($grid, id) {
    const { fixed, unfixed } = bodyRows($grid);
    const row = ($rows) => $rows.filter(`[data-id='${id}']`);
    return { fixed: row(fixed), unfixed: row(unfixed) };
}

/** How many rows the record has in each part: one in each when it shows in both. */
function rowCounts($grid, id) {
    const { fixed, unfixed } = rowsOf($grid, id);
    return { fixed: fixed.length, unfixed: unfixed.length };
}

/** The height (px) of the record's row in the unfixed part. */
const rowHeight = ($grid, id) => rowsOf($grid, id).unfixed[0].getBoundingClientRect().height;

describe('igGridColumnFixing with igGridUpdating', () => {
    describe('with autoCommit', () => {
        const options = { autoCommit: true };

        it('shows a row added through the API in both parts', async () => {
            const $grid = await grid(options);
            expectSplitLayout($grid, split);

            $grid.igGridUpdating('addRow', { ProductID: 100 });

            expect(shownIds($grid)).toEqual([...records().map(({ ProductID }) => ProductID), 100]);
            expect(rowCounts($grid, 100)).toEqual({ fixed: 1, unfixed: 1 });
            expectSplitLayout($grid, split);
        });

        it('removes rows deleted through the API from both parts', async () => {
            const $grid = await grid(options);

            $grid.igGridUpdating('deleteRow', 1).igGridUpdating('deleteRow', 2).igGridUpdating('deleteRow', 3);

            expect(shownIds($grid)).toEqual(records().map(({ ProductID }) => ProductID).filter((id) => id < 1 || id > 3));
            expect(rowCounts($grid, 2)).toEqual({ fixed: 0, unfixed: 0 });
            expectSplitLayout($grid, split);
        });

        it('makes both parts of a row taller when an update gives the row more lines, after rows were added and deleted', async () => {
            const $grid = await grid(options);
            $grid.igGridUpdating('addRow', { ProductID: 100 });
            $grid.igGridUpdating('deleteRow', 1).igGridUpdating('deleteRow', 2).igGridUpdating('deleteRow', 3);
            // Record 0 shows two lines in both descriptions, the added record one line.
            const twoLines = rowHeight($grid, 0);
            expect(rowHeight($grid, 100), 'added row before the update').toBeLessThan(twoLines);

            $grid.igGridUpdating('updateRow', 100, { ProductID: 100, ProductDescription: 'a<br />b<br />c' });

            expect(rowHeight($grid, 100), 'updated row, three lines').toBeGreaterThan(twoLines);
            // Scrolled to the bottom (addRow scrolled to the added row), the browser's scroll
            // anchoring scrolls the unfixed rows by the height the row gained, and the fixed rows
            // follow on the scroll event.
            await expect.poll(() => $grid.igGrid('fixedBodyContainer').scrollTop(), 'scrollTop of the fixed rows')
                .toBe($grid.igGrid('scrollContainer').scrollTop());
            // The fixed part of the row is as high as the unfixed part (expectPartsAligned).
            expectSplitLayout($grid, split);
        });
    });

    // Bug 223810: the fixed part of a row was not updated when the row's changes were rolled back
    // with updateUI.
    it('marks a row deleted without autoCommit in both parts, and unmarks both when the deletion is rolled back with updateUI', async () => {
        const $grid = await grid({ autoCommit: false });
        const deleted = () => {
            const { fixed, unfixed } = rowsOf($grid, 1);
            return { fixed: fixed.hasClass('ui-iggrid-deletedrecord'), unfixed: unfixed.hasClass('ui-iggrid-deletedrecord') };
        };

        $grid.igGridUpdating('deleteRow', 1);

        expect(rowCounts($grid, 1)).toEqual({ fixed: 1, unfixed: 1 });
        expect(deleted(), 'after deleteRow').toEqual({ fixed: true, unfixed: true });

        $grid.igGrid('rollback', 1, true);

        expect(rowCounts($grid, 1)).toEqual({ fixed: 1, unfixed: 1 });
        expect(deleted(), 'after rollback').toEqual({ fixed: false, unfixed: false });
        expectSplitLayout($grid, split);
    });
});
