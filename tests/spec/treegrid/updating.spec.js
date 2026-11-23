// igTreeGridUpdating: editing the records of a tree grid. Editing a row (also of hierarchical data,
// also in cell mode) shows its values in the editors and leaves the expanders and the indentation as
// they were; updateRow, addRow, setCellValue and deleteRow change the rows, also with autoCommit. A
// row whose child records are all deleted loses its expander, also from the expander column, while a
// parent row with other child records keeps it. Adding a row with the "Add new row" button starts
// with a primary key no record has.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { addRowButton, editorValue } from '../grid/updating/updating.js';
import { descendantIdsOf, employeeIdsInTreeOrder, employees, TASK_IDS_IN_TREE_ORDER, tasks } from './data.js';
import {
    cell, clickExpander, dataCells, employeesTreeGrid, expander, expanderContainer, expansionColumnCell, expectCollapsed, expectExpanded,
    levelOf, renderedIds, row, rows, shownIds, tasksTreeGrid,
} from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGridUpdating'] });

/** The levels of the tasks, in the order of TASK_IDS_IN_TREE_ORDER. */
const TASK_LEVELS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 1, 2, 2, 2, 2, 1];

/** The record of task `id`, at any level. */
function taskRecord(id) {
    const find = (records) => records.reduce((found, record) => found ?? (record.id === id ? record : find(record.products ?? [])), null);
    return find(tasks());
}

/** The record ids of the employees but those in `ids`, in the order the tree grid shows them. */
const employeesBut = (ids) => employeeIdsInTreeOrder().filter((id) => !ids.includes(id));

/** The texts of the data cells of a row, in order. */
const cellTexts = ($row) => dataCells($row).map((_, td) => $(td).text()).get();

/** The igTreeGridUpdating instance of a tree grid, for the methods that return a value. */
const updating = ($grid) => $grid.data('igTreeGridUpdating');

/** What a row shows of the element attributes a tree grid gives it. */
const attributesOf = ($row) => ({ id: $row.attr('data-id'), level: levelOf($row), expanded: $row.attr('aria-expanded') ?? null });

/** The padding (px) of the expander container of each row, which indents it by the row's level. */
const indents = ($grid) => rows($grid).map((_, tr) => expanderContainer($(tr)).css('padding-left')).get();

describe('igTreeGridUpdating editing rows', () => {
    it('shows the values of a row in the editors on startEdit, and the row with its expander, level and indentation on endEdit', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        const record = taskRecord(0);
        const keys = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

        $grid.igTreeGridUpdating('startEdit', 0);

        expect(updating($grid).isEditing(), 'editing').toBe(true);
        expect(keys.map((key) => [key, editorValue($grid, key)])).toEqual(keys.map((key) => [key, record[key]]));

        $grid.igTreeGridUpdating('endEdit', 0);

        expect(updating($grid).isEditing(), 'editing').toBe(false);
        expect(cellTexts(row($grid, 0))).toEqual(keys.map((key) => String(record[key])));
        expect(attributesOf(row($grid, 0))).toEqual({ id: '0', level: 0, expanded: 'true' });
        expectExpanded(row($grid, 0));
        expect(renderedIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
        expect(indents($grid)).toEqual(TASK_LEVELS.map((level) => `${level * 30}px`));
    });

    it('collapses and expands a row that was edited with its expander, without starting to edit it', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('startEdit', 0);
        $grid.igTreeGridUpdating('endEdit', 0);

        await clickExpander($grid, row($grid, 0));

        expect(updating($grid).isEditing(), 'editing').toBe(false);
        expect(attributesOf(row($grid, 0))).toEqual({ id: '0', level: 0, expanded: 'false' });
        expectCollapsed(row($grid, 0));
        expect(shownIds($grid)).toEqual([0]);

        await clickExpander($grid, row($grid, 0));

        expect(updating($grid).isEditing(), 'editing').toBe(false);
        expect(attributesOf(row($grid, 0))).toEqual({ id: '0', level: 0, expanded: 'true' });
        expectExpanded(row($grid, 0));
        expect(shownIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
    });

    it('edits a row of hierarchical data at its level, with the values of its record in the editors', async () => {
        const $grid = await tasksTreeGrid({ features: [{ name: 'Updating' }] });
        const record = taskRecord(8);
        const keys = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

        $grid.igTreeGridUpdating('startEdit', 8);

        expect(updating($grid).isEditing(), 'editing').toBe(true);
        expect(keys.map((key) => [key, editorValue($grid, key)])).toEqual(keys.map((key) => [key, record[key]]));
        expect(attributesOf(row($grid, 8))).toEqual({ id: '8', level: 2, expanded: null });
    });

    // The old test called setCellValue on another grid, and its check could not fail.
    it('edits a cell in cell mode, with its value in the editor, and shows a value set with setCellValue', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating', editMode: 'cell' }] });

        $grid.igTreeGridUpdating('startEdit', 0, 1);

        expect(updating($grid).isEditing(), 'editing').toBe(true);
        expect(editorValue($grid, 'firstName')).toBe('Andrew');

        $grid.igTreeGridUpdating('endEdit');

        expect(updating($grid).isEditing(), 'editing').toBe(false);

        $grid.igTreeGridUpdating('setCellValue', 0, 'firstName', 'Snowman');

        expect(cell($grid, row($grid, 0), 'firstName').text()).toBe('Snowman');
        expect(cellTexts(row($grid, 0))).toEqual(['0', 'Snowman', 'Fuller', '-']);
    });
});

