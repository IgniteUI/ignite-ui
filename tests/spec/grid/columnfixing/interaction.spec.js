// igGridColumnFixing and the mouse: a row is highlighted in both parts, the rows of both parts
// scroll together, and clicking a fixed cell fires the grid's cellClick.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, createGrid, hover, loadIgnite, waitForEvent } from '#harness';
import { expectPartsAligned, fixedPart } from './fixed-layout.js';
import { columns, records } from './records.js';

await loadIgnite({ modules: ['igGridColumnFixing'] });

/** 40 rows in 300px: the rows scroll. ProductID is fixed from the start. */
function grid(options = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(40),
        width: '800px',
        height: '300px',
        fixedHeaders: true,
        features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }],
        ...options,
    });
}

const fixedRows = ($grid) => fixedPart($grid).body.children('tbody').children('tr');
const unfixedRows = ($grid) => $grid.children('tbody').children('tr');
const hovered = ($row) => $row.children('td').get().every((td) => td.classList.contains('ui-state-hover'));

describe('igGridColumnFixing and the mouse', () => {
    it('highlights the row in both parts when the pointer is over either part', async () => {
        const $grid = await grid();

        await hover(fixedRows($grid).eq(0).children('td').first());

        expect(hovered(fixedRows($grid).eq(0)), 'fixed row 1').toBe(true);
        expect(hovered(unfixedRows($grid).eq(0)), 'unfixed row 1').toBe(true);

        await hover(unfixedRows($grid).eq(1).children('td').first());

        expect(hovered(fixedRows($grid).eq(1)), 'fixed row 2').toBe(true);
        expect(hovered(unfixedRows($grid).eq(1)), 'unfixed row 2').toBe(true);
        expect(hovered(fixedRows($grid).eq(0)), 'fixed row 1 afterwards').toBe(false);
        expect(hovered(unfixedRows($grid).eq(0)), 'unfixed row 1 afterwards').toBe(false);
    });

    it('scrolls the rows of both parts when the mouse wheel turns over the fixed part', async () => {
        const $grid = await grid();
        const $fixedRows = $grid.igGrid('fixedBodyContainer');
        const $rows = $grid.igGrid('scrollContainer');

        await userEvent.wheel($fixedRows[0], { delta: { y: 300 } });

        await expect.poll(() => $rows.scrollTop()).toBeGreaterThan(0);
        await expect.poll(() => $fixedRows.scrollTop()).toBe($rows.scrollTop());
        expectPartsAligned($grid);
    });

    it('keeps the fixed rows in line when the rows are scrolled', async () => {
        const $grid = await grid();
        const $rows = $grid.igGrid('scrollContainer');

        await userEvent.wheel($rows[0], { delta: { y: 300 } });
        await expect.poll(() => $rows.scrollTop()).toBeGreaterThan(0);
        await expect.poll(() => $grid.igGrid('fixedBodyContainer').scrollTop()).toBe($rows.scrollTop());
        expectPartsAligned($grid);

        // To the bottom, as with the scrollbar.
        const bottom = $rows[0].scrollHeight - $rows[0].clientHeight;
        $rows.scrollTop(bottom);
        await expect.poll(() => $grid.igGrid('fixedBodyContainer').scrollTop()).toBe(bottom);
        expectPartsAligned($grid);
    });

    // Bug 185437: cellClick did not fire for the cells of a column fixed from the start.
    it('fires cellClick for a cell of a column fixed from the start', async () => {
        const $grid = await grid({ height: '900px', dataSource: records() });
        const clicked = waitForEvent($grid, 'iggridcellclick');

        await click(fixedRows($grid).eq(1).children('td').first());

        const { ui } = await clicked;
        expect(ui).toMatchObject({ colKey: 'ProductID', rowIndex: 1 });
        expect(ui.cellElement).toBe(fixedRows($grid).eq(1).children('td')[0]);
    });
});
