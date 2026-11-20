// igGridGroupBy group summaries (`groupSummaries`): the summary row under each group, which summaries
// it shows for which columns, how they are labelled and formatted, and how the summary rows get along
// with other grid features.
import { describe, expect, it } from 'vitest';
import { createGrid, delay, hover, loadIgnite, mount } from '#harness';
import { carSaleColumns, carSales, categories, salesGrid, timedColumns, timedProducts } from './data.js';
import {
    bodyRows, cellOf, clickExactly, groupRows, groupRowText, summaryIconCell, summaryRows, summaryTexts,
} from './group-rows.js';
import { childGrid, toggleHierarchicalRow } from './hierarchical-rows.js';

const $ = await loadIgnite({
    modules: [
        'igGridGroupBy', 'igGridColumnMoving', 'igGridHiding', 'igGridResizing', 'igGridSummaries', 'igGridCellMerging',
        'igGridTooltips', 'igHierarchicalGrid',
    ],
});

const KEYS = carSaleColumns().map(({ key }) => key);
const STRING_KEYS = ['SalesEmployee', 'InvoiceNumber', 'State', 'City', 'ExisitingCustomer'];

/** The text of each summary cell of a row, by column key. */
function summaryCellTexts(row) {
    return Object.fromEntries(KEYS.map((key) => [key, cellOf(row, key).text()]));
}

/** The summary cells of a row, without the icon cell at its start. */
function summaryCells(row) {
    return $(row).children('td').not('.ui-iggrid-summaryiconcolumn');
}

/** The car sales columns without the currency format of `Price`. */
function unformattedColumns(options) {
    return carSaleColumns(options).map(({ format, ...column }) => column);
}

/** Summaries of the existing (`N`, first) and new (`Y`) customers, with `ExisitingCustomer` grouped. */
function customersGrid({ groupBy = {}, columnSettings = [], ...options } = {}) {
    return salesGrid({
        groupBy: {
            initialExpand: true,
            groupSummaries: true,
            columnSettings: [{ columnKey: 'ExisitingCustomer', isGroupBy: true }, ...columnSettings],
            ...groupBy,
        },
        ...options,
    });
}

