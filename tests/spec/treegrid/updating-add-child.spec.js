// igTreeGridUpdating: adding child records. The add child button shows over a hovered row (or with
// showAddChildButtonFor) and starts adding a child to it; enableAddChild and addChildTooltip change it
// at runtime. startAddChildFor shows a row of editors one level below the row, after the rows under
// it, expanding the row first if it is collapsed; Done (or endEdit) adds the child, Cancel removes the
// row, and Done and Cancel stay below the row while the grid scrolls. addChild adds a record below a
// row, which gets an expander, without scrolling the grid; the record keeps its place after dataBind
// and shows its values in the editors before it is committed.
import { describe, expect, it } from 'vitest';
import { clickExactly, hoverExactly, loadIgnite, waitForEvent } from '#harness';
import {
    cancelButton, chooseInCombo, doneButton, editingCells, editorValue, keyOf, replaceText,
} from '../grid/updating/updating.js';
import { TASK_IDS_IN_TREE_ORDER } from './data.js';
import {
    callRowMethod, cell, cellTexts, createTreeGrid, expander, expectExpanded, levelOf, renderedIds, row, shownIds, tasksTreeGrid, treeGridOf,
} from './treegrid.js';
import { addChildButton, buttonContainer, newChildRow } from './updating.js';

const $ = await loadIgnite({ modules: ['igTreeGridUpdating', 'igTreeGridSelection', 'igTreeGridRowSelectors', 'igCombo'] });

const KEYS = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

/** A task to add, with a text in every column. */
const support = () => ({ id: 100, tasks: 'support', start: '1/1/2016', finish: '2/2/2016', duration: '5d', progress: '10%' });

/** The igTreeGridUpdating instance of a tree grid, for the methods that return a value. */
const updating = ($grid) => $grid.data('igTreeGridUpdating');

/** The task ids in tree order with `id` inserted after `after`. */
const tasksWith = (id, after) => TASK_IDS_IN_TREE_ORDER.flatMap((task) => (task === after ? [task, id] : [task]));

/** The edges of an element on the page. */
const edges = ($el) => $el[0].getBoundingClientRect();

describe('igTreeGridUpdating add child button', () => {
    it('shows the add child button at the right of a hovered row, and starts adding a child to that row when it is clicked', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        expect(addChildButton($grid).is(':visible'), 'button before a row is hovered').toBe(false);

        await hoverExactly(cell($grid, row($grid, 5), 'tasks'));

        expect(addChildButton($grid).is(':visible'), 'button over row 5').toBe(true);
        expectWithin(addChildButton($grid), row($grid, 5));

        await clickExactly(addChildButton($grid));

        expect(updating($grid).isEditing(), 'adding').toBe(true);
        expect(newChildRow($grid).prev().attr('data-id'), 'row above the new child').toBe('10');
        expect(levelOf(newChildRow($grid))).toBe(2);
        expect(addChildButton($grid).is(':visible'), 'button while adding').toBe(false);
    });

    it.each([0, 7])('shows the add child button within row %i with showAddChildButtonFor', async (id) => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('showAddChildButtonFor', row($grid, id));

        expect(addChildButton($grid).is(':visible'), 'button').toBe(true);
        expectWithin(addChildButton($grid), row($grid, id));
    });

    it('hides the add child button with hideAddChildButton', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('showAddChildButtonFor', row($grid, 0));
        expect(addChildButton($grid).is(':visible'), 'button shown').toBe(true);

        $grid.igTreeGridUpdating('hideAddChildButton');

        expect(addChildButton($grid).is(':visible'), 'button hidden').toBe(false);
    });

    it('renders no add child button with enableAddChild false, and one when the option is set to true at runtime, also when it is set twice', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating', enableAddChild: false }] });
        expect(addChildButton($grid), 'buttons with enableAddChild false').toHaveLength(0);

        $grid.igTreeGridUpdating('option', 'enableAddChild', true);
        $grid.igTreeGridUpdating('option', 'enableAddChild', true);

        expect(addChildButton($grid), 'buttons').toHaveLength(1);
        expect($(`[id='${addChildButton($grid).attr('id')}']`), 'elements with the id of the button').toHaveLength(1);
    });

    it('removes the add child button when enableAddChild is set to false at runtime', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        expect(addChildButton($grid), 'buttons before').toHaveLength(1);

        $grid.igTreeGridUpdating('option', 'enableAddChild', false);

        expect(addChildButton($grid), 'buttons').toHaveLength(0);
    });

    it('shows the tooltip of the locale on the add child button, and the text set with addChildTooltip at runtime', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', features: [{ name: 'Updating' }] });
        expect(addChildButton($grid).attr('title')).toBe($.ig.locale.en.TreeGridUpdating.addChildTooltip);

        $grid.igTreeGridUpdating('option', 'addChildTooltip', 'Add child Petko');

        expect(addChildButton($grid).attr('title')).toBe('Add child Petko');
    });
});

