// The multi-column headers of an igGrid as igGridMultiColumnHeaders renders them: one header row
// (`<tr data-mch-level>`) per level, a cell (`<th data-mch-id>`) for each multi-column header over
// the cells of its columns, and in a collapsible multi-column header the button that collapses and
// expands it. A column that is hidden keeps its header cell in the DOM, hidden, so everything here
// reads headers by visibility.
//
// The specs of other features combined with multi-column headers can use these too. With fixed
// columns the headers are in two tables; the helpers that list cells look at both. The helpers that
// read headers work for an igTreeGrid with igTreeGridMultiColumnHeaders as well (see `gridOf`).
import { clickExactly } from '#harness';

const GROUP_METHOD_TIMEOUT = 5000;

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/** The header tables: the fixed part's (when columns are fixed) and the grid's own. */
function headerTables($grid) {
    return gridOf($grid).fixedHeadersTable().add(gridOf($grid).headersTable());
}

/** The header rows of the grid's own header table (not the fixed part's), from top to bottom. */
export function headerRows($grid) {
    return gridOf($grid).headersTable().children('thead').children('tr[data-mch-level]');
}

/** The texts of the header cells that are shown, per header row from top to bottom. */
export function shownHeaderTextsByRow($grid) {
    const $ = window.jQuery;
    return headerRows($grid).get().map((tr) => $(tr).children('th').filter(':visible').get().map(headerText));
}

/** The header cell of a column, or of a multi-column header that has a key: `<th id="<grid id>_<key>">`. */
export function columnHeader($grid, key) {
    return gridOf($grid).container().find(`th[id='${$grid.attr('id')}_${key}']`);
}

/** The cell of a multi-column header, by its key (or the identifier the grid generated for it). */
export function groupHeader($grid, groupKey) {
    return headerTables($grid).find(`th[data-mch-id='${groupKey}']`);
}

/** The text of a header cell. */
export function headerText(th) {
    return window.jQuery(th).children('span.ui-iggrid-headertext').text();
}

function byScreenPosition(a, b) {
    return a.getBoundingClientRect().left - b.getBoundingClientRect().left;
}

/** The keys of the columns whose header cell is shown, from left to right on the screen. */
export function shownColumnKeys($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return headerTables($grid).children('thead').find('th[data-isheadercell]').filter(':visible').get()
        .sort(byScreenPosition).map((th) => th.id.slice(prefix.length));
}

/** The keys (identifiers) of the multi-column headers that are shown on `level`, from left to right. */
export function shownGroupKeys($grid, level) {
    return headerTables($grid).children('thead').children(`tr[data-mch-level=${level}]`)
        .children('th[data-mch-id]').filter(':visible').get()
        .sort(byScreenPosition).map((th) => th.getAttribute('data-mch-id'));
}

/**
 * The column definition of a column or multi-column header among the grid's analysed columns
 * (`getMultiColumnHeaders`), by key. Multi-column headers there carry `groupOptions`.
 */
export function multiColumnHeader($grid, key) {
    const pending = [...$grid.igGridMultiColumnHeaders('getMultiColumnHeaders')];
    while (pending.length) {
        const column = pending.shift();
        if (column.key === key) {
            return column;
        }
        pending.push(...(column.group || []));
    }
    return null;
}

/** Whether a collapsible multi-column header is expanded, as the feature records it. */
export function isGroupExpanded($grid, groupKey) {
    return multiColumnHeader($grid, groupKey).groupOptions.expanded;
}

/** The button (`<span>`) that collapses or expands a collapsible multi-column header. */
export function collapseButton($grid, groupKey) {
    return groupHeader($grid, groupKey).find('div.ui-iggrid-collapsibleindicatorcontainer > a > span');
}

/**
 * Clicks the collapse button of a multi-column header. The change happens on a timer: wait for
 * `iggridmulticolumnheadersgroupcollapsed` or `…groupexpanded`, started before the click.
 */
export function clickCollapseButton($grid, groupKey) {
    // Every button of the kind has the same (empty) text, so only a test id finds this one.
    return clickExactly(collapseButton($grid, groupKey));
}

/**
 * Calls `expandGroup`, `collapseGroup` or `toggleGroup` and resolves when its callback runs: the
 * change happens on a timer. The methods do nothing, and never call back, for a group that is
 * already in the requested state.
 */
export function callGroupMethod($grid, method, groupKey) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            reject(new Error(`${method}('${groupKey}') did not call back within ${GROUP_METHOD_TIMEOUT} ms.`));
        }, GROUP_METHOD_TIMEOUT);
        $grid.igGridMultiColumnHeaders(method, groupKey, () => {
            clearTimeout(timer);
            resolve();
        });
    });
}
