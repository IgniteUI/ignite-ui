// The simple filtering UI of igGridFiltering: the filter row under the column headers, its filter
// editors and the condition drop-down each column's filter button opens. Keeping the markup
// knowledge here lets the specs read as behaviour.
//
// The filter row is `tr.ui-iggrid-filterrow` in the header. Each column has a cell
// (`td[aria-describedby="<grid id>_<key>"]`) that holds an igEditor on `span[data-filter-editor]` and,
// unless `renderFilterButton` is false, the filter button `#<grid id>_dd_<key>_button`. The grid has a
// single condition drop-down, `#<grid id>_filtering_dd`, that it fills for the column it opens for.
//
// The helpers work for an igTreeGrid with igTreeGridFiltering as well (see `gridOf` and
// `filteringEvent`); for a tree grid created on a `<div>`, pass the `<table>` it renders into.
import { clickExactly, type, waitForEvent } from '#harness';

const jq = () => window.jQuery;

/**
 * The igGrid instance of `$grid`. An igTreeGrid keeps its instance under the name igGrid too, but the
 * `$grid.igGrid(...)` bridge does not find it there, so the helpers call the instance's methods.
 */
function gridOf($grid) {
    return $grid.data('igGrid');
}

/**
 * The full name of a filtering event (`dataFiltered`) as the grid's filtering widget fires it:
 * `igtreegridfiltering…` on an igTreeGrid, `iggridfiltering…` otherwise.
 */
export function filteringEvent($grid, name) {
    return `${$grid.data('igTreeGridFiltering') ? 'igTreeGridFiltering' : 'igGridFiltering'}${name}`.toLowerCase();
}

/**
 * The `filterDropDownAnimationDuration` of the specs' grids, shorter than the default 500ms. It has
 * to outlast the click that opens the drop-down: when the opening animation ends inside the
 * mousedown handler (1ms does, and `filterDropDownAnimations: "none"` means 1ms), the drop-down
 * focuses its selected item, the browser then focuses the filter button the mouse went down on, and
 * the item's blur closes the drop-down again.
 */
export const DROP_DOWN_ANIMATION = 100;

/** The filter row (`<tr>`) of the grid's header. */
export function filterRow($grid) {
    return gridOf($grid).container().find('tr.ui-iggrid-filterrow');
}

/** The column's cell in the filter row. */
export function filterCell($grid, key) {
    return filterRow($grid).children(`td[aria-describedby="${$grid.attr('id')}_${key}"]`);
}

/** The element the column's filter editor (an igEditor) is created on. */
export function filterEditorElement($grid, key) {
    return filterCell($grid, key).find('span[data-filter-editor]');
}

/** The column's filter editor widget (igNumericEditor, igTextEditor, igDatePicker, …). */
export function filterEditor($grid, key) {
    return filterEditorElement($grid, key).data('provider').getEditor();
}

/** The text box of the column's filter editor. */
export function filterInput($grid, key) {
    return filterCell($grid, key).find('input.ui-igedit-input');
}

/** The column's filter button, which opens the condition drop-down. */
export function filterButton($grid, key) {
    return jq()(`#${$grid.attr('id')}_dd_${key}_button`);
}

/** The "Clear value" button of the column's filter editor. */
export function clearValueButton($grid, key) {
    return filterCell($grid, key).find('.ui-igedit-cleararea');
}

/** The condition drop-down of the grid (one for all columns). */
export function conditionDropDown($grid) {
    return jq()(`#${$grid.attr('id')}_filtering_dd`);
}

/** The items of the condition drop-down, "Clear Filter" first. */
export function conditionItems($grid) {
    return conditionDropDown($grid).find('ul').children('li');
}

/** The texts of the items of the condition drop-down. */
export function conditionTexts($grid) {
    return conditionItems($grid).map((_, li) => li.textContent.trim()).get();
}

/** The drop-down item with the given text. */
export function conditionItem($grid, text) {
    return conditionItems($grid).filter((_, li) => li.textContent.trim() === text);
}

/** The highlighted (selected) item of the condition drop-down. */
export function activeConditionItem($grid) {
    return conditionItems($grid).filter('.ui-iggrid-filterddlistitemactive');
}

/** Whether the condition drop-down is shown. */
export function conditionDropDownShown($grid) {
    return conditionDropDown($grid).is(':visible');
}

/** Clicks the column's filter button and resolves once the condition drop-down has opened. */
export async function openConditions($grid, key) {
    const opened = waitForEvent($grid, filteringEvent($grid, 'dropDownOpened'));
    await clickExactly(filterButton($grid, key));
    await opened;
}

/**
 * Clicks the drop-down item with the given text and resolves once the drop-down has closed. An item
 * that needs no value filters at once; one that does sets the column's condition.
 */
export async function clickCondition($grid, text) {
    const item = conditionItem($grid, text);
    if (!item.length) {
        throw new Error(`The drop-down has no "${text}": ${conditionTexts($grid).join(', ')}`);
    }
    const closed = waitForEvent($grid, filteringEvent($grid, 'dropDownClosed'));
    await clickExactly(item);
    await closed;
}

/** Opens the column's condition drop-down and clicks the condition with the given text. */
export async function chooseCondition($grid, key, text) {
    await openConditions($grid, key);
    await clickCondition($grid, text);
}

/** Types into the column's filter editor and resolves once the grid has filtered. */
export async function typeFilter($grid, key, text) {
    const filtered = waitForEvent($grid, filteringEvent($grid, 'dataFiltered'));
    await type(filterInput($grid, key), text);
    await filtered;
}

/** The "… matching records" summary in the grid's footer. */
export function filterSummary($grid) {
    return gridOf($grid).container().find('span.ui-iggrid-results');
}

/** The filtering expressions the grid's data source holds. */
export function appliedExpressions($grid) {
    return $grid.data('igGrid').dataSource.settings.filtering.expressions;
}
