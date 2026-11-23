// igTreeGridFiltering: filtering a tree grid with the filter method and, on a tree grid created on a
// <div>, in the filter row. The tree grid shows the records that match with the rows on the way to
// them, expanded; with displayMode showWithAncestorsAndDescendants a matching record keeps its child
// records, collapsed unless one of them matches, and without it a matching record shows none of the
// child records that do not match. Filtering takes fromLevel and toLevel, the logic of several
// filters and caseSensitive, counts the matching records in the footer, survives dataBind unless
// persist is false, and keeps the data view in step; clearing the filter shows every row again,
// keeping a row collapsed while filtered collapsed. Sorting a filtered tree grid keeps the marks.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { dialogButton } from '../grid/filtering/filter-dialog.js';
import { filterButton, filterCell, filterEditorElement, filterRow, typeFilter } from '../grid/filtering/filter-row.js';
import { descendantIdsOf, employeeIdsInTreeOrder, employeesOptions, TASK_IDS_IN_TREE_ORDER } from './data.js';
import {
    callRowMethod, cell, clickExpander, createTreeGrid, employeesTreeGrid, expander, expectCollapsed, expectExpanded, renderedIds, row,
    shownIds, tableOf, tasksTreeGrid,
} from './treegrid.js';
import { dataViewRecords, matchingIds, shownMatches, shownSummary } from './filtering.js';

await loadIgnite({ modules: ['igTreeGridFiltering', 'igTreeGridSorting'] });

/** igTreeGridFiltering with `options`. */
const filtering = (options = {}) => ({ name: 'Filtering', ...options });

/** igTreeGridFiltering showing the descendants of the matching records as well. */
const withDescendants = (options = {}) => filtering({ displayMode: 'showWithAncestorsAndDescendants', ...options });

/** A filter of the first names. */
const firstName = (cond, expr) => ({ fieldName: 'firstName', cond, expr });

/** The employees with child records: their rows have an expander. */
const PARENTS = [0, 4, 2, 3, 15, 18, 20];

/** The tasks with child tasks. */
const TASK_PARENTS = [0, 5, 6];

/** The employee ids in tree order, but those in `ids`. */
const employeesBut = (ids) => employeeIdsInTreeOrder().filter((id) => !ids.includes(id));

/** The `[id, 'match']` pairs of every shown row but those in `ids`. */
const allMatchBut = (ids) => employeesBut(ids).map((id) => [id, 'match']);

/** The first names in the cells of the shown rows that match the filter. */
const matchingFirstNames = ($grid) => matchingIds($grid).map((id) => cell($grid, row($grid, id), 'firstName').text());

/** Checks that every row is shown, expanded where it has child rows, and that no row is marked. */
function expectUnfiltered($grid, ids, parents) {
    expect(renderedIds($grid)).toEqual(ids);
    expect(shownMatches($grid)).toEqual(ids.map((id) => [id, null]));
    for (const id of parents) {
        expectExpanded(row($grid, id));
    }
    expect(shownSummary($grid), 'filter summary').toBeNull();
}

