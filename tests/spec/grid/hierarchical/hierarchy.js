// An igHierarchicalGrid as the specs see it: creating one, its parent rows with their expanders, and
// the child grids an expanded row shows. Written for the igHierarchicalGrid specs; the specs of
// other hierarchical pages can use it too.
//
// The root grid is an igGrid on the igHierarchicalGrid's own <table>. Expanding a parent row the
// first time inserts a row after it, `tr[data-container="true"]`, whose single cell
// (`td.ui-iggrid-childarea`) holds one child grid per layout, each an igGrid on
// `table[data-childgrid="true"]` with the id `<root id>_<parent record id>_<layout key>_child`.
// Every event of igHierarchicalGrid (rowExpanded, …) fires on the root <table>, whichever grid the
// row is in.
import { clickExactly, fixture, track, uniqueId, waitForEvent } from '#harness';

const jq = () => window.jQuery;
const RENDER_TIMEOUT = 5000;

/**
 * Creates an igHierarchicalGrid on a `<table>` in the fixture and resolves once its root grid has
 * rendered, which for remote data is after the response. Returns the `<table>`.
 *
 * `on` binds event handlers to the `<table>` before the widget is created, for events that fire
 * while it renders (`{ igchildgridcreating: handler }`). `tag: 'div'` creates the grid on a `<div>`
 * instead; the root grid's `<table>` is then `<id>_table` inside it.
 */
export async function createHierarchicalGrid(options, { id = uniqueId('hgrid'), parent = fixture(), on = {}, tag = 'table' } = {}) {
    const $grid = jq()(`<${tag}></${tag}>`).attr('id', id).appendTo(parent).on(on);
    track($grid, 'igHierarchicalGrid');
    let timer;
    const rendered = new Promise((resolve, reject) => {
        $grid.one('iggridrendered', () => resolve());
        timer = setTimeout(() => reject(new Error(`igHierarchicalGrid #${id} did not render within ${RENDER_TIMEOUT} ms.`)), RENDER_TIMEOUT);
    });
    try {
        $grid.igHierarchicalGrid(options);
        await rendered;
    } finally {
        clearTimeout(timer);
    }
    return $grid;
}

/** The data rows of a grid (the root or a child grid), without the rows that hold child grids. */
export function parentRows($grid) {
    return $grid.children('tbody').children('tr[data-id]');
}

/** The data row of record `id` in a grid (the root or a child grid). */
export function parentRow($grid, id) {
    return $grid.children('tbody').children(`tr[data-id='${id}']`);
}

/** The first cell of a row, which holds its expander when the record has child records. */
export function expanderCell($row) {
    return $row.children('td.ui-iggrid-expandcolumn');
}

/** The expander button of a row (`span.ui-iggrid-expandbutton`). */
export function expandButton($row) {
    return expanderCell($row).find('span.ui-iggrid-expandbutton');
}

/** The row after a parent row that holds its child grids, once the row has been expanded. */
export function childGridsRow($row) {
    return $row.next('tr[data-container="true"]');
}

/** The child grids (`<table>` elements) of an expanded parent row, in layout order. */
export function childGridsOf($row) {
    const container = childGridsRow($row)[0];
    return childGridsRow($row).find('table[data-childgrid="true"]')
        .filter((_, table) => jq()(table).closest('tr[data-container="true"]')[0] === container);
}

/** The child grid of layout `layout` under the row of record `id`, by the id the widget gives it. */
export function childGrid($hierarchicalGrid, id, layout) {
    return jq()(`#${$hierarchicalGrid.attr('id')}_${id}_${layout}_child`);
}

/**
 * Clicks a parent row's expander and waits until the row has expanded or collapsed: until
 * rowExpanded or rowCollapsed fires on the hierarchical grid, which is after the animation.
 */
export async function clickExpander($hierarchicalGrid, $row) {
    const done = waitForEvent($hierarchicalGrid,
        $row.attr('aria-expanded') === 'true' ? 'ighierarchicalgridrowcollapsed' : 'ighierarchicalgridrowexpanded');
    // Expanders have no text of their own: a locator built from their role and text would match
    // every expander of the grid.
    await clickExactly(expandButton($row));
    await done;
}

/**
 * Calls `expand`, `collapse` or `toggle` of igHierarchicalGrid on a row and resolves with the
 * arguments of the method's callback (`{ grid, row }`), which it calls when it is done.
 * The methods do not call it for a row that is already in the state asked for.
 */
export function callRowMethod($hierarchicalGrid, method, row) {
    return new Promise((resolve) => {
        $hierarchicalGrid.igHierarchicalGrid(method, row, (grid, $row) => resolve({ grid, row: $row }));
    });
}

/** Expands a parent row with the `expand` method and waits for its callback. */
export function expandRow($hierarchicalGrid, row) {
    return callRowMethod($hierarchicalGrid, 'expand', row);
}

/**
 * Expands a parent row with the `expand` method and waits until its (single) child grid has
 * rendered, for child grids that load their data when the row expands. Returns the child grid.
 */
export async function expandRowAndLoad($hierarchicalGrid, row) {
    const rendered = waitForEvent($hierarchicalGrid, 'ighierarchicalgridchildgridrendered');
    await expandRow($hierarchicalGrid, row);
    const { ui } = await rendered;
    return ui.childgrid.element;
}

/** Collapses a parent row with the `collapse` method and waits for its callback. */
export function collapseRow($hierarchicalGrid, row) {
    return callRowMethod($hierarchicalGrid, 'collapse', row);
}
