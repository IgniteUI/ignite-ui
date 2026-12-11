// What the virtualization specs share: the parts of a grid with continuous row virtualization,
// moving its scrollbar the way dragging the thumb does, and checks of the rows it renders against
// the rows in view.
//
// With continuous row virtualization the grid renders the rows around those in view into its
// `<table>`, inside `#<id>_displayContainer`, which shows part of them. The vertical scrollbar is a
// separate element, `#<id>_scrollContainer`, whose content is as tall as the grid estimates all rows
// to be (the grid's scrollContainer method returns nothing in this mode). Each rendered `<tr>`
// carries the index of its row among all rows in `data-row-idx`: a record of a multi-row layout
// renders several `<tr>` with the same index, group rows count as rows, and the rows that hold the
// child grids of an igHierarchicalGrid carry none.
import { expect, it } from 'vitest';
import { nextFrame, waitForEvent } from '#harness';
import { groupRowText } from '../groupby/group-rows.js';

/** The vertical scrollbar of a grid with continuous virtualization. */
export function verticalScrollbar($grid) {
    return document.getElementById(`${$grid.attr('id')}_scrollContainer`);
}

/** The element that shows part of the rendered rows. */
export function displayContainer($grid) {
    return document.getElementById(`${$grid.attr('id')}_displayContainer`);
}

/** Whether the scrollbar is at the end of its range, give or take a pixel. */
export function atEnd(scrollbar) {
    return scrollbar.scrollTop >= scrollbar.scrollHeight - scrollbar.clientHeight - 1;
}

/**
 * Moves the vertical scrollbar to `top` (px), as dragging its thumb there does, and lets the grid
 * handle the scroll. The browser fires scroll on the next frame; the grid's handler runs before
 * the one this adds.
 */
export async function moveScrollbar($grid, top) {
    const scrollbar = verticalScrollbar($grid);
    const before = scrollbar.scrollTop;
    scrollbar.scrollTop = top;
    if (scrollbar.scrollTop !== before) {
        await waitForEvent(scrollbar, 'scroll');
        await nextFrame();
    }
}

/** Moves the vertical scrollbar to `fraction` of its range: 0 is the top, 1 the end. */
export function moveScrollbarTo($grid, fraction) {
    const scrollbar = verticalScrollbar($grid);
    return moveScrollbar($grid, Math.round(fraction * (scrollbar.scrollHeight - scrollbar.clientHeight)));
}

/**
 * Moves the vertical scrollbar `step` px at a time (up when `step` is less than 0) until it stops
 * moving, as dragging the thumb slowly does, letting the grid handle each move. Calls `afterEach`
 * after each move.
 */
export async function scrollSlowly($grid, step, afterEach = () => {}) {
    const scrollbar = verticalScrollbar($grid);
    for (let moves = 0; moves < 1000; moves++) {
        const before = scrollbar.scrollTop;
        await moveScrollbar($grid, before + step);
        if (scrollbar.scrollTop === before) {
            return;
        }
        afterEach();
    }
    throw new Error('The scrollbar did not stop moving.');
}

/**
 * What a row shows, to compare with the rows a test expects: the text of a group row, or `record
 * <text of the cell in column keyColumn>` for a data row.
 */
function rowText($grid, $rows, keyColumn) {
    if ($rows.first().attr('data-grouprow') === 'true') {
        return groupRowText($rows.first());
    }
    const $cell = $rows.children(`td[aria-describedby='${$grid.attr('id')}_${keyColumn}']`);
    return `record ${$cell.first().text()}`;
}

/** The visible area of the rows: the top and bottom of the display container's content box. */
function visibleArea($grid) {
    const container = displayContainer($grid);
    const top = container.getBoundingClientRect().top + container.clientTop;
    return { top, bottom: top + container.clientHeight };
}

/**
 * The rows the grid has rendered, one entry per row index in the order rendered: its index, what it
 * shows (see rowText), and its top and bottom relative to the top of the visible area (px).
 */
export function renderedRows($grid, keyColumn = 'ID') {
    const $ = window.jQuery;
    const { top: areaTop } = visibleArea($grid);
    const rows = [];
    $grid.children('tbody').children('tr[data-row-idx]').each((_, tr) => {
        const index = Number(tr.getAttribute('data-row-idx'));
        const { top, bottom } = tr.getBoundingClientRect();
        const last = rows.at(-1);
        if (last && last.index === index) {
            last.trs.push(tr);
            last.bottom = bottom - areaTop;
        } else {
            rows.push({ index, trs: [tr], top: top - areaTop, bottom: bottom - areaTop });
        }
    });
    return rows.map(({ index, trs, top, bottom }) => ({ index, text: rowText($grid, $(trs), keyColumn), top, bottom }));
}

/**
 * Watches what a grid with continuous virtualization renders while a test scrolls it. `expected`
 * lists what each row shows, by row index (see rowText), and `keyColumn` is the column whose text a
 * data row shows there.
 *
 * `check()` checks the rows rendered at the moment:
 * - each rendered row shows the row its index stands for, and the indexes are consecutive: no row
 *   is left out or rendered twice;
 * - the rendered rows cover the visible area from its top to its bottom, without a gap;
 * - each `<tr>` is as tall as the `<tr>` that showed the same text (digits aside) the first time
 *   one did in this test, so no row is stretched or squeezed.
 * It returns the rendered rows (see renderedRows) and the indexes of those at least partly in view.
 */
