// igTreeGridColumnFixing: fixing and unfixing columns of a tree grid with the pin buttons in the
// headers, also around dataBind, and collapsing a row whose expander is in the fixed part. Both parts
// show the rows of the records that are shown, lined up, and the expanders stay in the first column,
// in whichever part it is.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bodyRows, expectSplitLayout, fixColumn, unfixColumn } from '../grid/columnfixing/fixed-layout.js';
import { childIdsOf, descendantIdsOf, employeeIdsInTreeOrder } from './data.js';
import { callRowMethod, clickExpander, employeesTreeGrid, expectCollapsed, expectExpanded, isShown } from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGridColumnFixing'] });

/** The employees with reports, whose rows have an expander: 0, 2, 3, 4, 15, 18 and 20. */
const PARENT_IDS = employeeIdsInTreeOrder().filter((id) => childIdsOf(id).length > 0);

/** A tree grid of the employees with igTreeGridColumnFixing, narrower than its columns (770px). */
function grid(options = {}) {
    return employeesTreeGrid({ width: '500px', features: [{ name: 'ColumnFixing' }], ...options });
}

/**
 * Where the expanders are: for each part, the number of expanders in the cells of each column, by
 * column key (`{ fixed: { employeeID: 7 }, unfixed: {} }`).
 */
function expanders($grid) {
    const prefix = `${$grid.attr('id')}_`;
    const count = ($rows) => {
        const byKey = {};
        $rows.find('span[data-expand-button]').closest('td').each((_, td) => {
            const key = td.getAttribute('aria-describedby').slice(prefix.length);
            byKey[key] = (byKey[key] ?? 0) + 1;
        });
        return byKey;
    };
    const { fixed, unfixed } = bodyRows($grid);
    return { fixed: count(fixed), unfixed: count(unfixed) };
}

/** The record ids of the rows each part shows, in order. */
function shownIdsByPart($grid) {
    const ids = ($rows) => $rows.get().filter((tr) => isShown($(tr))).map((tr) => Number(tr.getAttribute('data-id')));
    const { fixed, unfixed } = bodyRows($grid);
    return { fixed: ids(fixed), unfixed: ids(unfixed) };
}

/** The row of record `id` in the fixed part. */
function fixedRow($grid, id) {
    return bodyRows($grid).fixed.filter(`[data-id='${id}']`);
}

describe('igTreeGridColumnFixing', () => {
    it('splits the tree grid, with the expanders in the fixed part, when two columns are fixed with the pin buttons, and joins it when they are unfixed', async () => {
        const $grid = await grid();

        await fixColumn($grid, 'employeeID');
        await fixColumn($grid, 'firstName');

        expectSplitLayout($grid, { fixed: ['employeeID', 'firstName'], unfixed: ['lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: { employeeID: PARENT_IDS.length }, unfixed: {} });

        await unfixColumn($grid, 'employeeID');
        await unfixColumn($grid, 'firstName');

        // An unfixed column becomes the first unfixed column, so First Name is now the first column.
        expectSplitLayout($grid, { fixed: [], unfixed: ['firstName', 'employeeID', 'lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: {}, unfixed: { firstName: PARENT_IDS.length } });
    });

    it('fixes a column with its pin button after dataBind', async () => {
        const $grid = await grid();

        $grid.igTreeGrid('dataBind');

        expectSplitLayout($grid, { fixed: [], unfixed: ['employeeID', 'firstName', 'lastName', 'reportsTo'] });

        await fixColumn($grid, 'employeeID');

        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: { employeeID: PARENT_IDS.length }, unfixed: {} });
    });

    it('keeps a column fixed with its pin button fixed, with the expanders, when the tree grid is bound again', async () => {
        const $grid = await grid();
        await fixColumn($grid, 'employeeID');

        $grid.igTreeGrid('dataBind');

        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: { employeeID: PARENT_IDS.length }, unfixed: {} });
        expect(shownIdsByPart($grid)).toEqual({ fixed: employeeIdsInTreeOrder(), unfixed: employeeIdsInTreeOrder() });
    });

    it.each([
        ['with its expander in the fixed part', ($grid) => clickExpander($grid, fixedRow($grid, 0))],
        ['with toggleRow', ($grid) => callRowMethod($grid, 'toggleRow', 0)],
    ])('hides the rows under a row in both parts, which stay lined up, when the row is collapsed %s and shows them when it is expanded', async (_, toggle) => {
        const $grid = await grid();
        await fixColumn($grid, 'employeeID');
        const hidden = descendantIdsOf(0);

        await toggle($grid);

        const shown = employeeIdsInTreeOrder().filter((id) => !hidden.includes(id));
        expect(shownIdsByPart($grid)).toEqual({ fixed: shown, unfixed: shown });
        expectCollapsed(fixedRow($grid, 0));
        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });

        await toggle($grid);

        expect(shownIdsByPart($grid)).toEqual({ fixed: employeeIdsInTreeOrder(), unfixed: employeeIdsInTreeOrder() });
        expectExpanded(fixedRow($grid, 0));
        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });
    });
});
