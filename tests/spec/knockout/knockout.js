// Knockout and the Ignite UI Knockout extensions as the knockout specs use them: loading them,
// binding a grid to a view model the way a page does, and reading what the grid shows and holds to
// compare it with the view model.
//
// The extensions name "knockout" in their AMD wrappers, and the harness loads Knockout
// (`node_modules/knockout`) right after jQuery for them, the way a page includes it. Without AMD they
// use the global `ko`, which the specs use too.
import { expect } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';

/** The igGrid Knockout extension: the Knockout data source and the igGrid binding handler. */
export const KNOCKOUT_GRID_MODULES = [
    'extensions/infragistics.datasource.knockoutjs',
    'extensions/infragistics.ui.grid.knockout-extensions',
];

const RENDER_TIMEOUT = 5000;

/**
 * Loads the igGrid Knockout extension and `modules` (the grid features a spec needs) with Knockout,
 * and `libraries` (`['knockout.mapping']` for the mapping plugin, `ko.mapping`).
 * Returns the page's jQuery and Knockout.
 */
export async function loadKnockoutGrid(modules = [], { libraries = [] } = {}) {
    const $ = await loadIgnite({ modules: [...KNOCKOUT_GRID_MODULES, ...modules], libraries });
    return { $, ko: window.ko };
}

/**
 * Binds a new igGrid to the view model `model` the way a page does, with `data-bind="igGrid: …"` on
 * its `<table>` and `ko.applyBindings`, and resolves with the table once the grid has rendered.
 * `binding` is the value of the `igGrid` binding:
 * - the text a page writes after `igGrid:`, which Knockout evaluates against the view model, so it
 *   names the model's members (`"{ dataSource: selectedItem().Lines, … }"`) and is evaluated again
 *   when they change, or
 * - an object of grid options whose `dataSource` is an observable array of the model, which the
 *   binding reads from the binding context (`data-bind="igGrid: $igGrid"`).
 *
 * `widget: 'igHierarchicalGrid'` binds an igHierarchicalGrid with its own binding handler instead
 * (`data-bind="igHierarchicalGrid: …"`); the table is then its root grid.
 *
 * The data-bind attribute matters: the binding of the cells of fixed columns finds the grid by it.
 */
export async function bindGrid(model, binding, { id = uniqueId('grid'), parent = fixture(), widget = 'igGrid' } = {}) {
    const $ = window.jQuery;
    const { ko } = window;
    const text = typeof binding === 'string' ? binding : '$igGrid';
    const $grid = $('<table></table>').attr({ id, 'data-bind': `${widget}: ${text}` }).appendTo(parent);
    track($grid, widget);
    let timer;
    const rendered = new Promise((resolve, reject) => {
        $grid.one('iggridrendered', () => resolve());
        timer = setTimeout(() => reject(new Error(`${widget} #${id} did not render within ${RENDER_TIMEOUT} ms.`)), RENDER_TIMEOUT);
    });
    try {
        ko.applyBindings(model, $grid[0], (context) => {
            context.$igGrid = binding;
        });
        await rendered;
    } finally {
        clearTimeout(timer);
    }
    return $grid;
}

/** The keys of the columns the grid shows that are bound to the data (not hidden, not unbound). */
export function boundKeys($grid) {
    return $grid.igGrid('option', 'columns').filter((column) => !column.hidden && !column.unbound).map((column) => column.key);
}

/**
 * The cell of record `id` in column `key` (each data cell names its column in `aria-describedby`),
 * in the unfixed or the fixed part of the grid.
 */
export function cellOf($grid, id, key) {
    return $grid.igGrid('container')
        .find(`tbody > tr[data-id='${id}'] > td[aria-describedby='${$grid.attr('id')}_${key}']`);
}

/** The text of the cell of record `id` in column `key`, trimmed. */
export function cellText($grid, id, key) {
    return cellOf($grid, id, key).text().trim();
}

/**
 * What the grid shows for each record it renders, in order: the texts of the record's cells by
 * column key, from every row that shows it (in the fixed and the unfixed part, each row of a
 * multi-row layout, each row of igGridResponsive's vertical rendering). Group rows are left out, and
 * so are the rows of the child grids of an igHierarchicalGrid, which have containers of their own.
 */
export function shownRecords($grid) {
    const prefix = `${$grid.attr('id')}_`;
    const records = new Map();
    const container = $grid.igGrid('container')[0];
    window.jQuery(container).find('tbody > tr[data-id]').not('[data-grouprow]').filter((_, tr) => tr.closest('.ui-iggrid') === container).each((_, tr) => {
        const id = tr.getAttribute('data-id');
        const texts = records.get(id) ?? {};
        records.set(id, texts);
        for (const td of tr.querySelectorAll(':scope > td[aria-describedby]')) {
            texts[td.getAttribute('aria-describedby').slice(prefix.length)] = td.textContent.trim();
        }
    });
    return [...records.values()];
}

/** The records of the grid's data source, as plain objects. */
export function dataSourceRecords($grid) {
    return window.ko.toJS($grid.data('igGrid').dataSource.data());
}

/**
 * Expects the grid's data source to hold the records of the observable array, with the values of
 * their observables: in the same order, or in any order when `orderBy` names a key to sort both by
 * (local sorting and grouping sort the data source's records).
 */
export function expectDataSourceToMatch($grid, observableArray, { orderBy } = {}) {
    const compare = (a, b) => (a[orderBy] < b[orderBy] ? -1 : a[orderBy] > b[orderBy] ? 1 : 0);
    const sorted = (records) => (orderBy ? [...records].sort(compare) : records);
    expect(sorted(dataSourceRecords($grid))).toEqual(sorted(window.ko.toJS(observableArray)));
}
