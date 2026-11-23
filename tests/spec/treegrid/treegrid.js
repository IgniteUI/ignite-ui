// An igTreeGrid as the specs see it: creating one, its rows with their levels and expansion state,
// and expanding and collapsing rows with the expander or the API. Written for the igTreeGrid page and
// meant to be extended by the treegrid feature specs (filtering, paging, sorting, row selectors,
// updating, virtualization).
//
// igTreeGrid is an igGrid that renders every record of the hierarchy as a row of one <table>:
// - each row is a `<tr>` with `aria-level` (0 for the roots), the class `ui-igtreegrid-rowlevel<level>`
//   and, with a primaryKey, `data-id` (the record's key) and the id `<table id>_<record id>`; a row
//   whose record has child records also has `aria-expanded` and `aria-owns` (the ids of the rows of
//   its child records);
// - its expander is `span[data-expand-button]`, with the classes `ui-igtreegrid-expansion-indicator`
//   and `ui-icon-minus` (expanded) or `ui-icon-plus` (collapsed). It sits in the first data cell, in
//   `span.ui-igtreegrid-expandcell[data-expandcell-indicator]`, which is indented by the row's level
//   times `indentation`; with `renderExpansionIndicatorColumn` it sits in a cell of its own,
//   `td[data-expand-cell][data-skip]`, before the data cells;
// - the rows of collapsed records are hidden (`display: none`); the rows under a record that was
//   collapsed from the start are rendered only when it is first expanded.
// The widget's events (rowExpanded, rowCollapsed, …) fire as `igtreegrid<event>`; rowExpanding and
// rowExpanded, rowCollapsing and rowCollapsed fire only when a user toggles a row, not for the API.
// Created on a <div>, the grid renders into a <table> it adds inside it, `<div id>_table`.
import { expect } from 'vitest';
import { clickExactly, fixture, track, uniqueId, waitForEvent } from '#harness';
import { employeesOptions, tasksOptions } from './data.js';

const jq = () => window.jQuery;
const RENDER_TIMEOUT = 5000;

/**
 * Creates an igTreeGrid on a `<table>` (or `tag`) in the fixture and resolves once it has rendered,
 * which for remote data is after the response. Returns the element it was created on.
 *
 * `on` binds event handlers to the element before the widget is created, for events that fire while
 * it renders (`{ igtreegriddatarendered: handler }`).
 */
export async function createTreeGrid(options, { id = uniqueId('treegrid'), parent = fixture(), tag = 'table', on = {} } = {}) {
    const $grid = jq()(`<${tag}></${tag}>`).attr('id', id).appendTo(parent).on(on);
    track($grid, 'igTreeGrid');
    let timer;
    const rendered = new Promise((resolve, reject) => {
        // Created on a <div>, the grid fires its events on the <table> inside it; they bubble up.
        $grid.one('igtreegridrendered', () => resolve());
        timer = setTimeout(() => reject(new Error(`igTreeGrid #${id} did not render within ${RENDER_TIMEOUT} ms.`)), RENDER_TIMEOUT);
    });
    try {
        // A grid that throws while it initializes must fail the test with that error, not with
        // the render timeout.
        $grid.igTreeGrid(options);
        await rendered;
    } finally {
        clearTimeout(timer);
    }
    return $grid;
}

/** A tree grid of the flat, self-referencing employees (data.js), with `options` on top. */
export function employeesTreeGrid(options = {}, settings) {
    return createTreeGrid({ ...employeesOptions(), ...options }, settings);
}

/** A tree grid of the hierarchical tasks (data.js), with `options` on top. */
export function tasksTreeGrid(options = {}, settings) {
    return createTreeGrid({ ...tasksOptions(), ...options }, settings);
}

/** The igTreeGrid instance of `$grid`. */
export function treeGridOf($grid) {
    return $grid.data('igTreeGrid');
}

/** The `<table>` the rows are rendered into: the grid's element, or the one it adds in a `<div>`. */
export function tableOf($grid) {
    return treeGridOf($grid).element;
}

/** The rows of the records (`tr[aria-level]`), shown or hidden, in DOM order. */
export function rows($grid) {
    return tableOf($grid).children('tbody').children('tr[aria-level]');
}

/** The row of record `id`. */
export function row($grid, id) {
    return tableOf($grid).children('tbody').children(`tr[data-id='${id}']`);
}

/** Whether a row is shown: rendered and not hidden under a collapsed row. */
export function isShown($row) {
    return $row.length === 1 && $row.css('display') !== 'none' && $row.is(':visible');
}

/**
 * The record ids (`data-id`) of the rendered rows, shown or hidden, in order: numbers where they are
 * numeric, null for a row without one.
 */
export function renderedIds($grid) {
    return rows($grid).get().map(recordId);
}

/** The record ids of the rows that are shown, in order (see `renderedIds`). */
export function shownIds($grid) {
    return rows($grid).get().filter((tr) => isShown(jq()(tr))).map(recordId);
}

function recordId(tr) {
    const id = tr.getAttribute('data-id');
    return id !== null && /^-?\d+$/.test(id) ? Number(id) : id;
}

/** The level of a row in the hierarchy (`aria-level`), 0 for the roots. */
export function levelOf($row) {
    return Number($row.attr('aria-level'));
}

/** The ids in a row's `aria-owns` (the rows of its child records). */
export function ariaOwnsOf($row) {
    const owns = $row.attr('aria-owns');
    return owns ? owns.split(' ') : [];
}

