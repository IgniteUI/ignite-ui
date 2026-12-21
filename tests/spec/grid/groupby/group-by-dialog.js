// What the igGridGroupBy specs look at and act on in the grouping dialog (`<grid id>_groupby_modalDialog`):
// the lists of grouped and ungrouped columns, their buttons, the layouts drop-down of a hierarchical
// grid, and the Apply, Cancel and Clear All buttons.
import { expect } from 'vitest';
import { click, waitForEvent } from '#harness';
import { groupByArea } from './group-by-area.js';

/** The grouping dialog of `$grid`. Each accessor queries the DOM afresh. */
export function groupByDialog($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const root = () => $(`#${id}_groupby_modalDialog`);
    const groupedList = () => $(`#${id}_groupby_modalDialog_groupedcolumns`).children('ul');
    const ungroupedList = () => $(`#${id}_groupby_modalDialog_ungroupedcolumns`).children('ul');
    return {
        /** The dialog element. */
        root,
        /** The caption text. */
        title: () => root().find('span.ui-dialog-title').first().text(),
        /** The items of the grouped columns, in grouping order. */
        groupedItems: () => groupedList().children('li'),
        /** The items of the ungrouped columns, in column order. */
        ungroupedItems: () => ungroupedList().children('li'),
        /** The header texts of the grouped columns. */
        groupedTexts: () => groupedList().children('li').map((_, li) => $(li).children('.ui-iggrid-dialog-text').text()).get(),
        /** The header texts of the ungrouped columns. */
        ungroupedTexts: () => ungroupedList().children('li').map((_, li) => $(li).children('.ui-iggrid-dialog-text').text()).get(),
        /**
         * The item of a column, in either list. Clicking an ungrouped column's item groups it;
         * clicking a grouped column's item toggles its sort direction.
         */
        item: (key) => $(`#${id}_${key}_groupbydialog_grouped_li`),
        /** The sort direction button of a grouped column's item. */
        sortButton: (key) => $(`#${id}_${key}_groupbydialog_groupedcolumns_buttonascdesc`),
        /** The Ungroup button of a grouped column's item. */
        ungroupButton: (key) => $(`#${id}_${key}_groupbydialog_groupedcolumns_buttonungroup`),
        /** The "Clear all" button in the caption. */
        clearAllButton: () => $(`#${id}_groupbydialog_reset_button`),
        /** The Apply button (an igButton). */
        applyButton: () => $(`#${id}_groupby_modalDialog_footer_buttonok`),
        /** The Cancel button (an igButton). */
        cancelButton: () => $(`#${id}_groupby_modalDialog_footer_buttoncancel`),
        /** The close button in the caption, shown with `modalDialogGroupByOnClick`. */
        closeButton: () => root().find('a.ui-dialog-titlebar-close'),
        /** The field of the layouts drop-down of a hierarchical grid; shows the selected layout. */
        layoutsField: () => $(`#${id}_groupby_modalDialog_layoutsDDField`),
        /** The layouts drop-down, which slides open below its field and holds the layouts tree. */
        layoutsDropDown: () => $(`#${id}_groupby_modalDialog_layoutsDD`),
        /** A node of the layouts tree by its path: `0` is Root, `0/0` its first child layout. */
        layoutNode: (path) => $(`#${id}_groupby_modal_treeLayouts`).find(`li[data-path='${path}']`).children('a').first(),
        /** The texts of the nodes of the layouts tree, in tree order: `Root`, then the layout keys. */
        layoutNames: () => $(`#${id}_groupby_modal_treeLayouts`).find('li[data-path]').map((_, li) => $(li).children('a').first().text()).get(),
    };
}

/** Clicks the link in the group-by area that opens the grouping dialog and waits until it is open. */
export async function openGroupByDialog($grid) {
    const opened = waitForEvent($grid, 'iggridgroupbymodaldialogopened');
    await click(groupByArea($grid).dialogLink());
    await opened;
    return groupByDialog($grid);
}

/** Clicks Apply and waits until the dialog has closed. */
export async function applyGroupByDialog($grid) {
    const closed = waitForEvent($grid, 'iggridgroupbymodaldialogclosed');
    await click(groupByDialog($grid).applyButton());
    await closed;
}

/**
 * Selects a layout in the layouts drop-down of a hierarchical grid's dialog: opens the drop-down by
 * pressing the mouse on its field, clicks the layout's tree node, and waits until the drop-down has
 * closed again.
 */
export async function selectLayout($grid, path) {
    const dialog = groupByDialog($grid);
    // The drop-down slides open and closed in 400ms and ignores clicks while it slides (on purpose:
    // _toggleDropDown returns while it animates). A node clicked during the opening slide selects
    // the layout but leaves the drop-down open over the column lists, where it takes the next click
    // (IgniteUI/igniteui-jquery#139); a click on the field while it closes does not open it. So wait for each slide to end.
    const dropDown = dialog.layoutsDropDown;
    const settled = (shown) => () => dropDown().is(shown ? ':visible' : ':hidden') && !dropDown().is(':animated');
    await expect.poll(() => dropDown().is(':animated'), { timeout: 5000 }).toBe(false);
    await click(dialog.layoutsField());
    await expect.poll(settled(true), { timeout: 5000 }).toBe(true);
    await click(dialog.layoutNode(path));
    await expect.poll(settled(false), { timeout: 5000 }).toBe(true);
}
