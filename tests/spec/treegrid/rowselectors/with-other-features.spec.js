// igTreeGridRowSelectors with other tree grid features. igTreeGridPaging: the numbers continue on the
// next pages, sequential and hierarchical, with virtualization too; tri-state checkboxes and the
// header checkbox show the state of each page, and selection and check state stay apart across pages.
// igTreeGridColumnFixing: the row selectors are in the fixed part, lined up with the rows, and their
// checkboxes check the rows of both parts. igTreeGridUpdating: rows added with addChild and addRow
// get their numbers, with and without autoCommit.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite } from '#harness';
import { checkState, checkboxOf, clickCheckbox, clickHeaderCheckbox, headerCheckbox, rowSelectorCells } from '../../grid/rowselectors/row-selectors.js';
import { bodyRows, fixColumn } from '../../grid/columnfixing/fixed-layout.js';
import { pager } from '../../grid/paging/pager.js';
import { descendantIdsOf, employeeIdsInTreeOrder, taskColumns } from '../data.js';
import { clickExpander, renderedIds, row, rows, shownIds } from '../treegrid.js';
import {
    clickRecord, employeesGrid, generatedGrid, numberOfRecord, recordSelection, selectorRow, shownNumbers, tasksGrid, triState, triStates,
} from './rowselectors.js';

await loadIgnite({
    modules: ['igTreeGridRowSelectors', 'igTreeGridSelection', 'igTreeGridPaging', 'igTreeGridColumnFixing', 'igTreeGridUpdating'],
});

const TRI_STATE = { enableCheckBoxes: true, checkBoxMode: 'triState' };
const HIERARCHICAL = { rowSelectorNumberingMode: 'hierarchical' };

/** `{ id: state }` for each of `ids`. */
const each = (ids, state) => Object.fromEntries(ids.map((id) => [id, state]));

/** The tri-state check state of every rendered row's checkbox. */
const pageStates = ($grid) => rows($grid).map((_, tr) => triState(checkboxOf(tr))).get();

/** The employees on pages of two root records with tri-state checkboxes (`rowSelectors` on top) and `paging`. */
function pagedGrid({ rowSelectors = {}, paging = {}, ...options } = {}) {
    return employeesGrid({ rowSelectors: { ...TRI_STATE, ...rowSelectors }, features: [{ name: 'Paging', pageSize: 2, ...paging }], ...options });
}

describe('igTreeGridRowSelectors with igTreeGridPaging', () => {
    it('shows the header checkbox checked on a page whose root rows are checked, not on the next page, where the numbers continue', async () => {
        const $grid = await pagedGrid();
        const page1 = [0, ...descendantIdsOf(0), 1];
        expect(shownIds($grid)).toEqual(page1);

        await clickCheckbox(row($grid, 0));
        await clickCheckbox(row($grid, 1));

        expect(checkState(headerCheckbox($grid))).toBe('on');
        expect(triStates($grid, page1)).toEqual(each(page1, 'on'));
        expect(recordSelection($grid, 0)).toBe('not selected');

        await click(pager($grid).button('next'));

        expect(shownIds($grid)[0]).toBe(2);
        expect(pageStates($grid)).toEqual(Array(13).fill('off'));
        expect(checkState(headerCheckbox($grid))).toBe('off');
        expect(rows($grid).find('.ui-iggrid-selectedcell')).toHaveLength(0);
        expect(shownNumbers($grid)).toEqual(Array.from({ length: 13 }, (_, i) => String(10 + i)));

        await click(pager($grid).button('prev'));

        expect(shownNumbers($grid)).toEqual(Array.from({ length: 9 }, (_, i) => String(1 + i)));
        expect(checkState(headerCheckbox($grid))).toBe('on');
        expect(triStates($grid, page1)).toEqual(each(page1, 'on'));
        expect(recordSelection($grid, 0)).toBe('not selected');
    });

    it('checks with the header checkbox the rows of the page and the rows under them on the next pages, numbered hierarchically (mode allLevels)', async () => {
        const $grid = await pagedGrid({ rowSelectors: HIERARCHICAL, paging: { mode: 'allLevels' } });

        await clickHeaderCheckbox($grid);

        expect(shownIds($grid)).toEqual([0, 4]);
        expect(shownNumbers($grid)).toEqual(['1', '1.1']);
        expect(triStates($grid, [0, 4])).toEqual(each([0, 4], 'on'));
        expect([0, 4].map((id) => recordSelection($grid, id))).toEqual(['not selected', 'not selected']);

        await click(pager($grid).button('next'));

        expect(shownIds($grid)).toEqual([8, 9]);
        expect(shownNumbers($grid)).toEqual(['1.1.1', '1.1.2']);
        expect(triStates($grid, [8, 9])).toEqual(each([8, 9], 'on'));
        expect([8, 9].map((id) => recordSelection($grid, id))).toEqual(['not selected', 'not selected']);
        expect(checkState(headerCheckbox($grid))).toBe('on');

        await click(pager($grid).button('prev'));

        expect(shownNumbers($grid)).toEqual(['1', '1.1']);
        expect(triStates($grid, [0, 4])).toEqual(each([0, 4], 'on'));
        expect(checkState(headerCheckbox($grid))).toBe('on');
    });

    it('keeps a selected row selected and unchecked after paging away and back', async () => {
        const $grid = await pagedGrid();

        await clickRecord($grid, 0);
        expect(recordSelection($grid, 0)).toBe('selected');
        expect(triState(checkboxOf(row($grid, 0)))).toBe('off');

        await click(pager($grid).button('next'));
        await click(pager($grid).button('prev'));

        expect(recordSelection($grid, 0)).toBe('selected');
        expect(triState(checkboxOf(row($grid, 0)))).toBe('off');
    });

    // Bug 207232: a row selected and checked on another page lost its checked style when it was
    // deselected on its own page.
    it('keeps a row checked that was selected and checked on another page and is deselected on its own', async () => {
        const $grid = await pagedGrid();
        $grid.igTreeGridSelection('selectRowById', 2);
        $grid.igTreeGridRowSelectors('changeCheckStateById', 2, true);

        $grid.igTreeGridPaging('pageIndex', 1);
        expect(recordSelection($grid, 2)).toBe('selected');
        $grid.igTreeGridSelection('deselectRowById', 2);

        expect(recordSelection($grid, 2)).toBe('not selected');
        expect(triState(checkboxOf(row($grid, 2)))).toBe('on');
    });

    it('numbers the first row of the last and the first page hierarchically with continuous virtualization (mode allLevels)', async () => {
        const $grid = await generatedGrid(10, {
            height: '400px', rowSelectors: { ...TRI_STATE, ...HIERARCHICAL }, features: [{ name: 'Paging', mode: 'allLevels' }],
        });

        await click(pager($grid).button('last'));

        // 89 records on pages of 25: the last page starts with the 76th, the eighth report of 8.
        expect(renderedIds($grid)[0]).toBe(87);
        expect(numberOfRecord($grid, 87)).toBe('1.7.8');

        await click(pager($grid).button('first'));

        expect(renderedIds($grid)[0]).toBe(1);
        expect(numberOfRecord($grid, 1)).toBe('1');
    });
});