/** The element ids of the rows of records `ids` (`<table id>_<record id>`), as `aria-owns` names them. */
export function rowElementIds($grid, ids) {
    return ids.map((id) => `${tableOf($grid).attr('id')}_${id}`);
}

/** The expander of a row (`span[data-expand-button]`); empty when the row has none. */
export function expander($row) {
    return $row.find('span[data-expand-button]');
}

/** The element in the first data cell that holds the expander and indents it. */
export function expanderContainer($row) {
    return $row.find('span[data-expandcell-indicator]');
}

/** The cell of the expander column (`renderExpansionIndicatorColumn`), before the data cells. */
export function expansionColumnCell($row) {
    return $row.children('td[data-skip]').first();
}

/**
 * For each rendered row, in order, the keys of the columns whose cells hold its expander container:
 * the first shown data column, unless the expander has a column of its own.
 */
export function expanderCellKeys($grid) {
    const prefix = `${tableOf($grid).attr('id')}_`;
    return rows($grid).get().map((tr) => jq()(tr).children('td').has('span[data-expandcell-indicator]')
        .map((_, td) => td.getAttribute('aria-describedby').slice(prefix.length)).get());
}

/** The data cells of a row, without the cell of the expander column. */
export function dataCells($row) {
    return $row.children('td:not([data-skip])');
}

/** The texts of the data cells of a row, in order. */
export function cellTexts($row) {
    return dataCells($row).map((_, td) => jq()(td).text()).get();
}

/** The data cell of column `key` in a row: the cell that names the column's header. */
export function cell($grid, $row, key) {
    return $row.children(`td[aria-describedby='${tableOf($grid).attr('id')}_${key}']`);
}

/** The texts of the cells of column `key` in the rows that are shown. */
export function shownTexts($grid, key) {
    return rows($grid).filter((_, tr) => isShown(jq()(tr))).map((_, tr) => cell($grid, jq()(tr), key).text()).get();
}

/**
 * What a row shows of its expansion state: `aria-expanded`, and the icon and tooltip of its
 * expander (`icon` is "minus", "plus" or null when there is no expander).
 */
export function expansionOf($row) {
    const $expander = expander($row);
    let icon = null;
    if ($expander.length) {
        icon = $expander.hasClass('ui-icon-minus') ? 'minus' : $expander.hasClass('ui-icon-plus') ? 'plus' : 'none';
    }
    return {
        ariaExpanded: $row.attr('aria-expanded') ?? null,
        icon,
        indicator: $expander.length ? $expander.hasClass('ui-igtreegrid-expansion-indicator') : null,
        title: $expander.attr('title') ?? null,
    };
}

/** Checks that a row shows itself as expanded, with the expander's collapse tooltip. */
export function expectExpanded($row) {
    expect(expansionOf($row), `row ${$row.attr('data-id')}`).toEqual({
        ariaExpanded: 'true', icon: 'minus', indicator: true, title: localeOf('collapseTooltip'),
    });
}

/** Checks that a row shows itself as collapsed, with the expander's expand tooltip. */
export function expectCollapsed($row) {
    expect(expansionOf($row), `row ${$row.attr('data-id')}`).toEqual({
        ariaExpanded: 'false', icon: 'plus', indicator: true, title: localeOf('expandTooltip'),
    });
}

/** A text of igTreeGrid's English locale (`expandTooltip`, `collapseTooltip`, …). */
export function localeOf(key) {
    return jq().ig.locale.en.TreeGrid[key];
}

/**
 * Clicks a row's expander and waits until the row has expanded or collapsed: until rowExpanded or
 * rowCollapsed fires. Resolves with the event's `{ event, ui }`.
 */
export async function clickExpander($grid, $row) {
    const done = waitForEvent($grid, $row.attr('aria-expanded') === 'true' ? 'igtreegridrowcollapsed' : 'igtreegridrowexpanded');
    // Expanders have no text of their own: a locator built from their role and text would match
    // every expander of the grid.
    await clickExactly(expander($row));
    return done;
}

/**
 * Calls `toggleRow`, `expandRow` or `collapseRow` on a row (a record id or a `<tr>`) and resolves
 * with the arguments of the method's callback, which it calls when it is done:
 * `{ rows: { unfixedRow, fixedRow }, record, expanded }`. The methods do not call it for a row that is
 * already in the state asked for, so the promise would never resolve then.
 */
export function callRowMethod($grid, method, rowOrId) {
    return new Promise((resolve) => {
        $grid.igTreeGrid(method, rowOrId, (_grid, rowsArg, record, expanded) => resolve({ rows: rowsArg, record, expanded }));
    });
}

/**
 * The context row igTreeGridPaging renders in the header (`tr[data-treegrid-contextrow]`) with
 * `contextRowMode` breadcrumb or parent; empty when there is none.
 */
export function contextRow($grid) {
    return treeGridOf($grid).headersTable().children('thead').children('tr[data-treegrid-contextrow]');
}

/** The element of the context row that shows the breadcrumb, or the root text (`[data-treegrid-contextrow-content]`). */
export function contextRowContent($grid) {
    return contextRow($grid).find('[data-treegrid-contextrow-content]');
}

/**
 * Resolves the next time igTreeGridPaging has rendered the context row: it does so after a timeout
 * once the rows of a page are rendered. Start waiting before acting.
 */
export function contextRowRendered($grid) {
    return waitForEvent($grid, 'igtreegridpagingcontextrowrendered');
}
