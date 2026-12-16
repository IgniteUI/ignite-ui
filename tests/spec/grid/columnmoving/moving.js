// What the igGridColumnMoving specs look at and act on: the order of the header and data cells, the
// moveColumn API, the "Move To" submenu igGridColumnMoving adds to the feature chooser, and the
// drop-down of the moving indicator it renders instead when it would be the only item there.
// Keeping the markup knowledge here lets the specs read as behaviour. The order of the cells, the
// columns and moveColumn work for an igTreeGrid with igTreeGridColumnMoving as well (see `gridOf`).
import { expect, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, createGrid, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';

/**
 * The grid most tests of the old page used: ten products in the six `productColumns()`, 100px each,
 * with igGridColumnMoving (`moving` are its options) and the other `features`.
 */
export function productsGrid({ moving = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '200px',
        defaultColumnWidth: '100px',
        columns: productColumns(),
        dataSource: products(),
        features: [{ name: 'ColumnMoving', ...moving }, ...features],
        ...options,
    });
}

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/** The key of a column header cell, or the id of a multi-column header; '' for other header cells. */
function headerKey(th, $grid) {
    const mchId = th.getAttribute('data-mch-id');
    if (mchId) {
        return mchId;
    }
    return th.id ? th.id.replace(`${$grid.attr('id')}_`, '') : '';
}

function headersTable($grid, fixed) {
    return fixed ? gridOf($grid).fixedHeadersTable() : gridOf($grid).headersTable();
}

/**
 * The keys of the header cells, one array per header row (several with multi-column headers).
 * Header cells that are not columns (the expander of a hierarchical grid, the row selectors) and
 * rows without header cells (the filter row) are left out. `fixed` reads the header of the fixed
 * columns.
 */
export function headerRows($grid, { fixed = false } = {}) {
    const $ = window.jQuery;
    return headersTable($grid, fixed).children('thead').children('tr').map((_, row) => [
        $(row).children('th').map((__, th) => headerKey(th, $grid)).get().filter(Boolean),
    ]).get().filter((keys) => keys.length > 0);
}

/** The keys of the header cells of the first header row. */
export function headerKeys($grid, options) {
    return headerRows($grid, options)[0];
}

/** The keys of the columns the given cells belong to (their `aria-describedby`), in order. */
export function keysOf($cells, $grid) {
    const prefix = `${$grid.attr('id')}_`;
    return $cells.filter('[aria-describedby]').map((_, td) => td.getAttribute('aria-describedby').replace(prefix, '')).get();
}

/** The keys of the columns the cells of the first data row belong to, in order. */
export function cellKeys($grid, { fixed = false } = {}) {
    const $table = fixed ? gridOf($grid).fixedTable() : $grid;
    return keysOf($table.children('tbody').children('tr').first().children('td'), $grid);
}

/**
 * The hidden-column indicators igGridHiding put in a column's header cell: `'left'` or `'right'` for
 * each, in order.
 */
export function hiddenColumnIndicators($grid, key) {
    return headerCell($grid, key).children('div[data-hiddencolindicator]')
        .map((_, div) => div.getAttribute('data-hiddencolindicator')).get();
}

/**
 * Waits until the header cells (first header row) are in `keys` order, then checks that the cells of
 * the first data row are in the same order.
 */
export async function expectOrder($grid, keys) {
    await expect.poll(() => headerKeys($grid)).toEqual(keys);
    expect(cellKeys($grid)).toEqual(keys);
}

/** The keys of the grid's `columns` option, in order. */
export function columnKeys($grid) {
    return gridOf($grid).options.columns.map(({ key }) => key);
}

/** The header cell of a column (or multi-column header). */
export function headerCell($grid, key) {
    return gridOf($grid).container().find(`th[id='${$grid.attr('id')}_${key}'], th[data-mch-id='${key}']`);
}

/**
 * Calls igGridColumnMoving's (or igTreeGridColumnMoving's) `moveColumn` and resolves with the columns
 * its callback receives, once the move is done (with `inDom`, the grid moves the cells after a timeout).
 */
