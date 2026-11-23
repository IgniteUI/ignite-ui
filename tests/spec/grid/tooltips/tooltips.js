// igGridTooltips as the specs see it: the elements it renders, hovering cells with real pointer
// moves, and where the tooltip shows. Used by the igGridTooltips specs and by the tooltip specs of
// other features (column fixing).
//
// igGridTooltips renders into the grid's container (`<grid id>_container`):
// - with the style "tooltip": `<grid id>_tooltips` (role tooltip), hidden until a cell is hovered,
//   holding `<grid id>_tooltips_content` with the text;
// - with the style "popover": `<grid id>_tooltips`, an igPopover, whose popover
//   (`<grid id>_tooltips_popover`, with `_popover_arrow`, `_popover_contentFrame` and
//   `_popover_contentInner`) is appended to <body>;
// - in both styles `<grid id>_tooltips_ruler`, a hidden element it measures cell texts with.
// The child grids of an igHierarchicalGrid use the elements of the root grid.
//
// `tooltipOf`, `hoverCell`, `hoverCellWithoutTooltip` and the checks of where the tooltip shows work
// for an igTreeGrid with igTreeGridTooltips as well (see `tooltipsWidget`).
import { expect } from 'vitest';
import { delay, fixture, hoverExactly, recordEvents } from '#harness';

const jq = () => window.jQuery;

/**
 * The tooltips widget of the grid: igTreeGridTooltips on an igTreeGrid, igGridTooltips otherwise.
 * The `$grid.igGridTooltips(...)` bridge does not find the widget of an igTreeGrid.
 */
function tooltipsWidget($grid) {
    return $grid.data('igTreeGridTooltips') ? 'igTreeGridTooltips' : 'igGridTooltips';
}

/** The options of the grid's tooltips widget. */
function tooltipOptions($grid) {
    return $grid[tooltipsWidget($grid)]('option');
}

/** The full name of a tooltips event (`tooltipShown`) as the grid's tooltips widget fires it. */
export function tooltipEvent($grid, name) {
    return `${tooltipsWidget($grid)}${name}`.toLowerCase();
}

/** How far (px) a tooltip may be from where it should be. */
export const TOLERANCE = 1;

// The pointer's position in the viewport, from the last mousemove event. Playwright aims at whole
// pixels and measures `position` from the element's padding box, so the pointer is not exactly at
// the centre of a cell, or at `position` from its border.
const pointer = { x: NaN, y: NaN };
document.addEventListener('mousemove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
}, true);

/**
 * The elements igGridTooltips renders for `$grid` (for a child grid of an igHierarchicalGrid, pass
 * the root grid). Each accessor queries the DOM afresh.
 */
export function tooltipOf($grid) {
    const id = `${$grid.attr('id')}_tooltips`;
    const byId = (suffix = '') => jq()(`#${id}${suffix}`);
    return {
        id,
        /** The tooltip ("tooltip" style), or the element the igPopover is created on ("popover" style). */
        tooltip: () => byId(),
        /** The element that holds the text of the "tooltip" style. */
        content: () => byId('_content'),
        /** The hidden element cell texts are measured with. */
        ruler: () => byId('_ruler'),
        /** The popover of the "popover" style, in <body>. */
        popover: () => byId('_popover'),
        /** The popover's arrow, which points at the cell. */
        arrow: () => byId('_popover_arrow'),
        /** The popover's frame. */
        frame: () => byId('_popover_contentFrame'),
        /** The element in the popover's frame that holds the text. */
        inner: () => byId('_popover_contentInner'),
        /** The popover's close button. */
        closeButton: () => byId('_popover_closeBtn'),
    };
}

/**
 * The cell of column `key` in the data row at `row` (0-based, among the rendered rows) of a grid
 * without fixed columns.
 */
export function cellOf($grid, row, key) {
    const index = $grid.igGrid('option', 'columns').findIndex((column) => column.key === key);
    return $grid.children('tbody').children('tr:not([data-container])').eq(row)
        .children('td:not([data-skip], .ui-iggrid-expandcolumn)').eq(index);
}

/** The events of igGridTooltips. */
export const TOOLTIP_EVENTS = [
    'iggridtooltipstooltipshowing',
    'iggridtooltipstooltipshown',
    'iggridtooltipstooltiphiding',
    'iggridtooltipstooltiphidden',
];

/**
 * The jQuery handlers bound on an element in igGridTooltips' event namespace ("tooltip"), as
 * `type.namespace`. igGridTooltips binds its mouse handlers on the `<tbody>` of the grid (and of its
 * fixed part).
 */
export function tooltipHandlers(element) {
    const events = jq()._data(element, 'events') || {};
    return Object.values(events).flat()
        .filter(({ namespace }) => namespace.split('.').includes('tooltip'))
        .map(({ type, namespace }) => `${type}.${namespace}`);
}

/** Whether the tooltip of `$grid` (the root grid of a hierarchical grid) shows, in either style. */
function tooltipVisible($grid) {
    const parts = tooltipOf($grid);
    const $shown = tooltipOptions($grid).style === 'popover' ? parts.popover() : parts.tooltip();
    return $shown.is(':visible');
}

