// igTreeGridPaging's context row: with contextRowMode breadcrumb or parent, a row in the header shows
// where the first record of the page sits in the hierarchy: the root text on a page that starts with a
// root record, else the breadcrumb of the record's ancestors and the record itself, or its parent
// record's values. It is rendered after a timeout once the rows of a page are, and can be rendered
// by renderContextRowFunc instead, or looked up and created with getContextRow and
// getContextRowTextArea.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { contextRow, contextRowContent, contextRowRendered, dataCells, employeesTreeGrid, shownIds, tasksTreeGrid } from './treegrid.js';

await loadIgnite({ modules: ['igTreeGridPaging', 'igTreeGridSelection', 'igTreeGridRowSelectors'] });

/**
 * A tree grid of the tasks, four records to a page with mode allLevels: the first page starts with
 * the root task 0, the second with task 4, a child of task 0 (Project Plan > Collect a feedback).
 * Resolves once the context row of the first page is rendered, unless `waitForContextRow` is false.
 */
async function tasksGrid(paging, { waitForContextRow = true } = {}) {
    let rendered;
    const $grid = await tasksTreeGrid({
        width: '800px',
        features: [{ name: 'Paging', mode: 'allLevels', pageSize: 4, ...paging }],
    }, { on: { igtreegridpagingcontextrowrendered: () => { rendered = true; } } });
    if (waitForContextRow) {
        await expect.poll(() => rendered, { message: 'context row of the first page rendered', timeout: 5000 }).toBe(true);
    }
    return $grid;
}

/** Goes to page `index` (0-based) with the API and resolves once its context row is rendered. */
async function goToPage($grid, index) {
    const rendered = contextRowRendered($grid);
    $grid.igTreeGridPaging('pageIndex', index);
    await rendered;
}

/** The texts of the cells of the context row in parent mode. */
const contextRowTexts = ($grid) => contextRow($grid).children('td').map((_, td) => td.textContent).get();

describe('igTreeGridPaging context row in breadcrumb mode', () => {
    it('shows the root text on the first page and the primary keys of the first record and its ancestors on the next one', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb' });
        expect(contextRow($grid)).toHaveLength(1);
        expect(contextRowContent($grid).text()).toBe('Root');

        await goToPage($grid, 1);

        expect(shownIds($grid)).toEqual([4, 5, 8, 9]);
        expect(contextRowContent($grid).text()).toBe('0 > 4');
    });

    it('shows the values of breadcrumbKey in the breadcrumb', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb', breadcrumbKey: 'tasks' });
        expect(contextRowContent($grid).text()).toBe('Root');

        await goToPage($grid, 1);

        expect(contextRowContent($grid).text()).toBe('Project Plan > Collect a feedback');
    });

    it('separates the breadcrumb with breadcrumbDelimiter', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb', breadcrumbKey: 'tasks', breadcrumbDelimiter: ' ibn ' });

        await goToPage($grid, 1);

        expect(contextRowContent($grid).text()).toBe('Project Plan ibn Collect a feedback');
    });

    it('shows locale.contextRowRootText on a page that starts with a root record', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb', breadcrumbKey: 'tasks', locale: { contextRowRootText: 'I am Groot!' } });

        expect(contextRowContent($grid).text()).toBe('I am Groot!');
    });

    it('shows locale.contextRowLoadingText until the breadcrumb is rendered', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb', breadcrumbKey: 'tasks', locale: { contextRowLoadingText: 'Reloading...' } });
        // The loading text shows only with at least rowsToShowLoadingMessage records (300000 by
        // default); the old page lowered it on the prototype for the whole page.
        $grid.data('igTreeGridPaging').rowsToShowLoadingMessage = 0;

        const rendered = contextRowRendered($grid);
        $grid.igTreeGridPaging('pageIndex', 1);
        expect(contextRowContent($grid).text()).toBe('Reloading...');
        await rendered;

        expect(contextRowContent($grid).text()).toBe('Project Plan > Collect a feedback');
    });

    it('renders the context row with renderContextRowFunc: the html it returns, or what it puts in the text area', async () => {
        const calls = [];
        // The old page's function: the names and levels of the first record and its ancestors, or
        // "Root", which it puts in the text area itself, for a root record.
        const renderContextRowFunc = (dataRow, $textArea, parents, mode) => {
            calls.push({ id: dataRow.employeeID, mode, parents: parents && parents.map(({ row }) => row.employeeID) });
            if (!parents) {
                return '';
            }
            if (parents.length === 1) {
                $textArea.html('Root');
                return undefined;
            }
            return parents.map(({ row, level }) => `${row.firstName} - ${row.lastName}(${level})`).join(' | ');
        };
        let rendered;
        const $grid = await employeesTreeGrid({
            width: '600px',
            features: [{ name: 'Paging', mode: 'allLevels', pageSize: 2, currentPageIndex: 1, contextRowMode: 'breadcrumb', renderContextRowFunc }],
        }, { on: { igtreegridpagingcontextrowrendered: () => { rendered = true; } } });

        // The second page starts with Anne (8), under Janet (4), under Andrew (0).
        await expect.poll(() => rendered, { timeout: 5000 }).toBe(true);
        expect(shownIds($grid)).toEqual([8, 9]);
        expect(contextRowContent($grid).html()).toBe('Andrew - Fuller(0) | Janet - Leverling(1) | Anne - Dodsworth(2)');

        // No contextRowRendered when the function renders the context row itself.
        $grid.igTreeGridPaging('pageIndex', 0);
        await expect.poll(() => contextRowContent($grid).html(), { timeout: 5000 }).toBe('Root');
        expect(calls).toEqual([
            { id: 8, mode: 'loading', parents: null }, { id: 8, mode: 'breadcrumb', parents: [0, 4, 8] },
            { id: 0, mode: 'loading', parents: null }, { id: 0, mode: 'breadcrumb', parents: [0] },
        ]);
    });
});

