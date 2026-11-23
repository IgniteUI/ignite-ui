// igTreeGridRowSelectors row numbering: the row selector column, sequential numbers for the rows that
// are shown (numbered again when a row is collapsed, or when a row whose child rows were not rendered
// under initialExpandDepth is expanded), hierarchical numbers made of the parent rows' numbers (when
// the tree grid renders, after dataBind, collapsing and expanding), and no numbers with
// enableRowNumbering false.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { headerCell, headerCheckbox, rowSelectorCells } from '../../grid/rowselectors/row-selectors.js';
import { TASK_IDS_IN_TREE_ORDER } from '../data.js';
import { callRowMethod, clickExpander, expectCollapsed, levelOf, row, rows, shownIds } from '../treegrid.js';
import { employeeNumbers, employeesGrid, indicatorOf, numberOfRecord, shownNumbers, taskNumbers, tasksGrid } from './rowselectors.js';

const $ = await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection'] });

/** The numbers 1 to `count`, as texts. */
const sequence = (count) => Array.from({ length: count }, (_, i) => String(i + 1));

/** The hierarchical numbers of the tasks `ids`, in that order. */
const taskNumbersOf = (ids) => ids.map((id) => taskNumbers().get(id));

const HIERARCHICAL = { rowSelectorNumberingMode: 'hierarchical' };

describe('igTreeGridRowSelectors row selector column', () => {
    it('renders a row selector cell, with its row indicator hidden, for every row, as wide as the header cell, and no header checkbox', async () => {
        const $grid = await tasksGrid();

        expect(rowSelectorCells($grid)).toHaveLength(15);
        expect(rows($grid).map((_, tr) => $(tr).children().first().is('th.ui-iggrid-rowselector-class')).get()).toEqual(Array(15).fill(true));
        expect(rows($grid).map((_, tr) => indicatorOf(tr)).get()).toEqual(Array(15).fill('hidden'));
        expect(headerCell($grid)).toHaveLength(1);
        expect(headerCheckbox($grid)).toHaveLength(0);
        expect(headerCell($grid).outerWidth()).toBeGreaterThan(0);
        expect(rowSelectorCells($grid).first().outerWidth()).toBe(headerCell($grid).outerWidth());
    });
});

describe('igTreeGridRowSelectors sequential numbering', () => {
    it('numbers the shown rows from 1', async () => {
        const $grid = await tasksGrid();

        expect(shownIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
        expect(shownNumbers($grid)).toEqual(sequence(15));
    });

    it.each([
        ['with collapseRow', ($grid) => callRowMethod($grid, 'collapseRow', 5)],
        ['with its expander', ($grid) => clickExpander($grid, row($grid, 5))],
    ])('numbers the rows after a row collapsed %s on from the collapsed row', async (_, collapse) => {
        const $grid = await tasksGrid();

        await collapse($grid);

        expect(shownIds($grid)).toEqual([0, 1, 2, 3, 4, 5, 6, 11, 12, 13, 14, 7]);
        expect(shownNumbers($grid)).toEqual(sequence(12));
        expect(rows($grid).filter(':visible').map((_, tr) => indicatorOf(tr)).get()).toEqual(Array(12).fill('hidden'));
    });

    it('numbers the rows rendered when a row is expanded under initialExpandDepth in order with the rows after them', async () => {
        const $grid = await employeesGrid({ initialExpandDepth: 0 });
        expect(shownNumbers($grid)).toEqual(sequence(4));

        await callRowMethod($grid, 'expandRow', 0);

        expect(shownIds($grid)).toEqual([0, 4, 5, 6, 7, 1, 2, 3]);
        expect(shownNumbers($grid)).toEqual(sequence(8));
        expect(rows($grid).map((_, tr) => indicatorOf(tr)).get()).toEqual(Array(8).fill('hidden'));
    });
});

describe('igTreeGridRowSelectors hierarchical numbering', () => {
    it.each([
        ['when the tree grid renders', () => {}],
        ['after dataBind', ($grid) => $grid.igTreeGrid('dataBind')],
    ])('numbers every row with its parent row\'s number and its position among its siblings %s', async (_, act) => {
        const $grid = await employeesGrid({ rowSelectors: HIERARCHICAL });

        act($grid);

        expect(shownNumbers($grid)).toEqual([...employeeNumbers().values()]);
        expect(numberOfRecord($grid, 13)).toBe('3.3');
        expect(numberOfRecord($grid, 21)).toBe('4.2.3.2.1');
        expect(rows($grid).map((_, tr) => indicatorOf(tr)).get()).toEqual(Array(22).fill('hidden'));
    });

    it('keeps the numbers of the rows after a row collapsed with its expander', async () => {
        const $grid = await tasksGrid({ rowSelectors: HIERARCHICAL });

        await clickExpander($grid, row($grid, 5));

        expectCollapsed(row($grid, 5));
        expect(indicatorOf(row($grid, 5))).toBe('hidden');
        expect(shownNumbers($grid)).toEqual(taskNumbersOf(TASK_IDS_IN_TREE_ORDER.filter((id) => ![8, 9, 10].includes(id))));
        expect(numberOfRecord($grid, 6)).toBe('1.6');
        expect(levelOf(row($grid, 6))).toBe(1);
        expect(numberOfRecord($grid, 11)).toBe('1.6.1');
    });

    it('numbers the rows of a row collapsed with collapseRow and expanded with its expander as before', async () => {
        const $grid = await tasksGrid({ rowSelectors: HIERARCHICAL });

        await callRowMethod($grid, 'collapseRow', 5);
        await clickExpander($grid, row($grid, 5));

        expect(shownIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
        expect(shownNumbers($grid)).toEqual(taskNumbersOf(TASK_IDS_IN_TREE_ORDER));
        expect([5, 8, 9, 10, 6].map((id) => numberOfRecord($grid, id))).toEqual(['1.5', '1.5.1', '1.5.2', '1.5.3', '1.6']);
    });

    it('numbers the rows rendered when rows are expanded under initialExpandDepth after the expanded row\'s number', async () => {
        const $grid = await tasksGrid({ rowSelectors: HIERARCHICAL, initialExpandDepth: 0 });
        expect(shownNumbers($grid)).toEqual(['1']);

        await callRowMethod($grid, 'expandRow', 0);
        await clickExpander($grid, row($grid, 5));

        const shown = [0, 1, 2, 3, 4, 5, 8, 9, 10, 6, 7];
        expect(shownIds($grid)).toEqual(shown);
        expect(shownNumbers($grid)).toEqual(taskNumbersOf(shown));
        expect([5, 8, 9, 10, 6].map((id) => numberOfRecord($grid, id))).toEqual(['1.5', '1.5.1', '1.5.2', '1.5.3', '1.6']);
    });
});

describe('igTreeGridRowSelectors without row numbering', () => {
    it('shows no numbers with enableRowNumbering false', async () => {
        const $grid = await tasksGrid({ rowSelectors: { ...HIERARCHICAL, enableRowNumbering: false } });

        expect(rowSelectorCells($grid)).toHaveLength(15);
        expect(rowSelectorCells($grid).find('span.ui-iggrid-rowselector-row-number')).toHaveLength(0);
        expect(rowSelectorCells($grid).text()).toBe('');
    });
});
