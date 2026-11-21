// The events of igGridTooltips: tooltipShowing and tooltipShown when the pointer has rested on a
// cell, tooltipHiding and tooltipHidden when it leaves the grid, their arguments, cancelling
// tooltipShowing and tooltipHiding, and the delays before each.
import { describe, expect, it } from 'vitest';
import { createGrid, hoverExactly, loadIgnite, nextFrame, recordEvents, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';
import { cellOf, expectTooltipNextTo, hoverCell, movePointerOffGrid, tooltipOf } from './tooltips.js';

await loadIgnite({ modules: ['igGridTooltips'] });

const SHOWING = 'iggridtooltipstooltipshowing';
const SHOWN = 'iggridtooltipstooltipshown';
const HIDING = 'iggridtooltipstooltiphiding';
const HIDDEN = 'iggridtooltipstooltiphidden';
const EVENTS = [SHOWING, SHOWN, HIDING, HIDDEN];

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

/** Checks the arguments of an event of igGridTooltips for the cell with "15" (row 1, Units in Stock). */
function expectArgumentsOfUnitsInStock1($grid, ui) {
    expect(ui.owner.widgetName, 'owner').toBe('igGridTooltips');
    expect(ui.owner.grid.element[0], 'grid of the owner').toBe($grid[0]);
    expect(ui.element, 'element').toBe(cellOf($grid, 1, 'UnitsInStock')[0]);
    expect(ui.tooltip).toBe('15');
    expect(ui.value).toBe(15);
    expect(ui.index, 'row index').toBe(1);
    expect(ui.columnKey).toBe('UnitsInStock');
    expect(ui.columnIndex).toBe(1);
}

describe('igGridTooltips events', () => {
    it('fires tooltipShowing and then tooltipShown with the hovered cell, its value, row and column', async () => {
        const $grid = await productsGrid();
        const fired = recordEvents($grid, EVENTS);

        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));

        expect(fired.map(({ type }) => type)).toEqual([SHOWING, SHOWN]);
        for (const { ui } of fired) {
            expectArgumentsOfUnitsInStock1($grid, ui);
        }
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'UnitsInStock'), '15');
    });

    it('shows no tooltip when tooltipShowing is cancelled', async () => {
        const $grid = await productsGrid();
        $grid.on(SHOWING, () => false);
        const fired = recordEvents($grid, EVENTS);
        const showing = waitForEvent($grid, SHOWING);

        await hoverExactly(cellOf($grid, 2, 'UnitsInStock'));
        await showing;
        await nextFrame();

        expect(fired.map(({ type }) => type)).toEqual([SHOWING]);
        expect(tooltipOf($grid).tooltip().is(':visible'), 'tooltip visible').toBe(false);
    });

    it('fires tooltipHiding and then tooltipHidden, and hides the tooltip, when the pointer leaves the grid', async () => {
        const $grid = await productsGrid();
        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'UnitsInStock'), '15');
        const fired = recordEvents($grid, EVENTS);
        const hidden = waitForEvent($grid, HIDDEN);

        await movePointerOffGrid();
        await hidden;

        expect(fired.map(({ type }) => type)).toEqual([HIDING, HIDDEN]);
        for (const { ui } of fired) {
            expectArgumentsOfUnitsInStock1($grid, ui);
        }
        await expect.poll(() => tooltipOf($grid).tooltip().is(':visible'), 'tooltip visible').toBe(false);
    });

    it('keeps the tooltip when tooltipHiding is cancelled', async () => {
        const $grid = await productsGrid();
        await hoverCell($grid, cellOf($grid, 1, 'UnitsInStock'));
        await expectTooltipNextTo($grid, cellOf($grid, 1, 'UnitsInStock'), '15');
        $grid.on(HIDING, () => false);
        const fired = recordEvents($grid, EVENTS);
        const hiding = waitForEvent($grid, HIDING);

        await movePointerOffGrid();
        await hiding;

        // The tooltip may still be fading in. A fade-out would follow in the same animation queue
        // and end with the tooltip hidden.
        const { tooltip } = tooltipOf($grid);
        await expect.poll(() => tooltip().is(':animated'), 'tooltip fading').toBe(false);
        expect(tooltip().is(':visible'), 'tooltip visible').toBe(true);
        expect(tooltip().css('opacity'), 'opacity of the tooltip').toBe('1');
        expect(fired.map(({ type }) => type)).toEqual([HIDING]);
    });

    it('shows the tooltip showDelay ms after the pointer reaches a cell and hides it hideDelay ms after the pointer leaves the grid', async () => {
        const showDelay = 300;
        const hideDelay = 200;
        const $grid = await productsGrid({ showDelay, hideDelay });
        const $cell = cellOf($grid, 1, 'UnitsInStock');
        const times = {};
        $grid.on(EVENTS.join(' '), (event) => {
            times[event.type] = performance.now();
        });
        // Listeners on the document's capture phase run before igGridTooltips' handlers on the
        // grid's <tbody>, which start its timers.
        const onMove = (event) => {
            times.reached ??= $cell[0].contains(event.target) ? performance.now() : undefined;
        };
        document.addEventListener('mousemove', onMove, true);
        $grid.children('tbody')[0].addEventListener('mouseleave', () => {
            times.left = performance.now();
        }, true);

        try {
            await hoverCell($grid, $cell);
            const hidden = waitForEvent($grid, HIDDEN);
            await movePointerOffGrid();
            await hidden;
        } finally {
            document.removeEventListener('mousemove', onMove, true);
        }

        expect(times[SHOWING] - times.reached, 'ms from reaching the cell to tooltipShowing').toBeGreaterThanOrEqual(showDelay - 1);
        expect(times[SHOWN]).toBeGreaterThanOrEqual(times[SHOWING]);
        expect(times[HIDING] - times.left, 'ms from leaving the grid to tooltipHiding').toBeGreaterThanOrEqual(hideDelay - 1);
        expect(times[HIDDEN]).toBeGreaterThanOrEqual(times[HIDING]);
    });
});
