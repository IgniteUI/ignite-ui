// What the igGridGroupBy specs look at in the grid body: the group rows (`<tr data-grouprow="true">`)
// with their expander and text, the group summary rows (`<tr data-summaryrow="true">`) and the data
// rows between them. Keeping the markup knowledge here lets the specs read as behaviour.
import { userEvent } from 'vitest/browser';

/** Every row of the grid body: group rows, data rows and summary rows, in order. */
export function bodyRows($grid) {
    return $grid.children('tbody').children('tr');
}

/** The group rows, optionally only those of one level (0 is the outermost grouped column). */
export function groupRows($grid, level) {
    const $rows = bodyRows($grid).filter("[data-grouprow='true']");
    return level === undefined ? $rows : $rows.filter(`[data-glevel='${level}']`);
}

/** The data rows, without group and summary rows. */
export function recordRows($grid) {
    return bodyRows($grid).not("[data-grouprow='true'], [data-summaryrow='true']");
}

/** The group summary rows. */
export function summaryRows($grid) {
    return bodyRows($grid).filter("[data-summaryrow='true']");
}

/** The text of a group row, `Color: Black (4)` by default, with runs of white space collapsed. */
export function groupRowText(row) {
    return window.jQuery(row).children('td[data-gbsummary]').text().replace(/\s+/g, ' ').trim();
}

/** The texts of the group rows, optionally of one level. */
export function groupRowTexts($grid, level) {
    return groupRows($grid, level).map((_, row) => groupRowText(row)).get();
}

/** The cell with the expand/collapse button at the start of a group row. */
export function expanderCell(row) {
    return window.jQuery(row).children('td[gbexpandcell]');
}

/** The expand/collapse button (a `span.ui-iggrid-expandbutton`) of a group row. */
export function expandButton(row) {
    return expanderCell(row).find('.ui-iggrid-expandbutton');
}

/**
 * Whether a group row is expanded, checking all that shows it: `data-state`, `aria-expanded` and the
 * minus/plus icon. Returns `'expanded'`, `'collapsed'`, or a description of the mismatch.
 */
export function expansionState(row) {
    const $row = window.jQuery(row);
    const state = $row.attr('data-state');
    const aria = $row.attr('aria-expanded');
    const $button = expandButton($row);
    const icon = $button.hasClass('ui-icon-minus') ? 'minus' : $button.hasClass('ui-icon-plus') ? 'plus' : 'none';
    if (state === 'expanded' && aria === 'true' && icon === 'minus') {
        return 'expanded';
    }
    if (state === 'collapsed' && aria === 'false' && icon === 'plus') {
        return 'collapsed';
    }
    return `data-state=${state} aria-expanded=${aria} icon=${icon}`;
}

/**
 * Clicks the expander of a group row, the way a user expands or collapses a group. The grid renders
 * its rows again, so look the rows up again afterwards.
 */
export function toggleGroupRow(row) {
    return clickExactly(expanderCell(row), 'group-expander');
}

/** The group row with the given id (`data-id`, for example `Color:123456`). */
export function groupRowById($grid, id) {
    return groupRows($grid).filter((_, row) => row.getAttribute('data-id') === id);
}

/** The cell of a summary row (or a data row) for a column. */
export function cellOf(row, key) {
    const $row = window.jQuery(row);
    const gridId = $row.closest('table').attr('id');
    return $row.children(`td[aria-describedby='${gridId}_${key}']`);
}

/** The summaries in a summary row's cell for a column, one text per summary (`Count = 5`). */
export function summaryTexts(row, key) {
    return cellOf(row, key).children('div').map((_, div) => div.textContent).get();
}

/** The cell at the start of a summary row with the summary icon. */
export function summaryIconCell(row) {
    return window.jQuery(row).children('td.ui-iggrid-summaryiconcolumn');
}

/**
 * Clicks `element` with real input. Vitest finds the element again through a locator it builds from
 * the element's role and text, and for elements without text (the expander cell of a group row, the
 * header checkbox of igGridRowSelectors) that locator can match another element. A test id makes it
 * unambiguous. (Pull request #102 adds the same helper to the harness.)
 */
export async function clickExactly(element, testId = 'click-target', options = undefined) {
    const $element = window.jQuery(element);
    if (!$element.length) {
        throw new Error(`Nothing to click for "${testId}" (empty jQuery object).`);
    }
    $element.attr('data-testid', testId);
    try {
        await userEvent.click($element[0], options);
    } finally {
        $element.removeAttr('data-testid');
    }
}
