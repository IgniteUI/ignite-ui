// Scrolling igHierarchicalGrid: continuous row virtualization with expanded rows, and the mouse
// wheel over a grid whose rows were expanded.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { loadIgnite, nextFrame, waitForEvent } from '#harness';
import { transactions } from './data.js';
import { customersGrid, customersWithLayouts } from './grids.js';
import { childGridsRow, createHierarchicalGrid, expandRow, parentRows } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridSummaries', 'igGridPaging'] });

/**
 * The vertical scrollbar of a grid with continuous virtualization (`#<id>_scrollContainer`; the
 * grid's scrollContainer method returns nothing in this mode), and the height of the element in
 * it that sets the scrollbar's range.
 */
function virtualScrollbar($grid) {
    const $scrollbar = window.jQuery(`#${$grid.attr('id')}_scrollContainer`);
    return { $scrollbar, range: () => $scrollbar.children().first().height() };
}

/** The element continuous virtualization scrolls the rendered rows in. */
function displayContainer($grid) {
    return $grid.data('igGrid')._vdisplaycontainer()[0];
}

/**
 * Moves a scrollbar to its end, as dragging its thumb to the bottom does, and lets the grid handle
 * the scroll; again until the scrollbar stays at its end (the grid may change the scrollbar's
 * range when it renders other rows), at most `attempts` times.
 */
async function scrollToBottom($scrollbar, attempts = 5) {
    const scrollbar = $scrollbar[0];
    for (let i = 0; i < attempts; i++) {
        const before = scrollbar.scrollTop;
        scrollbar.scrollTop = scrollbar.scrollHeight;
        if (scrollbar.scrollTop === before) {
            return;
        }
        // The browser fires scroll on the next frame; the grid's handler runs before this one.
        await waitForEvent($scrollbar, 'scroll');
        await nextFrame();
    }
}

/** Transactions with their notes as child records (data.js), in a grid with continuous virtualization. */
function transactionsGrid(count) {
    return createHierarchicalGrid({
        width: 800,
        height: 500,
        dataSource: transactions(count),
        primaryKey: 'txnId',
        rowVirtualization: true,
        virtualizationMode: 'continuous',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        expandCollapseAnimations: false,
        columns: [
            { headerText: 'ID', key: 'txnId', dataType: 'number', width: '100px' },
            { headerText: 'x', key: 'search', dataType: 'string', unbound: true, width: '30px', template: "<input type='button' value='?'/>" },
            { headerText: 'Description', key: 'statementNarrative', dataType: 'string', width: '300px' },
            { headerText: 'Amount', key: 'amount', dataType: 'number', format: 'currency', width: '100px' },
            { headerText: 'Curr', key: 'currency', dataType: 'string', width: '90px' },
            { headerText: 'Transaction Date', key: 'transactionDate', dataType: 'date', width: '150px' },
        ],
        columnLayouts: [{
            key: 'notes',
            autoGenerateColumns: false,
            autofitLastColumn: false,
            primaryKey: 'noteid',
            width: '100%',
            height: '300px',
            columns: [
                { key: 'noteid', headerText: 'ID', dataType: 'number', width: '100px' },
                { key: 'txnId', headerText: 'Transaction', dataType: 'number', width: '100px' },
                { key: 'timestamp', headerText: 'When', dataType: 'string', width: '20%' },
                { key: 'user', headerText: 'By', dataType: 'string', width: '20%' },
                { key: 'text', headerText: 'Message', dataType: 'string' },
            ],
        }],
    });
}

