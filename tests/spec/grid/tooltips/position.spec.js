// Where igGridTooltips shows its tooltips: in the "tooltip" style at the pointer, moved by the
// cursor offsets, also when the window is scrolled; in the "popover" style next to the cell, also
// for a cell taller than the grid, without room below the grid, only partly in view, and with the
// popover's direction set to the left.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import { LONG_NAME, ages, people, productColumns, products, stock, stockColumns } from './data.js';
import { TOLERANCE, cellOf, expectTooltipNextTo, hoverCell, partInView, tooltipOf } from './tooltips.js';

const $ = await loadIgnite({ modules: ['igGridTooltips'] });

/** The products in a 400px grid without fixed headers, with tooltips on short delays. */
function productsGrid(tooltips = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: 400,
        dataSource: products(),
        columns: productColumns(),
        fixedHeaders: false,
        features: [{ name: 'Tooltips', visibility: 'always', showDelay: 20, hideDelay: 20, ...tooltips }],
    });
}

/**
 * The people in a 200px high grid with popovers. The first row is taller than the grid's rows area:
 * its name wraps to many lines.
 */
function peopleGrid(options = {}) {
    return createGrid({
        dataSource: people(),
        primaryKey: 'No',
        width: '500px',
        height: '200px',
        features: [{ name: 'Tooltips', visibility: 'always', style: 'popover', showDelay: 20, hideDelay: 20 }],
        ...options,
    });
}

/** The viewport box of an element. */
function box($element) {
    return $element[0].getBoundingClientRect();
}

/** The middle of a box, horizontally (`x`) and vertically (`y`). */
function middle({ left, right, top, bottom }) {
    return { x: (left + right) / 2, y: (top + bottom) / 2 };
}

