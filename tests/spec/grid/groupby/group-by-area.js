// What the igGridGroupBy specs look at and act on in the group-by area (`<grid id>_groupbyarea`): the
// text shown while nothing is grouped with its link to the grouping dialog, the labels of the grouped
// columns, and dragging column headers and labels with the mouse.
import { userEvent } from 'vitest/browser';
import { click } from '#harness';

/** The group-by area of `$grid`. Each accessor queries the DOM afresh. */
export function groupByArea($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const root = () => $(`#${id}_groupbyarea`);
    const label = (key) => root().find('ul.ui-iggrid-grouparealist').children('li').filter((_, li) => li.getAttribute('data-key') === key);
    return {
        /** The area (`div.ui-iggrid-groupbyarea`); empty when `groupByAreaVisibility` is hidden. */
        root,
        /** The text shown while no column is grouped. */
        emptyText: () => root().children('span.ui-iggrid-groupbyareatext'),
        /** The link in that text that opens the grouping dialog. */
        dialogLink: () => $(`#${id}_link_selectcolumns`),
        /** The labels of the grouped columns (`<li data-key>`), in grouping order. */
        labels: () => root().find('ul.ui-iggrid-grouparealist').children('li'),
        /** The label of a grouped column. */
        label,
        /** The column keys of the labels, in order. */
        keys: () => root().find('ul.ui-iggrid-grouparealist').children('li').map((_, li) => li.getAttribute('data-key')).get(),
        /** The header texts the labels show, in order. */
        texts: () => root().find('ul.ui-iggrid-grouparealist').children('li').map((_, li) => labelText(li)).get(),
        /** The sort direction icon of a label (`span.ui-iggrid-asc` or `span.ui-iggrid-desc`). */
        sortIcon: (key) => label(key).children('.ui-iggrid-asc, .ui-iggrid-desc'),
        /** The remove button of a label; it shows its icon while the label is hovered. */
        removeButton: (key) => label(key).children('.ui-iggrid-groupbyremovebutton'),
    };
}

/** The header text a group-by area label shows (its second span; the first is the rounded edge). */
export function labelText(li) {
    return window.jQuery(li).children('span').eq(1).text();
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
    return $label.children('span').eq(1);
}

/** Clicks the text of a label, which toggles the sort direction of the grouped column. */
export function clickLabel($grid, key) {
    return click(labelTextOf(groupByArea($grid).label(key)));
}