describe('igTreeGridRowSelectors with igTreeGridColumnFixing', () => {
    it('renders the row selectors in a fixed part, numbered and lined up with the rows, also after a row is collapsed', async () => {
        const $grid = await employeesGrid({ width: '500px', features: [{ name: 'ColumnFixing' }] });
        // No column is fixed: the fixed part holds the row selectors only.
        const { fixed } = bodyRows($grid);
        expect(fixed).toHaveLength(22);
        expect(fixed.children('td')).toHaveLength(0);
        expect(rowSelectorCells($grid).get().every((th, i) => th.parentNode === fixed[i])).toBe(true);
        expect($grid.children('tbody').find('th.ui-iggrid-rowselector-class')).toHaveLength(0);

        await clickExpander($grid, row($grid, 0));

        const shown = employeeIdsInTreeOrder().filter((id) => !descendantIdsOf(0).includes(id));
        expect(shownIds($grid)).toEqual(shown);
        expect(bodyRows($grid).fixed.filter(':visible').map((_, tr) => Number(tr.getAttribute('data-id'))).get()).toEqual(shown);
        expect(shownNumbers($grid)).toEqual(shown.map((_, i) => String(i + 1)));
        // Each fixed row is as high as its row, give or take a pixel. After the collapse the two
        // parts of a row differ by a fraction of a pixel, which adds up down the rows, so the tops of
        // the rows are not compared.
        const heights = (id) => [bodyRows($grid).fixed, bodyRows($grid).unfixed].map(($rows) => $rows.filter(`[data-id='${id}']`)[0].getBoundingClientRect().height);
        expect(shown.filter((id) => {
            const [fixed, unfixed] = heights(id);
            return fixed < 20 || Math.abs(fixed - unfixed) > 1;
        }), 'rows whose parts differ in height').toEqual([]);
    });

    it('checks a row and the rows under it in both parts with its tri-state checkbox in the fixed part, numbered hierarchically', async () => {
        const $grid = await employeesGrid({
            width: '500px', height: '400px', rowSelectors: { ...TRI_STATE, ...HIERARCHICAL }, features: [{ name: 'ColumnFixing' }],
        });
        await fixColumn($grid, 'employeeID');
        const ids = [0, ...descendantIdsOf(0)];

        await clickCheckbox(selectorRow($grid, 0));

        expect(selectorRow($grid, 0).closest('table')[0]).toBe($grid.data('igGrid').fixedTable()[0]);
        expect(triStates($grid, [...ids, 1])).toEqual({ ...each(ids, 'on'), 1: 'off' });
        expect(ids.map((id) => recordSelection($grid, id))).toEqual(Array(ids.length).fill('not selected'));
        expect(numberOfRecord($grid, 21)).toBe('4.2.3.2.1');
    });
});