describe('igGridGroupBy group summaries', () => {
    describe('which summaries show', () => {
        it('shows count for text columns and count, min, max, sum and average for the others with groupSummaries: true', async () => {
            const $grid = await salesGrid({ groupBy: { groupSummaries: true } });

            $grid.igGridGroupBy('groupByColumn', 'State');

            // Alabama: five sales between $13,802 and $149,669, from 2/15/2015 to 1/15/2017.
            const $row = summaryRows($grid).first();
            expect(summaryIconCell($row).attr('title')).toBe('Summary for State: Alabama');
            for (const key of STRING_KEYS) {
                expect(summaryTexts($row, key), key).toEqual(['Count = 5']);
            }
            expect(summaryTexts($row, 'Price')).toEqual([
                'Count = 5', 'Min = $13,802.00', 'Max = $149,669.00', 'Sum = $375,116.00', 'Avg = $75,023.20',
            ]);
            expect(summaryTexts($row, 'OrderDate')).toEqual(['Count = 5', 'Min = 2/15/2015', 'Max = 1/15/2017']);
        });

        it('renders no summary rows with groupSummaries: []', async () => {
            const $grid = await salesGrid({ groupBy: { groupSummaries: [] } });

            $grid.igGridGroupBy('groupByColumn', 'State');

            expect(groupRows($grid)).toHaveLength(3);
            expect(summaryRows($grid)).toHaveLength(0);
        });

        it.each([
            ['by default', {}],
            ['with groupSummaries: []', { groupSummaries: [] }],
        ])('shows only the summaries of a column that sets groupSummaries, %s', async (_, groupBy) => {
            const $grid = await salesGrid({
                groupBy: { ...groupBy, columnSettings: [{ columnKey: 'SalesEmployee', groupSummaries: [{ summaryFunction: 'Count' }] }] },
            });

            $grid.igGridGroupBy('groupByColumn', 'State');

            const texts = summaryCellTexts(summaryRows($grid).first());
            expect(texts).toEqual({ SalesEmployee: 'Count = 5', InvoiceNumber: '', State: '', City: '', ExisitingCustomer: '', Price: '', OrderDate: '' });
        });

        it('shows no summaries for a column with groupSummaries: false', async () => {
            const $grid = await customersGrid({ columnSettings: [{ columnKey: 'ExisitingCustomer', isGroupBy: true, groupSummaries: false }] });

            expect(summaryRows($grid)).toHaveLength(2);
            for (const row of summaryRows($grid).get()) {
                expect(cellOf(row, 'ExisitingCustomer').html()).toBe('');
                for (const key of KEYS.filter((k) => k !== 'ExisitingCustomer')) {
                    expect(cellOf(row, key).html(), key).not.toBe('');
                }
            }
        });

        it('renders no summary rows with groupSummaries: false, also for a column with false', async () => {
            const $grid = await customersGrid({
                groupBy: { groupSummaries: false },
                columnSettings: [{ columnKey: 'ExisitingCustomer', isGroupBy: true, groupSummaries: false }],
            });

            expect(groupRows($grid)).toHaveLength(2);
            expect(summaryRows($grid)).toHaveLength(0);
        });

        it.each([
            ['with columns', {}],
            // Bug 240465: no summaries were rendered with autoGenerateColumns.
            ['with autoGenerateColumns', { autoGenerateColumns: true, columns: [] }],
        ])('shows the default summaries of the only column with groupSummaries: true, %s', async (_, options) => {
            const $grid = await customersGrid({
                groupBy: { groupSummaries: false },
                columnSettings: [{ columnKey: 'ExisitingCustomer', isGroupBy: true, groupSummaries: true }],
                ...options,
            });

            expect(summaryRows($grid)).toHaveLength(2);
            expect(summaryRows($grid).map((_, row) => summaryCells(row).length).get()).toEqual([7, 7]);
            expect(summaryRows($grid).map((_, row) => summaryTexts(row, 'ExisitingCustomer')).get()).toEqual(['Count = 7', 'Count = 5']);
            for (const row of summaryRows($grid).get()) {
                for (const key of KEYS.filter((k) => k !== 'ExisitingCustomer')) {
                    expect(cellOf(row, key).html(), key).toBe('');
                }
            }
        });

        it('applies a summary of the top-level groupSummaries to every column', async () => {
            const $grid = await customersGrid({ groupBy: { groupSummaries: [{ summaryFunction: 'Count' }] } });

            expect(summaryCellTexts(summaryRows($grid).first())).toEqual(Object.fromEntries(KEYS.map((key) => [key, 'Count = 7'])));
        });

        it('shows a top-level summary only for the columns it applies to, and the defaults of a column with true', async () => {
            const $grid = await customersGrid({
                groupBy: { groupSummaries: [{ summaryFunction: 'Min' }] },
                columnSettings: [{ columnKey: 'Price', groupSummaries: true }],
            });

            expect(summaryRows($grid)).toHaveLength(2);
            for (const row of summaryRows($grid).get()) {
                expect(summaryTexts(row, 'Price')).toHaveLength(5);
                // Min has no meaning for text.
                expect(summaryTexts(row, 'OrderDate')).toEqual([expect.stringMatching(/^Min = /)]);
                for (const key of STRING_KEYS) {
                    expect(cellOf(row, key).html(), key).toBe('');
                }
            }
        });
    });

    describe('labels, templates and formats', () => {
        /** Count for the text columns from the top level, with a label in place of the value. */
        const mainLevel = [{ summaryFunction: 'Count', label: 'Main level', summaryTemplate: '{label}' }];

        it('takes the label, template and format of each summary, the column settings over the top level', async () => {
            const $grid = await salesGrid({
                groupBy: {
                    groupSummaries: mainLevel,
                    columnSettings: [
                        { columnKey: 'SalesEmployee', groupSummaries: [{ summaryFunction: 'Count' }] },
                        { columnKey: 'InvoiceNumber', groupSummaries: [{ summaryFunction: 'Count', label: 'Column settings', summaryTemplate: '{label}' }] },
                        { columnKey: 'Price', groupSummaries: [{ summaryFunction: 'Sum', label: 'Revenue: ', format: 'number' }] },
                        { columnKey: 'OrderDate', groupSummaries: [{ summaryFunction: 'Min', label: 'Min = ' }] },
                    ],
                },
            });

            $grid.igGridGroupBy('groupByColumn', 'State');

            const $row = summaryRows($grid).first();
            expect(summaryIconCell($row).attr('title')).toBe('Summary for State: Alabama');
            expect(summaryCellTexts($row)).toEqual({
                SalesEmployee: 'Count = 5',
                InvoiceNumber: 'Column settings',
                State: 'Main level',
                City: 'Main level',
                ExisitingCustomer: 'Main level',
                Price: 'Revenue: 375,116',
                OrderDate: 'Min = 2/15/2015',
            });
        });

        /** Counts the sales of $50,000 and more. */
        function above50k(prices) {
            return prices.filter((price) => price >= 50000).length;
        }

        const customSettings = [
            { columnKey: 'SalesEmployee', groupSummaries: [{ summaryFunction: 'Count' }] },
            { columnKey: 'InvoiceNumber', groupSummaries: [{ summaryFunction: 'Count', label: 'Count', summaryTemplate: '{label}: {value}' }] },
            { columnKey: 'Price', groupSummaries: [{ summaryFunction: above50k, label: 'Above $50,000: ' }] },
            { columnKey: 'OrderDate', groupSummaries: [{ summaryFunction: 'Min', label: 'Min = ' }] },
        ];

        it('calls a summary function given as a function', async () => {
            const $grid = await salesGrid({ groupBy: { groupSummaries: mainLevel, columnSettings: customSettings } });

            $grid.igGridGroupBy('groupByColumn', 'State');

            // Alabama sold for $62,095, $149,669 and $104,550, and for less twice.
            expect(summaryCellTexts(summaryRows($grid).first())).toEqual({
                SalesEmployee: 'Count = 5',
                InvoiceNumber: 'Count: 5',
                State: 'Main level',
                City: 'Main level',
                ExisitingCustomer: 'Main level',
                Price: 'Above $50,000: 3',
                OrderDate: 'Min = 2/15/2015',
            });
        });

        it('shows the summary of an inner group when its groups are expanded with the API', async () => {
            const $grid = await salesGrid({
                groupBy: {
                    initialExpand: false,
                    groupSummaries: mainLevel,
                    columnSettings: [
                        { columnKey: 'State', isGroupBy: true },
                        { columnKey: 'City', isGroupBy: true },
                        ...customSettings,
                    ],
                },
            });
            expect(summaryRows($grid)).toHaveLength(0);

            $grid.igGridGroupBy('expand', groupRows($grid, 0).first().attr('data-id'));
            const tuscaloosa = groupRows($grid, 1).filter((_, row) => groupRowText(row).startsWith('City: Tuscaloosa'));
            $grid.igGridGroupBy('expand', tuscaloosa.attr('data-id'));

            // Alabama, Birmingham (collapsed), Tuscaloosa, its three sales, its summary, Alabama's summary.
            expect(summaryRows($grid)).toHaveLength(2);
            const $row = summaryRows($grid).first();
            expect(summaryIconCell($row).attr('title')).toBe('Summary for City: Tuscaloosa');
            // $13,802, $104,550 and $45,000; from 2/15/2015.
            expect(summaryCellTexts($row)).toEqual({
                SalesEmployee: 'Count = 3',
                InvoiceNumber: 'Count: 3',
                State: 'Main level',
                City: 'Main level',
                ExisitingCustomer: 'Main level',
                Price: 'Above $50,000: 1',
                OrderDate: 'Min = 2/15/2015',
            });
            expect(summaryIconCell(summaryRows($grid).eq(1)).attr('title')).toBe('Summary for State: Alabama');
        });

        it('applies a summary function of the top-level groupSummaries to every column', async () => {
            const $grid = await customersGrid({ groupBy: { groupSummaries: [{ summaryFunction: () => 'Custom Value', label: 'Custom text: ' }] } });

            expect(summaryRows($grid)).toHaveLength(2);
            for (const row of summaryRows($grid).get()) {
                for (const key of KEYS) {
                    expect(summaryTexts(row, key), key).toEqual(['Custom text: Custom Value']);
                }
            }
        });

        it('adds a summary pushed to $.ig.util.defaultSummaryMethods to the defaults', async () => {
            $.ig.util.defaultSummaryMethods.push({
                active: true,
                applyFormat: false,
                dataType: ['number'],
                label: 'Over 100,000$: ',
                name: 'test',
                order: 5,
                summaryFunction: (prices) => prices.filter((price) => price > 100000).length,
            });
            try {
                const $grid = await customersGrid();

                expect(summaryRows($grid)).toHaveLength(2);
                // N: $104,550, $120,000 and $101,500; Y: $149,669 and $130,286.
                const [n, y] = summaryRows($grid).get();
                expect(summaryTexts(n, 'Price')).toHaveLength(6);
                expect(summaryTexts(n, 'Price')[5]).toBe('Over 100,000$: 3');
                expect(summaryTexts(y, 'Price')).toHaveLength(6);
                expect(summaryTexts(y, 'Price')[5]).toBe('Over 100,000$: 2');
                expect(summaryTexts(n, 'OrderDate')).toHaveLength(3);
            } finally {
                $.ig.util.defaultSummaryMethods.pop();
            }
        });

        it('uses a label changed in $.ig.util.defaultSummaryMethods', async () => {
            const count = $.ig.util.defaultSummaryMethods[0];
            expect(count.name).toBe('count');
            const label = count.label;
            count.label = 'Total: ';
            try {
                const $grid = await customersGrid();

                expect(summaryRows($grid)).toHaveLength(2);
                for (const row of summaryRows($grid).get()) {
                    expect(KEYS.map((key) => summaryTexts(row, key)[0])).toEqual(Array(7).fill(row === summaryRows($grid)[0] ? 'Total: 7' : 'Total: 5'));
                }
            } finally {
                count.label = label;
            }
        });

        it('formats dates with the date pattern of the regional settings', async () => {
            const { defaults } = $.ig.regional;
            const datePattern = defaults.datePattern;
            defaults.datePattern = 'dd/MM/yyyy';
            try {
                const $grid = await customersGrid({ columns: unformattedColumns() });

                // N: from 1/24/2015 to 1/22/2017.
                expect(summaryTexts(summaryRows($grid).first(), 'OrderDate')).toEqual(['Count = 7', 'Min = 24/01/2015', 'Max = 22/01/2017']);
            } finally {
                defaults.datePattern = datePattern;
            }
        });

        it('groups a time column and summarizes its times', async () => {
            const $grid = await createGrid({
                dataSource: timedProducts(),
                width: '600px',
                height: '500px',
                autoGenerateColumns: false,
                columns: timedColumns(),
                features: [{ name: 'GroupBy', type: 'local', groupSummaries: true }],
            });

            $grid.igGridGroupBy('groupByColumn', 'TimeAdded');

            expect(summaryRows($grid)).toHaveLength(4);
            const timeSummaries = summaryRows($grid).map((_, row) => [summaryTexts(row, 'TimeAdded')]).get();
            expect(timeSummaries.map((texts) => texts[0])).toEqual(['Count = 2', 'Count = 1', 'Count = 3', 'Count = 4']);
            for (const texts of timeSummaries) {
                expect(texts).toEqual([expect.stringMatching(/^Count = /), expect.stringMatching(/^Min = /), expect.stringMatching(/^Max = /)]);
            }
        });
    });

    describe('summary rows', () => {
        it('renders a summary row after the records of every group, at the level of its group row', async () => {
            const $grid = await salesGrid({
                columns: carSaleColumns().map((column) => (column.key === 'Price' ? { ...column, width: '10%' } : column)),
                groupBy: {
                    initialExpand: true,
                    groupSummaries: true,
                    columnSettings: ['ExisitingCustomer', 'State', 'City'].map((columnKey) => ({ columnKey, isGroupBy: true })),
                },
            });

            const $groups = groupRows($grid);
            expect($groups.length).toBeGreaterThan(3);
            expect(summaryRows($grid)).toHaveLength($groups.length);
            for (const group of $groups.get()) {
                const id = group.getAttribute('data-id');
                const $summary = summaryRows($grid).filter((_, row) => row.getAttribute('data-id') === `${id}_bottomSummary`);
                expect($summary, id).toHaveLength(1);
                const [, header, value] = /^(.+?): (.+) \(\d+\)$/.exec(groupRowText(group));
                expect(summaryIconCell($summary).attr('title')).toBe(`Summary for ${header}: ${value}`);
                const $icon = summaryIconCell($summary).find('span.ui-iggrid-groupsummary-icon');
                expect($icon, id).toHaveLength(1);
                const level = Number(group.getAttribute('data-glevel'));
                expect($summary.attr('data-glevel'), id).toBe(String(level));
                expect(parseInt($icon.css('margin-left'), 10), id).toBe(level * 30);
                // The summary row closes its group: the rows between the group row and its summary row
                // belong to the group (records and deeper groups), and the row after it starts the next
                // group of the same or an outer level, or is the summary row of an outer group.
                const rows = bodyRows($grid).get();
                const at = rows.indexOf($summary[0]);
                const levelOf = (row) => Number(row.getAttribute('data-glevel'));
                const isGroupOrSummary = (row) => $(row).is("[data-grouprow='true'], [data-summaryrow='true']");
                const inside = rows.slice(rows.indexOf(group) + 1, at);
                expect(inside.filter((row) => isGroupOrSummary(row) && levelOf(row) <= level), id).toEqual([]);
                const after = rows[at + 1];
                if (after) {
                    expect(isGroupOrSummary(after), id).toBe(true);
                    expect(levelOf(after) < level || (levelOf(after) === level && $(after).is("[data-grouprow='true']")), id).toBe(true);
                }
            }
            const $prices = cellOf(summaryRows($grid).first(), 'Price').children('div');
            expect($prices).toHaveLength(5);
            expect($prices.first().css('white-space')).toBe('normal');
        });

        it('hides the summary row of a collapsed group', async () => {
            const $grid = await customersGrid();
            const id = groupRows($grid).first().attr('data-id');
            expect(summaryRows($grid).filter(`[data-id='${id}_bottomSummary']`)).toHaveLength(1);

            $grid.igGridGroupBy('collapse', id);

            expect(summaryRows($grid).filter(`[data-id='${id}_bottomSummary']`)).toHaveLength(0);
            expect(summaryRows($grid)).toHaveLength(1);
        });

        it('describes the summary rows and cells for assistive technology', async () => {
            const $grid = await customersGrid({ columns: unformattedColumns() });
            const id = $grid.attr('id');

            const $row = summaryRows($grid).first();
            expect($row.attr('role')).toBe('row');
            expect($row.attr('aria-label')).toBe('summaryrow');
            expect($row.attr('data-glevel')).toBe('0');
            expect($row.attr('aria-describedby')).toBe(`${id}_ExisitingCustomer`);
            const $cells = summaryCells($row);
            expect($cells.map((_, cell) => cell.getAttribute('aria-describedby')).get()).toEqual(KEYS.map((key) => `${id}_${key}`));
            expect($cells.map((_, cell) => cell.getAttribute('role')).get()).toEqual(Array(7).fill('gridcell'));
        });

        // Bug 235659: in cellClick on a summary row, rowKey was NaN when the primary key was a number.
        it('passes the summary row to cellClick when a summary cell is clicked', async () => {
            const clicks = [];
            const $grid = await customersGrid({
                primaryKey: 'Price',
                columns: carSaleColumns({ width: '200px' }),
                cellClick: (event, ui) => clicks.push(ui),
            });
            const $row = summaryRows($grid).first();
            const $cell = summaryCells($row).first();

            await clickExactly($cell, 'summary-cell');

            expect(clicks).toHaveLength(1);
            expect(clicks[0].cellElement).toBe($cell[0]);
            // The N group row, its seven records, then its summary row.
            expect(clicks[0].rowIndex).toBe(8);
            expect(clicks[0].rowKey).toBe(`${groupRows($grid).first().attr('data-id')}_bottomSummary`);
            expect(clicks[0].colIndex).toBe(1);
            expect(clicks[0].colKey).toBe('SalesEmployee');
        });
    });

    describe('with other features', () => {
        it('moves the summary cells with their column (igGridColumnMoving)', async () => {
            const $grid = await customersGrid({
                columns: unformattedColumns(),
                groupBy: { columnSettings: [{ columnKey: 'City', isGroupBy: true }] },
                features: [{ name: 'ColumnMoving' }],
            });
            const priceIndexes = () => summaryRows($grid).map((_, row) => cellOf(row, 'Price').index()).get();
            // The icon cell, then the five columns before Price.
            expect(priceIndexes()).toEqual(Array(6).fill(6));

            await new Promise((resolve) => {
                $grid.igGridColumnMoving('moveColumn', 'City', 'Price', true, true, resolve);
            });

            expect(priceIndexes()).toEqual(Array(6).fill(5));
        });

        it('keeps the summaries of every column in its cell after a move and dataBind (igGridColumnMoving)', async () => {
            const $grid = await salesGrid({
                columns: unformattedColumns(),
                groupBy: { groupSummaries: true, columnSettings: [{ columnKey: 'City', isGroupBy: true }] },
                features: [{ name: 'ColumnMoving' }],
            });
            // Birmingham: $62,095 and $149,669, on 7/24/2016 and 1/15/2017.
            const price = 'Count = 2Min = 62095Max = 149669Sum = 211764Avg = 105882';
            const date = 'Count = 2Min = 7/24/2016Max = 1/15/2017';
            const texts = () => summaryCells(summaryRows($grid).first()).map((_, cell) => $(cell).text()).get();
            expect(texts()).toEqual([...Array(5).fill('Count = 2'), price, date]);

            await new Promise((resolve) => {
                $grid.igGridColumnMoving('moveColumn', 'City', 'Price', true, true, resolve);
            });
            $grid.igGrid('dataBind');

            expect(summaryCells(summaryRows($grid).first()).map((_, cell) => cell.getAttribute('aria-describedby').split('_').pop()).get())
                .toEqual(['SalesEmployee', 'InvoiceNumber', 'State', 'ExisitingCustomer', 'Price', 'City', 'OrderDate']);
            expect(texts()).toEqual([...Array(4).fill('Count = 2'), price, 'Count = 2', date]);
        });

        it('leaves out the summary cell of a hidden column and adds it back when shown (igGridHiding)', async () => {
            const $grid = await salesGrid({
                columns: unformattedColumns(),
                groupBy: { groupSummaries: true, columnSettings: [{ columnKey: 'City', isGroupBy: true }] },
                features: [{ name: 'Hiding' }],
            });
            const cellCounts = () => summaryRows($grid).map((_, row) => summaryCells(row).length).get();
            const dateCells = () => summaryRows($grid).map((_, row) => cellOf(row, 'OrderDate').length).get();
            expect(cellCounts()).toEqual(Array(6).fill(7));

            await new Promise((resolve) => {
                $grid.igGridHiding('hideColumn', 'OrderDate', resolve);
            });

            expect(cellCounts()).toEqual(Array(6).fill(6));
            expect(dateCells()).toEqual(Array(6).fill(0));

            await new Promise((resolve) => {
                $grid.igGridHiding('showColumn', 'OrderDate', resolve);
            });

            expect(cellCounts()).toEqual(Array(6).fill(7));
            expect(dateCells()).toEqual(Array(6).fill(1));
        });

        it('keeps the summary cells as wide as their headers, also after a resize (igGridResizing)', async () => {
            const $grid = await customersGrid({ columns: unformattedColumns({ width: '100px' }), features: [{ name: 'Resizing' }] });
            // jQuery 3 and 4 report fractional widths, and the last cell can be a fraction of a pixel
            // wider than its header.
            const mismatches = () => summaryRows($grid).get().flatMap((row) => summaryCells(row).get()
                .map((cell) => [cell.getAttribute('aria-describedby'), $(cell).outerWidth(), $(`#${cell.getAttribute('aria-describedby')}`).outerWidth()])
                .filter(([, td, th]) => Math.abs(td - th) >= 1));
            expect(summaryRows($grid)).toHaveLength(2);
            expect(mismatches()).toEqual([]);

            $grid.igGridResizing('resize', 'SalesEmployee', 250);
            $grid.igGridResizing('resize', 'City', 150);

            expect(Math.abs(cellOf(summaryRows($grid).first(), 'SalesEmployee').outerWidth() - 250)).toBeLessThan(1);
            expect(mismatches()).toEqual([]);
        });

        it('does not count the summary rows in the grid summaries (igGridSummaries)', async () => {
            const $grid = await customersGrid({ columns: unformattedColumns({ width: '200px' }), features: [{ name: 'Summaries' }] });

            const text = $(`#${$grid.attr('id')}_summaries_footer_row_text_container_count_SalesEmployee`).text();

            expect(text).toBe(`Count = ${carSales().length}`);
        });

        it('does not merge summary cells (igGridCellMerging)', async () => {
            const $grid = await salesGrid({
                columns: unformattedColumns({ width: '200px' }),
                groupBy: {
                    initialExpand: true,
                    groupSummaries: true,
                    columnSettings: [{ columnKey: 'SalesEmployee', isGroupBy: true }, { columnKey: 'InvoiceNumber', isGroupBy: true }],
                },
                features: [{ name: 'CellMerging' }],
            });

            // Paul Stone made one sale: the summary rows of the sale and of Paul Stone follow each
            // other with the same counts.
            const $paul = groupRows($grid, 0).filter((_, row) => groupRowText(row).startsWith('Client Name: Paul Stone'));
            const $first = $paul.nextAll("[data-summaryrow='true']").first();
            expect($first.next().is("[data-summaryrow='true']")).toBe(true);
            expect(summaryCells($first).map((_, cell) => $(cell).text()).get()).toEqual(summaryCells($first.next()).map((_, cell) => $(cell).text()).get());
            const merged = summaryRows($grid).children('td.ui-iggrid-mergedcellstop, td.ui-iggrid-mergedcell, td.ui-iggrid-mergedcellsbottom');
            expect(merged).toHaveLength(0);
        });

        it('shows no tooltip for summary cells (igGridTooltips)', async () => {
            const $grid = await customersGrid({
                columns: unformattedColumns({ width: '200px' }),
                features: [{ name: 'Tooltips', visibility: 'always', showDelay: 0 }],
            });
            const $tooltip = () => $(`#${$grid.attr('id')}_tooltips`);

            await hover(summaryCells(summaryRows($grid).first()).first());
            // The tooltip shows after showDelay (0 ms) on a timer.
            await delay(100);
            expect($tooltip().filter(':visible')).toHaveLength(0);

            const $cell = bodyRows($grid).eq(1).children('td').eq(1);
            await hover($cell);
            await expect.poll(() => $tooltip().filter(':visible').length).toBe(1);
            expect($tooltip().text()).toBe($cell.text());
        });

        it('renders the summary rows of the groups in a child grid (igHierarchicalGrid)', async () => {
            const $hgrid = mount('igHierarchicalGrid', {
                width: 900,
                height: 400,
                dataSource: categories(),
                primaryKey: 'ID',
                autoGenerateColumns: false,
                autoGenerateLayouts: false,
                columns: [
                    { headerText: 'ID', key: 'ID', width: '50px', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', width: '130px', dataType: 'string' },
                ],
                features: [{ name: 'GroupBy', groupSummaries: true }],
                columnLayouts: [{
                    key: 'Products',
                    width: 500,
                    primaryKey: 'ID',
                    autoGenerateColumns: false,
                    columns: [
                        { key: 'ID', headerText: 'ID', dataType: 'number' },
                        { key: 'Name', headerText: 'Product Name', dataType: 'string' },
                        { key: 'Price', headerText: 'Price', dataType: 'number' },
                    ],
                    features: [{ name: 'GroupBy', groupSummaries: true, columnSettings: [{ columnKey: 'Name', isGroupBy: true }] }],
                }],
            }, { tag: 'table' });

            await toggleHierarchicalRow($hgrid, 1);

            // Beverages: Milk and Vint soda, each a group with its summary row.
            const $child = childGrid($hgrid, 1, 'Products');
            expect(bodyRows($child)).toHaveLength(6);
            expect(groupRows($child)).toHaveLength(2);
            expect(summaryRows($child)).toHaveLength(2);
        });
    });
});
