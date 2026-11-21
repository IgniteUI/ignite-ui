// igGridColumnFixing with igGridTooltips: hovering a cell of a fixed or an unfixed column shows the
// cell's value next to it, in a tooltip at the pointer or in a popover below the cell, also after an
// unfixed column is hidden and with multi-column headers. The popover of a cell that is only partly
// in view beside the fixed columns shows over the part in view.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createGrid, loadIgnite } from '#harness';
import { expectPopoverBelow, expectTooltipNextTo, hoverCell, partInView, tooltipHandlers } from '../tooltips/tooltips.js';
import { cellOf, expectSplitLayout, fixColumn, hideColumn } from './fixed-layout.js';
import { columnKeysExcept, columns, records, rootColumns } from './records.js';

await loadIgnite({ modules: ['igGridColumnFixing', 'igGridTooltips', 'igGridHiding', 'igGridMultiColumnHeaders'] });

/**
 * The records of the column fixing specs with 100 more in Units in Stock, so that it does not show
 * the same numbers as ProductID: a tooltip with the value of the other column would go unnoticed.
 */
function products() {
    return records().map((record) => ({ ...record, UnitsInStock: record.UnitsInStock + 100 }));
}

/**
 * The grids of the old page: 20 records in 300px and 1240px of columns in 800px, without fixed
 * headers. The tooltips show for every cell (not only for cut-off text) and without a delay.
 */
function grid({ tooltips = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        primaryKey: 'ProductID',
        dataSource: products(),
        width: '800px',
        height: '300px',
        fixedHeaders: false,
        features: [
            { name: 'ColumnFixing' },
            ...features,
            { name: 'Tooltips', visibility: 'always', showDelay: 0, hideDelay: 0, ...tooltips },
        ],
        ...options,
    });
}

