// igGridGroupBy with continuous row virtualization: the grid renders some of the group and record rows
// and the others as it scrolls, with collapsed groups, filters, group summaries and row selector
// numbers kept; expanding and collapsing groups with the mouse, the keyboard and the API; scrolling to
// the end with the mouse wheel; multi-column headers; and the rows rendered while nothing is grouped.
// GroupBy does not support fixed virtualization; grouping.spec.js checks that it says so.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createGrid, loadIgnite, nextFrame, press, waitForEvent } from '#harness';
import { evenStockColumns, invoiceColumns, invoices, stockColumns, stockGrid } from './data.js';
import {
    bodyRows, cellOf, expanderCell, expansionState, groupRowById, groupRows, groupRowText, recordRows, summaryRows,
    toggleGroupRow,
} from './group-rows.js';

const $ = await loadIgnite({
    modules: ['igGridGroupBy', 'igGridFiltering', 'igGridSelection', 'igGridRowSelectors', 'igGridMultiColumnHeaders'],
});

const CONTINUOUS = { rowVirtualization: true, virtualizationMode: 'continuous' };

/**
 * The vertical scrollbar of a grid with continuous virtualization (`#<id>_scrollContainer`; the
 * grid's scrollContainer method returns nothing in this mode).
 */
function scrollbar($grid) {
    return $(`#${$grid.attr('id')}_scrollContainer`)[0];
}

/** The element continuous virtualization scrolls the rendered rows in (`#<id>_displayContainer`). */
function displayContainer($grid) {
    return $(`#${$grid.attr('id')}_displayContainer`)[0];
}

/** Moves the scrollbar to `top`, as dragging its thumb does, and lets the grid handle the scroll. */
async function scrollTo($grid, top) {
    const bar = scrollbar($grid);
    const before = bar.scrollTop;
    bar.scrollTop = top;
    if (bar.scrollTop !== before) {
        // The browser fires scroll on the next frame; the grid's handler runs before this one.
        await waitForEvent(bar, 'scroll');
        await nextFrame();
    }
}

/**
 * Moves the scrollbar to its end, as dragging its thumb to the bottom does; again until it stays
 * there, at most `attempts` times. The grid changes the scrollbar's range when it renders rows of
 * another height (group rows, summary rows), so one move does not always reach the end.
 */
async function scrollToEnd($grid, attempts = 5) {
    const bar = scrollbar($grid);
    for (let i = 0; i < attempts && bar.scrollTop < bar.scrollHeight - bar.clientHeight - 1; i++) {
        await scrollTo($grid, bar.scrollHeight);
    }
}

/** The kind of every rendered row: the group row text, `record <id>` or `summary`. */
function rowKinds($grid) {
    return bodyRows($grid).map((_, row) => {
        if (row.getAttribute('data-grouprow') === 'true') {
            return groupRowText(row);
        }
        return row.getAttribute('data-summaryrow') === 'true' ? 'summary' : `record ${row.getAttribute('data-id')}`;
    }).get();
}

/** The expansion state of each group row. */
const expansionStates = ($grid) => groupRows($grid).map((_, row) => expansionState(row)).get();

/** The stock grid of the old page: 800 × 600 with continuous virtualization and `features`. */
function virtualStockGrid({ count = 200, features = [{ name: 'GroupBy' }], ...options } = {}) {
    return stockGrid({ count, features, ...CONTINUOUS, ...options });
}

