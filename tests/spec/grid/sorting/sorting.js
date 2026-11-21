// What the igGridSorting specs look at and act on: the column headers (a click sorts, Shift+click
// unsorts), the sort direction a header and the cells of its column show, the sorting expressions of
// the data source, and the multiple sorting dialog (`<grid id>_multiplesorting_modalDialog`).
// Keeping the markup knowledge here lets the specs read as behaviour. It works for igGridSorting and
// for igTreeGridSorting, which inherits its markup.
import { clickExactly, waitForEvent } from '#harness';

/** The igGridSorting (or igTreeGridSorting) instance of `$grid`. */
function sortingWidget($grid) {
    return $grid.data('igGridSorting') ?? $grid.data('igTreeGridSorting');
}

/** The igGrid (or igTreeGrid) instance of `$grid`. */
function gridWidget($grid) {
    return $grid.data('igGrid') ?? $grid.data('igTreeGrid');
}

/** The name of a sorting event as jQuery sees it: `columnSorted` → `iggridsortingcolumnsorted`. */
export function sortingEvent($grid, name) {
    return `${sortingWidget($grid).widgetEventPrefix}${name}`.toLowerCase();
}

/** The header cell of a column (`<th id="<grid id>_<key>">`), wherever the grid renders it. */
export function headerCell($grid, key) {
    return window.jQuery(document.getElementById(`${$grid.attr('id')}_${key}`));
}

/**
 * Clicks the header of a column, with Shift held for `shift`, without waiting for anything. Header
 * texts can repeat ("Product" is part of "Product ID"), so only a test id finds the header.
 */
export function clickHeader($grid, key, { shift = false, position } = {}) {
    return clickExactly(headerCell($grid, key), {
        ...(shift && { modifiers: ['Shift'] }),
        ...(position && { position }),
    });
}

/**
 * Clicks the header of a column (Shift+click for `shift`, which unsorts it) and resolves once
 * igGridSorting has sorted the rows, which for remote sorting is after the response.
 */
export async function sortByHeader($grid, key, options) {
    const sorted = waitForEvent($grid, sortingEvent($grid, 'columnSorted'));
    await clickHeader($grid, key, options);
    await sorted;
}

/**
 * The sort direction a header cell shows, checking all that shows it: `aria-sort`, the header's
 * class and the sort indicator's icon. Returns `'asc'`, `'desc'`, `'none'`, or a description of the
 * mismatch.
 */
function directionOfHeader(th) {
    const $th = window.jQuery(th);
    const aria = $th.attr('aria-sort');
    const fromAria = aria === 'ascending' ? 'asc' : aria === 'descending' ? 'desc' : aria === undefined ? 'none' : aria;
    const fromClass = $th.hasClass('ui-iggrid-colheaderasc') ? 'asc' : $th.hasClass('ui-iggrid-colheaderdesc') ? 'desc' : 'none';
    const $indicator = $th.find('.ui-iggrid-colindicator');
    const fromIcon = $indicator.hasClass('ui-iggrid-colindicator-asc') ? 'asc'
        : $indicator.hasClass('ui-iggrid-colindicator-desc') ? 'desc' : 'none';
    return fromAria === fromClass && fromClass === fromIcon ? fromAria : `aria-sort=${aria} class=${fromClass} indicator=${fromIcon}`;
}

/** The sort direction the header of a column shows (see `directionOfHeader`). */
export function headerDirection($grid, key) {
    return directionOfHeader(headerCell($grid, key)[0]);
}

/**
 * The sort direction a cell is styled with: `'asc'` (`ui-iggrid-colasc ui-state-highlight`),
 * `'desc'`, `'none'`, or its classes when they do not agree.
 */
function directionOfCell(td) {
    const $td = window.jQuery(td);
    const asc = $td.hasClass('ui-iggrid-colasc');
    const desc = $td.hasClass('ui-iggrid-coldesc');
    const highlight = $td.hasClass('ui-state-highlight');
    if (!asc && !desc && !highlight) {
        return 'none';
    }
    return asc !== desc && highlight ? (asc ? 'asc' : 'desc') : `class=${$td.attr('class')}`;
}

/** The data rows of the grid body. */
function bodyRows($grid) {
    return $grid.children('tbody').children('tr');
}

/** The cells of a column in the grid body, in row order. Cells name their column first in `aria-describedby`. */
export function columnCells($grid, key) {
    return bodyRows($grid).children(`td[aria-describedby~='${$grid.attr('id')}_${key}']`);
}

/** The texts of the cells of a column, in row order. */
export function columnValues($grid, key) {
    return columnCells($grid, key).map((_, td) => td.textContent.trim()).get();
}

/** The sort direction the cells of a column are styled with, per row (see `directionOfCell`). */
export function cellDirections($grid, key) {
    return columnCells($grid, key).map((_, td) => directionOfCell(td)).get();
}

/**
 * What the grid shows as sorted, by column key: `headers`, the direction each header shows (see
 * `headerDirection`), and `cells`, the direction the cells of a column are styled with, or the
 * style of each cell when they differ. Columns that show nothing are left out, so a grid that shows
 * no sort gives `{ headers: {}, cells: {} }`.
 */
export function sortMarks($grid) {
    const prefix = `${$grid.attr('id')}_`;
    const headers = {};
    window.jQuery(`th[id^='${prefix}']`).each((_, th) => {
        const direction = directionOfHeader(th);
        if (direction !== 'none') {
            headers[th.id.slice(prefix.length)] = direction;
        }
    });
    const styles = {};
    bodyRows($grid).children('td[aria-describedby]').each((_, td) => {
        const key = td.getAttribute('aria-describedby').split(' ')[0].slice(prefix.length);
        (styles[key] ??= []).push(directionOfCell(td));
    });
    const cells = {};
    for (const [key, perRow] of Object.entries(styles)) {
        const distinct = [...new Set(perRow)];
        if (distinct.length > 1) {
            cells[key] = perRow;
        } else if (distinct[0] !== 'none') {
            cells[key] = distinct[0];
        }
    }
    return { headers, cells };
}

