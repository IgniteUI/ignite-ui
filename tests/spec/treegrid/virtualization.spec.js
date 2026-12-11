// igTreeGrid with continuous row virtualization: it renders only the rows around those in view, and
// renders them again when a row is collapsed or expanded, when virtualScrollTo scrolls (also to the
// end, also after a row was collapsed) and when the mouse wheel scrolls at the end; a selected row
// keeps its selection when scrolled into view; the expander keeps the focus when it collapses its
// row; and destroy removes the handlers the grid bound to the document.
//
// How many rows fit in view depends on the font, which differs between Windows and Linux, so the
// tests check which records are rendered and that they fill the view (`watchRows` of
// grid/virtualization/virtualization.js), not how many there are.
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { loadIgnite, nextFrame, waitForEvent } from '#harness';
import { displayContainer, expectLastRowAtBottom, verticalScrollbar, watchRows } from '../grid/virtualization/virtualization.js';
import { manyEmployees, manyEmployeesOptions } from './data.js';
import { callRowMethod, clickExpander, createTreeGrid, expectCollapsed, expander, renderedIds, row, tasksTreeGrid } from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGrid', 'igTreeGridSelection'] });

/** The ids of the generated employees, in the order the tree grid shows them with every row expanded. */
const ALL_IDS = manyEmployees().map(({ employeeID }) => employeeID);

/** The ids of the employees under report `id` (2 to 49): 50 * id to 50 * id + 49. */
const reportsOf = (id) => Array.from({ length: 50 }, (_, j) => 50 * id + j);

/** The generated employees in a tree grid 200px high, with continuous row virtualization and `options`. */
function virtualGrid(options = {}) {
    return createTreeGrid({ ...manyEmployeesOptions(), virtualization: true, virtualizationMode: 'continuous', height: 200, ...options });
}

/**
 * Watches the rows of a virtual grid (see `watchRows`) that shows the generated employees but those
 * under the collapsed reports `collapsed`: each row shows its record's id in the Employee ID column.
 * Returns the watcher and the number of rows the grid shows.
 */
function watch($grid, collapsed = []) {
    const hidden = new Set(collapsed.flatMap(reportsOf));
    const expected = ALL_IDS.filter((id) => !hidden.has(id)).map((id) => `record ${id}`);
    return { rows: watchRows($grid, { expected, keyColumn: 'employeeID' }), count: expected.length };
}

/**
 * Scrolls with virtualScrollTo and lets the grid handle the scroll: virtualScrollTo moves the
 * scrollbar, the browser fires scroll on the next frame, and the grid renders the rows for the new
 * position in its handler, which runs before the one this adds.
 */
async function virtualScrollTo($grid, position) {
    const scrollbar = verticalScrollbar($grid);
    const before = scrollbar.scrollTop;
    const scrolled = waitForEvent(scrollbar, 'scroll');
    $grid.igTreeGrid('virtualScrollTo', position);
    if (scrollbar.scrollTop !== before) {
        await scrolled;
        await nextFrame();
    }
}

/** Waits until the last of `count` rows is rendered at the bottom, with the scrollbar at its end (see expectLastRowAtBottom). */
function waitForLastRowAtBottom($grid, rows, count) {
    return vi.waitFor(() => expectLastRowAtBottom($grid, rows.check(), count), { timeout: 2000 });
}