describe('igTreeGridRowSelectors with igTreeGridUpdating', () => {
    /** The employees on the second page of `pageSize` records of any level, with tri-state checkboxes and igTreeGridUpdating. */
    function pagedUpdatingGrid({ autoCommit, rowSelectorNumberingMode = 'sequential', pageSize }) {
        return employeesGrid({
            autoCommit,
            rowSelectors: { ...TRI_STATE, rowSelectorNumberingMode, rowSelectorColumnWidth: '100' },
            features: [{ name: 'Paging', mode: 'allLevels', pageSize, currentPageIndex: 1 }, { name: 'Updating' }],
        });
    }

    const jack = { employeeID: 22, firstName: 'Jack', lastName: 'Freeman' };

    // Bug 229168: rows added on a later page got wrong numbers.
    it('numbers a child row added to a row on the second page after its parent, and a root row after the root rows (hierarchical, autoCommit)', async () => {
        const $grid = await pagedUpdatingGrid({ autoCommit: true, rowSelectorNumberingMode: 'hierarchical', pageSize: 2 });
        expect(shownIds($grid)).toEqual([8, 9]);
        expect(shownNumbers($grid)).toEqual(['1.1.1', '1.1.2']);

        $grid.igTreeGridUpdating('addChild', { ...jack, reportsTo: '8' }, 8);

        expect(numberOfRecord($grid, 22)).toBe('1.1.1.1');

        $grid.igTreeGridUpdating('addRow', { employeeID: 23, firstName: 'George', lastName: 'Clan', reportsTo: '-' });

        expect(numberOfRecord($grid, 23)).toBe('5');
    });

    it('numbers a child row added on the second page in order with the rows after it (sequential, autoCommit)', async () => {
        const $grid = await pagedUpdatingGrid({ autoCommit: true, pageSize: 3 });
        expect(shownIds($grid)).toEqual([9, 10, 5]);
        expect(shownNumbers($grid)).toEqual(['4', '5', '6']);

        $grid.igTreeGridUpdating('addChild', { ...jack, reportsTo: '9' }, 9);

        expect(numberOfRecord($grid, 22)).toBe('5');
        expect(numberOfRecord($grid, 10)).toBe('6');
    });

    it('numbers a child row added on the second page after its parent before and after commit (hierarchical, no autoCommit)', async () => {
        const $grid = await pagedUpdatingGrid({ autoCommit: false, rowSelectorNumberingMode: 'hierarchical', pageSize: 2 });

        $grid.igTreeGridUpdating('addChild', { ...jack, reportsTo: '8' }, 8);

        expect(numberOfRecord($grid, 22)).toBe('1.1.1.1');

        $grid.igTreeGrid('commit');

        expect(numberOfRecord($grid, 22)).toBe('1.1.1.1');
    });

    // Until the commit the new row is numbered after the rows of the page, as igGrid numbers an
    // added row; the commit numbers the rows in order again.
    it('numbers a child row added on the second page after the rows of the page, and in order with them after commit (sequential, no autoCommit)', async () => {
        const $grid = await pagedUpdatingGrid({ autoCommit: false, pageSize: 3 });

        $grid.igTreeGridUpdating('addChild', { ...jack, reportsTo: '9' }, 9);

        expect(numberOfRecord($grid, 22)).toBe('7');
        expect(numberOfRecord($grid, 10)).toBe('5');

        $grid.igTreeGrid('commit');

        expect(numberOfRecord($grid, 22)).toBe('5');
        expect(numberOfRecord($grid, 10)).toBe('6');
    });

    // Bug 239747: rows added without autoCommit to a tree grid with a hidden column got wrong numbers.
    it('numbers a child row and a root row added without autoCommit to a tree grid with a hidden column', async () => {
        const widths = { id: '10%', tasks: '30%', start: '20%', finish: '20%', duration: '20%', progress: '10%' };
        const $grid = await tasksGrid({
            width: '900px',
            autoCommit: false,
            columns: taskColumns().map((column) => ({ ...column, width: widths[column.key], ...(column.key === 'id' && { hidden: true }) })),
            rowSelectors: HIERARCHICAL,
            features: [{ name: 'Paging', pageSize: 20, mode: 'allLevels' }, { name: 'Updating' }],
        });

        $grid.igTreeGridUpdating('addChild', { id: 100, tasks: 'New Task' }, 5);

        expect(row($grid, 100).children().first().is('th.ui-iggrid-rowselector-class')).toBe(true);
        expect(numberOfRecord($grid, 100)).toBe('1.5.4');

        $grid.igTreeGridUpdating('addRow', { id: 101, tasks: 'New Task Parent' });

        expect(numberOfRecord($grid, 101)).toBe('2');
    });
});