describe('igHierarchicalGrid with continuous virtualization', () => {
    // Bugs 182885 (with animations) and 183389 (without): the scrollbar did not grow with the
    // child grids of the expanded rows.
    it.each([
        ['with', true],
        ['without', false],
    ])('grows the scrollbar with the child grids of the rows expanded %s animations', async (_, expandCollapseAnimations) => {
        const $grid = await customersWithLayouts({
            expandCollapseAnimations,
            animationDuration: 0,
            height: 200,
            rowVirtualization: true,
            virtualizationMode: 'continuous',
        });
        const { range } = virtualScrollbar($grid);
        const rows = parentRows($grid).get();
        expect(rows.length).toBeGreaterThan(1);

        for (const row of rows) {
            const before = range();
            await expandRow($grid, row);
            // The range grows by somewhat less than the height of the row's child grids
            // (CustomerAddresses and SalesPersons); see the pull request that added this test.
            const childGridsHeight = childGridsRow(window.jQuery(row)).outerHeight();
            expect(childGridsHeight).toBeGreaterThan(100);
            expect(range() - before).toBeGreaterThan(childGridsHeight / 2);
        }
    });

    // Known bug HGRID-VIRTUAL-EXPANDED-SCROLL, #134 (Tests/README.md): without expand animations,
    // the scrollbar grows by the height of a row's child grids without the separator between
    // them, which is added after it is measured. With enough rows expanded, the scrollbar ends
    // before the grid needs the records it has not rendered, and they cannot be scrolled to.
    it('scrolls to the last record after every rendered row was expanded without animations', async () => {
        const $grid = await customersWithLayouts({
            expandCollapseAnimations: false,
            height: 200,
            rowVirtualization: true,
            virtualizationMode: 'continuous',
        });
        const { $scrollbar } = virtualScrollbar($grid);
        const lastIndex = $grid.data('igGrid').dataSource.dataView().length - 1;
        const rows = parentRows($grid).get();
        // The grid renders some of the records; the others render as it scrolls.
        expect(Number(rows.at(-1).getAttribute('data-row-idx'))).toBeLessThan(lastIndex);
        for (const row of rows) {
            await expandRow($grid, row);
        }
        expect(parentRows($grid).filter('[aria-expanded="true"]')).toHaveLength(rows.length);

        await scrollToBottom($scrollbar);

        const $last = parentRows($grid).last();
        expect(Number($last.attr('data-row-idx'))).toBe(lastIndex);
        const visible = displayContainer($grid).getBoundingClientRect();
        const { top, bottom } = $last[0].getBoundingClientRect();
        expect(top).toBeGreaterThanOrEqual(visible.top - 1);
        expect(bottom).toBeLessThanOrEqual(visible.bottom + 1);
    });

    // Bug 229441: expanding a row after the grid was scrolled down threw, and the grid jumped.
    it('expands a row after the grid was scrolled down, and stays where it was', async () => {
        const $grid = await transactionsGrid(150);
        const { $scrollbar } = virtualScrollbar($grid);
        $scrollbar.scrollTop(2000);
        await expect.poll(() => Number(parentRows($grid).first().attr('data-row-idx'))).toBeGreaterThan(0);
        const scrollTop = $scrollbar.scrollTop();
        const visible = displayContainer($grid).getBoundingClientRect();
        // A rendered row with notes, inside the visible area.
        const $row = parentRows($grid).filter((_, row) => {
            const { top, bottom } = row.getBoundingClientRect();
            return top >= visible.top && bottom <= visible.bottom && row.firstElementChild.getAttribute('data-parent') === 'true';
        }).first();
        expect($row).toHaveLength(1);

        await expandRow($grid, $row);

        expect($row.attr('aria-expanded')).toBe('true');
        expect(childGridsRow($row).find('table[data-childgrid] > tbody > tr')).toHaveLength(2);
        expect($scrollbar.scrollTop()).toBe(scrollTop);
    });

    // Bug 222123: with no records, Summaries and Paging in the layouts and continuous
    // virtualization, the grid threw while it rendered.
    it('renders without records with Summaries, Paging and continuous virtualization', async () => {
        const $grid = await createHierarchicalGrid({
            width: '100%',
            height: '600px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            autoGenerateColumns: false,
            dataSource: [],
            responseDataKey: 'results',
            dataSourceType: 'json',
            caption: 'Orders By Employee',
            features: [{ name: 'Summaries' }, { name: 'Paging', pageSize: 5, type: 'local', inherit: true }],
            columns: [
                { key: 'EmployeeID', headerText: 'Employee ID', dataType: 'number', width: '0%', hidden: true },
                { key: 'FirstName', headerText: 'First Name', dataType: 'string', width: '20%' },
                { key: 'LastName', headerText: 'Last Name', dataType: 'string', width: '20%' },
                { key: 'Title', headerText: 'Title', dataType: 'string', width: '20%' },
                { key: 'Address', headerText: 'Address', dataType: 'string', width: '25%' },
                { key: 'City', headerText: 'City', dataType: 'string', width: '15%' },
            ],
            autoGenerateLayouts: false,
            columnLayouts: [{
                key: 'Orders',
                responseDataKey: 'results',
                width: '100%',
                autoGenerateColumns: false,
                primaryKey: 'OrderID',
                columns: [
                    { key: 'OrderID', headerText: 'Order ID', dataType: 'number', width: '20%' },
                    { key: 'ShipName', headerText: 'Ship Name', dataType: 'string', width: '80%' },
                ],
                features: [{ name: 'Summaries' }],
            }],
        });

        expect(parentRows($grid)).toHaveLength(0);
        expect($grid.data('igGridSummaries')).toBeDefined();
        expect($grid.data('igGridPaging')).toBeDefined();
    });
});

describe('igHierarchicalGrid scrolling', () => {
    // Bug 223526: after rows were expanded with the expand method, the mouse wheel could not
    // scroll to the bottom.
    it('scrolls to the bottom with the mouse wheel after rows were expanded with expand', async () => {
        const $grid = await customersGrid({ scrollSettings: { wheelStep: 15000 } });
        const scroller = window.jQuery(`#${$grid.attr('id')}_scroll`)[0];
        const initialHeight = scroller.scrollHeight;
        await Promise.all(parentRows($grid).get().map((row) => expandRow($grid, row)));
        expect(scroller.scrollHeight).toBeGreaterThan(initialHeight * 2);

        await userEvent.wheel($grid.igGrid('container')[0], { delta: { y: 100 } });

        await expect.poll(() => scroller.scrollTop).toBeGreaterThan(0);
        expect(scroller.scrollTop).toBeGreaterThanOrEqual(scroller.scrollHeight - scroller.clientHeight - 1);
        // The child grids of the last row end at the bottom of the scrolled area.
        const lastChildGrids = childGridsRow(parentRows($grid).last())[0].getBoundingClientRect();
        const area = scroller.getBoundingClientRect();
        expect(Math.abs(lastChildGrids.bottom - (area.top + scroller.clientHeight))).toBeLessThan(2);
    });
});