export function moveColumn($grid, column, target, after, inDom) {
    const widget = $grid.data('igTreeGridColumnMoving') ? 'igTreeGridColumnMoving' : 'igGridColumnMoving';
    return new Promise((resolve) => {
        $grid[widget]('moveColumn', column, target, after, inDom, resolve);
    });
}

// The feature chooser.

/** The feature chooser's drop-down (a popover) of a column. */
export function featureChooser($grid, key) {
    return window.jQuery(`#${$grid.attr('id')}_featureChooser_dd_${key}_popover`);
}

/** Opens a column's feature chooser with its gear button; resolves once it is shown. */
export async function openFeatureChooser($grid, key) {
    const shown = waitForEvent($grid.igGrid('container'), 'iggridfeaturechooserpopovershown');
    await click(window.jQuery(`#${$grid.attr('id')}_featureChooser_headerButton_${key}`));
    await shown;
}

/** An item of a column's feature chooser, by feature (`'ColumnMovingDropDown'`, `'Summaries'`, …). */
export function featureChooserItem($grid, key, feature) {
    return window.jQuery(`#${$grid.attr('id')}_featurechooser_dd_li_${key}_${feature}`);
}

/** The "Move To" submenu of a column's feature chooser. */
export function moveSubmenu($grid, key) {
    return window.jQuery(`#${$grid.attr('id')}_featurechooser_submenu_${key}_ColumnMovingDropDown`);
}

/** Clicks "Move To" in an open feature chooser; resolves once the submenu has slid open. */
export async function openMoveSubmenu($grid, key) {
    await click(featureChooserItem($grid, key, 'ColumnMovingDropDown'));
    await vi.waitFor(() => {
        // It is visible as soon as the slide starts. A click that closes it during the slide does not last: the
        // end of the slide shows it again.
        const $submenu = moveSubmenu($grid, key);
        if (!$submenu.is(':visible') || $submenu.is(':animated')) {
            throw new Error(`The "Move To" submenu of ${key} did not open.`);
        }
    });
}

// The moving drop-down.

/** The drop-down the moving indicator of a header opens (one per grid). */
function movingDropDown($grid) {
    return window.jQuery(`div[data-moving-inddropdown='${$grid.attr('id')}']`);
}

/** The moving indicator (an `<a>` with an empty icon `<span>`) in a column's header. */
function movingIndicator($grid, key) {
    return window.jQuery(`#${$grid.attr('id')}_moving_headerButton_${key}`);
}

/**
 * Clicks `element` with real input. Vitest finds the element again through a locator it builds from
 * the element's role and text. Every moving indicator has the same title ("Move") and no text, and
 * the expander of a hierarchical grid row has neither, so that locator can match another element.
 * A test id makes it unambiguous.
 */
export async function clickExactly(element, testId) {
    const $element = window.jQuery(element);
    $element.attr('data-testid', testId);
    try {
        await userEvent.click($element[0]);
    } finally {
        $element.removeAttr('data-testid');
    }
}

/** Opens the moving drop-down of a column with its indicator; resolves once it has slid open. */
export async function openMovingDropDown($grid, key) {
    await clickExactly(movingIndicator($grid, key), 'moving-indicator');
    const $dropDown = movingDropDown($grid);
    await vi.waitFor(() => {
        if (!$dropDown.is(':visible') || $dropDown.data('isAnimating')) {
            throw new Error(`The moving drop-down of ${key} did not open.`);
        }
    });
}

/**
 * Moves a column with the moving drop-down: opens it, then clicks `button` (`'first'`, `'left'`,
 * `'right'` or `'last'`). Resolves once the column has moved (`columnMoved`) and the drop-down has
 * slid closed; until then it ignores clicks on the indicators.
 */
export async function moveWithDropDown($grid, key, button) {
    await openMovingDropDown($grid, key);
    const moved = waitForEvent($grid, 'iggridcolumnmovingcolumnmoved');
    await click(movingDropDown($grid).find(`li[data-key='${button}']`));
    await moved;
    const $dropDown = movingDropDown($grid);
    await vi.waitFor(() => {
        if ($dropDown.is(':visible') || $dropDown.data('isAnimating')) {
            throw new Error(`The moving drop-down of ${key} did not close.`);
        }
    });
}
