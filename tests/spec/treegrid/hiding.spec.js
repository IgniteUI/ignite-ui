// igTreeGridHiding: hiding and showing the columns of a tree grid with the hidden-column indicators
// and their drop-down, the hiding icon, the column chooser, the feature chooser and the API, also
// with multi-column headers and after a column is resized. A tree grid shows the expanders in its
// first shown column, indented by the level of their row, so hiding or showing the first column
// moves them.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite, recordEvents, waitForEvent } from '#harness';
import {
    callHidingMethod, closeColumnChooserWith, columnChooser, columnChooserOpened, dropDownItemTexts, expectHeaders,
    featureChooserItem, headerCell, headerTexts, hideWithIcon, hidingEvent, indicatorKeys, openDropDown,
    openFeatureChooser, openIndicatorDropDown, showColumnChooser, showFromDropDown, visibleHeaderKeys,
} from '../grid/hiding/hiding.js';
import { childIdsOf, employeeIdsInTreeOrder, employeeLevel, TASK_IDS_IN_TREE_ORDER, taskColumns } from './data.js';
import {
    cell, dataCells, employeesTreeGrid, expander, expanderCellKeys, expanderContainer, renderedIds, row, tasksTreeGrid,
} from './treegrid.js';

await loadIgnite({
    modules: ['igTreeGridHiding', 'igTreeGridResizing', 'igTreeGridFiltering', 'igTreeGridSorting', 'igGridMultiColumnHeaders'],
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

/** The tasks with child tasks, whose rows have an expander. */
const PARENT_IDS = [0, 5, 6];

/**
 * A tree grid of the tasks, 800px wide, with igTreeGridHiding (no animations, the hiding settings in
 * `columnSettings`) and the other `features`.
 */
function grid({ columnSettings = [], features = [], ...options } = {}) {
    return tasksTreeGrid({
        width: '800px',
        features: [{ name: 'Hiding', dropDownAnimationDuration: 0, columnChooserAnimationDuration: 0, columnSettings }, ...features],
        ...options,
    });
}

/** ID hidden for good (it cannot be shown again) and Tasks hidden, as most tests of the old page started. */
const ID_AND_TASKS_HIDDEN = [
    { columnKey: 'id', allowHiding: false, hidden: true },
    { columnKey: 'tasks', allowHiding: true, hidden: true },
];

/** Checks that every row shows its expander container in column `key`, with the expander in the rows of parent tasks. */
function expectExpandersIn($grid, key) {
    expect(expanderCellKeys($grid), `expander cells in ${key}`).toEqual(TASK_IDS_IN_TREE_ORDER.map(() => [key]));
    expect(PARENT_IDS.map((id) => expander(cell($grid, row($grid, id), key)).length), `expanders in ${key}`).toEqual([1, 1, 1]);
}

describe('igTreeGridHiding hidden-column indicators', () => {
    it('leaves out the initially hidden columns, marks where the one that can be shown was and shows the expanders in the first shown column', async () => {
        const $grid = await grid({ columnSettings: ID_AND_TASKS_HIDDEN, features: [{ name: 'Filtering', mode: 'advanced' }] });

        expect(headerTexts($grid)).toEqual(['Start', 'Finish', 'Duration', 'Progress']);
        // ID cannot be shown again, so only Tasks gets an indicator.
        expect(indicatorKeys($grid, 'left')).toEqual(['start']);
        expect(indicatorKeys($grid, 'right')).toEqual([]);
        expectExpandersIn($grid, 'start');
    });

    it('renders every row without the cells of the first column hidden from the start, with the expanders in the next column, indented by the level of their row', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Hiding', columnSettings: [{ columnKey: 'employeeID', hidden: true }] }] });
        const ids = employeeIdsInTreeOrder();
        const indentation = $grid.igTreeGrid('option', 'indentation');

        expect(renderedIds($grid)).toEqual(ids);
        expect(ids.map((id) => dataCells(row($grid, id)).length), 'cells of the rows').toEqual(ids.map(() => 3));
        expect(expanderCellKeys($grid)).toEqual(ids.map(() => ['firstName']));
        expect(ids.map((id) => expanderContainer(row($grid, id)).css('padding-left'))).toEqual(ids.map((id) => `${employeeLevel(id) * indentation}px`));
        expect(ids.map((id) => expander(cell($grid, row($grid, id), 'firstName')).length), 'expanders')
            .toEqual(ids.map((id) => (childIdsOf(id).length ? 1 : 0)));
    });

    it('lists the hidden columns that can be shown in the drop-down of an indicator', async () => {
        const $grid = await grid({ columnSettings: ID_AND_TASKS_HIDDEN, features: [{ name: 'Filtering', mode: 'advanced' }] });

        await openIndicatorDropDown($grid, 'start');

        expect(dropDownItemTexts($grid)).toEqual(['Tasks']);
    });

    it('shows a column clicked in the drop-down, with the expanders back in it when it is the first column', async () => {
        const $grid = await grid({ columnSettings: [{ columnKey: 'tasks', allowHiding: true, hidden: true }] });
        const fired = recordEvents($grid, [hidingEvent($grid, 'columnShowing'), hidingEvent($grid, 'columnShown')]);
        await openIndicatorDropDown($grid, 'start');

        await showFromDropDown($grid, 'Tasks');

        expect(fired.map(({ type, ui }) => [type, ui.columnKey])).toEqual([
            ['igtreegridhidingcolumnshowing', 'tasks'], ['igtreegridhidingcolumnshown', 'tasks'],
        ]);
        expect(headerTexts($grid)).toEqual(['ID', 'Tasks', 'Start', 'Finish', 'Duration', 'Progress']);
        // Every column is shown: no indicators.
        expect(indicatorKeys($grid, 'left')).toEqual([]);
        expect(indicatorKeys($grid, 'right')).toEqual([]);
        expectExpandersIn($grid, 'id');
    });

    it('hides a column with the column chooser opened from the drop-down, with the events in order', async () => {
        const $grid = await grid({ columnSettings: ID_AND_TASKS_HIDDEN });
        const chooser = columnChooser($grid);
        const fired = recordEvents($grid, [
            'columnChooserOpening', 'columnChooserContentsRendering', 'columnChooserContentsRendered', 'columnChooserOpened',
            'columnChooserButtonApplyClick', 'columnChooserClosing', 'columnChooserClosed', 'columnHiding', 'columnHidden',
        ].map((name) => hidingEvent($grid, name)));
        await openIndicatorDropDown($grid, 'start');

        const opened = columnChooserOpened($grid);
        await click(openDropDown($grid).find('[data-button-show-column-chooser]'));
        await opened;
        await expect.poll(() => openDropDown($grid).length, { message: 'drop-down closed' }).toBe(0);
        await click(chooser.item('start'));
        const hidden = waitForEvent($grid, hidingEvent($grid, 'columnHidden'));
        await closeColumnChooserWith($grid, chooser.applyButton());
        await hidden;

        expect(fired.map(({ type }) => type.slice('igtreegridhiding'.length))).toEqual([
            'columnchooseropening', 'columnchoosercontentsrendering', 'columnchoosercontentsrendered', 'columnchooseropened',
            'columnchooserbuttonapplyclick', 'columnchooserclosing', 'columnchooserclosed', 'columnhiding', 'columnhidden',
        ]);
        const apply = fired.find(({ type }) => type.endsWith('buttonapplyclick')).ui;
        expect({ columnsToHide: apply.columnsToHide, columnsToShow: apply.columnsToShow }).toEqual({ columnsToHide: ['start'], columnsToShow: [] });
        expect(apply.columnChooserElement[0]).toBe(chooser.dialog()[0]);
        expect(fired.filter(({ type }) => type.endsWith('columnhiding') || type.endsWith('columnhidden')).map(({ ui }) => ui.columnKey))
            .toEqual(['start', 'start']);
        expect(headerTexts($grid)).toEqual(['Finish', 'Duration', 'Progress']);
        expect(indicatorKeys($grid, 'left')).toEqual(['finish']);
        expectExpandersIn($grid, 'finish');
    });
});

describe('igTreeGridHiding hiding icon', () => {
    it('hides the column whose icon is clicked and marks where it was', async () => {
        const $grid = await grid();
        const fired = recordEvents($grid, [hidingEvent($grid, 'columnHiding'), hidingEvent($grid, 'columnHidden')]);

        await hideWithIcon($grid, 'tasks');

        expect(fired.map(({ type, ui }) => [type, ui.columnKey])).toEqual([
            ['igtreegridhidingcolumnhiding', 'tasks'], ['igtreegridhidingcolumnhidden', 'tasks'],
        ]);
        await expectHeaders($grid, ['ID', 'Start', 'Finish', 'Duration', 'Progress']);
        expect(indicatorKeys($grid, 'left')).toEqual(['start']);
        expectExpandersIn($grid, 'id');
    });

    it('hides the first column whose icon is clicked and shows the expanders in the next one', async () => {
        const $grid = await grid();

        await hideWithIcon($grid, 'id');

        await expectHeaders($grid, ['Tasks', 'Start', 'Finish', 'Duration', 'Progress']);
        expectExpandersIn($grid, 'tasks');
    });
});

describe('igTreeGridHiding column chooser', () => {
    it('opens and closes with showColumnChooser and hideColumnChooser', async () => {
        const $grid = await grid({ columnSettings: [{ columnKey: 'tasks', allowHiding: true, hidden: true }] });
        const chooser = columnChooser($grid);
        expect(chooser.dialog().is(':visible'), 'visible before it is opened').toBe(false);

        await showColumnChooser($grid);
        expect(chooser.dialog().is(':visible'), 'visible after showColumnChooser').toBe(true);

        const closed = waitForEvent($grid, hidingEvent($grid, 'columnChooserClosed'));
        $grid.igTreeGridHiding('hideColumnChooser');
        await closed;
        expect(chooser.dialog().is(':visible'), 'visible after hideColumnChooser').toBe(false);
    });
});

describe('igTreeGridHiding in the feature chooser', () => {
    it('hides the column when Hide is clicked', async () => {
        const $grid = await grid({ features: [{ name: 'Filtering', mode: 'advanced' }, { name: 'Sorting', mode: 'multiple' }] });
        await openFeatureChooser($grid, 'tasks');

        const hidden = waitForEvent($grid, hidingEvent($grid, 'columnHidden'));
        // Every column's feature chooser has a Hide item, so only a test id finds this one.
        await clickExactly(featureChooserItem($grid, 'tasks', 'Hiding'));
        await hidden;

        await expectHeaders($grid, ['ID', 'Start', 'Finish', 'Duration', 'Progress']);
        expectExpandersIn($grid, 'id');
    });
});

describe('igTreeGridHiding API', () => {
    it('hides and shows columns with hideColumn and showColumn, moving the expanders with the first column', async () => {
        const $grid = await grid({ columnSettings: [{ columnKey: 'id', allowHiding: true, hidden: true }] });

        const hidden = await callHidingMethod($grid, 'igTreeGridHiding', 'hideColumn', 'duration');

        expect(hidden.isHidden).toBe(true);
        expect(headerTexts($grid)).toEqual(['Tasks', 'Start', 'Finish', 'Progress']);
        expect(indicatorKeys($grid, 'left')).toEqual(['tasks', 'progress']);
        expectExpandersIn($grid, 'tasks');

        const shown = await callHidingMethod($grid, 'igTreeGridHiding', 'showColumn', 'id');

        expect(shown.isHidden).toBe(false);
        expect(headerTexts($grid)).toEqual(['ID', 'Tasks', 'Start', 'Finish', 'Progress']);
        expect(indicatorKeys($grid, 'left')).toEqual(['progress']);
        expectExpandersIn($grid, 'id');
    });
});

describe('igTreeGridHiding with multi-column headers', () => {
    /** The task columns in two groups: Group1 over ID, Tasks and Start, Group2 over the others. */
    function groupedColumns() {
        const [id, tasks, start, finish, duration, progress] = taskColumns();
        return [
            { headerText: 'Group1', key: 'Group1', group: [id, tasks, start] },
            { headerText: 'Group2', key: 'Group2', group: [finish, duration, progress] },
        ];
    }

    it('hides a group with its hiding icon and shows one of its columns again from the drop-down', async () => {
        const $grid = await grid({ columns: groupedColumns(), fixedHeaders: true, features: [{ name: 'MultiColumnHeaders' }] });

        await hideWithIcon($grid, 'Group1');

        await expect.poll(() => visibleHeaderKeys($grid)).toEqual(['Group2', 'finish', 'duration', 'progress']);
        expectExpandersIn($grid, 'finish');

        await openIndicatorDropDown($grid, 'finish');
        await showFromDropDown($grid, 'Tasks');

        // Group1 is back, over Tasks alone.
        await expect.poll(() => visibleHeaderKeys($grid)).toEqual(['Group1', 'Group2', 'tasks', 'finish', 'duration', 'progress']);
        expectExpandersIn($grid, 'tasks');
    });
});

describe('igTreeGridHiding with igTreeGridResizing', () => {
    // Bug 243593: the last header cell is padded for the vertical scrollbar. After the last shown
    // column was resized, the indicator of the hidden column after it kept the margin of the old
    // padding of its header and was pushed out of the header.
    it('keeps the indicator of a hidden last column at the right edge of the header of the column before it after that one is resized', async () => {
        const $grid = await grid({
            height: '400px',
            columnSettings: [{ columnKey: 'progress', hidden: true }],
            features: [{ name: 'Resizing' }],
        });
        const scroll = $grid.data('igGrid').scrollContainer()[0];
        expect(scroll.scrollHeight, 'rows overflow: vertical scrollbar').toBeGreaterThan(scroll.clientHeight);
        expect(indicatorKeys($grid, 'right')).toEqual(['duration']);

        $grid.igTreeGridResizing('resize', 'duration', 50);

        expect(headerCell($grid, 'duration').outerWidth()).toBe(50);
        const th = headerCell($grid, 'duration')[0].getBoundingClientRect();
        const box = headerCell($grid, 'duration').find('span[data-hiddencolumn-indicator]')[0].getBoundingClientRect();
        expect(box.width).toBeGreaterThan(0);
        expect(box.left, 'left edge').toBeGreaterThanOrEqual(th.left);
        expect(box.right, 'right edge').toBeLessThanOrEqual(th.right);
        expect(th.right - box.right, 'distance from the right edge').toBeLessThanOrEqual(2);
    });
});