describe('igTreeGridUpdating startAddChildFor', () => {
    it.each([[0, 7], [6, 14]])('starts adding a child of row %i one level below it, after the last row under it (%i), with an editor in every column', async (parent, last) => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });

        $grid.igTreeGridUpdating('startAddChildFor', parent, true);

        expect(updating($grid).isEditing(), 'adding').toBe(true);
        expect(newChildRow($grid), 'rows for a new child').toHaveLength(1);
        expect(newChildRow($grid).prev().attr('data-id'), 'row above the new child').toBe(String(last));
        expect(levelOf(newChildRow($grid))).toBe(levelOf(row($grid, parent)) + 1);
        expect(editingCells($grid).map((_, td) => keyOf($grid, td)).get()).toEqual(KEYS);
        expect(newChildRow($grid).find('input.ui-igedit-input'), 'editors').toHaveLength(KEYS.length);
    });

    it.each([[0, 7], [6, 14]])('expands collapsed row %i and starts adding a child after the last row under it (%i)', async (parent, last) => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });
        await callRowMethod($grid, 'collapseRow', parent);

        $grid.igTreeGridUpdating('startAddChildFor', parent, true);

        expectExpanded(row($grid, parent));
        expect(shownIds($grid), 'shown rows, null for the new child').toEqual(tasksWith(null, last));
        expect(levelOf(newChildRow($grid))).toBe(levelOf(row($grid, parent)) + 1);
    });

    it.each([[0, 7], [6, 14]])('adds the child of row %i with endEdit(true) after the last row under it (%i), with a key no record has', async (parent, last) => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('startAddChildFor', parent, true);

        $grid.igTreeGridUpdating('endEdit', true);

        expect(updating($grid).isEditing(), 'adding').toBe(false);
        expect(newChildRow($grid), 'rows for a new child').toHaveLength(0);
        expect(renderedIds($grid)).toEqual(tasksWith(15, last));
        expect(levelOf(row($grid, 15))).toBe(levelOf(row($grid, parent)) + 1);
    });

    it('removes the row of the new child and adds nothing when Cancel is clicked', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('startAddChildFor', 0, true);
        expect(newChildRow($grid), 'rows for a new child before').toHaveLength(1);

        await clickExactly(cancelButton($grid));

        expect(updating($grid).isEditing(), 'adding').toBe(false);
        expect(newChildRow($grid), 'rows for a new child').toHaveLength(0);
        expect(renderedIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
    });

    // Bug 214717: with a mapper function in a column, starting to add a child threw, since the
    // mapper got an empty record.
    it('adds a child to a tree grid with a mapper function in an object column edited with a combo', async () => {
        const category = (ID) => ({ ID, Name: `Name${ID}` });
        const $grid = await createTreeGrid({
            dataSource: [
                { employeeId: 0, supervisorId: -1, firstName: 'Andrew', lastName: 'Fuller', Category: category(0) },
                { employeeId: 1, supervisorId: -1, firstName: 'Jonathan', lastName: 'Smith', Category: category(1) },
                { employeeId: 2, supervisorId: -1, firstName: 'Nancy', lastName: 'Davolio', Category: category(1) },
                { employeeId: 3, supervisorId: -1, firstName: 'Steven', lastName: 'Buchanan', Category: category(2) },
                { employeeId: 4, supervisorId: 0, firstName: 'Janet', lastName: 'Leverling', Category: category(1) },
                { employeeId: 5, supervisorId: 0, firstName: 'Laura', lastName: 'Callahan', Category: category(2) },
            ],
            primaryKey: 'employeeId',
            foreignKey: 'supervisorId',
            autoGenerateColumns: false,
            autoCommit: true,
            columns: [
                { headerText: 'ID', key: 'employeeId', width: '150px', dataType: 'number' },
                { headerText: 'First Name', key: 'firstName', width: '150px', dataType: 'string' },
                { headerText: 'Last Name', key: 'lastName', width: '150px', dataType: 'string' },
                { headerText: 'Category', key: 'Category', width: '150px', dataType: 'object', mapper: (record) => record.Category.Name },
            ],
            features: [{
                name: 'Updating',
                columnSettings: [{
                    columnKey: 'Category',
                    editorType: 'combo',
                    editorOptions: { dataSource: [0, 1, 2].map(category), textKey: 'Name', valueKey: 'ID', mode: 'dropdown' },
                }],
            }],
            width: '800px',
            height: '300px',
        });
        expect(cellTexts(row($grid, 4))).toEqual(['4', 'Janet', 'Leverling', 'Name1']);

        expect(() => $grid.igTreeGridUpdating('startAddChildFor', 4)).not.toThrow();
        await replaceText($grid, 'firstName', 'A');
        await chooseInCombo($grid, 'Category', ['Name2']);
        await clickExactly(doneButton($grid));

        expect(renderedIds($grid)).toEqual([0, 4, 6, 5, 1, 2, 3]);
        expect(levelOf(row($grid, 6))).toBe(2);
        // The empty last name shows as a non-breaking space.
        expect(cellTexts(row($grid, 6)).map((text) => text.trim())).toEqual(['6', 'A', '', 'Name2']);
    });

    // Bug 227600: a child added with row selectors was rendered with the wrong cells.
    it('renders a child added with row selectors with a row selector and a cell for every column, as the other rows', async () => {
        const $grid = await tasksTreeGrid({
            width: '800px',
            features: [{ name: 'Updating', editMode: 'row' }, { name: 'Selection' }, { name: 'RowSelectors' }],
        });
        const cellsOf = ($row) => $row.children().get().map((element) => {
            if (element.tagName === 'TH') {
                return $(element).hasClass('ui-iggrid-rowselector-class') ? 'row selector' : 'th';
            }
            return keyOf($grid, element);
        });
        expect(cellsOf(row($grid, 7)), 'cells of row 7').toEqual(['row selector', ...KEYS]);

        $grid.igTreeGridUpdating('startAddChildFor', 0, true);
        expect(newChildRow($grid).prev().attr('data-id'), 'row above the new child').toBe('7');
        $grid.igTreeGridUpdating('endEdit', true);

        expect(renderedIds($grid)).toEqual([...TASK_IDS_IN_TREE_ORDER, 15]);
        expect(levelOf(row($grid, 15))).toBe(1);
        expect(cellsOf(row($grid, 15)), 'cells of the new row').toEqual(['row selector', ...KEYS]);
    });

    // Bug 244344: when the grid scrolled while a child was added, Done and Cancel moved away from its row.
    it('keeps Done and Cancel right below the row of a new child when the grid scrolls', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', height: '300px', autoCommit: true, features: [{ name: 'Updating' }] });
        const $scroll = treeGridOf($grid).scrollContainer();
        $grid.igTreeGridUpdating('startAddChildFor', 2);
        const gap = () => edges(buttonContainer($grid)).top - edges(newChildRow($grid)).bottom;
        expect(buttonContainer($grid).is(':visible'), 'Done and Cancel').toBe(true);
        expect(gap(), 'gap between the new row and Done and Cancel').toBeCloseTo(0, 0);

        const scrolled = waitForEvent($scroll, 'scroll');
        $scroll.scrollTop(60);
        await scrolled;

        expect($scroll.scrollTop(), 'scrolled').toBe(60);
        expect(gap(), 'gap between the new row and Done and Cancel').toBeCloseTo(0, 0);
    });
});

