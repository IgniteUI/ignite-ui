// igTreeGridColumnFixing: fixing and unfixing columns of a tree grid with the pin buttons in the
// headers, with fixColumn and from the start, also around dataBind and with generated columns, and
// collapsing a row whose expander is in the fixed part. Both parts show the rows of the records that
// are shown, lined up, and the expanders stay in the first column, in whichever part it is, indented
// by the level of their row; with the expanders in a column of their own, that column is fixed and
// the cells of the first fixed column are indented instead.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bodyRows, expectPartsAligned, expectSplitLayout, fixColumn, unfixColumn } from '../grid/columnfixing/fixed-layout.js';
import { childIdsOf, descendantIdsOf, employeeIdsInTreeOrder, employeeLevel, TASK_IDS_IN_TREE_ORDER } from './data.js';
import {
    callRowMethod, clickExpander, employeesTreeGrid, expander, expectCollapsed, expectExpanded, isShown, renderedIds, tasksTreeGrid,
} from './treegrid.js';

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

describe('igTreeGridColumnFixing with columns fixed from the start', () => {
    /** The tree grid narrower and lower than its rows (600 by 400px), with Employee ID fixed from the start and `settings`. */
    function idFixed(settings = {}, options = {}) {
        return grid({
            width: '600px',
            height: '400px',
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'employeeID', isFixed: true }], ...settings }],
            ...options,
        });
    }

    /** The indentation (px) the tree grid gives each level. */
    const indentation = ($grid) => $grid.igTreeGrid('option', 'indentation');

    it('lines up the rows of both parts of a tree grid that scrolls, and indents the expanders in the fixed part by the level of their row', async () => {
        const $grid = await idFixed({ columnSettings: [{ columnKey: 'employeeID', isFixed: true, allowFixing: false }] });

        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: { employeeID: PARENT_IDS.length }, unfixed: {} });
        expect(bodyRows($grid).fixed.map((_, tr) => $(tr).find('span[data-expandcell-indicator]').css('padding-left')).get())
            .toEqual(employeeIdsInTreeOrder().map((id) => `${employeeLevel(id) * indentation($grid)}px`));
    });

    // Work items 184802, 184808 and 184810: dataBind rendered the rows of the fixed part into the
    // unfixed part as well.
    it('keeps the column fixed, with the expanders and the rows lined up, when the tree grid is bound again', async () => {
        const $grid = await idFixed({ fixNondataColumns: false });

        $grid.igTreeGrid('dataBind');

        expectSplitLayout($grid, { fixed: ['employeeID'], unfixed: ['firstName', 'lastName', 'reportsTo'] });
        expect(expanders($grid)).toEqual({ fixed: { employeeID: PARENT_IDS.length }, unfixed: {} });
        expect(shownIdsByPart($grid)).toEqual({ fixed: employeeIdsInTreeOrder(), unfixed: employeeIdsInTreeOrder() });
    });

    // The old page passed fixingDirection "left" (the default) and fixNondataColumns false, which does
    // not keep the expander column out of the fixed part of a tree grid.
    it('fixes the expander column and indents the cells of the first fixed column by the level of their row with renderExpansionIndicatorColumn', async () => {
        const $grid = await idFixed({ fixingDirection: 'left', fixNondataColumns: false }, { renderExpansionIndicatorColumn: true });
        const { fixed, unfixed } = bodyRows($grid);

        expectPartsAligned($grid);
        expect(fixed.map((_, tr) => $(tr).children('td').length).get(), 'cells of the fixed rows').toEqual(employeeIdsInTreeOrder().map(() => 2));
        expect(fixed.map((_, tr) => expander($(tr).children('td[data-skip]').first()).length).get(), 'expanders in the expander column')
            .toEqual(employeeIdsInTreeOrder().map((id) => (PARENT_IDS.includes(id) ? 1 : 0)));
        expect(unfixed.children('td[data-skip]'), 'expander cells in the unfixed part').toHaveLength(0);
        expect(fixed.map((_, tr) => $(tr).find('span.ui-igtreegrid-expansion-indicator-container').css('margin-left')).get())
            .toEqual(employeeIdsInTreeOrder().map((id) => `${employeeLevel(id) * indentation($grid)}px`));
    });
});

describe('igTreeGridColumnFixing with dataBind', () => {
    // Work item 184803.
    it('renders every record in the generated columns after dataBind', async () => {
        const $grid = await grid({ width: '600px', height: '400px', autoGenerateColumns: true, defaultColumnWidth: 100, columns: [] });

        $grid.igTreeGrid('dataBind');

        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        // The generated columns take defaultColumnWidth as a number, and the last one is widened to
        // fill the grid: no widths to compare with.
        expectSplitLayout($grid, { fixed: [], unfixed: ['employeeID', 'PID', 'firstName', 'lastName', 'reportsTo'], widths: false });
    });

    // Bug 185956.
    it('collapses and expands a row with its expander in the fixed part after dataBind and fixColumn, with the parts lined up', async () => {
        const $grid = await tasksTreeGrid({ width: '600px', height: '400px', features: [{ name: 'ColumnFixing' }] });
        const layout = { fixed: ['id'], unfixed: ['tasks', 'start', 'finish', 'duration', 'progress'] };
        $grid.igTreeGrid('dataBind');
        expect(renderedIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);

        $grid.igTreeGridColumnFixing('fixColumn', 'id');
        await clickExpander($grid, fixedRow($grid, 0));

        expectCollapsed(fixedRow($grid, 0));
        expect(shownIdsByPart($grid)).toEqual({ fixed: [0], unfixed: [0] });
        expectSplitLayout($grid, layout);

        await clickExpander($grid, fixedRow($grid, 0));

        expectExpanded(fixedRow($grid, 0));
        expect(shownIdsByPart($grid)).toEqual({ fixed: TASK_IDS_IN_TREE_ORDER, unfixed: TASK_IDS_IN_TREE_ORDER });
        expectSplitLayout($grid, layout);
    });
});