describe('igTreeGrid continuous virtualization', () => {
    it('renders the rows in view and collapses a root row to one row, with the scrollbar as tall as that row', async () => {
        const $grid = await virtualGrid();
        const { rows } = watch($grid);
        const { rows: rendered } = rows.check();
        expect(rendered.length, 'rendered rows').toBeLessThan(ALL_IDS.length);
        const rowHeight = row($grid, 1).outerHeight();

        await callRowMethod($grid, 'toggleRow', 1);

        expect(renderedIds($grid)).toEqual([1]);
        expectCollapsed(row($grid, 1));
        expect(row($grid, 1).outerHeight(), 'row height').toBe(rowHeight);
        const content = verticalScrollbar($grid).firstElementChild.getBoundingClientRect();
        expect(Math.abs(content.height - rowHeight), 'height of the scrollbar content').toBeLessThanOrEqual(1);
    });

    it('scrolls to the row after a collapsed row with virtualScrollTo', async () => {
        const $grid = await virtualGrid();
        await callRowMethod($grid, 'toggleRow', 2);
        expectCollapsed(row($grid, 2));
        const { rows } = watch($grid, [2]);

        // The third row is the record 3: the reports of 2 are collapsed.
        await virtualScrollTo($grid, 3);

        const { rows: rendered, inView } = await vi.waitFor(() => rows.check());
        expect(inView[0], 'first row in view').toBe(2);
        expect(Math.abs(rendered.find(({ text }) => text === 'record 3').top), 'distance of record 3 from the top').toBeLessThanOrEqual(1);
        expectCollapsed(row($grid, 2));
    });

    it('renders the last records at the bottom when virtualScrollTo scrolls past the end', async () => {
        const $grid = await virtualGrid();
        const { rows, count } = watch($grid);

        await virtualScrollTo($grid, 10000);

        await waitForLastRowAtBottom($grid, rows, count);
        expect(renderedIds($grid).at(-1)).toBe(2499);
        expect(renderedIds($grid).length, 'rendered rows').toBeLessThan(count);
    });

    it('shows the selection of the last row when virtualScrollTo scrolls to it', async () => {
        const $grid = await virtualGrid({ features: [{ name: 'Selection' }] });
        const { rows, count } = watch($grid);

        $grid.igTreeGridSelection('selectRowById', 2499);
        await virtualScrollTo($grid, 10000);

        await waitForLastRowAtBottom($grid, rows, count);
        const $last = row($grid, 2499);
        expect($last.children('td').length).toBeGreaterThan(0);
        expect($last.children('td').get().every((td) => td.classList.contains('ui-iggrid-selectedcell')), 'cells of the last row selected').toBe(true);
        expect($grid.children('tbody').children('tr').not($last).find('td.ui-iggrid-selectedcell'), 'other selected cells').toHaveLength(0);
    });

    it.each(['toggleRow', 'collapseRow'])('shows the last parent row, collapsed with %s, at the bottom when scrolled to the end', async (method) => {
        const $grid = await virtualGrid();
        await callRowMethod($grid, method, 49);
        const { rows, count } = watch($grid, [49]);

        await virtualScrollTo($grid, 10000);

        await waitForLastRowAtBottom($grid, rows, count);
        expect(renderedIds($grid).at(-1)).toBe(49);
        expectCollapsed(row($grid, 49));
    });

    it('renders the rows under the last parent row, collapsed and expanded again, at the bottom when scrolled to the end', async () => {
        const $grid = await virtualGrid();
        await callRowMethod($grid, 'collapseRow', 49);
        await callRowMethod($grid, 'expandRow', 49);
        const { rows, count } = watch($grid);

        await virtualScrollTo($grid, 10000);

        await waitForLastRowAtBottom($grid, rows, count);
        expect(renderedIds($grid).at(-1)).toBe(2499);
    });

    // Bugs 189397 and 189598.
    it('renders the rows before the last parent row down to the bottom when it is collapsed while scrolled to the end', async () => {
        const $grid = await virtualGrid();
        await virtualScrollTo($grid, 10000);
        await waitForLastRowAtBottom($grid, watch($grid).rows, ALL_IDS.length);
        const { rows, count } = watch($grid, [49]);

        // The row of 49 is far above the rows in view.
        expect(row($grid, 49), 'row of 49 rendered').toHaveLength(0);
        await callRowMethod($grid, 'toggleRow', 49);

        await waitForLastRowAtBottom($grid, rows, count);
        expect(renderedIds($grid).at(-1)).toBe(49);
        expectCollapsed(row($grid, 49));
    });

    // Bug 248538: the mouse wheel moved a grid whose scrollbar was at its end. The fix is in the step
    // of the wheel handlers when avgRowHeight is null.
    it.each([
        ['the default avgRowHeight', {}],
        ['avgRowHeight null', { avgRowHeight: null }],
    ])('stays at the end when the mouse wheel scrolls down there, with %s', async (_, options) => {
        const $grid = await virtualGrid(options);
        const { rows, count } = watch($grid);
        await virtualScrollTo($grid, 10000);
        await waitForLastRowAtBottom($grid, rows, count);
        const scrollbar = verticalScrollbar($grid);
        const end = scrollbar.scrollTop;

        // The grid renders its rows again while it scrolls, so the wheel goes over their container.
        await userEvent.wheel(displayContainer($grid), { delta: { y: 100 } });
        await nextFrame();
        await nextFrame();

        expect(scrollbar.scrollTop, 'scrollbar').toBe(end);
        expectLastRowAtBottom($grid, rows.check(), count);

        // The wheel does reach the grid: up, it scrolls.
        await userEvent.wheel(displayContainer($grid), { delta: { y: -100 } });
        await expect.poll(() => scrollbar.scrollTop, { message: 'scrollbar after the wheel up', timeout: 2000 }).toBeLessThan(end);
        await vi.waitFor(() => rows.check());
    });
});

describe('igTreeGrid expander focus', () => {
    // Bug 220137: the expander lost the focus when it collapsed its row in a tree grid with
    // virtualization; the old test had none.
    it.each([
        ['without virtualization', {}],
        ['with continuous virtualization', { virtualization: true, virtualizationMode: 'continuous', height: 200 }],
    ])('keeps the focus on the expander of a row it collapses, %s', async (_, options) => {
        const $grid = await tasksTreeGrid(options);

        await clickExpander($grid, row($grid, 0));

        expectCollapsed(row($grid, 0));
        expect(document.activeElement).toBe(expander(row($grid, 0))[0]);
    });
});

describe('igTreeGrid destroy with virtualization', () => {
    const TYPES = ['DOMMouseScroll', 'mousewheel', 'wheel', 'keydown'];
    /** The number of jQuery handlers on the document for each event type a virtual grid listens to there. */
    const documentHandlers = () => {
        const events = $._data(document, 'events') || {};
        return Object.fromEntries(TYPES.map((type) => [type, (events[type] || []).length]));
    };

    // Bug 224621.
    it('removes the handlers it bound to the document', async () => {
        const before = documentHandlers();
        const $grid = await tasksTreeGrid({ virtualization: true, virtualizationMode: 'continuous', height: 200 });
        const created = documentHandlers();
        for (const type of TYPES) {
            expect(created[type], `${type} handlers after create`).toBeGreaterThan(before[type]);
        }

        $grid.igTreeGrid('destroy');

        expect(documentHandlers()).toEqual(before);
    });
});
