// igTreeGridTooltips: the tooltip of a hovered cell of a tree grid shows the cell's value, also with
// a fixed column and the expanders in a column of their own, whose cells get no tooltip.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bodyRows } from '../grid/columnfixing/fixed-layout.js';
import { expectTooltipNextTo, hoverCell, hoverCellWithoutTooltip } from '../grid/tooltips/tooltips.js';
import { cell, employeesTreeGrid, expander, row, tasksTreeGrid } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridTooltips', 'igTreeGridColumnFixing'] });

/** igTreeGridTooltips showing the tooltip of every cell, with short delays. */
const tooltips = () => ({ name: 'Tooltips', visibility: 'always', showDelay: 50, hideDelay: 50 });

/**
 * A tree grid of the employees, narrower and lower than its rows (500 by 300px), with Employee ID
 * fixed and the expanders in a column of their own, which igTreeGridColumnFixing fixes too.
 */
function fixedGrid() {
    return employeesTreeGrid({
        width: '500px',
        height: '300px',
        renderExpansionIndicatorColumn: true,
        features: [tooltips(), { name: 'ColumnFixing', columnSettings: [{ columnKey: 'employeeID', isFixed: true }] }],
    });
}

describe('igTreeGridTooltips', () => {
    it('shows the value of a hovered cell of the last column in the tooltip, next to the pointer', async () => {
        const $grid = await tasksTreeGrid({ features: [tooltips()] });
        const $cell = cell($grid, row($grid, 0), 'progress');

        await hoverCell($grid, $cell);

        await expectTooltipNextTo($grid, $cell, '32%');
    });
});

describe('igTreeGridTooltips with igTreeGridColumnFixing', () => {
    it('shows the value of a hovered cell of the first unfixed column in the tooltip', async () => {
        const $grid = await fixedGrid();
        const $cell = bodyRows($grid).unfixed.first().children('td').first();
        expect($cell.attr('aria-describedby')).toBe(`${$grid.attr('id')}_firstName`);

        await hoverCell($grid, $cell);

        await expectTooltipNextTo($grid, $cell, 'Andrew');
    });

    it('shows no tooltip for a hovered cell of the expander column in the fixed part', async () => {
        const $grid = await fixedGrid();
        const $cell = bodyRows($grid).fixed.first().children('td').first();
        expect($cell.is('[data-skip]'), 'cell of the expander column').toBe(true);
        expect(expander($cell), 'expander in the cell').toHaveLength(1);

        await hoverCellWithoutTooltip($grid, $cell);
    });
});