describe('igTreeGridFiltering with displayMode showWithAncestorsAndDescendants', () => {
    // Bug 188378.
    it('shows a matching root collapsed, and its child rows, which do not match, when it is expanded', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [firstName('equals', 'Andrew')]);

        expect(shownMatches($grid)).toEqual([[0, 'match']]);
        expect(cell($grid, row($grid, 0), 'firstName').text()).toBe('Andrew');
        expectCollapsed(row($grid, 0));
        expect(shownSummary($grid)).toBe('1 matching records');

        await clickExpander($grid, row($grid, 0));

        expect(shownMatches($grid)).toEqual([[0, 'match'], ...[4, 8, 9, 10, 5, 6, 7].map((id) => [id, 'no match'])]);
    });

    // Bug 188123.
    it('shows the matching child rows of a row under its ancestors, expanded and marked as not matching', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'reportsTo', expr: '4', cond: 'equals', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([[0, 'no match'], [4, 'no match'], [8, 'match'], [9, 'match'], [10, 'match']]);
        expectExpanded(row($grid, 0));
        expectExpanded(row($grid, 4));
        expect(shownSummary($grid)).toBe('3 matching records');
    });

    it('shows a matching record of the second level under its root, collapsed', async () => {
        const $grid = await tasksTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'develop', cond: 'contains', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([[0, 'no match'], [6, 'match']]);
        expect(cell($grid, row($grid, 6), 'tasks').text()).toBe('Development');
        expectExpanded(row($grid, 0));
        expectCollapsed(row($grid, 6));
        expect(shownSummary($grid)).toBe('1 matching records');
    });

    it('leaves out the rows beside the ancestors of a matching record', async () => {
        const $grid = await tasksTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'y', cond: 'contains', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([[0, 'no match'], [5, 'no match'], [9, 'match']]);
        expectExpanded(row($grid, 0));
        expectExpanded(row($grid, 5));
        expect(shownSummary($grid)).toBe('1 matching records');
    });

    it('shows every record but the one a doesNotContain filter leaves out', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [{ ...firstName('doesNotContain', 'rob'), logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual(allMatchBut([10]));
        expect(matchingFirstNames($grid).filter((name) => name.toLowerCase().includes('rob'))).toEqual([]);
        expect(shownSummary($grid)).toBe('21 matching records');
    });

    it.each([
        ['either filter with logic OR', 'OR', [[0, 'no match'], [4, 'match'], [9, 'match']], '2 matching records'],
        ['both filters with logic AND', 'AND', [[0, 'no match'], [4, 'no match'], [9, 'match']], '1 matching records'],
    ])('shows the records that match %s', async (_, logic, expected, summary) => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });
        const filters = logic === 'OR'
            ? [{ ...firstName('contains', 'janet'), logic }, { fieldName: 'lastName', expr: 'davis', cond: 'contains', logic }]
            : [{ fieldName: 'lastName', expr: 'davis', cond: 'contains', logic }, { fieldName: 'reportsTo', expr: '4', cond: 'contains', logic }];

        $grid.igTreeGridFiltering('filter', filters);

        expect(shownMatches($grid)).toEqual(expected);
        expect(shownSummary($grid)).toBe(summary);
    });

    // The tree grid without displayMode shows no expander in the same case (with-other-features.spec.js).
    it('filters only the roots with fromLevel 0 and toLevel 0, and keeps the expander of a matching root, collapsed', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants({ fromLevel: 0, toLevel: 0 })] });

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'd')]);

        expect(shownMatches($grid)).toEqual([[0, 'match']]);
        expectCollapsed(row($grid, 0));
        expect(shownSummary($grid)).toBe('1 matching records');
    });

    it('shows a matching row whose only child record does not match collapsed', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });

        $grid.igTreeGridFiltering('filter', [firstName('doesNotContain', 'em')]);

        // Jeremy (21), the only report of Bernard (20), does not match.
        expect(shownMatches($grid)).toEqual(allMatchBut([21]));
        expectCollapsed(row($grid, 20));
        expect(shownSummary($grid)).toBe('21 matching records');
    });

    it('shows every row again, expanded and not marked, when the filter is cleared', async () => {
        const $grid = await employeesTreeGrid({ features: [withDescendants()] });
        $grid.igTreeGridFiltering('filter', [{ ...firstName('contains', 'janet'), logic: 'OR' }]);
        expect(shownIds($grid)).toEqual([0, 4]);

        $grid.igTreeGridFiltering('filter', [], true);

        expectUnfiltered($grid, employeeIdsInTreeOrder(), PARENTS);
    });
});

