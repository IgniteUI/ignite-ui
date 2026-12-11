// How igGridCellMerging has merged the cells of a grid, read from the markup it produces, and the
// actions the specs take on the grids around it. Keeping the class names and selectors here lets the
// specs read as behaviour.
//
// Visual merging (the default) keeps every cell and draws a group with classes: the first cell is
// the top, the cells after it are merged, and the last of them is also the bottom.
// Physical merging gives the first cell of a group a rowspan over the group and hides the others.
import { userEvent } from 'vitest/browser';
import { click, waitForEvent } from '#harness';

const TOP = 'ui-iggrid-mergedcellstop';
const MERGED = 'ui-iggrid-mergedcell';
const BOTTOM = 'ui-iggrid-mergedcellsbottom';
const SPANNED = 'ui-iggrid-physicalmergedcell';

/** The cells of column `key` in the grid's own rows (not a child grid's), without summary cells. */
export function columnCells($grid, key) {
    return $grid.children('tbody').children('tr')
        .children(`td[aria-describedby='${$grid.attr('id')}_${key}']`).not('[gbsummarycell]');
}

/** The cells of the grid's own rows that carry any merging class. */
export function mergedCells($grid) {
    return $grid.children('tbody').children('tr').children(`td.${TOP}, td.${MERGED}, td.${BOTTOM}, td.${SPANNED}`);
}

/** The cells of a row that span more than one row. */
export function spanningCells(row) {
    return window.jQuery(row).children('td[rowspan]');
}

/** How a cell is merged visually: `'top'`, `'merged'`, `'bottom'`, or `'-'` when it is not. */
export function visualState(cell) {
    const $cell = window.jQuery(cell);
    const classes = [TOP, MERGED, BOTTOM].filter((name) => $cell.hasClass(name)).join(' ');
    switch (classes) {
        case '': return '-';
        case TOP: return 'top';
        case MERGED: return 'merged';
        case `${MERGED} ${BOTTOM}`: return 'bottom';
        default: return classes; // A combination no group produces: show it as it is.
    }
}

/** `visualState` of every cell. */
export function visualMerging(cells) {
    return cells.map((_, cell) => visualState(cell)).get();
}

/** The visual states of a group of `size` cells. */
export function visualGroup(size) {
    return ['top', ...Array(size - 2).fill('merged'), 'bottom'];
}

/**
 * How a cell is merged physically: `'span N'` for the first cell of a group (rowspan N), `'hidden'`
 * for the other cells of a group, or `'-'` when it is not merged.
 */
export function physicalState(cell) {
    const rowspan = cell.getAttribute('rowspan');
    const hidden = window.getComputedStyle(cell).display === 'none';
    const spanned = cell.classList.contains(SPANNED);
    if (rowspan && spanned && !hidden) {
        return `span ${rowspan}`;
    }
    if (!rowspan && !spanned) {
        return hidden ? 'hidden' : '-';
    }
    // A combination no group produces: show it as it is.
    return `rowspan=${rowspan} ${spanned ? SPANNED : ''} ${hidden ? 'hidden' : 'shown'}`;
}

/** `physicalState` of every cell. */
export function physicalMerging(cells) {
    return cells.map((_, cell) => physicalState(cell)).get();
}

/**
 * The physical states of a group of `size` rendered cells. `rowspan` differs from `size` when the
 * group goes on past the rendered rows (see the virtualization specs).
 */
export function physicalGroup(size, { rowspan = size } = {}) {
    return [`span ${rowspan}`, ...Array(size - 1).fill('hidden')];
}

/** `count` cells that are not merged. */
export function unmerged(count) {
    return Array(count).fill('-');
}

/**
 * Each row of the grid body in order: `'group'` for a GroupBy group row, `'summary'` for a group
 * summary row, otherwise the `visualState` of its cell in column `key`.
 */
export function visualRows($grid, key) {
    const $ = window.jQuery;
    const describedBy = `${$grid.attr('id')}_${key}`;
    return $grid.children('tbody').children('tr').map((_, row) => {
        if (row.getAttribute('data-grouprow') === 'true') {
            return 'group';
        }
        if (row.getAttribute('data-summaryrow') === 'true') {
            return 'summary';
        }
        return visualState($(row).children(`td[aria-describedby='${describedBy}']`));
    }).get();
}

/** Sorts by column `key` the way a user does: by clicking its header. */
export function sortByHeader($grid, key) {
    return click(window.jQuery(`#${$grid.attr('id')}_${key}`));
}

/**
 * Clicks `element` with real input. Vitest finds the element again through a locator it builds from
 * the element's role and text; for an element without text, such as the expander of a hierarchical
 * grid row, that locator can match another element. A test id makes it unambiguous.
 */
async function clickExactly(element, testId) {
    const $element = window.jQuery(element);
    $element.attr('data-testid', testId);
    try {
        await userEvent.click($element[0]);
    } finally {
        $element.removeAttr('data-testid');
    }
}

/** Expands or collapses the row of record `id` of an igHierarchicalGrid with its expander. */
export async function toggleRow($hierarchicalGrid, id) {
    const $row = $hierarchicalGrid.children('tbody').children(`tr[data-id='${id}']`);
    const toggled = waitForEvent($hierarchicalGrid,
        $row.attr('aria-expanded') === 'true' ? 'ighierarchicalgridrowcollapsed' : 'ighierarchicalgridrowexpanded');
    await clickExactly($row.find('span.ui-iggrid-expandbutton'), 'expander');
    await toggled;
}

/** The child grid of layout `layout` under the row of record `id`. */
export function childGrid($hierarchicalGrid, id, layout) {
    return window.jQuery(`#${$hierarchicalGrid.attr('id')}_${id}_${layout}_child`);
}
