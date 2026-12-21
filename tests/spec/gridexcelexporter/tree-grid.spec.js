// igGridExcelExporter: exporting an igTreeGrid. Each record is followed by its child records, one
// outline level deeper.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';
import { employees, projectPlanRows, projectPlan } from './data.js';
import { EXPORTER, columnValues, excelDate, exportGrid, isColumnHidden, outlineLevels, rowValues, sheetValues, tableSummary } from './excel.js';

await loadIgnite({ modules: ['igTreeGrid', EXPORTER] });

const RENDER_TIMEOUT = 5000;

/** Creates an igTreeGrid on a `<table>` in the fixture and resolves once it has rendered. */
async function createTreeGrid(options) {
    const $grid = window.jQuery('<table></table>').attr('id', uniqueId('treegrid')).appendTo(fixture());
    track($grid, 'igTreeGrid');
    let timer;
    const rendered = new Promise((resolve, reject) => {
        $grid.one('igtreegridrendered', () => resolve());
        timer = setTimeout(() => reject(new Error(`igTreeGrid did not render within ${RENDER_TIMEOUT} ms.`)), RENDER_TIMEOUT);
    });
    try {
        $grid.igTreeGrid(options);
        await rendered;
    } finally {
        clearTimeout(timer);
    }
    return $grid;
}

/** The employees in the order a tree shows them, with their depth (0 for the top). */
function employeeRows() {
    const all = employees();
    const rows = [];
    const visit = (pid, depth) => all.filter((employee) => employee.PID === pid).forEach((employee) => {
        rows.push({ employee, depth });
        visit(employee.employeeID, depth + 1);
    });
    visit(-1, 0);
    return rows;
}

const TASK_KEYS = ['id', 'tasks', 'start', 'finish', 'duration', 'progress'];

describe('igGridExcelExporter: an igTreeGrid', () => {
    it('exports every record of a tree grid on flat data under its parent, one outline level deeper', async () => {
        const $grid = await createTreeGrid({
            width: '100%', dataSource: employees(), autoGenerateColumns: false, primaryKey: 'employeeID', foreignKey: 'PID', initialExpandDepth: 1,
            columns: [
                { headerText: 'employeeID', key: 'employeeID', width: '200px', dataType: 'number' },
                { headerText: 'first_name', key: 'firstName', width: '220px', dataType: 'string' },
                { headerText: 'last_name', key: 'lastName', width: '220px', dataType: 'string' },
                { headerText: 'reports_to', key: 'reportsTo', width: '130px', dataType: 'string' },
            ],
        });

        const { worksheet } = await exportGrid($grid);

        const rows = employeeRows();
        expect(sheetValues(worksheet)).toEqual([
            ['employeeID', 'first_name', 'last_name', 'reports_to'],
            ...rows.map(({ employee }) => [employee.employeeID, employee.firstName, employee.lastName, employee.reportsTo]),
        ]);
        expect(outlineLevels(worksheet)).toEqual([0, ...rows.map(({ depth }) => depth)]);
        expect(tableSummary(worksheet)).toEqual({ name: 'Table1', style: 'TableStyleMedium1', range: `A1:D${rows.length + 1}` });
    });

    it('exports every record of a tree grid on hierarchical data under its parent, one outline level deeper', async () => {
        const $grid = await createTreeGrid({
            width: '100%', dataSource: projectPlan(), autoGenerateColumns: false, primaryKey: 'id', childDataKey: 'products',
            initialExpandDepth: 1, renderExpansionIndicatorColumn: true,
            columns: TASK_KEYS.map((key) => ({ headerText: key, key, width: '130px', dataType: key === 'id' ? 'number' : 'string' })),
        });

        const { worksheet } = await exportGrid($grid);

        const rows = projectPlanRows();
        expect(sheetValues(worksheet)).toEqual([TASK_KEYS, ...rows.map(({ task }) => TASK_KEYS.map((key) => task[key]))]);
        expect(outlineLevels(worksheet)).toEqual([0, ...rows.map(({ depth }) => depth)]);
        expect(tableSummary(worksheet)).toEqual({ name: 'Table1', style: 'TableStyleMedium1', range: `A1:F${rows.length + 1}` });
    });

    // IgniteUI/igniteui-jquery#236: the table ended at the last child row, so the top-level records without children after
    // it were outside the table.
    it('ends the table at the last row when the last top-level records have no children', async () => {
        const $grid = await createTreeGrid({
            dataSource: [
                { id: 1, name: 'one', kids: [{ id: 11, name: 'one-one' }, { id: 12, name: 'one-two' }] },
                { id: 2, name: 'two' },
                { id: 3, name: 'three' },
            ],
            autoGenerateColumns: false, primaryKey: 'id', childDataKey: 'kids',
            columns: [{ headerText: 'id', key: 'id', dataType: 'number' }, { headerText: 'name', key: 'name', dataType: 'string' }],
        });

        const { worksheet } = await exportGrid($grid);

        expect(sheetValues(worksheet)).toEqual([['id', 'name'], [1, 'one'], [11, 'one-one'], [12, 'one-two'], [2, 'two'], [3, 'three']]);
        expect(tableSummary(worksheet).range).toBe('A1:B6');
    });

    // Bug 227968: exporting a tree grid with a hidden column threw. The widths of the columns are
    // measured in the grid, where the error was, unless hiding is "none".
    it('exports a tree grid with a hidden column, hidden, with hiding: applied, and its date strings as dates', async () => {
        const $grid = await createTreeGrid({
            dataSource: projectPlan(), width: '100%', height: '450px', primaryKey: 'id', childDataKey: 'products',
            columns: [
                { headerText: 'ID', key: 'id', width: '100px', dataType: 'number' },
                { headerText: 'Tasks', key: 'tasks', width: '250px', dataType: 'string', hidden: true },
                { headerText: 'Start', key: 'start', width: '100px', dataType: 'date' },
                { headerText: 'Finish', key: 'finish', width: '100px', dataType: 'date' },
                { headerText: 'Duration', key: 'duration', width: '100px', dataType: 'date' },
                { headerText: 'Progress', key: 'progress', width: '100px', dataType: 'percent' },
            ],
        });

        const { worksheet } = await exportGrid($grid, { gridFeatureOptions: { hiding: 'applied' } });

        const rows = projectPlanRows();
        const localDate = (text) => {
            const [month, day, year] = text.split('/').map(Number);
            return new Date(year, month - 1, day).getTime();
        };
        expect(rowValues(worksheet, 0)).toEqual(['ID', 'Tasks', 'Start', 'Finish', 'Duration', 'Progress']);
        expect(columnValues(worksheet, 0)).toEqual(rows.map(({ task }) => task.id));
        expect(columnValues(worksheet, 1)).toEqual(rows.map(({ task }) => task.tasks));
        expect(columnValues(worksheet, 2).map((serial) => excelDate(serial).getTime())).toEqual(rows.map(({ task }) => localDate(task.start)));
        expect([0, 1, 2, 3, 4, 5].map((column) => isColumnHidden(worksheet, column))).toEqual([false, true, false, false, false, false]);
    });
});
