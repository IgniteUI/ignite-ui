// Binding igTreeGrid to local data: the hierarchy it builds from flat records (primaryKey,
// foreignKey, foreignKeyRootValue), hierarchical records (childDataKey), generated columns, and the
// properties it keeps the expansion state and level of each record in.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeeIdsInTreeOrder, employeeLevel, employees, TASK_IDS_IN_TREE_ORDER } from './data.js';
import {
    callRowMethod, dataCells, employeesTreeGrid, expander, levelOf, renderedIds, row, rowElementIds, rows, ariaOwnsOf, tasksTreeGrid,
    treeGridOf,
} from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGrid'] });

/** The level of each rendered row. */
const levels = ($grid) => rows($grid).map((_, tr) => levelOf($(tr))).get();

/** The text of the second cell (First Name) of each rendered row. */
const firstNames = ($grid) => rows($grid).map((_, tr) => $(tr).children('td').eq(1).text()).get();

/** The keys of the grid's columns. */
const columnKeys = ($grid) => $grid.igTreeGrid('option', 'columns').map(({ key }) => key);

describe('igTreeGrid foreignKeyRootValue', () => {
    it('shows the records whose foreign key is foreignKeyRootValue as the roots', async () => {
        const $grid = await employeesTreeGrid({ foreignKeyRootValue: 4 });

        expect(renderedIds($grid)).toEqual([8, 9, 10]);
        expect(levels($grid)).toEqual([0, 0, 0]);
        expect(treeGridOf($grid).dataSource.dataView().map(({ employeeID, PID, firstName }) => ({ employeeID, PID, firstName })))
            .toEqual(employees().filter(({ PID }) => PID === 4).map(({ employeeID, PID, firstName }) => ({ employeeID, PID, firstName })));
    });

    it('takes the records whose parent is not in the data as the roots with foreignKeyRootValue false', async () => {
        const $grid = await employeesTreeGrid({ foreignKeyRootValue: false });

        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        expect(levels($grid)).toEqual(employeeIdsInTreeOrder().map(employeeLevel));
    });

    it('shows every record as a root, without expanders, with foreignKeyRootValue false and a primaryKey no record has', async () => {
        const $grid = await employeesTreeGrid({ foreignKeyRootValue: false, primaryKey: 'someWrongValue' });

        expect(firstNames($grid)).toEqual(employees().map(({ firstName }) => firstName));
        expect(levels($grid)).toEqual(employees().map(() => 0));
        expect(expander(rows($grid))).toHaveLength(0);
    });

    it('shows only the root records of flat data without a primaryKey', async () => {
        const $grid = await employeesTreeGrid({ primaryKey: null });

        expect(firstNames($grid)).toEqual(['Andrew', 'Jonathan', 'Nancy', 'Steven']);
        expect(levels($grid)).toEqual([0, 0, 0, 0]);
    });
});

describe('igTreeGrid autoGenerateColumns', () => {
    // Bugs 183852, 187586 (no hierarchy from flat data) and 187687 (columns for the properties the
    // tree grid adds).
    it('builds the hierarchy from flat data and generates a column for each property of the records', async () => {
        const $grid = await employeesTreeGrid({ autoGenerateColumns: true, columns: [] });

        expect(columnKeys($grid)).toEqual(['employeeID', 'PID', 'firstName', 'lastName', 'reportsTo']);
        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        const $deepest = row($grid, 21);
        expect(levelOf($deepest)).toBe(4);
        expect($deepest.hasClass('ui-igtreegrid-rowlevel4')).toBe(true);
        expect(dataCells($deepest).map((_, td) => td.textContent).get()).toEqual(['21', '20', 'Jeremy', 'Donaldson', '20']);
        expect(ariaOwnsOf(row($grid, 0))).toEqual(rowElementIds($grid, [4, 5, 6, 7]));
    });

    it('generates a column for each property of hierarchical records but the one with the child records', async () => {
        const $grid = await tasksTreeGrid({ autoGenerateColumns: true, columns: [] });

        expect(columnKeys($grid)).toEqual(['id', 'tasks', 'start', 'finish', 'duration', 'progress']);
        expect(renderedIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
        expect(levels($grid)).toEqual([0, 1, 1, 1, 1, 1, 2, 2, 2, 1, 2, 2, 2, 2, 1]);
        expect(row($grid, 0).hasClass('ui-igtreegrid-rowlevel0')).toBe(true);
        expect(row($grid, 11).hasClass('ui-igtreegrid-rowlevel2')).toBe(true);
    });
});

describe('igTreeGrid expandedKey and dataLevelKey', () => {
    it.each([
        ['expandedKey and dataLevelKey', { expandedKey: 'expKey', dataLevelKey: 'lvlKey' }],
        ['the deprecated propertyExpanded and propertyDataLevel', { propertyExpanded: 'expKey', propertyDataLevel: 'lvlKey' }],
    ])('keeps the expansion state and level of each record in the properties %s name', async (_, dataSourceSettings) => {
        const $grid = await employeesTreeGrid({ dataSourceSettings });
        const [andrew] = treeGridOf($grid).dataSource.data();

        expect(andrew.employeeID).toBe(0);
        expect(andrew.expKey).toBe(true);
        expect(andrew.lvlKey).toBe(0);
        expect(andrew.employees.map(({ lvlKey }) => lvlKey)).toEqual([1, 1, 1, 1]);
        expect(andrew).not.toHaveProperty(['__ig_options.expanded']);
        expect(andrew).not.toHaveProperty(['__ig_options.dataLevel']);
        expect(row($grid, 0).attr('aria-expanded')).toBe('true');
        expect(row($grid, 0).attr('aria-level')).toBe('0');

        await callRowMethod($grid, 'collapseRow', 0);

        expect(andrew.expKey).toBe(false);
    });
});
