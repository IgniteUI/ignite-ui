// igTreeGridUpdating with the other tree grid features. With igTreeGridColumnFixing a child is added to
// both parts, lined up, also when only the expander column is fixed. With igTreeGridHiding a row is
// edited in its shown columns, a child added without autoCommit stays when a column is hidden, and a
// value set in a hidden column shows once the column is shown. With igTreeGridTooltips the tooltip of a
// cell shows the value set with setCellValue. With igTreeGridPaging a child is added on the page of its
// parent without changing the page, while a root record added with rootLevelOnly opens a new page. With
// continuous virtualization a child is added to a child added before.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { bodyRows, fixColumn, fixedPart } from '../grid/columnfixing/fixed-layout.js';
import { callHidingMethod, hideWithIcon } from '../grid/hiding/hiding.js';
import { pager } from '../grid/paging/pager.js';
import { expectTooltipNextTo, hoverCell } from '../grid/tooltips/tooltips.js';
import { doneButton, editingCells, editorValue, keyOf, replaceText } from '../grid/updating/updating.js';
import { displayContainer } from '../grid/virtualization/virtualization.js';
import { TASK_IDS_IN_TREE_ORDER } from './data.js';
import { cell, cellTexts, expander, expectExpanded, levelOf, renderedIds, row, tasksTreeGrid, treeGridOf } from './treegrid.js';
import { newChildRow } from './updating.js';

await loadIgnite({
    modules: ['igTreeGridUpdating', 'igTreeGridColumnFixing', 'igTreeGridHiding', 'igTreeGridTooltips', 'igTreeGridPaging'],
});

/** A task to add, with a text in every column. */
const projectPlan = () => ({ id: 1000, tasks: 'Project Plan', start: '6/2/2014', finish: '8/22/2014', duration: '60d', progress: '32%' });

/** The task ids in tree order with `id` inserted after `after`. */
const tasksWith = (id, after) => TASK_IDS_IN_TREE_ORDER.flatMap((task) => (task === after ? [task, id] : [task]));

/** The record ids (`data-id`) of the rows of a part, in order. */
const idsOf = ($rows) => $rows.get().map((tr) => tr.getAttribute('data-id'));

/** The top and height of a row, rounded to whole pixels. */
const placeOf = ($row) => {
    const { top, height } = $row[0].getBoundingClientRect();
    return { top: Math.round(top), height: Math.round(height) };
};

describe('igTreeGridUpdating with igTreeGridColumnFixing', () => {
    // Bug 214767: starting to add a child threw when only the expander column was fixed; bug 214765:
    // the new child's row in the fixed part had no height.
    it('starts adding a child with only the expander column fixed, with the row of the new child in both parts, lined up', async () => {
        const $grid = await tasksTreeGrid({
            renderExpansionIndicatorColumn: true,
            width: '800px',
            features: [{ name: 'Updating', editMode: 'row' }, { name: 'ColumnFixing' }],
        });
        expect(treeGridOf($grid).hasFixedColumns(), 'expander column fixed').toBe(true);

        expect(() => $grid.igTreeGridUpdating('startAddChildFor', 4)).not.toThrow();

        const $fixed = fixedPart($grid).body.find('tbody > tr[data-child-row]');
        expect($fixed, 'rows of the new child in the fixed part').toHaveLength(1);
        expect(newChildRow($grid), 'rows of the new child in the unfixed part').toHaveLength(1);
        expect($fixed.prev().attr('data-id'), 'row above the new child in the fixed part').toBe('4');
        expect(newChildRow($grid).prev().attr('data-id'), 'row above the new child in the unfixed part').toBe('4');
        expect(placeOf($fixed).height, 'height of the new child row in the fixed part').toBeGreaterThan(0);
        expect(placeOf($fixed)).toEqual(placeOf(newChildRow($grid)));
    });

    // Bug 214700: adding a child while a column was fixed threw.
    it('adds a child with addChild to both parts when a column is fixed, lined up', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating', editMode: 'row' }, { name: 'ColumnFixing' }] });
        await fixColumn($grid, 'tasks');

        $grid.igTreeGridUpdating('addChild', projectPlan(), 2);

        const { fixed, unfixed } = bodyRows($grid);
        const expected = tasksWith(1000, 2).map(String);
        expect(idsOf(fixed), 'rows of the fixed part').toEqual(expected);
        expect(idsOf(unfixed), 'rows of the unfixed part').toEqual(expected);
        const $fixed = fixed.filter("[data-id='1000']");
        expect(cellTexts($fixed), 'cells of the new child in the fixed part').toEqual(['Project Plan']);
        expect(cellTexts(row($grid, 1000)), 'cells of the new child in the unfixed part').toEqual(['1000', '6/2/2014', '8/22/2014', '60d', '32%']);
        expect(placeOf($fixed)).toEqual(placeOf(row($grid, 1000)));
        const $parent = fixed.filter("[data-id='2']");
        expect(expander($parent), 'expander of row 2 in the fixed part').toHaveLength(1);
        expectExpanded($parent);
    });
});

