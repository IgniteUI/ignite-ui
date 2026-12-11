// Expanding and collapsing rows: with toggleRow, expandRow and collapseRow (a record id or a <tr>)
// and their callbacks, with the expander, with initialExpandDepth, and the expanders' tooltips.
import { describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { descendantIdsOf, employeeIdsInTreeOrder } from './data.js';
import {
    ariaOwnsOf, callRowMethod, clickExpander, employeesTreeGrid, expander, expansionOf, expectCollapsed, expectExpanded, renderedIds, row,
    rowElementIds, shownIds,
} from './treegrid.js';

await loadIgnite({ modules: ['igTreeGrid'] });

/** Every employee but those under employee `id`. */
const allBut = (id) => employeeIdsInTreeOrder().filter((shown) => !descendantIdsOf(id).includes(shown));

/**
 * Collapses row 0 with `collapse` and expands it again with `expand` (each `(grid) => callback
 * arguments`), checking the rows and the callbacks after each.
 */
async function collapseAndExpandRow0($grid, collapse, expand) {
    const collapsed = await collapse();

    expect(collapsed.expanded).toBe(false);
    expect(collapsed.record.employeeID).toBe(0);
    expect(collapsed.rows.unfixedRow[0]).toBe(row($grid, 0)[0]);
    expectCollapsed(row($grid, 0));
    expect(shownIds($grid), 'rows under 0 hidden').toEqual(allBut(0));
    expect(renderedIds($grid), 'hidden rows kept').toEqual(employeeIdsInTreeOrder());

    const expanded = await expand();

    expect(expanded.expanded).toBe(true);
    expect(expanded.record.employeeID).toBe(0);
    expectExpanded(row($grid, 0));
    expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder());
    expect(ariaOwnsOf(row($grid, 0))).toEqual(rowElementIds($grid, [4, 5, 6, 7]));
}

describe('igTreeGrid toggleRow, expandRow and collapseRow', () => {
    it('collapses a row and hides the rows under it, and expands it again, by its record id with toggleRow', async () => {
        const $grid = await employeesTreeGrid();

        await collapseAndExpandRow0($grid, () => callRowMethod($grid, 'toggleRow', 0), () => callRowMethod($grid, 'toggleRow', 0));
    });

    // Bug 189460.
    it('collapses and expands a row given as a <tr> with toggleRow', async () => {
        const $grid = await employeesTreeGrid();

        await collapseAndExpandRow0($grid,
            () => callRowMethod($grid, 'toggleRow', row($grid, 0)), () => callRowMethod($grid, 'toggleRow', row($grid, 0)));
    });

    it('collapses and expands a row given as a <tr> with collapseRow and expandRow', async () => {
        const $grid = await employeesTreeGrid();

        await collapseAndExpandRow0($grid,
            () => callRowMethod($grid, 'collapseRow', row($grid, 0)), () => callRowMethod($grid, 'expandRow', row($grid, 0)));
    });
});

describe('igTreeGrid expander', () => {
    it('collapses and expands a row when its expander is clicked, with the row events', async () => {
        const $grid = await employeesTreeGrid();
        const fired = recordEvents($grid,
            ['igtreegridrowcollapsing', 'igtreegridrowcollapsed', 'igtreegridrowexpanding', 'igtreegridrowexpanded']);

        await clickExpander($grid, row($grid, 4));

        expectCollapsed(row($grid, 4));
        expect(shownIds($grid)).toEqual(allBut(4));

        await clickExpander($grid, row($grid, 4));

        expectExpanded(row($grid, 4));
        expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder());
        expect(fired.map(({ type, ui }) => [type, ui.row.attr('data-id'), ui.dataLevel, ui.dataRecord?.employeeID])).toEqual([
            ['igtreegridrowcollapsing', '4', 1, undefined],
            ['igtreegridrowcollapsed', '4', 1, 4],
            ['igtreegridrowexpanding', '4', 1, undefined],
            ['igtreegridrowexpanded', '4', 1, 4],
        ]);
    });
});

describe('igTreeGrid initialExpandDepth', () => {
    // Bug 187672.
    it('shows only the root rows, collapsed, with initialExpandDepth 0', async () => {
        const $grid = await employeesTreeGrid({ initialExpandDepth: 0 });

        expect(shownIds($grid)).toEqual([0, 1, 2, 3]);
        expect(renderedIds($grid), 'rows under them not rendered yet').toEqual([0, 1, 2, 3]);
        expectCollapsed(row($grid, 0));
        expectCollapsed(row($grid, 2));
        expectCollapsed(row($grid, 3));
        expect(expansionOf(row($grid, 1)), 'row without child records')
            .toEqual({ ariaExpanded: null, icon: null, indicator: null, title: null });
    });

    it('renders the rows of the child records, collapsed, when a row collapsed by initialExpandDepth is expanded', async () => {
        const $grid = await employeesTreeGrid({ initialExpandDepth: 0 });

        await callRowMethod($grid, 'expandRow', 3);

        expectExpanded(row($grid, 3));
        expect(shownIds($grid)).toEqual([0, 1, 2, 3, 14, 15]);
        expect(ariaOwnsOf(row($grid, 3))).toEqual(rowElementIds($grid, [14, 15]));
        expectCollapsed(row($grid, 15));
    });
});

describe('igTreeGrid expander tooltips', () => {
    it('shows the expand and collapse tooltips set in the locale option on the expanders', async () => {
        const $grid = await employeesTreeGrid({ locale: { expandTooltip: 'OPEN IT FROM HERE', collapseTooltip: 'CLOSE IT FROM HERE' } });

        await callRowMethod($grid, 'toggleRow', 0);

        expect(expander(row($grid, 0)).attr('title'), 'collapsed row').toBe('OPEN IT FROM HERE');
        expect(expander(row($grid, 2)).attr('title'), 'expanded row').toBe('CLOSE IT FROM HERE');

        await callRowMethod($grid, 'toggleRow', 0);

        expect(expander(row($grid, 0)).attr('title'), 'expanded again').toBe('CLOSE IT FROM HERE');
    });
});