/**
 * Moves the pointer over the middle of the cell (or over `options.position` in it) and resolves
 * once igGridTooltips has shown the tooltip for that cell, with the `ui` of its tooltipShown event.
 * `$grid` is the grid, or the root grid of a hierarchical grid (the events of child grids bubble up
 * to it).
 */
export async function hoverCell($grid, $cell, options) {
    const shown = recordEvents($grid, [tooltipEvent($grid, 'tooltipShown')]);
    const forCell = () => shown.find(({ ui }) => ui.element === $cell[0]);
    // Cell texts repeat ("2" in two columns), so only a test id finds the cell.
    await hoverExactly($cell, options);
    await expect.poll(() => !!forCell(), 'tooltip shown for the hovered cell').toBe(true);
    shown.stop();
    return forCell().ui;
}

/**
 * Moves the pointer over the cell (or over `options.position` in it) and checks that igGridTooltips
 * shows no tooltip for it: tooltipShowing does not fire for the cell, and no tooltip shows.
 */
export async function hoverCellWithoutTooltip($grid, $cell, options) {
    const showing = recordEvents($grid, [tooltipEvent($grid, 'tooltipShowing')]);
    await hoverExactly($cell, options);
    // igGridTooltips shows a tooltip showDelay ms after the pointer reaches a cell, and hides the
    // previous one hideDelay ms after it leaves it: wait past both timers.
    const { showDelay, hideDelay } = tooltipOptions($grid);
    await delay(Math.max(showDelay, hideDelay) + 100);
    showing.stop();
    expect(showing.filter(({ ui }) => ui.element === $cell[0]), 'tooltipShowing for the hovered cell').toHaveLength(0);
    await expect.poll(() => tooltipVisible($grid), 'tooltip visible').toBe(false);
}

/** Moves the pointer off the grid, onto an element below it. */
export async function movePointerOffGrid() {
    const $outside = jq()('<div></div>').css({ height: '40px' }).appendTo(fixture());
    await hoverExactly($outside);
}

/**
 * Checks the tooltip igGridTooltips shows with its default style, "tooltip": it shows `text`, and
 * its top left corner is at the pointer, which is on the cell, moved by the cursorLeftOffset and
 * cursorTopOffset options (by default 10px to the right and 15px down).
 */
export async function expectTooltipNextTo($grid, $cell, text) {
    const { tooltip, content } = tooltipOf($grid);
    expect(content().text(), 'tooltip text').toBe(text);
    await expect.poll(() => tooltip().is(':visible'), 'tooltip visible').toBe(true);
    const cell = $cell[0].getBoundingClientRect();
    expect(pointer.x, 'pointer within the cell').toBeGreaterThanOrEqual(cell.left);
    expect(pointer.x, 'pointer within the cell').toBeLessThanOrEqual(cell.right);
    expect(pointer.y, 'pointer within the cell').toBeGreaterThanOrEqual(cell.top);
    expect(pointer.y, 'pointer within the cell').toBeLessThanOrEqual(cell.bottom);
    const box = tooltip()[0].getBoundingClientRect();
    const { cursorLeftOffset, cursorTopOffset } = tooltipOptions($grid);
    expect(Math.abs(box.left - (pointer.x + cursorLeftOffset)), 'left of the tooltip from the pointer + cursorLeftOffset')
        .toBeLessThanOrEqual(TOLERANCE);
    expect(Math.abs(box.top - (pointer.y + cursorTopOffset)), 'top of the tooltip from the pointer + cursorTopOffset')
        .toBeLessThanOrEqual(TOLERANCE);
}

/**
 * Checks the tooltip igGridTooltips shows with the style "popover": it shows `text`, right below
 * the cell (its arrow pointing up at it), centred on the cell. For a cell that is only partly in
 * view, `inView` gives the left and right edge of the part in view, and the popover has to be within
 * them instead.
 */
export async function expectPopoverBelow($grid, $cell, text, inView) {
    const { arrow, inner, popover } = tooltipOf($grid);
    expect(inner().text(), 'popover text').toBe(text);
    await expect.poll(() => popover().is(':visible'), 'popover visible').toBe(true);
    expect(arrow().hasClass('ui-igpopover-arrow-top'), 'arrow at the top, pointing up').toBe(true);
    const cell = $cell[0].getBoundingClientRect();
    const box = popover()[0].getBoundingClientRect();
    expect(Math.abs(box.top - cell.bottom), 'top of the popover from the bottom of the cell').toBeLessThanOrEqual(TOLERANCE);
    if (inView) {
        expect(box.left, 'left of the popover').toBeGreaterThanOrEqual(inView.left - TOLERANCE);
        expect(box.right, 'right of the popover').toBeLessThanOrEqual(inView.right + TOLERANCE);
    } else {
        expect(Math.abs((box.left + box.right) / 2 - (cell.left + cell.right) / 2), 'middle of the popover from the middle of the cell')
            .toBeLessThanOrEqual(TOLERANCE);
    }
}

/**
 * The left and right edge of the part of a cell that is in view: the grid shows its rows in its
 * scroll container, without the room of its vertical scrollbar.
 */
export function partInView($grid, $cell) {
    const container = $grid.igGrid('scrollContainer')[0];
    const cell = $cell[0].getBoundingClientRect();
    const left = container.getBoundingClientRect().left + container.clientLeft;
    return { left: Math.max(cell.left, left), right: Math.min(cell.right, left + container.clientWidth) };
}