describe('igTreeGridUpdating with igTreeGridHiding', () => {
    it('edits a row in its shown columns only, with their values, and updates it on Done, keeping the hidden values', async () => {
        const $grid = await tasksTreeGrid({ autoCommit: true, width: '800px', features: [{ name: 'Updating', editMode: 'row' }, { name: 'Hiding' }] });
        await hideWithIcon($grid, 'id');
        await hideWithIcon($grid, 'tasks');

        $grid.data('igTreeGridUpdating').startEdit(1, 1);

        expect(editingCells($grid).map((_, td) => keyOf($grid, td)).get()).toEqual(['start', 'finish', 'duration', 'progress']);
        expect(['start', 'finish', 'duration', 'progress'].map((key) => editorValue($grid, key))).toEqual(['6/2/2014', '6/4/2014', '3d', '100%']);

        await replaceText($grid, 'duration', '4d');
        await clickExactly(doneButton($grid));

        expect(cellTexts(row($grid, 1))).toEqual(['6/2/2014', '6/4/2014', '4d', '100%']);
        expect(treeGridOf($grid).dataSource.findRecordByKey(1)).toMatchObject({ id: 1, tasks: 'Planning', duration: '4d' });
    });

    // Bug 214713: hiding a column lost the rows of children added without autoCommit.
    it('keeps the row of a child added without autoCommit when a column is hidden', async () => {
        const $grid = await tasksTreeGrid({ autoCommit: false, width: '800px', features: [{ name: 'Updating', editMode: 'row' }, { name: 'Hiding' }] });
        $grid.igTreeGridUpdating('addChild', projectPlan(), 2);
        expect(renderedIds($grid), 'rows before hiding').toEqual(tasksWith(1000, 2));

        await hideWithIcon($grid, 'tasks');

        expect(renderedIds($grid)).toEqual(tasksWith(1000, 2));
        expect(levelOf(row($grid, 1000))).toBe(2);
        expect(cellTexts(row($grid, 1000))).toEqual(['1000', '6/2/2014', '8/22/2014', '60d', '32%']);
        expect(row($grid, 1000).hasClass('ui-iggrid-modifiedrecord'), 'row marked as not committed').toBe(true);
    });

    // The old test hid the column "task", which does not exist, so it never had a hidden column.
    it('shows the value set with setCellValue in a hidden column once the column is shown', async () => {
        const $grid = await tasksTreeGrid({
            autoCommit: true,
            width: '800px',
            features: [
                { name: 'Updating', editMode: 'cell', enableAddRow: true },
                { name: 'Hiding', columnSettings: [{ columnKey: 'tasks', hidden: true }] },
            ],
        });
        expect(cell($grid, row($grid, 5), 'tasks'), 'cell of the hidden column').toHaveLength(0);

        $grid.data('igTreeGridUpdating').setCellValue(5, 'tasks', 'Test Value');
        await callHidingMethod($grid, 'igTreeGridHiding', 'showColumn', 'tasks');

        expect(cell($grid, row($grid, 5), 'tasks').text()).toBe('Test Value');
        expect(cellTexts(row($grid, 5))).toEqual(['5', 'Test Value', '6/13/2014', '6/19/2014', '5d', '60%']);
    });
});

describe('igTreeGridUpdating with igTreeGridTooltips', () => {
    it('shows the value set with setCellValue in the tooltip of the cell', async () => {
        const $grid = await tasksTreeGrid({
            width: '800px',
            features: [{ name: 'Updating', editMode: 'cell', enableAddRow: true }, { name: 'Tooltips', visibility: 'always' }],
        });

        $grid.data('igTreeGridUpdating').setCellValue(5, 'id', 100);

        const $cell = cell($grid, row($grid, 5), 'id');
        expect($cell.text()).toBe('100');
        await hoverCell($grid, $cell);
        await expectTooltipNextTo($grid, $cell, '100');
    });
});