describe('igTreeGridUpdating addChild', () => {
    it('adds a record with addChild one level below a row without child rows, right after it, and gives that row an expander', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });
        expect(expander(row($grid, 1)), 'expander of row 1 before').toHaveLength(0);

        $grid.igTreeGridUpdating('addChild', support(), 1);

        expect(renderedIds($grid)).toEqual(tasksWith(100, 1));
        expect(levelOf(row($grid, 100))).toBe(2);
        expect(cellTexts(row($grid, 100))).toEqual(['100', 'support', '1/1/2016', '2/2/2016', '5d', '10%']);
        expectExpanded(row($grid, 1));
    });

    // Bug 213892: after dataBind, a child added with autoCommit moved to another place.
    it('keeps a child added with autoCommit in its place after dataBind', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', height: '300px', autoCommit: true, features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('addChild', support(), 4);
        expect(renderedIds($grid), 'before dataBind').toEqual(tasksWith(100, 4));

        $grid.igTreeGrid('dataBind');

        expect(renderedIds($grid)).toEqual(tasksWith(100, 4));
        expect(levelOf(row($grid, 100))).toBe(2);
    });

    // Bug 214695: the editors of a child added without autoCommit were empty.
    it('shows the values of a child added without autoCommit in the editors when it is edited', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', height: '300px', autoCommit: false, features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('addChild', support(), 4);

        $grid.igTreeGridUpdating('startEdit', 100);

        expect(updating($grid).isEditing(), 'editing').toBe(true);
        expect(KEYS.map((key) => [key, editorValue($grid, key)])).toEqual(Object.entries(support()));
    });

    // Bug 246718: adding a child scrolled the grid to its end, as adding a root record does.
    it('does not scroll the grid when a child is added, and scrolls it to the record added with addRow', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', height: '300px', autoCommit: true, features: [{ name: 'Updating' }] });
        const $scroll = treeGridOf($grid).scrollContainer();
        const scroll = $scroll[0];

        $grid.igTreeGridUpdating('addChild', { ...support(), tasks: 'Project Plan' }, 1);

        expect(row($grid, 100), 'row of the child').toHaveLength(1);
        expect(scroll.scrollTop, 'scrollTop after addChild').toBe(0);

        $grid.igTreeGridUpdating('addRow', { id: 1000 });

        expect(scroll.scrollTop, 'scrollTop after addRow').toBeGreaterThan(0);
        expect(scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop, 'distance to the end').toBeLessThanOrEqual(1);
        const visible = edges($scroll);
        expect(edges(row($grid, 1000)).bottom, 'bottom of the added row').toBeLessThanOrEqual(visible.top + scroll.clientHeight + 1);
    });

    it('adds a child record inserted with the data source\'s insertRow first under its parent, and renders it there on dataBind', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: true, features: [{ name: 'Updating' }] });
        const dataSource = treeGridOf($grid).dataSource;
        const record = { id: 100, tasks: 'Test task', start: '', finish: '', duration: '1d', progress: '1' };

        dataSource.insertRow(100, record, 0, true, 0);

        const children = dataSource.data()[0].products;
        expect(children.map(({ id }) => id)).toEqual([100, 1, 2, 3, 4, 5, 6, 7]);
        expect(children[0]).toMatchObject(record);

        $grid.igTreeGrid('dataBind');

        expect(renderedIds($grid)).toEqual(tasksWith(100, 0));
        expect(levelOf(row($grid, 100))).toBe(1);
    });
});

/** Checks that `$el` is shown within the top and bottom of `$row` and within the grid's width. */
function expectWithin($el, $row) {
    const box = edges($el);
    const rowBox = edges($row);
    expect(box.top, 'top of the button').toBeGreaterThan(rowBox.top);
    expect(box.bottom, 'bottom of the button').toBeLessThan(rowBox.bottom);
    expect(box.left, 'left of the button').toBeGreaterThanOrEqual(rowBox.left);
    expect(box.right, 'right of the button').toBeLessThanOrEqual(rowBox.right);
}
