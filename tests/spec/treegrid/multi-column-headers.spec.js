// igTreeGridMultiColumnHeaders: a tree grid with a multi-column header over its first three columns,
// also with the expanders in a column of their own. The headers take two rows, with the spans and
// the ARIA attributes of igGridMultiColumnHeaders, and every header cell is as wide as the cells of
// its column and right above them: also the first column's, whose cells hold the expanders, and the
// expander column's.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { columnHeader, headerRows, headerText } from '../grid/multicolumnheaders/headers.js';
import { taskColumns } from './data.js';
import { expander, expansionColumnCell, row, rows, tasksTreeGrid } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGrid', 'igGridMultiColumnHeaders'] });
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

/** How far apart (px) a header cell and the cells of its column may be. */
const TOLERANCE = 1;

/** What `headerLayout` and `alignment` call the expander column. */
const EXPANDERS = '(expanders)';

/** The columns of the tasks with ID, Tasks and Start under the multi-column header MCH1. */
function groupedColumns() {
    const [id, taskName, start, ...rest] = taskColumns();
    return [{ headerText: 'MCH1', key: 'mch1', group: [id, taskName, start] }, ...rest];
}

/** A tree grid of the tasks with the multi-column header MCH1 and `options`. */
function grid(options = {}) {
    return tasksTreeGrid({ columns: groupedColumns(), features: [{ name: 'MultiColumnHeaders' }], ...options });
}

/**
 * The cells of each header row, from top to bottom, as the column key (or the key of the multi-column
 * header) followed by `colspan=<n>` and `rowspan=<n>` when they are more than 1.
 */
function headerLayout($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return headerRows($grid).get().map((tr) => [...tr.children].map((th) => [
        th.hasAttribute('data-skip') ? EXPANDERS : th.getAttribute('data-mch-id') ?? th.id.slice(prefix.length),
        th.colSpan > 1 && `colspan=${th.colSpan}`,
        th.rowSpan > 1 && `rowspan=${th.rowSpan}`,
    ].filter(Boolean).join(' ')));
}

/**
 * For each cell of the first row, in order, its column key and whether its header cell is as wide as
 * the cell and right above it (`'aligned'`), or else where both are.
 */
function alignment($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return rows($grid).first().children('td').get().map((td) => {
        const key = td.hasAttribute('data-skip') ? EXPANDERS : td.getAttribute('aria-describedby').slice(prefix.length);
        const th = key === EXPANDERS ? headerRows($grid).find('th[data-skip]')[0] : columnHeader($grid, key)[0];
        const cell = td.getBoundingClientRect();
        const header = th.getBoundingClientRect();
        const aligned = Math.abs(cell.left - header.left) <= TOLERANCE && Math.abs(cell.width - header.width) <= TOLERANCE;
        return [key, aligned ? 'aligned' : `cell at ${cell.left}, ${cell.width} wide; header at ${header.left}, ${header.width} wide`];
    });
}

/** The ARIA attributes of the header cells of the columns and of the multi-column header. */
function headerAria($grid) {
    return headerRows($grid).children('th[id]').get().map((th) => ({
        id: th.id, role: th.getAttribute('role'), label: th.getAttribute('aria-label'), tabIndex: th.getAttribute('tabindex'),
    }));
}

/** What `headerAria` should give: every header cell is a column header, labelled with its text, in the tab order. */
function expectedAria($grid) {
    return headerRows($grid).children('th[id]').get().map((th) => ({ id: th.id, role: 'columnheader', label: headerText(th), tabIndex: '0' }));
}

describe('igTreeGridMultiColumnHeaders', () => {
    it('renders a multi-column header over the first three columns, with every header cell above the cells of its column', async () => {
        const $grid = await grid();

        expect(headerLayout($grid)).toEqual([
            ['mch1 colspan=3', 'finish rowspan=2', 'duration rowspan=2', 'progress rowspan=2'],
            ['id', 'tasks', 'start'],
        ]);
        expect(alignment($grid)).toEqual(['id', 'tasks', 'start', 'finish', 'duration', 'progress'].map((key) => [key, 'aligned']));
        expect(expander(row($grid, 0).children('td').first()), 'expander in the first cell').toHaveLength(1);
        expect(headerAria($grid)).toHaveLength(7);
        expect(headerAria($grid)).toEqual(expectedAria($grid));
    });

    it('renders the header of the expander column over both header rows, above the expander cells, with renderExpansionIndicatorColumn', async () => {
        const $grid = await grid({ renderExpansionIndicatorColumn: true });

        expect(headerLayout($grid)).toEqual([
            [`${EXPANDERS} rowspan=2`, 'mch1 colspan=3', 'finish rowspan=2', 'duration rowspan=2', 'progress rowspan=2'],
            ['id', 'tasks', 'start'],
        ]);
        expect(alignment($grid)).toEqual([EXPANDERS, 'id', 'tasks', 'start', 'finish', 'duration', 'progress'].map((key) => [key, 'aligned']));
        expect(expander(expansionColumnCell(row($grid, 0))), 'expander in the expander column').toHaveLength(1);
        expect(headerAria($grid)).toHaveLength(7);
        expect(headerAria($grid)).toEqual(expectedAria($grid));
    });
});
