// What the igGridHiding specs look at and act on: the header cells, the hidden-column indicators
// igGridHiding draws at the edge of a header next to hidden columns and the drop-down each of them
// opens, the hiding icon («) it puts in a header when it is the only feature there, the column
// chooser dialog and the column's feature chooser. Keeping the markup knowledge here lets the specs
// read as behaviour. The helpers work for an igTreeGrid with igTreeGridHiding as well (see `gridOf`
// and `hidingEvent`).
import { expect, vi } from 'vitest';
import { click, clickExactly, createGrid, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/** The hiding widget of the grid: igTreeGridHiding on an igTreeGrid, igGridHiding otherwise. */
function hidingWidget($grid) {
    return $grid.data('igTreeGridHiding') ? 'igTreeGridHiding' : 'igGridHiding';
}

/**
 * The full name of a hiding event (`columnHidden`) as the grid's hiding widget fires it:
 * `iggridhidingcolumnhidden`, or `igtreegridhidingcolumnhidden` on an igTreeGrid.
 */
export function hidingEvent($grid, name) {
    return `${hidingWidget($grid)}${name}`.toLowerCase();
}

/**
 * The grid most tests of the old page used: the eight product columns, 50px each, in a 400px by
 * 400px grid, with igGridHiding and the other `features`. Product ID is hidden and cannot be shown;
 * Product Name is hidden and can be.
 */
export function productsGrid({ features = [], ...options } = {}) {
    return createGrid({
        columns: productColumns(),
        fixedHeaders: true,
        autoGenerateColumns: false,
        dataSource: products(),
        width: '400px',
        height: '400px',
        features: [
            {
                name: 'Hiding',
                dropDownAnimationDuration: 0,
                columnChooserAnimationDuration: 0,
                columnSettings: [
                    { columnKey: 'ProductID', allowHiding: false, hidden: true },
                    { columnKey: 'Name', allowHiding: true, hidden: true },
                ],
            },
            ...features,
        ],
        ...options,
    });
}

/** The header cells of the first header row: the column headers of a grid without multi-column headers. */
function headerCells($grid) {
    return gridOf($grid).headersTable().children('thead').children('tr').not('[data-skip=true]').first()
        .children('th').not('[data-skip=true]');
}

/** The texts of the column headers, in order. */
export function headerTexts($grid) {
    return headerCells($grid).map((_, th) => th.querySelector('span.ui-iggrid-headertext').textContent).get();
}

/** The keys of the columns whose header has a hidden-column indicator on its `side` (`left` or `right`). */
export function indicatorKeys($grid, side) {
    const prefix = `${$grid.attr('id')}_`;
    return headerCells($grid).filter((_, th) => th.querySelector(`div[data-hiddencolindicator=${side}]`) !== null)
        .map((_, th) => th.id.slice(prefix.length)).get();
}

/**
 * The keys of the header cells that are shown, in every header row and in document order: a grid
 * with multi-column headers hides the cells of hidden columns instead of removing them.
 */
export function visibleHeaderKeys($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return gridOf($grid).headersTable().children('thead').children('tr').children('th[id]').filter(':visible')
        .map((_, th) => th.id.slice(prefix.length)).get();
}

/** The header cell of a column (or multi-column header). */
export function headerCell($grid, key) {
    return gridOf($grid).container().find(`th[id='${$grid.attr('id')}_${key}']`);
}

/** The number of cells in the first data row. */
export function cellCount($grid) {
    return $grid.children('tbody').children('tr').first().children('td').length;
}

/** The keys of the columns the grid's `columns` option marks hidden. */
export function hiddenKeys($grid) {
    return gridOf($grid).options.columns.filter((column) => column.hidden).map(({ key }) => key);
}

// The hidden-column indicators and their drop-downs.

/** The drop-down of hidden columns that is open, if any. */
export function openDropDown($grid) {
    return window.jQuery(`div[data-hiding-inddropdown='${$grid.attr('id')}']`).filter(':visible');
}

/** The texts of the hidden columns listed in the open drop-down. */
export function dropDownItemTexts($grid) {
    return openDropDown($grid).find('li.ui-iggrid-hiding-dropdown-ddlistitemicons')
        .map((_, li) => li.textContent).get();
}

/**
 * Clicks the hidden-column indicator on the `side` of a column's header and resolves once its
 * drop-down has opened. The indicator is a strip much taller than the header, which clips it, so
 * the click goes to the middle of the part inside the header.
 */
export async function openIndicatorDropDown($grid, key, side = 'left') {
    const th = headerCell($grid, key)[0];
    const strip = th.querySelector(`div[data-hiddencolindicator=${side}] > span`);
    const thBox = th.getBoundingClientRect();
    const stripBox = strip.getBoundingClientRect();
    // Every strip has the same title and no text, so only a test id finds this one.
    await clickExactly(strip, { position: { x: stripBox.width / 2, y: thBox.top + thBox.height / 2 - stripBox.top } });
    await vi.waitFor(() => {
        const $dropDown = openDropDown($grid);
        if ($dropDown.length !== 1 || $dropDown.data('isAnimating')) {
            throw new Error(`The hidden-column drop-down of ${key} did not open.`);
        }
    });
}

/** Clicks a hidden column in the open drop-down to show it again; resolves once it is shown. */
export async function showFromDropDown($grid, headerText) {
    const shown = waitForEvent($grid, hidingEvent($grid, 'columnShown'));
    const item = openDropDown($grid).find('li.ui-iggrid-hiding-dropdown-ddlistitemicons')
        .filter((_, li) => li.textContent === headerText);
    await click(item);
    await shown;
}

/** Clicks the hiding icon («) in a column's header; resolves once the column is hidden. */
export async function hideWithIcon($grid, key) {
    const hidden = waitForEvent($grid, hidingEvent($grid, 'columnHidden'));
    // Every icon has the same text, so only a test id finds this one.
    await clickExactly(headerCell($grid, key).find('a[data-hiding-indicator=true] > span'));
    await hidden;
}

// The column chooser.

/** The parts of the column chooser dialog of the grid. Each accessor queries the DOM afresh. */
export function columnChooser($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    return {
        dialog: () => $(`#${id}_hiding_modalDialog`),
        /** The item (`<li>`) of a column. */
        item: (key) => $(`#${id}_${key}_columnchooser_li`),
        /** The keys of the listed columns, in order. */
        keys: () => $(`#${id}_hiding_modalDialog`).find('li[id$=_columnchooser_li]')
            .map((_, li) => li.id.slice(id.length + 1, -'_columnchooser_li'.length)).get(),
        /** The Hide/Show link of a column's item: "Show" for a column that is (to be) hidden. */
        toggle: (key) => $(`#${id}_${key}_columnchooser_li`).find('span.ui-iggrid-columnchooser-hidebutton > a'),
        applyButton: () => $(`#${id}_hiding_modalDialog_footer_buttonok`),
        cancelButton: () => $(`#${id}_hiding_modalDialog_footer_buttoncancel`),
        resetButton: () => $(`#${id}_hiding_modalDialog_reset_button`),
    };
}

/** The Hide/Show texts of the listed columns, by key. */
export function toggleTexts($grid) {
    const chooser = columnChooser($grid);
    return Object.fromEntries(chooser.keys().map((key) => [key, chooser.toggle(key).text()]));
}

/**
 * Resolves once the column chooser dialog has finished opening. Start waiting before opening it.
 * igGridHiding's columnChooserOpened fires as the dialog starts to fade in, and until the dialog
 * widget has finished opening it ignores requests to close it (Apply applies but leaves it open),
 * so this waits for the dialog widget's own modalDialogOpened.
 */
export function columnChooserOpened($grid) {
    const $dialog = columnChooser($grid).dialog();
    const widget = $grid[hidingWidget($grid)]('option', 'dialogWidget');
    const prefix = $dialog[widget]('instance').widgetEventPrefix;
    return waitForEvent($dialog, `${prefix}modalDialogOpened`.toLowerCase());
}

/** Opens the column chooser with `showColumnChooser`; resolves once it has opened. */
export async function showColumnChooser($grid) {
    const opened = columnChooserOpened($grid);
    $grid[hidingWidget($grid)]('showColumnChooser');
    await opened;
}

/** Clicks the button and resolves once the column chooser has closed. */
export async function closeColumnChooserWith($grid, $button) {
    const closed = waitForEvent($grid, hidingEvent($grid, 'columnChooserClosed'));
    await click($button);
    await closed;
}

// The feature chooser.

/** Opens a column's feature chooser with its gear button; resolves once it is shown. */
export async function openFeatureChooser($grid, key) {
    const shown = waitForEvent(gridOf($grid).container(), 'iggridfeaturechooserpopovershown');
    await click(window.jQuery(`#${$grid.attr('id')}_featureChooser_headerButton_${key}`));
    await shown;
}

/** An item of a column's feature chooser, by feature (`'Hiding'`, `'ColumnChooser'`). */
export function featureChooserItem($grid, key, feature) {
    return window.jQuery(`#${$grid.attr('id')}_featurechooser_dd_li_${key}_${feature}`);
}

// The API.

/**
 * Calls a column hiding method (`hideColumn`, `showColumn`, `hideMultiColumns`, `showMultiColumns`)
 * of `widget` and resolves with what its callback receives, `{ columns, isHidden }`: the columns
 * hide and show after a timeout.
 */
export function callHidingMethod($grid, widget, method, columns) {
    return new Promise((resolve) => {
        $grid[widget](method, columns, (changed, isHidden) => resolve({ columns: changed, isHidden }));
    });
}

/** Waits until the column headers are `texts`. */
export async function expectHeaders($grid, texts) {
    await expect.poll(() => headerTexts($grid)).toEqual(texts);
}
