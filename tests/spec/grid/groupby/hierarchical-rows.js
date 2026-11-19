// The rows of an igHierarchicalGrid the igGridGroupBy specs act on: expanding a parent row with its
// expander, and the child grids it shows.
import { waitForEvent } from '#harness';
import { clickExactly } from './group-rows.js';

/** Expands or collapses the row of record `id` with its expander, and waits until it has. */
export async function toggleHierarchicalRow($hierarchicalGrid, id) {
    const $row = $hierarchicalGrid.children('tbody').children(`tr[data-id='${id}']`);
    const toggled = waitForEvent($hierarchicalGrid,
        $row.attr('aria-expanded') === 'true' ? 'ighierarchicalgridrowcollapsed' : 'ighierarchicalgridrowexpanded');
    await clickExactly($row.find('span.ui-iggrid-expandbutton'), 'row-expander');
    await toggled;
}

/** The child grid of layout `layout` under the row of record `id`. */
export function childGrid($hierarchicalGrid, id, layout) {
    return window.jQuery(`#${$hierarchicalGrid.attr('id')}_${id}_${layout}_child`);
}