describe('igTreeGridUpdating updateRow and addRow', () => {
    it('shows the values set with updateRow in the row, which keeps its level, its expansion and the rows under it', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('updateRow', 4, { firstName: 'Bob', lastName: 'Cangaroo', reportsTo: 'nobody' });

        expect(cellTexts(row($grid, 4))).toEqual(['4', 'Bob', 'Cangaroo', 'nobody']);
        expect(attributesOf(row($grid, 4))).toEqual({ id: '4', level: 1, expanded: 'true' });
        expectExpanded(row($grid, 4));
        expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder());
    });

    it('adds a record added with addRow as a root row after the others', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('addRow', { employeeID: 22, firstName: 'Bob', lastName: 'Cangaroo', reportsTo: 'nobody' });

        expect(renderedIds($grid)).toEqual([...employeeIdsInTreeOrder(), 22]);
        expect(cellTexts(row($grid, 22))).toEqual(['22', 'Bob', 'Cangaroo', 'nobody']);
        expect(levelOf(row($grid, 22))).toBe(0);
    });

    // Work item 185114.
    it('starts adding a record with a primary key no record has when "Add new row" is clicked', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating', enableAddRow: true }] });

        await clickExactly(addRowButton($grid));

        expect(updating($grid).isEditing(), 'adding').toBe(true);
        const key = editorValue($grid, 'employeeID');
        expect(Number.isInteger(key), `generated key ${key}`).toBe(true);
        expect(employees().map(({ employeeID }) => employeeID)).not.toContain(key);
    });
});

describe('igTreeGridUpdating deleting rows', () => {
    it('marks a row deleted with deleteRow and removes the rows under it, and removes the row on commit, leaving its parent expanded', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('deleteRow', 4);

        await expect.poll(() => shownIds($grid)).toEqual(employeesBut(descendantIdsOf(4)));
        expect(row($grid, 4).hasClass('ui-iggrid-deletedrecord'), 'row 4 marked deleted').toBe(true);

        $grid.igTreeGrid('commit');

        expect(renderedIds($grid)).toEqual(employeesBut([4, ...descendantIdsOf(4)]));
        expect(attributesOf(row($grid, 0))).toEqual({ id: '0', level: 0, expanded: 'true' });
        expectExpanded(row($grid, 0));
    });

    // Bug 189383.
    it('removes the expander of a row whose child rows are all deleted, on commit', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating' }] });

        for (const id of [8, 9, 10]) {
            $grid.igTreeGridUpdating('deleteRow', id);
        }

        expect([8, 9, 10].map((id) => row($grid, id).hasClass('ui-iggrid-deletedrecord')), 'rows marked deleted').toEqual([true, true, true]);

        $grid.igTreeGrid('commit');

        expect(renderedIds($grid)).toEqual(employeesBut([8, 9, 10]));
        expect(expander(row($grid, 4)), 'expander of row 4').toHaveLength(0);
        expect(attributesOf(row($grid, 4))).toEqual({ id: '4', level: 1, expanded: null });
    });

    it('throws for a record that is not in the data on deleteRow, and deletes nothing', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Updating' }] });

        expect(() => $grid.igTreeGridUpdating('deleteRow', 1000))
            .toThrow('The specified record or property was not found. Verify the criteria for your search and adjust them if necessary.');
        $grid.igTreeGrid('commit');

        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
    });

    // Bug 185126: with autoCommit, deleting all child rows of a row left its expander.
    it.each([
        ['in its first data cell', {}, ($row) => dataCells($row).first()],
        ['in the expander column', { renderExpansionIndicatorColumn: true, width: '600px' }, expansionColumnCell],
    ])('removes the expander %s of a row whose child rows are all deleted with autoCommit', async (_, options, expanderCell) => {
        const $grid = await employeesTreeGrid({ autoCommit: true, features: [{ name: 'Updating' }], ...options });
        expect(expander(expanderCell(row($grid, 4))), 'expander of row 4 before').toHaveLength(1);

        for (const id of [8, 9, 10]) {
            $grid.igTreeGridUpdating('deleteRow', id);
        }

        expect(renderedIds($grid)).toEqual(employeesBut([8, 9, 10]));
        expect(expander(expanderCell(row($grid, 4))), 'expander of row 4').toHaveLength(0);
        expect(expander(row($grid, 4)), 'expanders anywhere in row 4').toHaveLength(0);
    });

    it('shows the values set with updateRow in a row whose child rows were deleted with autoCommit', async () => {
        const $grid = await employeesTreeGrid({ autoCommit: true, features: [{ name: 'Updating' }] });
        for (const id of [8, 9, 10]) {
            $grid.igTreeGridUpdating('deleteRow', id);
        }

        $grid.igTreeGridUpdating('updateRow', 4, { firstName: 'Bob', lastName: 'Cangaroo', reportsTo: 'nobody' });

        expect(renderedIds($grid)).toEqual(employeesBut([8, 9, 10]));
        expect(cellTexts(row($grid, 4))).toEqual(['4', 'Bob', 'Cangaroo', 'nobody']);
        expect(levelOf(row($grid, 4))).toBe(1);
        expect(expander(row($grid, 4)), 'expander of row 4').toHaveLength(0);
    });
});
