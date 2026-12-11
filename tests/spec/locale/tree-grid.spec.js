// igTreeGrid and its features in other languages, with the resources of seven languages loaded side by
// side: the titles of the expanders, igTreeGridUpdating's add row and add child button,
// igTreeGridFiltering's advanced filter dialog, and igTreeGridPaging's pager and context row, in a
// tree grid created with the `language` option and after the option changes at runtime. Every text
// is read from the loaded resources of that language and checked where the user sees it.
import { describe, expect, it } from 'vitest';
import { clickExactly, hover, waitForEvent } from '#harness';
import { dialogButton, filterDialog } from '../grid/filtering/filter-dialog.js';
import { pager } from '../grid/paging/pager.js';
import { clickExpander, employeesTreeGrid, expander, row, treeGridOf } from '../treegrid/treegrid.js';
import { loadLanguages, texts } from './locale.js';

const $ = await loadLanguages({ modules: ['igTreeGridUpdating', 'igTreeGridFiltering', 'igTreeGridPaging'] });

/** The languages every case runs in: Japanese ships with English (CLAUDE.md), Bulgarian is the language of the old page. */
const LANGUAGES = [
    { name: 'Japanese', language: 'ja' },
    { name: 'Bulgarian', language: 'bg' },
];

const id = ($grid) => $grid.attr('id');
const expanderTitle = ($grid, recordId) => expander(row($grid, recordId)).attr('title');

/** igTreeGridUpdating's add row in the header. */
const addRow = ($grid) => treeGridOf($grid).headersTable().find('tr[data-add-row]').children('td');

/** The button igTreeGridUpdating shows on a hovered row to add a child row to it. */
const addChildButton = ($grid) => $(`#${id($grid)}_updating_add_child_hover`);

/** Hovers a row's first data cell and checks that the add child button shows. */
async function showAddChildButton($grid, recordId) {
    await hover(row($grid, recordId).children('td').first());
    expect(addChildButton($grid).is(':visible'), 'the add child button').toBe(true);
}

/** Clicks the column's filter button and resolves once the advanced filter dialog has opened. */
async function openFilterDialog($grid, key) {
    const opened = waitForEvent($grid, 'igtreegridfilteringfilterdialogopened');
    await clickExactly(dialogButton($grid, key));
    await opened;
}

/** The caption of the advanced filter dialog and the two texts around its ALL / ANY drop-down. */
function filterDialogTexts($grid) {
    const $dialog = filterDialog($grid);
    return {
        caption: $dialog.find('span.ui-dialog-title').text(),
        conditions: $dialog.find('div.ui-iggrid-filterdialogaddcondition').children('span').map((_, span) => span.textContent).get(),
    };
}

/** What `filterDialogTexts` should give in `language`. */
function expectedFilterDialogTexts(language) {
    const t = texts(language, 'TreeGridFiltering');
    return { caption: t('filterDialogCaptionLabel'), conditions: [t('filterDialogConditionLabel1'), t('filterDialogConditionLabel2')] };
}

/**
 * igTreeGridPaging's context row: `<tr data-treegrid-contextrow>` in the header, with the element that
 * shows the parent of the first record on the page, or the root text when the first record is a root.
 */
const contextRowContent = ($grid) => treeGridOf($grid).headersTable().children('thead')
    .children('tr[data-treegrid-contextrow]').find('[data-treegrid-contextrow-content]');

/** Resolves the next time igTreeGridPaging has rendered the context row, which it does on a timer. */
const contextRowRendered = ($grid) => waitForEvent($grid, 'igtreegridpagingcontextrowrendered');

/** The titles of the first, previous, next and last page buttons. */
const pagerTitles = ($grid) => ['first', 'prev', 'next', 'last'].map((name) => pager($grid).button(name).attr('title'));

/** What `pagerTitles` should give in `language`. */
function expectedPagerTitles(language) {
    const t = texts(language, 'TreeGridPaging');
    return [t('firstPageTooltip'), t('prevPageTooltip'), t('nextPageTooltip'), t('lastPageTooltip')];
}

/**
 * A tree grid of the employees, all rows expanded, in pages of five records of every level with a
 * context row that shows the parent of a page's first record. Resolves once the context row is rendered.
 */
async function pagedTreeGrid(options = {}) {
    let rendered;
    const contextRow = new Promise((resolve) => { rendered = resolve; });
    const $grid = await employeesTreeGrid({
        ...options,
        features: [...(options.features ?? []), { name: 'Paging', mode: 'allLevels', pageSize: 5, contextRowMode: 'parent' }],
    }, { on: { igtreegridpagingcontextrowrendered: () => rendered() } });
    await contextRow;
    return $grid;
}