export function watchRows($grid, { expected, keyColumn = 'ID' }) {
    const heights = new Map();
    return {
        check() {
            const rows = renderedRows($grid, keyColumn);
            expect(rows.length, 'rendered rows').toBeGreaterThan(0);
            const first = rows[0].index;
            expect(rows.map(({ index, text }) => [index, text]), 'rendered rows (index, text)')
                .toEqual(rows.map((_, i) => [first + i, expected[first + i]]));

            // Every <tr> counts here, also those that hold child grids.
            const area = visibleArea($grid);
            const trs = $grid.children('tbody').children('tr').get();
            const span = { top: trs[0].getBoundingClientRect().top - area.top, bottom: trs.at(-1).getBoundingClientRect().bottom - area.top };
            const height = area.bottom - area.top;
            expect(span.top, 'top of the rendered rows').toBeLessThanOrEqual(1);
            expect(span.bottom, 'bottom of the rendered rows').toBeGreaterThanOrEqual(height - 1);

            for (const tr of trs.filter((row) => row.hasAttribute('data-row-idx'))) {
                const kind = tr.innerText.replace(/\d+/g, '#');
                const trHeight = tr.getBoundingClientRect().height;
                if (!heights.has(kind)) {
                    heights.set(kind, trHeight);
                }
                expect(Math.abs(trHeight - heights.get(kind)), `height of the row of ${tr.innerText.replace(/\s+/g, ' ')}`).toBeLessThanOrEqual(1);
            }

            const inView = rows.filter(({ top, bottom }) => bottom > 0.5 && top < height - 0.5).map(({ index }) => index);
            return { rows, inView, height };
        },
    };
}

/**
 * Checks, from what `watchRows(…).check()` returned, that the first row is the first in view, at the
 * top of the visible area, with the scrollbar at its start.
 */
export function expectFirstRowAtTop($grid, { rows, inView }) {
    expect(inView[0], 'first row in view').toBe(0);
    expect(Math.abs(rows[0].top), 'distance of the first row from the top').toBeLessThanOrEqual(1);
    expect(verticalScrollbar($grid).scrollTop, 'scrollbar').toBe(0);
}

/**
 * Checks, from what `watchRows(…).check()` returned, that the last of `count` rows is the last
 * rendered and the last in view, at the bottom of the visible area, with the scrollbar at its end.
 */
export function expectLastRowAtBottom($grid, { rows, inView, height }, count) {
    expect(inView.at(-1), 'last row in view').toBe(count - 1);
    expect(rows.at(-1).index, 'last rendered row').toBe(count - 1);
    expect(Math.abs(rows.at(-1).bottom - height), 'distance of the last row from the bottom').toBeLessThanOrEqual(1);
    expect(atEnd(verticalScrollbar($grid)), 'scrollbar at its end').toBe(true);
}

/**
 * The scrolling tests of the old page, run for every grid it scrolled: the scrollbar moved straight
 * to the top, a quarter, the middle, three quarters and the end of its range, and moved slowly down
 * to the end and up to the top. `setup()` creates the grid and returns `{ $grid, expected, keyColumn,
 * step }`: the grid that virtualizes its rows, what each of its rows shows (see watchRows), and how
 * far the scrollbar moves at a time when it moves slowly (px).
 */
export function describeScrolling(setup) {
    it('renders the first row at the top when the scrollbar is moved back to the top', async () => {
        const { $grid, ...options } = await setup();
        const rows = watchRows($grid, options);
        rows.check();
        await moveScrollbarTo($grid, 1);
        rows.check();

        await moveScrollbar($grid, 0);

        expectFirstRowAtTop($grid, rows.check());
    });

    // The rows in view start at that part of the rows that do not fit in view, give or take three
    // rows: the grid places the rows it has not rendered by the average row height.
    it.each([
        { part: 'a quarter', fraction: 1 / 4 },
        { part: 'half', fraction: 1 / 2 },
        { part: 'three quarters', fraction: 3 / 4 },
    ])('renders the rows $part of the way down when the scrollbar is moved $part of its range', async ({ fraction }) => {
        const { $grid, ...options } = await setup();
        const rows = watchRows($grid, options);
        rows.check();

        await moveScrollbarTo($grid, fraction);

        const { inView } = rows.check();
        const total = options.expected.length;
        const expectedFirst = fraction * (total - inView.length);
        expect(Math.abs(inView[0] - expectedFirst), `first row in view (${inView[0]}) against ${expectedFirst}`).toBeLessThanOrEqual(3);
    });

    it('renders the last row at the bottom when the scrollbar is moved to the end', async () => {
        const { $grid, expected, ...options } = await setup();
        const rows = watchRows($grid, { expected, ...options });
        rows.check();

        await moveScrollbarTo($grid, 1);

        expectLastRowAtBottom($grid, rows.check(), expected.length);
    });

    it('renders the last row at the bottom when the scrollbar is moved slowly to the end', async () => {
        const { $grid, expected, step, ...options } = await setup();
        const rows = watchRows($grid, { expected, ...options });
        rows.check();

        await scrollSlowly($grid, step, () => rows.check());

        expectLastRowAtBottom($grid, rows.check(), expected.length);
    });

    it('renders the first row at the top when the scrollbar is moved slowly back to the top', async () => {
        const { $grid, step, ...options } = await setup();
        const rows = watchRows($grid, options);
        await moveScrollbarTo($grid, 1);
        rows.check();

        await scrollSlowly($grid, -step, () => rows.check());

        expectFirstRowAtTop($grid, rows.check());
    });
}
