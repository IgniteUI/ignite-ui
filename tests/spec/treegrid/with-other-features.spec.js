// igTreeGrid with its features, as far as the igTreeGrid page and the basic integration page tested
// them: filtering and sorting limited to some levels of the hierarchy, the tooltip of a child row added
// with igTreeGridUpdating, and keyboard navigation with igTreeGridSelection at the end of a tree grid
// with row virtualization. The feature pages (treegrid/filtering, treegrid/sorting, …) test the
// features themselves.
import { describe, expect, it } from 'vitest';
import { clickExactly, hoverExactly, loadIgnite, nextFrame, press, recordEvents } from '#harness';
import { employeeIdsInTreeOrder } from './data.js';
import { cell, employeesTreeGrid, expander, levelOf, row, rows, shownIds, shownTexts } from './treegrid.js';

const $ = await loadIgnite({
    modules: ['igTreeGridFiltering', 'igTreeGridSorting', 'igTreeGridTooltips', 'igTreeGridUpdating', 'igTreeGridSelection'],
});

/**
 * Moves the pointer over a cell and resolves with the text igTreeGridTooltips shows for it, once its
 * tooltipShown event has fired for that cell.
 */
async function hoverForTooltip($grid, $cell) {
    const shown = recordEvents($grid, ['igtreegridtooltipstooltipshown']);
    // Cell texts repeat, so only a test id finds the cell.
    await hoverExactly($cell);
    await expect.poll(() => shown.some(({ ui }) => ui.element === $cell[0]), 'tooltip shown for the hovered cell').toBe(true);
    shown.stop();
    await expect.poll(() => $(`#${$grid.attr('id')}_tooltips`).is(':visible'), 'tooltip visible').toBe(true);
    return $(`#${$grid.attr('id')}_tooltips_content`).text();
}

describe('igTreeGrid with igTreeGridFiltering', () => {
    it('filters only the root records, and shows them without their child rows, with fromLevel 0 and toLevel 0', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Filtering', fromLevel: 0, toLevel: 0 }] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'firstName', expr: 'a', cond: 'contains' }]);

        expect(shownTexts($grid, 'firstName')).toEqual(['Andrew', 'Jonathan', 'Nancy']);
        expect(rows($grid).map((_, tr) => levelOf($(tr))).get()).toEqual([0, 0, 0]);
        expect(expander(rows($grid)), 'expanders').toHaveLength(0);
    });

    it('filters the records of the first two levels with fromLevel 0 and toLevel 1', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Filtering', fromLevel: 0, toLevel: 1 }] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'firstName', expr: 't', cond: 'doesNotContain' }]);

        expect(shownIds($grid)).toEqual([0, 5, 7, 2, 12, 13]);
        expect(shownTexts($grid, 'firstName')).toEqual(['Andrew', 'Laura', 'Michael', 'Nancy', 'Ryder', 'Wang']);
    });

    it('shows a matching record of any level with its ancestors, and the number of matches', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Filtering' }] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'firstName', expr: 'rob', cond: 'contains' }]);

        expect(shownIds($grid)).toEqual([0, 4, 10]);
        expect(shownTexts($grid, 'firstName').at(-1)).toBe('Robert');
        expect($grid.igTreeGrid('container').find('.ui-iggrid-footer .ui-iggrid-results').text()).toBe('1 matching records');
    });
});

describe('igTreeGrid with igTreeGridSorting', () => {
    it('sorts the records of every level among their siblings', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Sorting' }] });

        $grid.igTreeGridSorting('sortColumn', 'firstName', 'desc');

        // Steven, Nancy, Jonathan, Andrew; under Andrew: Michael, Margaret, Laura, Janet; and so on down.
        expect(shownIds($grid)).toEqual([3, 14, 15, 16, 18, 19, 20, 21, 17, 2, 13, 12, 11, 1, 0, 7, 6, 5, 4, 10, 9, 8]);
    });

    // The old test set the levels in dataSourceSettings.sorting, which igTreeGridSorting overwrites
    // with its own fromLevel and toLevel, and checked only the second level, which is sorted either way.
    it('sorts only the records of the second level with fromLevel 1 and toLevel 1', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Sorting', fromLevel: 1, toLevel: 1 }] });

        $grid.igTreeGridSorting('sortColumn', 'firstName', 'desc');

        // The roots and the third level and below in data order; under Andrew: Michael, Margaret,
        // Laura, Janet; under Nancy: Wang, Ryder, Peter; under Steven: Theodore, Lacota.
        expect(shownIds($grid)).toEqual([0, 7, 6, 5, 4, 8, 9, 10, 1, 2, 13, 12, 11, 3, 14, 15, 16, 17, 18, 19, 20, 21]);
    });
});

describe('igTreeGrid with igTreeGridTooltips and igTreeGridUpdating', () => {
    // Bug 229993.
    it('shows the value of a child row added with addChild in its tooltip, and of the rows after it', async () => {
        const $grid = await employeesTreeGrid({
            autoCommit: true,
            initialExpandDepth: 1,
            features: [{ name: 'Tooltips', visibility: 'always', showDelay: 20, hideDelay: 20 }, { name: 'Updating' }],
        });

        $grid.igTreeGridUpdating('addChild', { employeeID: 22, firstName: 'Tsanna', lastName: 'Belcheva' }, 7);

        expect(shownIds($grid)).toEqual([0, 4, 5, 6, 7, 22, 1, 2, 11, 12, 13, 3, 14, 15]);
        expect(await hoverForTooltip($grid, cell($grid, row($grid, 22), 'firstName'))).toBe('Tsanna');
        expect(await hoverForTooltip($grid, cell($grid, row($grid, 1), 'firstName'))).toBe('Jonathan');
    });
});

describe('igTreeGrid with igTreeGridSelection and row virtualization', () => {
    // Bug 248548: Down on the last row went round to the first row, which scrolled the grid back to
    // the top, and the last row lost the focus.
    it('keeps the selected cell of the last row, in view and focused, when Down is pressed on it with continuous virtualization', async () => {
        const $grid = await employeesTreeGrid({
            height: '400px', virtualization: true, virtualizationMode: 'continuous', features: [{ name: 'Selection', mode: 'cell' }],
        });
        const scrollbar = document.getElementById(`${$grid.attr('id')}_scrollContainer`);
        const lastId = employeeIdsInTreeOrder().at(-1);
        $grid.igTreeGrid('virtualScrollTo', lastId);
        await expect.poll(() => scrollbar.scrollTop, 'scrolled to the end').toBe(scrollbar.scrollHeight - scrollbar.clientHeight);
        await nextFrame();
        expect(scrollbar.scrollTop, 'scrolled down').toBeGreaterThan(0);
        const $cell = cell($grid, row($grid, lastId), 'lastName');
        // Cell texts are not unique, so only a test id finds the cell.
        await clickExactly($cell);
        const selected = () => {
            const { id, index } = $grid.data('igTreeGridSelection').selectedCell() ?? {};
            return { id, index };
        };
        expect(selected()).toEqual({ id: lastId, index: 2 });
        const scrollTop = scrollbar.scrollTop;

        await press('{ArrowDown}');
        await nextFrame();

        expect(selected()).toEqual({ id: lastId, index: 2 });
        expect(scrollbar.scrollTop, 'scroll position').toBe(scrollTop);
        expect(document.activeElement, 'focused element').toBe($cell[0]);
    });
});