describe('igTreeGrid in other languages', () => {
    it.each(LANGUAGES)('titles the expanders in $name, in a tree grid created in it', async ({ language }) => {
        // Collapsed from the start: the rows under a record are rendered when it first expands.
        const $grid = await employeesTreeGrid({ language, initialExpandDepth: 0 });
        const t = texts(language, 'TreeGrid');
        expect(expanderTitle($grid, 0), 'a collapsed row').toBe(t('expandTooltip'));

        await clickExpander($grid, row($grid, 0));
        expect(expanderTitle($grid, 0), 'the row once expanded').toBe(t('collapseTooltip'));
        expect(expanderTitle($grid, 4), 'a child row rendered when its parent expanded').toBe(t('expandTooltip'));

        await clickExpander($grid, row($grid, 0));
        expect(expanderTitle($grid, 0), 'the row once collapsed').toBe(t('expandTooltip'));
    });

    it.each(LANGUAGES)('shows the add row and titles the add child button of igTreeGridUpdating in $name', async ({ language }) => {
        const $grid = await employeesTreeGrid({ language, features: [{ name: 'Updating' }] });
        const t = texts(language, 'TreeGridUpdating');
        expect([addRow($grid).text(), addRow($grid).attr('title')]).toEqual([t('addRowLabel'), t('addRowTooltip')]);

        await showAddChildButton($grid, 0);

        expect(addChildButton($grid).attr('title')).toBe(t('addChildTooltip'));
    });

    it.each(LANGUAGES)('shows the advanced filter dialog of igTreeGridFiltering in $name', async ({ language }) => {
        const $grid = await employeesTreeGrid({ language, features: [{ name: 'Filtering', mode: 'advanced' }] });

        await openFilterDialog($grid, 'employeeID');

        expect(filterDialogTexts($grid)).toEqual(expectedFilterDialogTexts(language));
    });

    it.each(LANGUAGES)('titles the pager and the context row of igTreeGridPaging in $name', async ({ language }) => {
        const $grid = await pagedTreeGrid({ language });
        const t = texts(language, 'TreeGridPaging');

        expect(pagerTitles($grid)).toEqual(expectedPagerTitles(language));
        // The first record of the first page is a root, so the context row shows the root text.
        expect([contextRowContent($grid).text(), contextRowContent($grid).attr('title')]).toEqual([t('contextRowRootText'), t('contextRowRootText')]);
    });

    it.each(LANGUAGES)('shows the tree grid and its features in $name after the language changes to it', async ({ language }) => {
        const $grid = await pagedTreeGrid({ features: [{ name: 'Updating' }, { name: 'Filtering', mode: 'advanced' }] });
        const en = texts('en', 'TreeGrid');
        expect([expanderTitle($grid, 0), addRow($grid).attr('title'), contextRowContent($grid).attr('title')])
            .toEqual([en('collapseTooltip'), texts('en', 'TreeGridUpdating')('addRowTooltip'), texts('en', 'TreeGridPaging')('contextRowRootText')]);

        const rendered = contextRowRendered($grid);
        $grid.igTreeGrid('option', 'language', language);
        await rendered;

        const t = texts(language, 'TreeGrid');
        const updating = texts(language, 'TreeGridUpdating');
        const paging = texts(language, 'TreeGridPaging');
        expect(expanderTitle($grid, 0), 'an expanded row').toBe(t('collapseTooltip'));
        expect([addRow($grid).text(), addRow($grid).attr('title')], 'the add row').toEqual([updating('addRowLabel'), updating('addRowTooltip')]);
        expect(pagerTitles($grid), 'the pager').toEqual(expectedPagerTitles(language));
        expect([contextRowContent($grid).text(), contextRowContent($grid).attr('title')], 'the context row')
            .toEqual([paging('contextRowRootText'), paging('contextRowRootText')]);

        await showAddChildButton($grid, 0);
        expect(addChildButton($grid).attr('title'), 'the add child button').toBe(updating('addChildTooltip'));
        await clickExpander($grid, row($grid, 0));
        expect(expanderTitle($grid, 0), 'the row once collapsed').toBe(t('expandTooltip'));
        await openFilterDialog($grid, 'employeeID');
        expect(filterDialogTexts($grid), 'the advanced filter dialog').toEqual(expectedFilterDialogTexts(language));
    });
});