/** `sortMarks` of a grid whose header and cells of one column, and nothing else, show `direction`. */
export const sortedBy = (key, direction) => ({ headers: { [key]: direction }, cells: { [key]: direction } });

/** `sortMarks` of a grid that shows no sort. */
export const UNSORTED = { headers: {}, cells: {} };

/**
 * The sorting expressions of the grid's data source, as `[fieldName, dir]` pairs in order, with `dir`
 * `'asc'` or `'desc'`: the multiple sorting dialog stores the direction of a column it sorts as
 * `ascending` or `descending`, which the data source takes as well.
 */
export function sortingExpressions($grid) {
    const short = (dir) => (/^asc(ending)?$/i.test(dir) ? 'asc' : /^desc(ending)?$/i.test(dir) ? 'desc' : dir);
    return gridWidget($grid).dataSource.settings.sorting.expressions.map(({ fieldName, dir }) => [fieldName, short(dir)]);
}

/**
 * The multiple sorting dialog of `$grid`, which igGridSorting renders hidden in `multi` mode. Each
 * accessor queries the DOM afresh.
 */
export function sortingDialog($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const root = () => $(`#${id}_multiplesorting_modalDialog`);
    const keysOf = (list, suffix) => $(`#${id}_multiplesorting_modalDialog_${list}`).find('li')
        .map((_, li) => li.id.slice(id.length + 1, -suffix.length)).get();
    const directionButton = (key) => $(`#${id}_${key}_multiplesorting_modalDialog_sortedcolumns_buttonascdesc`);
    /** The direction a sorted column's item shows by its arrow: `'asc'`, `'desc'`, or its classes. */
    const direction = (key) => {
        const $icon = directionButton(key).children('span').first();
        const up = $icon.hasClass('ui-icon-arrowthick-1-n');
        const down = $icon.hasClass('ui-icon-arrowthick-1-s');
        return up !== down ? (up ? 'asc' : 'desc') : `class=${$icon.attr('class')}`;
    };
    const sortedKeys = () => keysOf('sortedcolumns', '_multiplesorting_sorted_li');
    const unsortedItem = (key) => $(`#${id}_${key}_multiplesorting_unsorted_li`);
    return {
        /** The dialog element. */
        root,
        /** The keys of the sorted columns, in sorting order. */
        sortedKeys,
        /** The sorted columns with the direction each shows, as `[key, direction]` pairs in sorting order. */
        sorted: () => sortedKeys().map((key) => [key, direction(key)]),
        /** The keys of the unsorted columns, in column order. */
        unsortedKeys: () => keysOf('unsortedcolumns', '_multiplesorting_unsorted_li'),
        /** The item of a sorted column; a click on it reverses the column's direction. */
        sortedItem: (key) => $(`#${id}_${key}_multiplesorting_sorted_li`),
        /** The item of an unsorted column; a click on it sorts the column. */
        unsortedItem,
        /** The "Sort by" link in the item of an unsorted column. */
        sortByLink: (key) => unsortedItem(key).find('a.ui-iggrid-sorting-dialog-sortbybutton'),
        /** The arrow button of a sorted column, which shows its direction. */
        directionButton,
        /** The direction a sorted column's item shows (see above). */
        direction,
        /** The Unsort button of a sorted column. */
        unsortButton: (key) => $(`#${id}_${key}_multiplesorting_modalDialog_sortedcolumns_buttonunsort`),
        /** The Reset button in the caption, shown while the dialog differs from the initial sorting. */
        resetButton: () => $(`#${id}_sorting_modalDialog_reset_button`),
        /** The Apply button (an igButton). */
        applyButton: () => $(`#${id}_multiplesorting_modalDialog_footer_buttonok`),
        /** The Cancel button (an igButton). */
        cancelButton: () => $(`#${id}_multiplesorting_modalDialog_footer_buttoncancel`),
        /** The close button (×) in the caption, shown with `modalDialogSortOnClick`. */
        closeButton: () => root().find('a.ui-dialog-titlebar-close'),
    };
}

/**
 * Resolves once the multiple sorting dialog has finished opening. Start waiting before opening it.
 * igGridSorting's modalDialogOpened fires as the dialog starts to fade in, so this waits for the
 * dialog widget's own modalDialogOpened.
 */
export function sortingDialogOpened($grid) {
    const $dialog = sortingDialog($grid).root();
    const prefix = $dialog[sortingWidget($grid).options.dialogWidget]('instance').widgetEventPrefix;
    return waitForEvent($dialog, `${prefix}modalDialogOpened`.toLowerCase());
}

/** Opens the multiple sorting dialog with `openMultipleSortingDialog`; resolves once it has opened. */
export async function openSortingDialog($grid) {
    const opened = sortingDialogOpened($grid);
    $grid[sortingWidget($grid).widgetName]('openMultipleSortingDialog');
    await opened;
    return sortingDialog($grid);
}

/** Clicks a button of the dialog (Apply, Cancel, ×) and resolves once the dialog has closed. */
export async function closeSortingDialogWith($grid, $button) {
    const closed = waitForEvent($grid, sortingEvent($grid, 'modalDialogClosed'));
    await clickExactly($button);
    await closed;
}
