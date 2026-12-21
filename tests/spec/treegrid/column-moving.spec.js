// igTreeGridColumnMoving: moving the columns of a tree grid with moveColumn. A tree grid shows the
// expanders in its first column, so after a move that changes the first column the rows show them in
// the new first column: also when a column moves into or out of the fixed part, with multi-column
// headers, with a sorted column (which keeps its sort style), with row virtualization (which still
// renders only the rows in view) and while a row is edited (the edit ends). Moves that leave the first
// column where it is leave the expanders there.
//
// moveColumn either renders the grid again (`inDom` false, as the old page moved) or moves the cells
// in the DOM (`inDom` true), and then igTreeGridColumnMoving renders the rows again itself when the
// first column changed. The tests move both ways.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { cellKeys, columnKeys, expectOrder, headerKeys, headerRows, keysOf, moveColumn } from '../grid/columnmoving/moving.js';
import { sortedBy, sortMarks } from '../grid/sorting/sorting.js';
import { TASK_IDS_IN_TREE_ORDER, taskColumns, tasks } from './data.js';
import { dataCells, renderedIds, row, rows, tasksTreeGrid } from './treegrid.js';

const $ = await loadIgnite({
    modules: ['igTreeGridColumnMoving', 'igTreeGridColumnFixing', 'igTreeGridSorting', 'igTreeGridUpdating', 'igGridMultiColumnHeaders'],
});
// The AMD wrapper of igTreeGridMultiColumnHeaders names a misspelt dependency
// (`./infragistics.ui.grid.mullticolumnheaders`, listed in IgniteUI/igniteui-jquery#14), which the harness cannot resolve, so
// its file is added by hand once igGridMultiColumnHeaders is loaded.
await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/src/js/modules/infragistics.ui.treegrid.multicolumnheaders.js';
    script.addEventListener('load', resolve, { once: true });
    script.addEventListener('error', () => reject(new Error(`Could not load ${script.src}`)), { once: true });
    document.head.appendChild(script);
});

/** The two ways moveColumn moves, as `[name, inDom]`. */
const WAYS = [['rendering the grid again', false], ['moving the cells in the DOM', true]];

/** The column keys of the tasks, in the order of `taskColumns()`. */
const KEYS = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

/** The order after Tasks is moved before ID (or ID after Tasks). */
const TASKS_FIRST = ['tasks', 'id', 'start', 'finish', 'duration', 'progress'];

/** The tasks with child tasks, whose rows have an expander: 0, 5 and 6. */
const PARENT_IDS = [0, 5, 6];

/** The first task, the root of the project plan, whose row is the first row. */
const FIRST_TASK = tasks()[0];

/** A tree grid of the tasks with igTreeGridColumnMoving and the other `features`. */
function grid({ features = [], ...options } = {}) {
    return tasksTreeGrid({ width: '500px', features: [{ name: 'ColumnMoving' }, ...features], ...options });
}

/** The columns of the tasks with ID, Tasks and Start under the multi-column header MCH1. */
function groupedColumns() {
    const [id, taskName, start, ...rest] = taskColumns();
    return [{ headerText: 'MCH1', key: 'mch1', group: [id, taskName, start] }, ...rest];
}

/**
 * Where each row shows its expander, as `[record id, marked, indented, expander]`: the keys of its
 * data cells marked as the expander cell (`ui-igtreegrid-expansion-indicator-cell`), of those holding
 * the indented expander container (`span[data-expandcell-indicator]`), and of those holding an
 * expander (only rows with child records have one). `$rows` are the rows of the unfixed part unless
 * given.
 */
function expanderCells($grid, $rows = rows($grid)) {
    return $rows.get().map((tr) => {
        const $cells = dataCells($(tr));
        const keys = (test) => keysOf($cells.filter((_, td) => test($(td))), $grid);
        return [
            Number(tr.getAttribute('data-id')),
            keys(($td) => $td.hasClass('ui-igtreegrid-expansion-indicator-cell')),
            keys(($td) => $td.children('span[data-expandcell-indicator]').length === 1),
            keys(($td) => $td.find('span[data-expand-button]').length === 1),
        ];
    });
}

/** Checks that every row in `$rows` shows its expander cell in column `key`, and only there. */
function expectExpandersIn($grid, key, $rows = rows($grid)) {
    expect(expanderCells($grid, $rows), `expanders in ${key}`).toEqual($rows.get().map((tr) => {
        const id = Number(tr.getAttribute('data-id'));
        return [id, [key], [key], PARENT_IDS.includes(id) ? [key] : []];
    }));
}