describe('igGridColumnFixing with igGridTooltips', () => {
    describe('with the tooltip style', () => {
        /** A grid with igGridHiding (columns are fixed and hidden through their feature chooser), with Units in Stock fixed. */
        async function unitsInStockFixed() {
            const $grid = await grid({ features: [{ name: 'Hiding' }] });
            await fixColumn($grid, 'UnitsInStock');
            expectSplitLayout($grid, { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock') });
            return $grid;
        }

        it('shows the value of a hovered cell next to the pointer, in the fixed and in the unfixed part', async () => {
            const $grid = await unitsInStockFixed();

            const fixedCell = await hoverCell($grid, cellOf($grid, 2, 'UnitsInStock'));
            expect(fixedCell.columnKey).toBe('UnitsInStock');
            await expectTooltipNextTo($grid, cellOf($grid, 2, 'UnitsInStock'), '102');

            const unfixedCell = await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
            expect(unfixedCell.columnKey).toBe('ProductDescription');
            await expectTooltipNextTo($grid, cellOf($grid, 1, 'ProductDescription'), 'beer1');
        });

        it('shows the values of the hovered cells after an unfixed column is hidden', async () => {
            const $grid = await unitsInStockFixed();
            await hideColumn($grid, 'ProductID');

            await hoverCell($grid, cellOf($grid, 2, 'UnitsInStock'));
            await expectTooltipNextTo($grid, cellOf($grid, 2, 'UnitsInStock'), '102');

            // Product Description is now the first column shown in the unfixed part, where ProductID was.
            const unfixedCell = await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
            expect(unfixedCell.columnKey).toBe('ProductDescription');
            await expectTooltipNextTo($grid, cellOf($grid, 1, 'ProductDescription'), 'beer1');
        });

        // Known bug TOOLTIPS-DESTROY-LEAK, #210 (Tests/README.md): destroy leaves igGridTooltips'
        // mouse handlers on the <tbody> of both parts.
        it('leaves no handlers on the rows of either part once it is destroyed', async () => {
            const $grid = await unitsInStockFixed();
            await hoverCell($grid, cellOf($grid, 2, 'UnitsInStock'));
            await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));

            $grid.igGridTooltips('destroy');

            expect(tooltipHandlers($grid.children('tbody')[0]), 'handlers on the <tbody> of the unfixed part').toEqual([]);
            expect(tooltipHandlers($grid.igGrid('fixedTable').children('tbody')[0]), 'handlers on the <tbody> of the fixed part')
                .toEqual([]);
        });
    });

    describe('with the popover style', () => {
        const popoverGrid = () => grid({ tooltips: { style: 'popover' } });

        it('shows the value of a hovered cell in a popover below it, in the fixed and in the unfixed part', async () => {
            const $grid = await popoverGrid();
            await fixColumn($grid, 'UnitsInStock');
            expectSplitLayout($grid, { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock') });

            await hoverCell($grid, cellOf($grid, 2, 'UnitsInStock'));
            await expectPopoverBelow($grid, cellOf($grid, 2, 'UnitsInStock'), '102');

            await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
            await expectPopoverBelow($grid, cellOf($grid, 1, 'ProductDescription'), 'beer1');
        });

        describe('of a cell partly hidden beside the fixed columns', () => {
            const fixed = ['UnitsInStock', 'ProductID', 'ProductDescription', 'ProductDescription2', 'Country'];

            /**
             * Five columns fixed (690px), so the unfixed part is 110px wide, its vertical scrollbar
             * included, and shows only the start of Unit Price (250px).
             */
            async function fiveColumnsFixed() {
                const $grid = await popoverGrid();
                for (const key of fixed) {
                    await fixColumn($grid, key);
                }
                expectSplitLayout($grid, { fixed, unfixed: ['UnitPrice', 'Seller', 'Position'] });
                return $grid;
            }

            // Bug 189918 (the old test, whose case is the one bug 186400 fixed): the popover was
            // centred on the whole cell, beside the part in view or out of view itself.
            it('shows the popover over the part in view of a cell cut off by the edge of the grid', async () => {
                const $grid = await fiveColumnsFixed();
                const $cell = cellOf($grid, 0, 'UnitPrice');
                const inView = partInView($grid, $cell);
                expect($cell[0].getBoundingClientRect().right, 'right of Unit Price').toBeGreaterThan(inView.right);

                // The middle of the cell is out of view (the pointer would scroll it into view): hover its start.
                await hoverCell($grid, $cell, { position: { x: 20, y: 10 } });

                await expectPopoverBelow($grid, $cell, '$ 0', inView);
            });

            // Bug 189918: when the unfixed part was scrolled so far that a cell was cut off on both
            // sides, under the fixed columns and by the edge of the grid, its popover showed partly
            // over the fixed columns.
            it('shows the popover over the part in view of a cell cut off on both sides, scrolled under the fixed columns', async () => {
                const $grid = await fiveColumnsFixed();
                const $rows = $grid.igGrid('scrollContainer');
                await userEvent.wheel($rows[0], { delta: { x: 50 } });
                await expect.poll(() => $rows.scrollLeft()).toBe(50);
                const $cell = cellOf($grid, 0, 'UnitPrice');
                const inView = partInView($grid, $cell);
                expect($cell[0].getBoundingClientRect().left, 'left of Unit Price').toBeLessThan(inView.left);
                expect($cell[0].getBoundingClientRect().right, 'right of Unit Price').toBeGreaterThan(inView.right);

                // The pointer has to be on the part in view: 50px of the cell are under the fixed columns.
                await hoverCell($grid, $cell, { position: { x: 70, y: 10 } });

                await expectPopoverBelow($grid, $cell, '$ 0', inView);
            });
        });
    });

    // Work item 171206.
    it('shows the values of hovered cells in the fixed part and under a multi-column header in the unfixed part', async () => {
        const $grid = await grid({
            columns: rootColumns(),
            width: '100%',
            fixedHeaders: true,
            accessibilityRendering: true,
            features: [{ name: 'MultiColumnHeaders' }],
        });
        await fixColumn($grid, 'ProductID');

        const fixedCell = await hoverCell($grid, cellOf($grid, 2, 'ProductID'));
        expect(fixedCell.columnKey).toBe('ProductID');
        await expectTooltipNextTo($grid, cellOf($grid, 2, 'ProductID'), '2');

        const unfixedCell = await hoverCell($grid, cellOf($grid, 1, 'ProductDescription'));
        expect(unfixedCell.columnKey).toBe('ProductDescription');
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'ProductDescription'), 'beer1');
    });
});