describe('igTreeGridPaging context row in parent mode', () => {
    it('shows the values of the parent of the first record, with the context row icon instead of the expander container', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'parent' });
        expect(contextRowContent($grid).text(), 'first page').toBe('Root');

        await goToPage($grid, 1);

        expect(contextRowTexts($grid)).toEqual(['0', 'Project Plan', '6/2/2014', '8/22/2014', '60d', '32%']);
        expect(contextRow($grid).find('span[data-expandcell-indicator]').attr('class')).toBe('ui-igtreegrid-contextrow-icon ui-icon ui-icon-bookmark');
    });

    // Bug 243595: with row selectors, the row selector cell of the context row showed a checkbox.
    it('leaves the row selector cell of the context row empty', async () => {
        let rendered;
        const $grid = await employeesTreeGrid({
            width: '600px',
            features: [
                { name: 'Paging', mode: 'allLevels', pageSize: 5, contextRowMode: 'parent' },
                { name: 'Selection' },
                { name: 'RowSelectors', enableCheckBoxes: true },
            ],
        }, { on: { igtreegridpagingcontextrowrendered: () => { rendered = true; } } });
        await expect.poll(() => rendered, { timeout: 5000 }).toBe(true);

        await goToPage($grid, 1);

        // The second page starts with Laura (5), whose parent is Andrew (0).
        expect(shownIds($grid)).toEqual([5, 6, 7, 1, 2]);
        expect(dataCells(contextRow($grid)).map((_, td) => td.textContent).get()).toEqual(['0', 'Andrew', 'Fuller', '-']);
        const $selectorCell = contextRow($grid).children('th');
        expect($selectorCell).toHaveLength(1);
        expect($selectorCell.html()).toBe('');
    });
});

describe('igTreeGridPaging getContextRow and getContextRowTextArea', () => {
    it('returns the context row with getContextRow', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb' });

        const $row = $grid.igTreeGridPaging('getContextRow');

        expect($row).toHaveLength(1);
        expect($row[0]).toBe(contextRow($grid)[0]);
        expect($row[0].tagName).toBe('TR');
    });

    it('creates the context row with getContextRow when its rendering was cancelled', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb', contextRowRendering: (event) => event.preventDefault() }, { waitForContextRow: false });
        expect(contextRow($grid), 'context row after a cancelled rendering').toHaveLength(0);

        const $row = $grid.igTreeGridPaging('getContextRow');

        expect(contextRow($grid)).toHaveLength(1);
        expect($row[0]).toBe(contextRow($grid)[0]);
    });

    it('returns the text area of the context row with getContextRowTextArea', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb' });

        const $textArea = $grid.igTreeGridPaging('getContextRowTextArea');

        expect($textArea).toHaveLength(1);
        expect($textArea[0]).toBe(contextRowContent($grid)[0]);
        expect($textArea.text()).toBe('Root');
    });

    it('creates the text area again with getContextRowTextArea after it was removed', async () => {
        const $grid = await tasksGrid({ contextRowMode: 'breadcrumb' });
        contextRowContent($grid).remove();
        expect(contextRowContent($grid)).toHaveLength(0);

        const $textArea = $grid.igTreeGridPaging('getContextRowTextArea');

        expect(contextRowContent($grid)).toHaveLength(1);
        expect($textArea[0]).toBe(contextRowContent($grid)[0]);
        expect($textArea[0].closest('tr')).toBe(contextRow($grid)[0]);
    });
});