/** The cells of the first row (or of `$row`) as `[column key, text]` pairs, in order. */
function firstRowCells($grid, $row = row($grid, FIRST_TASK.id)) {
    const $cells = dataCells($row);
    return keysOf($cells, $grid).map((key, index) => [key, $cells.eq(index).text()]);
}

/** What the first row shows with the columns in `keys` order: each column's value of the first task. */
const firstTaskIn = (keys) => keys.map((key) => [key, String(FIRST_TASK[key])]);

describe('igTreeGridColumnMoving', () => {
    it.each(WAYS)('moves the first column by index after the second one, with the expanders to the new first column, %s', async (_, inDom) => {
        const $grid = await grid();

        await moveColumn($grid, 0, 1, false, inDom);

        await expectOrder($grid, TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(TASKS_FIRST));
    });

    it.each(WAYS)('moves the last column after the first one by key and leaves the expanders in the first column, %s', async (_, inDom) => {
        const $grid = await grid();

        await moveColumn($grid, 'progress', 'id', true, inDom);

        const order = ['id', 'progress', 'tasks', 'start', 'finish', 'duration'];
        await expectOrder($grid, order);
        expectExpandersIn($grid, 'id');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(order));
    });

    it('moves the expanders with the first column when it is moved away and, moving the cells in the DOM, back', async () => {
        const $grid = await grid();

        await moveColumn($grid, 1, 0, false, false);

        await expectOrder($grid, TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');

        await moveColumn($grid, 1, 0, false, true);

        await expectOrder($grid, KEYS);
        expectExpandersIn($grid, 'id');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(KEYS));
    });

    it.each(WAYS)('moves a column that is not the first one and leaves the expanders in the first column, %s', async (_, inDom) => {
        const $grid = await grid();

        await moveColumn($grid, 'tasks', 'finish', true, inDom);

        const order = ['id', 'start', 'finish', 'tasks', 'duration', 'progress'];
        await expectOrder($grid, order);
        expectExpandersIn($grid, 'id');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(order));
    });

    it.each(WAYS)('leaves the columns and the expanders as they are when a column is moved to where it is, %s', async (_, inDom) => {
        const $grid = await grid();

        await moveColumn($grid, 'id', 'tasks', false, inDom);

        await expectOrder($grid, KEYS);
        expectExpandersIn($grid, 'id');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(KEYS));
    });

    it.each(WAYS)('moves the expanders with the first column in a tree grid with a height, %s', async (_, inDom) => {
        const $grid = await grid({ width: '600px', height: '400px' });

        await moveColumn($grid, 'id', 'tasks', true, inDom);

        await expectOrder($grid, TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(TASKS_FIRST));
    });
});

describe('igTreeGridColumnMoving with igTreeGridColumnFixing', () => {
    /** igTreeGridColumnFixing with ID fixed from the start. */
    const idFixed = () => ({ name: 'ColumnFixing', columnSettings: [{ columnKey: 'id', isFixed: true }] });
    const fixedColumns = ($grid) => $grid.igTreeGrid('option', 'columns').map(({ key, fixed }) => (fixed ? `${key} (fixed)` : key));

    it.each(WAYS)('moves a column into the fixed part before the fixed first column, with the expanders, %s', async (_, inDom) => {
        const $grid = await grid({ features: [idFixed()] });
        const fixedRows = () => $grid.data('igGrid').fixedTable().children('tbody').children('tr');
        expectExpandersIn($grid, 'id', fixedRows());

        await moveColumn($grid, 'tasks', 'id', false, inDom);

        expect(fixedColumns($grid)).toEqual(['tasks (fixed)', 'id (fixed)', 'start', 'finish', 'duration', 'progress']);
        await expect.poll(() => headerKeys($grid, { fixed: true })).toEqual(['tasks', 'id']);
        expect(cellKeys($grid, { fixed: true })).toEqual(['tasks', 'id']);
        await expectOrder($grid, ['start', 'finish', 'duration', 'progress']);
        expectExpandersIn($grid, 'tasks', fixedRows());
        expect(firstRowCells($grid, fixedRows().first())).toEqual(firstTaskIn(['tasks', 'id']));
    });

    it.each(WAYS)('moves the fixed first column out of the fixed part, with the expanders to the new first column, %s', async (_, inDom) => {
        const $grid = await grid({ features: [idFixed()] });

        await moveColumn($grid, 'id', 'start', false, inDom);

        expect(fixedColumns($grid)).toEqual(TASKS_FIRST);
        expect(columnKeys($grid)).toEqual(TASKS_FIRST);
        await expectOrder($grid, TASKS_FIRST);
        expect($grid.data('igGrid').fixedContainer(), 'fixed part').toHaveLength(0);
        expectExpandersIn($grid, 'tasks');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(TASKS_FIRST));
    });
});

