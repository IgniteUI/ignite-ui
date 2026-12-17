// An igPivotGrid next to an igPivotDataSelector that shares its data source, as most pages use them and
// as the page of the old browser tests had them, and the parts of both the specs look at.
//
// The two widgets know of each other only through the data source: what is removed from or dropped on one
// shows in the other. The pivot grid draws its cells with an igGrid, which it creates again after every
// update, so the helpers look the elements up afresh.
import { expect } from 'vitest';
import { clickExactly, dragAndDrop, fixture, mount, waitForEvent } from '#harness';
import { sales, salesMetadata } from './data.js';

const jq = () => window.jQuery;

/**
 * A data source of the sales, with Date on the rows, Seller on the columns and the measure Units Sold.
 * `options` are added to its options.
 */
export function salesDataSource(options = {}) {
    return new (jq().ig.OlapFlatDataSource)({
        dataSource: sales(), metadata: salesMetadata(),
        rows: '[Date].[Dates]', columns: '[Seller].[Seller]', measures: '[Measures].[UnitsSold]',
        ...options,
    });
}

/** Creates both widgets with `options` on one `salesDataSource()` and resolves once the grid shows its result. */
export async function pivotPage(options = {}) {
    const $ = jq();
    const dataSource = salesDataSource();
    const $left = $('<div>').css({ float: 'left', width: 250 }).appendTo(fixture());
    const $right = $('<div>').css({ float: 'left', width: 680 }).appendTo(fixture());
    const $selector = mount('igPivotDataSelector', { dataSource, ...options }, { parent: $left });
    const $grid = mount('igPivotGrid', { dataSource, ...options }, { tag: 'table', parent: $right });
    await expect.poll(() => pivotTable($grid)).toEqual(COLLAPSED);
    return { $grid, $selector, dataSource };
}

/** What the grid of `pivotPage` shows at first (see `pivotTable`). */
export const COLLAPSED = { columns: ['All Sellers'], rows: [['All Periods', '2127']] };

/** Runs `action` and resolves once the pivot grid has rendered after it. */
export async function rendered($grid, action) {
    const done = waitForEvent($grid, 'igpivotgridpivotgridrendered');
    await action();
    await done;
}

/** The container of the igGrid the pivot grid draws with: the headers, the drop areas and the cells. */
function container($grid) {
    return $grid.igPivotGrid('grid').container();
}

/**
 * The captions over the columns of cells, left to right: those of the header cells that reach the bottom of
 * the header. With Seller expanded they are the sellers, then All Sellers, whose cell is two rows high.
 */
function columnCaptions($grid) {
    const $ = jq();
    const $rows = container($grid).find('thead tr').has('th.ui-igpivotgrid-header');
    const places = $rows.get().map(() => []);
    $rows.each((row, tr) => {
        $(tr).children('th.ui-igpivotgrid-header').each((_, th) => {
            let column = 0;
            while (places[row][column] !== undefined) {
                column += 1;
            }
            for (let down = 0; down < th.rowSpan; down += 1) {
                for (let right = 0; right < th.colSpan; right += 1) {
                    places[row + down][column + right] = th.textContent.trim();
                }
            }
        });
    });
    return places.at(-1);
}

/**
 * What the pivot grid shows: `columns`, the captions over the columns of cells, and `rows`, each as the
 * captions of its header cells and the texts of its cells. A header or cell without text is ''.
 */
export function pivotTable($grid) {
    const $ = jq();
    return {
        columns: columnCaptions($grid),
        rows: $grid.children('tbody').children('tr').get().map((tr) => $(tr).children('th, td').get().map((cell) => cell.textContent.trim())),
    };
}

/**
 * How wide what the grid shows is, in whole pixels: the tables of the `headers` and the `rows`, the cell in the
 * `lastColumn`, and whether the user can scroll to what does not fit (`scrolls`). For a grid with a height: it has
 * a table and a horizontal scrollbar of its own then.
 */
export function gridWidths($grid) {
    const $ = jq();
    const grid = $grid.igPivotGrid('grid');
    const width = (element) => Math.round(element.getBoundingClientRect().width);
    const $scroller = $(`#${$grid.attr('id')}_hscroller`);
    return {
        headers: width(grid.headersTable()[0]),
        rows: width($grid[0]),
        lastColumn: width($grid.find('tbody tr').first().children().last()[0]),
        scrolls: $scroller.is(':visible') && $scroller[0].scrollWidth > $scroller[0].clientWidth,
    };
}

/** The header cells of a member, in the rows and the columns: more than one when headers are not compact. */
export function memberHeaders($grid, caption) {
    return container($grid).find('th.ui-igpivotgrid-header').filter((_, th) => th.title === caption);
}

/** The button that expands (`plus`) or collapses (`minus`) a member. */
function toggleButton($grid, caption, icon) {
    return memberHeaders($grid, caption).children(`.ui-icon-${icon}`);
}

/** Expands a member with its button and resolves once the grid shows the result. */
export function expand($grid, caption) {
    return rendered($grid, () => clickExpand($grid, caption));
}

/** Clicks the expand button of a member. */
export function clickExpand($grid, caption) {
    return clickExactly(toggleButton($grid, caption, 'plus'));
}

/** Collapses a member with its button and resolves once the grid shows the result. */
export function collapse($grid, caption) {
    return rendered($grid, () => clickExactly(toggleButton($grid, caption, 'minus')));
}

/** A drop area in the header of the pivot grid: `rows`, `columns`, `measures` or `filters`. */
export function gridArea($grid, role) {
    return jq()(`#${$grid.attr('id')}_${role} ul`);
}

/** A drop area of the data selector: `rows`, `columns`, `measures` or `filters`. */
export function selectorArea($selector, role) {
    return $selector.find(`.ui-igpivotdataselector-dropareas ul[data-role="${role}"]`);
}

/** The captions of the items in a drop area, in order. */
export function captions($area) {
    return $area.children('.ui-igpivot-metadataitem').get().map((item) => item.title);
}

/** An item in a drop area. */
export function item($area, caption) {
    return $area.children('.ui-igpivot-metadataitem').filter((_, element) => element.title === caption);
}

/** Clicks the remove button (the cross) of an item in a drop area. */
export function clickRemove($area, caption) {
    return clickExactly(item($area, caption).children('.ui-icon-close'));
}

/** An item in the metadata tree of the data selector, by its unique name: `[Seller]`. */
export function treeItem($selector, uniqueName) {
    return $selector.find('.ui-igpivotdataselector-metadata .ui-igpivot-metadataitem').filter((_, element) => element.dataset.name === uniqueName);
}

/** Opens a node of the metadata tree and resolves once its children are in place: a node slides open. */
export async function openTreeNode($selector, uniqueName) {
    const $node = treeItem($selector, uniqueName).closest('li');
    await clickExactly($node.children('[data-role="expander"]'));
    const $children = $node.children('ul');
    await expect.poll(() => $children.is(':visible') && !$children.is(':animated')).toBe(true);
}

/** Drags an item onto a drop area with the mouse. */
export function dragTo($item, $area) {
    return dragAndDrop($item, $area, { steps: 5 });
}