describe('igTreeGridFiltering with displayMode showWithAncestors (the default)', () => {
    it('shows a matching root without its child rows and without an expander', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'id', expr: 0, cond: 'equals', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([[0, 'match']]);
        expect(expander(row($grid, 0)), 'expander').toHaveLength(0);
        expect(shownSummary($grid)).toBe('1 matching records');
    });

    it('shows a matching row without an expander when none of its child records matches', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'de', cond: 'contains', logic: 'OR' }]);

        expect(shownMatches($grid)).toEqual([[0, 'no match'], [3, 'match'], [5, 'match'], [8, 'match'], [9, 'match'], [10, 'match'], [6, 'match']]);
        expect(cell($grid, row($grid, 6), 'tasks').text()).toBe('Development');
        expect(expander(row($grid, 6)), 'expander of Development').toHaveLength(0);
        expectExpanded(row($grid, 5));
        expect(shownSummary($grid)).toBe('6 matching records');
    });

    it('shows every row again, expanded, when the filter is cleared in advanced mode', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering({ mode: 'advanced' })] });
        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'Project Plan', cond: 'equals' }]);
        expect(shownIds($grid)).toEqual([0]);

        $grid.igTreeGridFiltering('filter', [], true);

        expectUnfiltered($grid, TASK_IDS_IN_TREE_ORDER, TASK_PARENTS);
    });

    it('filters only the levels from fromLevel to toLevel', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering({ fromLevel: 1, toLevel: 2 }), { name: 'Sorting' }] });

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'an')]);

        // Andrew (0) and Declan (19) contain "an" too, but they are on levels 0 and 3.
        expect(shownMatches($grid)[0]).toEqual([0, 'no match']);
        expect(matchingIds($grid)).toEqual([4, 8, 9, 13, 17, 18]);
        expect(shownSummary($grid)).toBe('6 matching records');
    });

    it('counts and marks the matching records of every level when a row was collapsed before', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering()] });
        await callRowMethod($grid, 'collapseRow', 4);

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'an')]);

        expect(matchingIds($grid)).toEqual([0, 4, 8, 9, 1, 2, 13, 17, 18, 19]);
        expect(matchingFirstNames($grid).filter((name) => !name.toLowerCase().includes('an'))).toEqual([]);
        expect(shownSummary($grid)).toBe('10 matching records');
    });

    it('keeps a row that was collapsed while filtered collapsed when the filter is cleared', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering()] });
        $grid.igTreeGridFiltering('filter', [firstName('contains', 'an')]);
        await callRowMethod($grid, 'collapseRow', 4);

        $grid.igTreeGridFiltering('filter', [], true);

        expectCollapsed(row($grid, 4));
        expect(shownIds($grid)).toEqual(employeesBut(descendantIdsOf(4)));
        expect(shownMatches($grid).filter(([, match]) => match !== null), 'marked rows').toEqual([]);
    });

    it('shows a matching row whose only child record does not match without an expander', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering()] });

        $grid.igTreeGridFiltering('filter', [firstName('doesNotContain', 'em')]);

        expect(shownMatches($grid)).toEqual(allMatchBut([21]));
        expect(expander(row($grid, 20)), 'expander of Bernard').toHaveLength(0);
        expect(shownSummary($grid)).toBe('21 matching records');
    });

    it('filters case-sensitively with caseSensitive', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering({ caseSensitive: true })] });

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'A')]);

        expect(matchingIds($grid)).toEqual([0, 8, 17]);
        expect(shownMatches($grid)[0]).toEqual([0, 'match']);
        expect(shownSummary($grid)).toBe('3 matching records');

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'a')]);

        expect(matchingIds($grid)).toEqual([4, 9, 5, 6, 7, 1, 2, 13, 15, 17, 18, 19, 20]);
        expect(matchingFirstNames($grid).filter((name) => !name.includes('a'))).toEqual([]);
        expect(shownMatches($grid)[0]).toEqual([0, 'no match']);
        expect(shownSummary($grid)).toBe('13 matching records');
    });

    it('renders no filter summary with filterSummaryAlwaysVisible false', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering({ filterSummaryAlwaysVisible: false })] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'plan', cond: 'contains' }]);

        expect(shownMatches($grid)).toEqual([[0, 'match'], [1, 'match']]);
        expect($grid.igTreeGrid('container').find('.ui-iggrid-footer'), 'footer').toHaveLength(0);
    });
});

describe('igTreeGridFiltering persist', () => {
    it('keeps the filter, and its summary, when the tree grid is bound again', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering()] });
        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'plan', cond: 'contains' }]);

        $grid.igTreeGrid('dataBind');

        expect(shownMatches($grid)).toEqual([[0, 'match'], [1, 'match']]);
        expect(shownSummary($grid)).toBe('2 matching records');
    });

    it('shows every row again, without the summary, when a tree grid with persist false is bound again', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering({ persist: false })] });
        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'plan', cond: 'contains' }]);
        expect(shownIds($grid)).toEqual([0, 1]);

        $grid.igTreeGrid('dataBind');

        expectUnfiltered($grid, TASK_IDS_IN_TREE_ORDER, TASK_PARENTS);
    });
});