describe('igTreeGridColumnMoving with igTreeGridSorting', () => {
    // Bug 200626.
    it.each(WAYS)('keeps the sort style of a sorted column moved to the first place, with the expanders, %s', async (_, inDom) => {
        const $grid = await grid({ features: [{ name: 'Sorting' }] });
        $grid.igTreeGridSorting('sortColumn', 'tasks');

        await moveColumn($grid, 'tasks', 'id', false, inDom);

        await expectOrder($grid, TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');
        expect(sortMarks($grid)).toEqual(sortedBy('tasks', 'asc'));
    });
});

describe('igTreeGridColumnMoving with igTreeGridMultiColumnHeaders', () => {
    /** A tree grid of the tasks with ID, Tasks and Start under the multi-column header MCH1. */
    const mchGrid = () => grid({ width: '800px', columns: groupedColumns(), features: [{ name: 'MultiColumnHeaders' }] });

    it.each(WAYS)('moves a multi-column header after a column, with the expanders to the new first column, %s', async (_, inDom) => {
        const $grid = await mchGrid();

        await moveColumn($grid, 'mch1', 'finish', true, inDom);

        await expect.poll(() => headerRows($grid)).toEqual([['finish', 'mch1', 'duration', 'progress'], ['id', 'tasks', 'start']]);
        const order = ['finish', 'id', 'tasks', 'start', 'duration', 'progress'];
        expect(cellKeys($grid)).toEqual(order);
        expectExpandersIn($grid, 'finish');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(order));
    });

    it.each(WAYS)('moves the first column under a multi-column header, with the expanders to the new first column, %s', async (_, inDom) => {
        const $grid = await mchGrid();

        await moveColumn($grid, 'id', 'tasks', true, inDom);

        await expect.poll(() => headerRows($grid)).toEqual([['mch1', 'finish', 'duration', 'progress'], ['tasks', 'id', 'start']]);
        expect(cellKeys($grid)).toEqual(TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');
        expect(firstRowCells($grid)).toEqual(firstTaskIn(TASKS_FIRST));
    });
});

describe('igTreeGridColumnMoving with row virtualization', () => {
    // Bug 245991.
    it.each(WAYS)('still renders only the rows in view after the first column is moved, with the expanders in the new first column, %s', async (_, inDom) => {
        const $grid = await grid({ rowVirtualization: true, virtualizationMode: 'continuous', height: '100px', width: '600px' });
        // The first rows, as many as fit in view. How many that is depends on the font: on Linux the
        // grid renders one row more before the move than after it, on Windows as many.
        const firstRows = () => TASK_IDS_IN_TREE_ORDER.slice(0, rows($grid).length);
        expect(rows($grid).length, 'rows rendered').toBeLessThan(TASK_IDS_IN_TREE_ORDER.length);
        expect(renderedIds($grid)).toEqual(firstRows());

        await moveColumn($grid, 'id', 'tasks', true, inDom);

        await expectOrder($grid, TASKS_FIRST);
        expect(rows($grid).length, 'rows rendered').toBeLessThan(TASK_IDS_IN_TREE_ORDER.length);
        expect(renderedIds($grid)).toEqual(firstRows());
        expectExpandersIn($grid, 'tasks');
    });
});

describe('igTreeGridColumnMoving with igTreeGridUpdating', () => {
    it.each(WAYS)('ends the editing of a row when the first column is moved, %s', async (_, inDom) => {
        const $grid = await grid({ width: '600px', height: '400px', features: [{ name: 'Updating' }] });
        $grid.igTreeGridUpdating('startEdit', 0, 0);
        expect($grid.igTreeGridUpdating('isEditing'), 'editing before the move').toBe(true);

        await moveColumn($grid, 'id', 'tasks', true, inDom);

        expect($grid.igTreeGridUpdating('isEditing'), 'editing after the move').toBe(false);
        await expectOrder($grid, TASKS_FIRST);
        expectExpandersIn($grid, 'tasks');
    });
});
