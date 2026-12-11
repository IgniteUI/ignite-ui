// igTreeGridRowSelectors as the specs see it. The row selector cells, their numbers and checkboxes and
// the header checkbox are those of igGridRowSelectors (grid/rowselectors/row-selectors.js); the tree
// grid adds:
// - hierarchical numbering (`rowSelectorNumberingMode: 'hierarchical'`): a row's number is its parent
//   row's number, a dot and its position among its siblings (`1.5.2`); sequential numbering (the
//   default) numbers the rows that are shown from 1;
// - tri-state checkboxes (`checkBoxMode: 'triState'`), which do not select their rows and cascade:
//   checking a row checks every row under it, and a parent row shows checked when all its child rows
//   are checked and partially checked when only some are. A checked row's checkbox has
//   `data-chk="on"` and the icon classes `ui-icon-check-f ui-igcheckbox-normal-on`, a partially
//   checked one `data-chk="mixed"` and `ui-icon-check-p ui-igcheckbox-normal-on`; the row selector
//   cell of both has `ui-state-checked`.
// The row selector cell also holds the row indicator (`span.ui-icon-triangle-1-e`), which shows
// (opacity 1) in the selected row only.
//
// It also has the grids the specs start from, and the generated employees of the old pages
// (`generateBigData` in Tests/Dev/treegrid/common.js) for row virtualization.
import { clickExactly } from '#harness';
import { checkboxOf, numberOf, rowSelectorCells, rowSelectorOf } from '../../grid/rowselectors/row-selectors.js';
import { childIdsOf, tasks } from '../data.js';
import { dataCells, employeesTreeGrid, isShown, tasksTreeGrid } from '../treegrid.js';

const jq = () => window.jQuery;

/**
 * The features igTreeGridSelection (with the options `selection`) and igTreeGridRowSelectors (with
 * `rowSelectors`), followed by `features`.
 */
function withRowSelectors({ rowSelectors = {}, selection = {}, features = [], ...options }) {
    return { ...options, features: [{ name: 'Selection', ...selection }, { name: 'RowSelectors', ...rowSelectors }, ...features] };
}

/**
 * A tree grid of the 22 employees (treegrid/data.js) with igTreeGridSelection and
 * igTreeGridRowSelectors: `{ rowSelectors, selection, features, ...options }`.
 */
export function employeesGrid(options = {}, settings) {
    return employeesTreeGrid(withRowSelectors(options), settings);
}

/** A tree grid of the 15 tasks (treegrid/data.js) with igTreeGridSelection and igTreeGridRowSelectors (see `employeesGrid`). */
export function tasksGrid(options = {}, settings) {
    return tasksTreeGrid(withRowSelectors(options), settings);
}

/**
 * The generated employees of the old pages: the root 1, its reports 2 to `limit - 1`, and `limit`
 * reports under each of those, `limit * i` to `limit * i + limit - 1` under report i. For 50 that is
 * 2449 records (100 to 2499 on the third level), for 10 it is 89 (20 to 99).
 */
export function generatedEmployees(limit) {
    const records = [{ employeeID: 1, PID: -1, firstName: 'Andrew', lastName: 'Fuller', reportsTo: '-' }];
    for (let i = 2; i < limit; i++) {
        records.push({ employeeID: i, PID: 1, firstName: `Andrew${i}`, lastName: `Fuller${i}`, reportsTo: '1' });
        for (let j = 0; j < limit; j++) {
            records.push({ employeeID: limit * i + j, PID: i, firstName: `Andrew${i}`, lastName: `Fuller${i}`, reportsTo: String(i) });
        }
    }
    return records;
}

/**
 * A tree grid of the generated employees (`generatedEmployees(limit)`) with continuous row
 * virtualization, igTreeGridSelection and igTreeGridRowSelectors (see `employeesGrid`).
 */
export function generatedGrid(limit, options = {}) {
    return employeesTreeGrid(withRowSelectors({
        dataSource: generatedEmployees(limit), virtualization: true, virtualizationMode: 'continuous', ...options,
    }));
}

/** The row of record `id` that holds its row selector: in the fixed table when the row selectors are fixed. */
export function selectorRow($grid, id) {
    return rowSelectorCells($grid).parent().filter(`[data-id='${id}']`);
}

/** The parts of the row of record `id`: in the fixed table (when there is one) and in the grid's own. */
export function rowParts($grid, id) {
    return jq()(`#${$grid.attr('id')}_fixed`).add($grid).children('tbody').children(`tr[data-id='${id}']`);
}

/**
 * The tri-state check state a row's checkbox shows: `'on'`, `'partial'` or `'off'` when its
 * `data-chk`, the classes of its icon and the `ui-state-checked` class of its cell agree (see the top
 * of the file), else a description of all three.
 */