describe('igTreeGridFiltering allowFiltering', () => {
    it('renders no filter editor and no filter button for a column with allowFiltering false', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering({ columnSettings: [{ columnKey: 'tasks', allowFiltering: false }] })] });
        const keys = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

        expect(keys.map((key) => [key, filterEditorElement($grid, key).length, filterButton($grid, key).length]))
            .toEqual(keys.map((key) => [key, key === 'tasks' ? 0 : 1, key === 'tasks' ? 0 : 1]));
        expect(filterCell($grid, 'tasks').html(), 'filter cell of Tasks').toBe('');
    });

    it('renders no filter button in the header of a column with allowFiltering false in advanced mode', async () => {
        const $grid = await tasksTreeGrid({
            features: [filtering({ mode: 'advanced', columnSettings: [{ columnKey: 'tasks', allowFiltering: false }] })],
        });
        const keys = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

        expect(filterRow($grid), 'filter row').toHaveLength(0);
        expect(keys.map((key) => [key, dialogButton($grid, key).closest('th').attr('id') ?? null]))
            .toEqual(keys.map((key) => [key, key === 'tasks' ? null : `${$grid.attr('id')}_${key}`]));
    });
});

describe('igTreeGridFiltering data view', () => {
    it('holds the matching records of hierarchical data and their ancestors, and every record once the filter is cleared', async () => {
        const $grid = await tasksTreeGrid({ features: [filtering()] });

        $grid.igTreeGridFiltering('filter', [{ fieldName: 'tasks', expr: 'pro', cond: 'contains' }]);

        // Project Plan and Project Complete.
        expect(dataViewRecords($grid)).toEqual([[0, true], [7, true]]);

        $grid.igTreeGridFiltering('filter', []);

        expect(dataViewRecords($grid).map(([id]) => id)).toEqual(TASK_IDS_IN_TREE_ORDER);
    });

    it('holds the matching records of flat data and their ancestors, also after a row is collapsed', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering()] });

        $grid.igTreeGridFiltering('filter', [firstName('contains', 'w')]);
        await callRowMethod($grid, 'collapseRow', 2);

        // Andrew, and Wang under Nancy.
        expect(dataViewRecords($grid)).toEqual([[0, true], [2, false], [13, true]]);
        expect(shownMatches($grid)).toEqual([[0, 'match'], [2, 'no match']]);
    });
});

describe('igTreeGridFiltering with igTreeGridSorting', () => {
    it('keeps the marks and the summary when the filtered tree grid is sorted', async () => {
        const $grid = await employeesTreeGrid({ features: [filtering(), { name: 'Sorting' }] });
        $grid.igTreeGridFiltering('filter', [firstName('contains', 'an')]);

        $grid.igTreeGridSorting('sortColumn', 'employeeID', 'descending');

        // The roots, and the records under each, from the highest id down.
        expect(shownMatches($grid)).toEqual([
            [3, 'no match'], [15, 'no match'], [18, 'match'], [19, 'match'], [17, 'match'],
            [2, 'match'], [13, 'match'], [1, 'match'], [0, 'match'], [4, 'match'], [9, 'match'], [8, 'match'],
        ]);
        expect(shownSummary($grid)).toBe('10 matching records');
    });
});

describe('igTreeGridFiltering on a <div>', () => {
    // Bug 188808: the filter row had no editors when the tree grid was created on a <div>.
    it('renders a filter editor for every column, which filters the rows, when the tree grid is created on a <div>', async () => {
        const $grid = await createTreeGrid({ ...employeesOptions(), features: [filtering()] }, { tag: 'div' });
        const $table = tableOf($grid);
        const keys = ['employeeID', 'firstName', 'lastName', 'reportsTo'];

        expect(keys.map((key) => [key, filterEditorElement($table, key).length])).toEqual(keys.map((key) => [key, 1]));

        await typeFilter($table, 'firstName', 'an');

        expect(matchingIds($grid)).toEqual([0, 4, 8, 9, 1, 2, 13, 17, 18, 19]);
        expect(shownSummary($table)).toBe('10 matching records');
    });
});
