// What the igGridGroupBy specs look at and act on in the group-by area (`<grid id>_groupbyarea`): the
// text shown while nothing is grouped with its link to the grouping dialog, the labels of the grouped
// columns, and dragging column headers and labels with the mouse.
import { userEvent } from 'vitest/browser';
import { clickExactly, hover } from '#harness';

/** The group-by area of `$grid`. Each accessor queries the DOM afresh. */
export function groupByArea($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const root = () => $(`#${id}_groupbyarea`);
    const labels = () => root().find('ul.ui-iggrid-grouparealist').children('li');
    const label = (key, layout) => labels().filter((_, li) => li.getAttribute('data-key') === key &&
        (layout === undefined || li.getAttribute('data-layout') === layout));
    return {
        /** The area (`div.ui-iggrid-groupbyarea`); empty when `groupByAreaVisibility` is hidden. */
        root,
        /** The text shown while no column is grouped. */
        emptyText: () => root().children('span.ui-iggrid-groupbyareatext'),
        /** The link in that text that opens the grouping dialog. */
        dialogLink: () => $(`#${id}_link_selectcolumns`),
        /** The labels of the grouped columns (`<li data-key data-layout>`), in grouping order. */
        labels,
        /**
         * The label of a grouped column. In an igHierarchicalGrid, columns of several layouts can share
         * a key: `layout` then picks one, `''` for the root layout or the key of a child layout.
         */
        label,
        /** The column keys of the labels, in order. */
        keys: () => labels().map((_, li) => li.getAttribute('data-key')).get(),
        /** The layouts of the labels, in order: `''` for the root layout, else the child layout's key. */
        layouts: () => labels().map((_, li) => li.getAttribute('data-layout')).get(),
        /** The header texts the labels show, in order. */
        texts: () => labels().map((_, li) => labelText(li)).get(),
        /** The sort direction icon of a label (`span.ui-iggrid-asc` or `span.ui-iggrid-desc`). */
        sortIcon: (key, layout) => label(key, layout).children('.ui-iggrid-asc, .ui-iggrid-desc'),
        /** The remove button of a label; it shows its icon while the label is hovered. */
        removeButton: (key, layout) => label(key, layout).children('.ui-iggrid-groupbyremovebutton'),
    };
}

/**
 * The header text a group-by area label shows: the span after the rounded edge. The label of a child
 * layout's column starts with the layout's key, before the edge.
 */
export function labelText(li) {
    return labelTextOf(window.jQuery(li)).text();
}

/** The header cell of a column. */
export function header($grid, key) {
    return window.jQuery(`#${$grid.attr('id')}_${key}`);
}

/**
 * Drags a column header onto the group-by area with the mouse, the way a user groups by a column.
 * jQuery UI draggable starts a drag after the pointer has moved 5px with the button down, so the
 * pointer moves in a few steps.
 */
export function dragHeaderToGroupByArea($grid, key) {
    return userEvent.dragAndDrop(header($grid, key)[0], groupByArea($grid).root()[0], { steps: 5 });
}

/**
 * Drags the label of one grouped column onto the label of another, which moves it before or after
 * that label: the way a user changes the grouping order. The pointer grabs and drops on the header
 * texts: a hovered label shows its remove button, which can lie under the middle of a short label and
 * does not start a drag.
 */
export function dragLabelOnto($grid, key, targetKey) {
    const area = groupByArea($grid);
    return userEvent.dragAndDrop(labelTextOf(area.label(key))[0], labelTextOf(area.label(targetKey))[0], { steps: 5 });
}

function labelTextOf($label) {
    return $label.children("span[data-marker='edge']").next('span');
}

/**
 * Clicks the text of a label, which toggles the sort direction of the grouped column; `layout` picks
 * the label as in `groupByArea().label`. The text is often the header text of a column as well, and
 * in an igHierarchicalGrid that of another layout's label, so the click locates the label exactly.
 */
export function clickLabel($grid, key, layout) {
    return clickExactly(labelTextOf(groupByArea($grid).label(key, layout)));
}

/**
 * Ungroups a column with the remove button of its label, the way a user does: the button gets its
 * icon, and so a size, only while the label is hovered. `layout` picks the label as in
 * `groupByArea().label`.
 */
export async function clickRemoveButton($grid, key, layout) {
    const area = groupByArea($grid);
    await hover(labelTextOf(area.label(key, layout)));
    await clickExactly(area.removeButton(key, layout));
}