describe('igTreeGridUpdating with igTreeGridPaging', () => {
    // Bug 219040: adding a child without autoCommit threw with paging.
    it('adds a child without autoCommit below its parent on the page of all levels that shows the parent', async () => {
        const $grid = await tasksTreeGrid({
            autoCommit: false,
            width: '800px',
            features: [{ name: 'Updating' }, { name: 'Paging', pageSize: 5, mode: 'allLevels' }],
        });
        expect(renderedIds($grid), 'first page').toEqual([0, 1, 2, 3, 4]);

        expect(() => $grid.igTreeGridUpdating('addChild', projectPlan(), 2)).not.toThrow();

        expect(renderedIds($grid)).toEqual([0, 1, 2, 1000, 3, 4]);
        expect(levelOf(row($grid, 1000))).toBe(2);
        expect($grid.igTreeGridPaging('pageIndex'), 'page index').toBe(0);
    });

    // Bug 231301: with rootLevelOnly, adding a child changed the pages.
    it('keeps the page and the page count when a child is added with rootLevelOnly, and goes to a new page for a root record added with addRow', async () => {
        const $grid = await tasksTreeGrid({
            autoCommit: true,
            height: '500px',
            width: '800px',
            features: [{ name: 'Updating', enableAddRow: true }, { name: 'Paging', mode: 'rootLevelOnly', pageSize: 1 }],
        });
        const pages = () => ({
            index: $grid.igTreeGridPaging('pageIndex'),
            count: treeGridOf($grid).dataSource.pageCount(),
            label: pager($grid).label().text(),
            links: pager($grid).pages().map((_, li) => li.textContent.trim()).get(),
        });

        $grid.igTreeGridUpdating('addChild', projectPlan(), 1);

        expect(pages(), 'pages after addChild').toEqual({ index: 0, count: 1, label: '1 - 1 of 1 records', links: ['1'] });
        expect(renderedIds($grid)).toEqual(tasksWith(1000, 1));

        $grid.igTreeGridUpdating('addRow', { ...projectPlan(), id: 1001 });

        expect(pages(), 'pages after addRow').toEqual({ index: 1, count: 2, label: '2 - 2 of 2 records', links: ['1', '2'] });
        expect(renderedIds($grid)).toEqual([1001]);
    });
});

describe('igTreeGridUpdating with continuous virtualization', () => {
    // Bug 215708: a child added to a child added before was not rendered.
    it('adds a child to a child added before, each right below its parent and one level deeper', async () => {
        const $grid = await tasksTreeGrid({
            initialExpandDepth: 2,
            autoCommit: true,
            virtualization: true,
            virtualizationMode: 'continuous',
            height: '500px',
            width: '800px',
            features: [{ name: 'Updating', enableAddRow: true }],
        });

        $grid.igTreeGridUpdating('addChild', projectPlan(), 1);
        $grid.igTreeGrid('expandRow', 1);

        await expect.poll(() => renderedIds($grid), { timeout: 5000 }).toEqual(tasksWith(1000, 1));
        expect(levelOf(row($grid, 1000))).toBe(2);
        expect(cellTexts(row($grid, 1000))[0]).toBe('1000');

        $grid.igTreeGridUpdating('addChild', { id: 1001, tasks: 'Project Plan2' }, 1000);
        $grid.igTreeGrid('expandRow', 1000);

        await expect.poll(() => renderedIds($grid), { timeout: 5000 }).toEqual(tasksWith(1000, 1).flatMap((id) => (id === 1000 ? [1000, 1001] : [id])));
        expect(levelOf(row($grid, 1001))).toBe(3);
        expect(cellTexts(row($grid, 1001)).slice(0, 2)).toEqual(['1001', 'Project Plan2']);
        const view = displayContainer($grid).getBoundingClientRect();
        const added = row($grid, 1001)[0].getBoundingClientRect();
        expect(added.top, 'top of row 1001 in view').toBeGreaterThanOrEqual(view.top);
        expect(added.bottom, 'bottom of row 1001 in view').toBeLessThanOrEqual(view.bottom);
    });
});