export function triState(checkbox) {
    const $checkbox = jq()(checkbox);
    if ($checkbox.length !== 1) {
        return `${$checkbox.length} checkboxes`;
    }
    const chk = $checkbox.attr('data-chk');
    const $icon = $checkbox.children('span');
    const has = (name) => $icon.hasClass(name);
    const cellChecked = $checkbox.parent().hasClass('ui-state-checked');
    if (chk === 'on' && has('ui-icon-check-f') && has('ui-igcheckbox-normal-on') && !has('ui-icon-check-p') && !has('ui-igcheckbox-normal-off') && cellChecked) {
        return 'on';
    }
    if (chk === 'mixed' && has('ui-icon-check-p') && has('ui-igcheckbox-normal-on') && !has('ui-icon-check-f') && !has('ui-igcheckbox-normal-off') && cellChecked) {
        return 'partial';
    }
    if (chk === 'off' && has('ui-igcheckbox-normal-off') && !has('ui-igcheckbox-normal-on') && !has('ui-icon-check-f') && !has('ui-icon-check-p') && !cellChecked) {
        return 'off';
    }
    return `data-chk=${chk} icon=${$icon.attr('class')} cell checked=${cellChecked}`;
}

/** The tri-state check state (see `triState`) of the rows of records `ids`, by id. */
export function triStates($grid, ids) {
    return Object.fromEntries(ids.map((id) => [id, triState(checkboxOf(selectorRow($grid, id)))]));
}

/**
 * Whether a row shows as selected, without its checkbox (tri-state checkboxes do not follow the
 * selection): `'selected'` when it has `aria-selected="true"` and each of its cells, the row selector
 * cell included, has `ui-iggrid-selectedcell` and `ui-state-active`; `'not selected'` when none of
 * that is there; else a description. Pass both parts of a row when it has a fixed part.
 */
export function selectionOf(...rows) {
    const $rows = jq()(rows.flatMap((row) => jq()(row).get()));
    if (!$rows.length) {
        return 'no row';
    }
    const aria = $rows.get().map((tr) => tr.getAttribute('aria-selected'));
    const $cells = $rows.children('td, th');
    const selected = $cells.filter('.ui-iggrid-selectedcell.ui-state-active').length;
    const marked = $cells.filter('.ui-iggrid-selectedcell, .ui-state-active').length;
    if (aria.every((value) => value === 'true') && selected === $cells.length) {
        return 'selected';
    }
    if (aria.every((value) => value === 'false') && marked === 0) {
        return 'not selected';
    }
    return `aria-selected=${aria.join('/')} selected cells=${selected}/${$cells.length} marked=${marked}`;
}

/**
 * Clicks the second data cell of the row of record `id`, as the old tests did: the first holds the
 * expander. Cell texts repeat ("1" is part of "10"), so only a test id finds the cell.
 */
export function clickRecord($grid, id, options) {
    return clickExactly(dataCells(rowParts($grid, id).last()).eq(1), options);
}

/** The selection (see `selectionOf`) of the row of record `id`, with its fixed part. */
export function recordSelection($grid, id) {
    return selectionOf(rowParts($grid, id));
}

/** Whether a row's row indicator shows: `'shown'` (opacity 1), `'hidden'` (opacity 0), else a description. */
export function indicatorOf(row) {
    const $icon = rowSelectorOf(row).children('span.ui-icon-triangle-1-e');
    if ($icon.length !== 1) {
        return `${$icon.length} indicators`;
    }
    const opacity = getComputedStyle($icon[0]).opacity;
    return { 1: 'shown', 0: 'hidden' }[opacity] ?? `opacity ${opacity}`;
}

/** The numbers the row selectors of the rows that are shown show, as texts, in order. */
export function shownNumbers($grid) {
    return rowSelectorCells($grid).filter((_, th) => isShown(jq()(th).parent())).map((_, th) => numberOf(th)).get();
}

/** The number the row selector of record `id` shows, as text (`undefined` when its row is not rendered). */
export function numberOfRecord($grid, id) {
    const $cell = rowSelectorOf(selectorRow($grid, id));
    return $cell.length ? numberOf($cell) : undefined;
}

/** `[id, number]` for each record under `parent` (in the order the tree grid shows them), numbered hierarchically. */
function numbered(childIds, parent, prefix) {
    return childIds(parent).flatMap((id, i) => {
        const number = `${prefix}${i + 1}`;
        return [[id, number], ...numbered(childIds, id, `${number}.`)];
    });
}

/** The hierarchical numbers of the employees, by id, in the order the tree grid shows them. */
export function employeeNumbers() {
    return new Map(numbered(childIdsOf, -1, ''));
}

/** The hierarchical numbers of the tasks, by id, in the order the tree grid shows them. */
export function taskNumbers() {
    const children = new Map();
    const walk = (records, parent) => {
        children.set(parent, records.map(({ id }) => id));
        records.forEach(({ id, products }) => walk(products ?? [], id));
    };
    walk(tasks(), null);
    return new Map(numbered((id) => children.get(id) ?? [], null, ''));
}