describe('igGridTooltips positions', () => {
    describe('with the tooltip style', () => {
        it('shows the tooltip at the pointer, moved by the default cursor offsets, on every cell the pointer moves to', async () => {
            const $grid = await productsGrid();
            expect($grid.igGridTooltips('option', 'cursorLeftOffset')).toBe(10);
            expect($grid.igGridTooltips('option', 'cursorTopOffset')).toBe(15);

            for (const [row, key, text] of [[2, 'UnitsInStock', '4.356'], [3, 'UnitsInStock', '7'], [3, 'ProductID', '4']]) {
                await hoverCell($grid, cellOf($grid, row, key), { position: { x: 3, y: 3 } });
                await expectTooltipNextTo($grid, cellOf($grid, row, key), text);
            }
        });

        it('moves the tooltip by the cursorLeftOffset and cursorTopOffset options', async () => {
            const $grid = await productsGrid({ cursorLeftOffset: 30, cursorTopOffset: 40 });

            await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'), { position: { x: 3, y: 3 } });

            await expectTooltipNextTo($grid, cellOf($grid, 1, 'UnitsInStock'), '15');
        });

        // Bug 221185.
        it('shows the tooltip at the pointer when the window is scrolled to the right', async () => {
            const $grid = await createGrid({
                dataSource: ages(),
                height: 600,
                width: window.innerWidth + 1000,
                columns: [
                    { headerText: 'i', key: 'i', dataType: 'number' },
                    { headerText: 'Age', key: 'Age', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                ],
                features: [{ name: 'Tooltips', visibility: 'always', showDelay: 20, hideDelay: 20 }],
            });
            const $cell = cellOf($grid, 2, 'Name');
            try {
                window.scrollTo(box($cell).left - 100, 0);
                expect(window.scrollX, 'window scrolled to the right').toBeGreaterThan(500);

                await hoverCell($grid, $cell, { position: { x: 3, y: 3 } });

                await expectTooltipNextTo($grid, $cell, 'Bob Ferguson');
            } finally {
                window.scrollTo(0, 0);
            }
        });
    });

    describe('with the popover style', () => {
        // Bug 185813: the popover showed below the cell, out of view, when the bottom of the cell
        // was hidden.
        it('shows the popover of a cell taller than the grid at the bottom of the grid\'s rows', async () => {
            const $grid = await peopleGrid();
            const rows = $grid.igGrid('scrollContainer');
            const $cell = cellOf($grid, 0, 'Name');
            expect(box($cell).bottom, 'bottom of the cell').toBeGreaterThan(box(rows).bottom + 50);
            const { arrow, inner, popover } = tooltipOf($grid);

            await hoverCell($grid, $cell, { position: { x: 20, y: 20 } });

            expect(inner().text()).toBe(LONG_NAME);
            await expect.poll(() => popover().is(':visible'), 'popover visible').toBe(true);
            expect(arrow().hasClass('ui-igpopover-arrow-top'), 'arrow at the top, pointing up').toBe(true);
            expect(Math.abs(box(popover()).top - box(rows).bottom), 'top of the popover from the bottom of the rows').toBeLessThanOrEqual(TOLERANCE);
            expect(Math.abs(middle(box(popover())).x - middle(box($cell)).x), 'middle of the popover from the middle of the cell')
                .toBeLessThanOrEqual(TOLERANCE);
        });

        // Bug 186350: the popover showed below the grid when there was no room for it there.
        it('shows the popover above the grid\'s rows when there is no room for it below the grid', async () => {
            // Room above the grid, and 30px below it.
            $('<div></div>').css('height', `${window.innerHeight - 200 - 30}px`).appendTo(fixture());
            const $grid = await peopleGrid();
            const rows = $grid.igGrid('scrollContainer');
            const $cell = cellOf($grid, 0, 'Name');
            expect(window.innerHeight - box($grid.igGrid('container')).bottom, 'room below the grid').toBeLessThan(31);
            const { arrow, popover } = tooltipOf($grid);

            await hoverCell($grid, $cell, { position: { x: 20, y: 20 } });

            await expect.poll(() => popover().is(':visible'), 'popover visible').toBe(true);
            expect(window.scrollY, 'window scrolled').toBe(0);
            expect(arrow().hasClass('ui-igpopover-arrow-bottom'), 'arrow at the bottom, pointing down').toBe(true);
            expect(Math.abs(box(popover()).bottom - box(rows).top), 'bottom of the popover from the top of the rows').toBeLessThanOrEqual(TOLERANCE);
            expect(Math.abs(middle(box(popover())).x - middle(box($cell)).x), 'middle of the popover from the middle of the cell')
                .toBeLessThanOrEqual(TOLERANCE);
        });

        // Bug 186400: the popover was centred on the whole cell, beside the part in view.
        it('shows the popover over the part in view of a cell cut off by the edge of the grid', async () => {
            const $grid = await peopleGrid({
                width: '150px',
                columns: [
                    { headerText: 'No', key: 'No', dataType: 'number', width: 100 },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                    { headerText: 'Age', key: 'Age', dataType: 'number', width: 100 },
                ],
            });
            const $cell = cellOf($grid, 0, 'Name');
            const inView = partInView($grid, $cell);
            expect(box($cell).right, 'right of the cell').toBeGreaterThan(inView.right + 100);
            const { popover } = tooltipOf($grid);

            await hoverCell($grid, $cell, { position: { x: 10, y: 10 } });

            await expect.poll(() => popover().is(':visible'), 'popover visible').toBe(true);
            // The popover is wider than the part in view: its middle is over that part.
            const { x } = middle(box(popover()));
            expect(x, 'middle of the popover').toBeGreaterThanOrEqual(inView.left);
            expect(x, 'middle of the popover').toBeLessThanOrEqual(inView.right);
        });

        // Bug 192052.
        it('shows the popover to the left of the cell, centred on it, when the popover\'s direction is "left"', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: 1150,
                height: 550,
                defaultColumnWidth: 140,
                columns: stockColumns(),
                dataSource: stock(),
                features: [{ name: 'Tooltips', visibility: 'always', style: 'popover', showDelay: 20, hideDelay: 20 }],
            });
            const { arrow, inner, popover, tooltip } = tooltipOf($grid);
            tooltip().igPopover('option', 'direction', 'left');
            const $cell = cellOf($grid, 1, 'DateSold');

            await hoverCell($grid, $cell);

            expect(inner().text()).toBe('Sold 2');
            await expect.poll(() => popover().is(':visible'), 'popover visible').toBe(true);
            expect(arrow().hasClass('ui-igpopover-arrow-right'), 'arrow on the right, pointing right').toBe(true);
            expect(Math.abs(box(popover()).right - box($cell).left), 'right of the popover from the left of the cell').toBeLessThanOrEqual(TOLERANCE);
            expect(Math.abs(middle(box(popover())).y - middle(box($cell)).y), 'middle of the popover from the middle of the cell')
                .toBeLessThanOrEqual(TOLERANCE);
            expect(Math.abs(middle(box(arrow())).y - middle(box($cell)).y), 'middle of the arrow from the middle of the cell')
                .toBeLessThanOrEqual(TOLERANCE);
        });
    });
});