describe('igGridGroupBy with continuous virtualization', () => {
    describe('rendering and scrolling', () => {
        it('renders the first groups, and the last group and record when scrolled to the end', async () => {
            const $grid = await virtualStockGrid();

            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            // One group per product, a group row and its record row each; only some are rendered.
            const kinds = rowKinds($grid);
            expect(kinds.length).toBeGreaterThan(10);
            expect(kinds.length).toBeLessThan(400);
            expect(kinds).toEqual(kinds.map((_, i) => (i % 2 ? `record ${(i - 1) / 2}` : `ID: ${i / 2} (1)`)));

            await scrollToEnd($grid);

            await expect.poll(() => rowKinds($grid).slice(-2)).toEqual(['ID: 199 (1)', 'record 199']);
        });

        it('keeps collapsed groups collapsed when their rows are rendered again after scrolling', async () => {
            const $grid = await virtualStockGrid();
            $grid.igGridGroupBy('groupByColumn', 'UnitsInStock');
            $grid.igGridGroupBy('groupByColumn', 'ProductDescription');

            // The values are text, so `Units In Stock 1` is followed by 10, 100, 101, …, 11.
            await toggleGroupRow(groupRows($grid, 0).eq(0));
            await toggleGroupRow(groupRows($grid, 0).eq(1));

            expect(rowKinds($grid).slice(0, 5)).toEqual([
                'Units in Stock: Units In Stock 0 (1)',
                'Units in Stock: Units In Stock 1 (1)',
                'Units in Stock: Units In Stock 10 (1)',
                'Product Description: Description 10 (1)',
                'record 10',
            ]);
            expect(expansionStates($grid).slice(0, 4)).toEqual(['collapsed', 'collapsed', 'expanded', 'expanded']);

            await scrollToEnd($grid);
            await expect.poll(() => rowKinds($grid).at(-1)).toBe('record 99');
            await scrollTo($grid, 0);

            await expect.poll(() => rowKinds($grid).slice(0, 5)).toEqual([
                'Units in Stock: Units In Stock 0 (1)',
                'Units in Stock: Units In Stock 1 (1)',
                'Units in Stock: Units In Stock 10 (1)',
                'Product Description: Description 10 (1)',
                'record 10',
            ]);
            expect(expansionStates($grid).slice(0, 4)).toEqual(['collapsed', 'collapsed', 'expanded', 'expanded']);
        });

        // Bug 229079: grouping a column with a template threw with virtualization.
        it('groups a column with a template and renders the template in its cells', async () => {
            const $grid = await virtualStockGrid({
                count: 100,
                width: '500px',
                columns: stockColumns().map((column) => (column.key === 'UnitPrice'
                    ? { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', template: '<span class="stock">${UnitsInStock}</span>' }
                    : column)),
            });

            expect(() => $grid.igGridGroupBy('groupByColumn', 'UnitPrice', null, 'desc')).not.toThrow();

            expect(rowKinds($grid).slice(0, 4)).toEqual([
                'Unit Price: 100099 (1)', 'record 99', 'Unit Price: 100098 (1)', 'record 98',
            ]);
            const $cell = cellOf($grid.igGrid('rowById', 99), 'UnitPrice');
            expect($cell.children('span.stock').text()).toBe('Units In Stock 99');
            expect($cell.text()).toBe('Units In Stock 99');
        });
    });

    describe('expanding and collapsing', () => {
        it('renders one collapsed group with initialExpand: false, and expands and collapses it with the mouse and the API', async () => {
            // InStock has no values, so all records are in one group.
            const $grid = await virtualStockGrid({
                features: [{
                    name: 'GroupBy', initialExpand: false, columnSettings: [{ columnKey: 'InStock', isGroupBy: true, dir: 'desc' }],
                }],
            });
            expect(rowKinds($grid)).toEqual(['In Stock: false (200)']);
            expect(expansionStates($grid)).toEqual(['collapsed']);
            const id = groupRows($grid).attr('data-id');

            await toggleGroupRow(groupRows($grid));

            let kinds = rowKinds($grid);
            expect(expansionStates($grid)).toEqual(['expanded']);
            expect(kinds.length).toBeGreaterThan(10);
            expect(kinds.length).toBeLessThan(201);
            expect(kinds).toEqual(kinds.map((_, i) => (i ? `record ${i - 1}` : 'In Stock: false (200)')));

            await scrollToEnd($grid);
            await expect.poll(() => rowKinds($grid).at(-1)).toBe('record 199');

            $grid.igGridGroupBy('collapse', id);

            expect(rowKinds($grid)).toEqual(['In Stock: false (200)']);
            expect(expansionStates($grid)).toEqual(['collapsed']);

            $grid.igGridGroupBy('expand', id);

            kinds = rowKinds($grid);
            expect(expansionStates($grid)).toEqual(['expanded']);
            expect(kinds.length).toBeGreaterThan(10);
            expect(kinds).toEqual(kinds.map((_, i) => (i ? `record ${i - 1}` : 'In Stock: false (200)')));
        });

        // Bug 223771: expanding a group after scrolling to the end of many groups scrolled the grid, and
        // the expanded group was out of view.
        it('keeps the last group in place when it is expanded at the end of the scrolled groups', async () => {
            const $grid = await virtualStockGrid({
                features: [{ name: 'GroupBy', initialExpand: false, columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }],
            });
            await scrollToEnd($grid);
            await expect.poll(() => rowKinds($grid).at(-1)).toBe('ID: 199 (1)');
            const id = groupRows($grid).last().attr('data-id');
            const { top } = groupRows($grid).last()[0].getBoundingClientRect();

            await toggleGroupRow(groupRows($grid).last());

            const $row = groupRowById($grid, id);
            expect(expansionState($row)).toBe('expanded');
            expect(Math.abs($row[0].getBoundingClientRect().top - top)).toBeLessThan(2);
            // The scrollbar has grown, so the group's record can be scrolled to.
            await scrollToEnd($grid);
            await expect.poll(() => rowKinds($grid).slice(-2)).toEqual(['ID: 199 (1)', 'record 199']);
        });
    });

    describe('with other features', () => {
        it('keeps a collapsed group collapsed while filters are applied and cleared (igGridFiltering)', async () => {
            const $grid = await virtualStockGrid({ count: 100, features: [{ name: 'GroupBy' }, { name: 'Filtering' }] });
            // Filters the products with a greater id, or clears the filter.
            const filter = (expr) => $grid.igGridFiltering('filter',
                expr === undefined ? [] : [{ fieldName: 'ProductID', cond: 'greaterThan', expr }]);
            const first = [
                'Units in Stock: Units In Stock 99 (1)', 'record 99', 'Units in Stock: Units In Stock 98 (1)', 'Units in Stock: Units In Stock 97 (1)',
            ];
            // The values are text: descending, `Units In Stock 99` comes first and `Units In Stock 0` last.
            $grid.igGridGroupBy('groupByColumn', 'UnitsInStock', null, 'desc');
            await toggleGroupRow(groupRows($grid).eq(1));
            expect(rowKinds($grid).slice(0, 4)).toEqual(first);

            filter(50);

            expect(rowKinds($grid).slice(0, 4)).toEqual(first);
            expect(expansionStates($grid).slice(0, 3)).toEqual(['expanded', 'collapsed', 'expanded']);

            filter(90);

            // Products 91…99, all of them rendered; 98 is still collapsed.
            expect(rowKinds($grid)).toEqual([99, 98, 97, 96, 95, 94, 93, 92, 91].flatMap((id) => (id === 98
                ? [`Units in Stock: Units In Stock ${id} (1)`]
                : [`Units in Stock: Units In Stock ${id} (1)`, `record ${id}`])));
            expect(expansionStates($grid)).toEqual(['expanded', 'collapsed', ...Array(7).fill('expanded')]);

            filter();

            expect(rowKinds($grid).slice(0, 4)).toEqual(first);
            expect(expansionStates($grid).slice(0, 3)).toEqual(['expanded', 'collapsed', 'expanded']);
            await scrollToEnd($grid);
            await expect.poll(() => rowKinds($grid).slice(-2)).toEqual(['Units in Stock: Units In Stock 0 (1)', 'record 0']);
            expect(expansionState(groupRows($grid).last())).toBe('expanded');
        });

        it('renders the summary row of a group when it is scrolled to, and of the group before it when that one is collapsed', async () => {
            const $grid = await virtualStockGrid({
                height: '500px',
                columns: evenStockColumns(),
                features: [{ name: 'GroupBy', groupSummaries: true }],
            });
            $grid.igGridGroupBy('groupByColumn', 'IsEven');
            expect(rowKinds($grid)[0]).toBe('Is Even: false (100)');
            expect(summaryRows($grid)).toHaveLength(0);

            await scrollToEnd($grid);

            // The rows end with the last record of the second group and its summary row.
            await expect.poll(() => rowKinds($grid).slice(-2)).toEqual(['record 198', 'summary']);
            expect(summaryRows($grid)).toHaveLength(1);
            const id = summaryRows($grid).attr('data-id').replace('_bottomSummary', '');
            expect(groupRowById($grid, id)).toHaveLength(0);

            $grid.igGridGroupBy('collapse', id);
            await scrollToEnd($grid);

            // The first group's summary row, then the collapsed second group.
            await expect.poll(() => rowKinds($grid).slice(-3)).toEqual(['record 199', 'summary', 'Is Even: true (100)']);
            expect(summaryRows($grid)).toHaveLength(1);
            expect(summaryRows($grid).attr('data-id').replace('_bottomSummary', '')).not.toBe(id);

            $grid.igGridGroupBy('ungroupAll');
            await scrollToEnd($grid);

            await expect.poll(() => rowKinds($grid).at(-1)).toBe('record 199');
            expect(summaryRows($grid)).toHaveLength(0);
            expect(groupRows($grid)).toHaveLength(0);
        });
    });

    describe('grids of invoices', () => {
        /** A grid of the 80 invoice lines, 100% × 400px, with continuous virtualization. */
        function invoicesGrid({ groupBy = {}, features = [], ...options } = {}) {
            return createGrid({
                autoGenerateColumns: false,
                autofitLastColumn: false,
                width: '100%',
                height: '400px',
                ...CONTINUOUS,
                columns: invoiceColumns(),
                dataSource: invoices(),
                features: [{ name: 'GroupBy', ...groupBy }, ...features],
                ...options,
            });
        }

        /** The ship and the extended price of each rendered row, or the text of a group row. */
        function invoiceRows($grid) {
            return bodyRows($grid).map((_, row) => (row.getAttribute('data-grouprow') === 'true'
                ? groupRowText(row)
                : `${cellOf(row, 'ShipName').text()} ${cellOf(row, 'ExtendedPrice').text()}`)).get();
        }

        /** The numbers the row selectors show for the rendered records. */
        function rowNumbers($grid) {
            return recordRows($grid).map((_, row) => Number($(row).children('th.ui-iggrid-rowselector-class')
                .children('.ui-iggrid-rowselector-row-number').text())).get();
        }

        /**
         * Turns the mouse wheel over the rows, a notch at a time, until the scrollbar stops moving, at
         * most `notches` times. At the end the rows can still move by a pixel back and forth.
         */
        async function wheelToEnd($grid, notches = 60) {
            const container = displayContainer($grid);
            const bar = scrollbar($grid);
            await userEvent.hover(container);
            for (let i = 0; i < notches; i++) {
                const before = bar.scrollTop;
                await userEvent.wheel(container, { delta: { y: 100 } });
                await nextFrame();
                if (Math.abs(bar.scrollTop - before) <= 2) {
                    return;
                }
            }
        }

        // Bug 223252 (with collapsed groups): the mouse wheel could not scroll a grouped grid to its end.
        it.each([0, 5])('scrolls to the last record of the last group with the mouse wheel, %i groups collapsed', async (collapsed) => {
            // The wheel scrolls 150px a notch (igScroll's wheelStep) rather than 50px, for fewer notches.
            const $grid = await invoicesGrid({ scrollSettings: { wheelStep: 150 } });
            $grid.igGridGroupBy('groupByColumn', 'ShipName');
            for (let i = 0; i < collapsed; i++) {
                await toggleGroupRow(groupRows($grid).eq(i));
            }
            expect(expansionStates($grid).slice(0, 6))
                .toEqual([...Array(collapsed).fill('collapsed'), ...Array(6 - collapsed).fill('expanded')]);

            await wheelToEnd($grid);

            // Ship T has the lines 19, 39, 59 and 79.
            expect(invoiceRows($grid).slice(-5)).toEqual([
                'ShipName: Ship T (4)', 'Ship T $600.00', 'Ship T $1,200.00', 'Ship T $1,800.00', 'Ship T $2,400.00',
            ]);
            const container = displayContainer($grid);
            expect(container.scrollHeight - container.clientHeight - container.scrollTop).toBeLessThan(3);
            const last = bodyRows($grid).last()[0].getBoundingClientRect();
            expect(Math.abs(last.bottom - container.getBoundingClientRect().bottom)).toBeLessThan(3);
        });

        // Bug 262631: with multi-column headers and virtualization, the text cell of a group row spanned the
        // wrong number of columns.
        it('spans the group row text over all columns with multi-column headers (igGridMultiColumnHeaders)', async () => {
            const columns = invoiceColumns();
            const $grid = await invoicesGrid({
                autofitLastColumn: true,
                columns: [...columns.slice(0, 4), { headerText: 'Ship Info', group: columns.slice(4) }],
                features: [{ name: 'MultiColumnHeaders' }],
            });

            $grid.igGridGroupBy('groupByColumn', 'ProductName');

            const $row = groupRows($grid).first();
            expect(groupRowText($row)).toBe('ProductName: Aniseed Syrup (8)');
            expect($row.children('td').eq(1).attr('colspan')).toBe('8');
        });

        // Bug 229291: expanding or collapsing a group with the keyboard moved the focus off its expander.
        it('keeps the focus on the expander of a group expanded and collapsed with the keyboard', async () => {
            const $grid = await invoicesGrid({ groupBy: { columnSettings: [{ columnKey: 'ShipName', isGroupBy: true }] } });
            $grid.igGrid('virtualScrollTo', 25);
            await nextFrame();
            // The first group row in view, no longer that of Ship A.
            const visible = displayContainer($grid).getBoundingClientRect();
            const $row = groupRows($grid).filter((_, row) => {
                const { top, bottom } = row.getBoundingClientRect();
                return top >= visible.top && bottom <= visible.bottom;
            }).first();
            expect(groupRowText($row)).not.toBe('ShipName: Ship A (4)');
            const id = $row.attr('data-id');
            // Focused the way Tab would focus it; the expander cell has a tabindex.
            expanderCell($row)[0].focus();

            await press('{Enter}');

            expect(expansionState(groupRowById($grid, id))).toBe('collapsed');
            expect(document.activeElement).toBe(expanderCell(groupRowById($grid, id))[0]);

            await press(' ');

            expect(expansionState(groupRowById($grid, id))).toBe('expanded');
            expect(document.activeElement).toBe(expanderCell(groupRowById($grid, id))[0]);
        });

        // Bug 229215: with RowSelectors, the row numbers were wrong in a grouped grid with virtualization.
        it('numbers the records across the groups, also after scrolling and filtering (igGridRowSelectors)', async () => {
            const widths = ['150px', '200px', '100px', '100px', '150px'];
            const $grid = await invoicesGrid({
                width: '500px',
                columns: invoiceColumns().slice(0, 5).map((column, i) => ({ ...column, width: widths[i] })),
                groupBy: { initialExpand: true },
                features: [{ name: 'Filtering' }, { name: 'Selection' }, { name: 'RowSelectors' }],
            });
            $grid.igGridGroupBy('groupByColumn', 'ShipName');

            let numbers = rowNumbers($grid);
            expect(numbers.length).toBeGreaterThan(4);
            expect(numbers).toEqual(numbers.map((_, i) => i + 1));

            await scrollToEnd($grid);

            await expect.poll(() => rowNumbers($grid).at(-1)).toBe(80);
            numbers = rowNumbers($grid);
            expect(numbers).toEqual(numbers.map((_, i) => 81 - numbers.length + i));

            // The lines 78 (Ship S, $2,370.00) and 79 (Ship T, $2,400.00).
            $grid.igGridFiltering('filter', [{ fieldName: 'ExtendedPrice', cond: 'greaterThan', expr: 2340 }]);

            expect(invoiceRows($grid)).toEqual(['ShipName: Ship S (1)', 'Ship S $2,370.00', 'ShipName: Ship T (1)', 'Ship T $2,400.00']);
            expect(rowNumbers($grid)).toEqual([1, 2]);
        });
    });

    // Bug 259106: with GroupBy and nothing grouped, the grid rendered too few rows to fill its height
    // when the last column's text wrapped.
    it('renders enough rows to fill the grid when nothing is grouped and the last column wraps', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '100%',
            height: '700px',
            ...CONTINUOUS,
            autoCommit: true,
            primaryKey: 'OrderID',
            columns: [
                { headerText: 'Order ID', key: 'OrderID', dataType: 'number', width: '0%', hidden: true },
                { headerText: 'Ship Country', key: 'ShipCountry', dataType: 'string', width: '150px' },
                { headerText: 'Order Date', key: 'OrderDate', dataType: 'date', width: '150px' },
                { headerText: 'Ship Name', key: 'ShipName', dataType: 'string', width: '150px' },
                { headerText: 'Ship City', key: 'ShipCity', dataType: 'string', width: '150px' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '150px' },
                { headerText: 'Discount', key: 'Discount', dataType: 'number', width: '150px' },
                { headerText: 'Address', key: 'City', dataType: 'string', width: '200px' },
            ],
            dataSource: Array.from({ length: 100 }, (_, id) => ({
                OrderID: id,
                City: 'LL001   増幅データ最大桁の外貨建外国債券返戻',
                OrderDate: '1997-10-03T00:00:00Z',
            })),
            features: [{ name: 'GroupBy' }],
        });

        const rows = bodyRows($grid).get();
        expect(rows.length).toBeLessThan(100);
        const rendered = rows.reduce((height, row) => height + row.getBoundingClientRect().height, 0);
        expect(rendered).toBeGreaterThan(displayContainer($grid).clientHeight);
    });
});
