// igGridGroupBy and igGrid itself: the colgroup and the column widths with grouped columns, the grid's
// cell API, its events and options (caption, tabIndex, no width) with grouped columns, and destroying
// and creating the grid again.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, recordEvents } from '#harness';
import {
    carSaleColumns, carSales, groupedProducts, parts, partColumns, partsGrid, peopleGrid, stockColumns, stockGrid,
    stockProducts,
} from './data.js';
import { groupByArea } from './group-by-area.js';
import { groupRows, groupRowTexts, recordRows } from './group-rows.js';

const $ = await loadIgnite({ modules: ['igGridGroupBy'] });

/** The `<col>` elements of the grid's data table. */
function cols($grid) {
    return $grid.children('colgroup').children('col');
}

/** The width each `<col>` sets, or `expanders` for the col of the expander column. */
function colWidths($grid) {
    return cols($grid).map((_, col) => (col.hasAttribute('data-groupby-col') ? 'expanders' : col.style.width)).get();
}

/** The stock columns with a hidden `ProductID` and the widths of the old bug tests. */
function hiddenIdColumns() {
    const widths = { UnitsInStock: '20%', ProductDescription: '30%', UnitPrice: '20%', DateAdded: '30%' };
    return stockColumns()
        .filter(({ key }) => key !== 'InStock')
        .map((column) => (column.key === 'ProductID' ? { ...column, hidden: true } : { ...column, width: widths[column.key] }));
}

describe('igGridGroupBy with igGrid', () => {
    describe('colgroup and column widths', () => {
        it('renders a col per column, and a col for the expanders first once a column is grouped', async () => {
            const $grid = await partsGrid();

            expect(cols($grid)).toHaveLength(5);
            expect(cols($grid).filter('[data-groupby-col]')).toHaveLength(0);

            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(cols($grid)).toHaveLength(6);
            expect(cols($grid).first().is("[data-groupby-col='true'][data-skip='true']")).toBe(true);
            expect(cols($grid)[0].style.width).toBe('30px');
        });

        // Bug 217266: with a hidden column the cols of an initially grouped grid got the wrong widths.
        it('gives the cols of the visible columns their widths when a hidden column precedes them', async () => {
            const $grid = await stockGrid({
                columns: hiddenIdColumns(),
                width: '100%',
                height: '500px',
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] }],
            });

            expect(colWidths($grid)).toEqual(['expanders', '20%', '30%', '20%', '30%']);
            expect(cols($grid).filter('[data-skip]')).toHaveLength(1);
        });

        // Bug 222673: grouping in a grid without widths gave the grid a width, so it shrank.
        it('sets no width on a grid without widths when a column is grouped', async () => {
            const $grid = await createGrid({
                dataSource: stockProducts(),
                primaryKey: 'ProductID',
                autoGenerateColumns: false,
                columns: hiddenIdColumns().map(({ width, ...column }) => column),
                features: [{ name: 'GroupBy' }],
            });
            const $container = $grid.igGrid('container');
            expect($container[0].style.width).toBe('');

            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            expect(groupRows($grid)).toHaveLength(100);
            expect($container[0].style.width).toBe('');
        });

        // Bug 239804: auto-sized columns (width "*") were not sized when a column was grouped initially.
        it('auto-sizes columns with width "*" when a column is grouped initially', async () => {
            const autoSizedColumns = () => stockColumns().map((column) => (
                ['ProductID', 'UnitsInStock'].includes(column.key) ? { ...column, width: '*' } : column));
            const widths = ($grid) => {
                const $row = recordRows($grid).first();
                return ['ProductID', 'UnitsInStock'].map((key) => $row.children(`td[aria-describedby='${$grid.attr('id')}_${key}']`).outerWidth());
            };
            const $ungrouped = await stockGrid({ columns: autoSizedColumns() });
            const [idWidth, unitsWidth] = widths($ungrouped);
            // Sized to their content: "99" and "Units In Stock 99", or the header text.
            expect(idWidth).toBeLessThan(60);
            expect(unitsWidth).toBeGreaterThan(idWidth + 50);

            const $grid = await stockGrid({
                columns: autoSizedColumns(),
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }],
            });

            expect(colWidths($grid)[0]).toBe('expanders');
            const [groupedIdWidth, groupedUnitsWidth] = widths($grid);
            expect(Math.abs(groupedIdWidth - idWidth)).toBeLessThan(1);
            expect(Math.abs(groupedUnitsWidth - unitsWidth)).toBeLessThan(1);
        });

        // Bug 248242: with more than one grouped column, autoSizeColumns gave the col of the expanders
        // the width of one indentation. The old test generated its columns, which have no width "*",
        // so autoSizeColumns did nothing there.
        it('keeps the width of the expander col when autoSizeColumns sizes columns', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                columns: ['ProductID', 'ProductGroup', 'Name', 'ProductNumber'].map((key) => ({ key, headerText: key, width: '*' })),
                dataSource: groupedProducts(),
                height: '400px',
                rowsRendered: (event, ui) => ui.owner.element.igGrid('autoSizeColumns'),
                features: [{
                    name: 'GroupBy',
                    columnSettings: [{ columnKey: 'Name', isGroupBy: true }, { columnKey: 'ProductNumber', isGroupBy: true }],
                }],
            });

            // One indentation (30px) per grouped column.
            expect(cols($grid).filter('[data-groupby-col]')[0].style.width).toBe('60px');
        });
    });

    describe('cell API', () => {
        /** The parts grid with and without a primary key, both grouped by `keys`. */
        async function groupedGrids(...keys) {
            const grids = [await partsGrid(), await partsGrid({ primaryKey: 'ProductID' })];
            for (const key of keys) {
                grids.forEach(($grid) => $grid.igGridGroupBy('groupByColumn', key));
            }
            return grids;
        }

        it.each([
            // Rows: ProductID 1, part 1, ProductID 2, part 2, ProductID 3, part 3 (BB Ball Bearing).
            ['one grouped column', ['ProductID'], 'BB Ball Bearing'],
            // Rows: ProductID 1, Name, part 1, ProductID 2, Name, part 2 (Bearing Ball).
            ['two grouped columns', ['ProductID', 'Name'], 'Bearing Ball'],
        ])('getCellText counts the group rows in the row index and reads by primary key, with %s', async (_, keys, sixthRow) => {
            const [$grid, $keyed] = await groupedGrids(...keys);

            expect($grid.igGrid('getCellText', 5, 'Name')).toBe(sixthRow);
            expect($grid.igGrid('getCellText', 5, 2)).toBe(sixthRow);
            expect($keyed.igGrid('getCellText', 4, 'Name')).toBe('Headset Ball Bearings');
            expect($keyed.igGrid('getCellText', 4, 2)).toBe('Headset Ball Bearings');
        });

        it.each([
            ['one grouped column', ['ProductID']],
            ['two grouped columns', ['ProductID', 'Name']],
        ])('getCellValue reads by primary key, with %s', async (_, keys) => {
            const [, $keyed] = await groupedGrids(...keys);

            expect($keyed.igGrid('getCellValue', 4, 'Name')).toBe('Headset Ball Bearings');
            expect($keyed.igGrid('getCellValue', 316, 'StandardCost')).toBe(1000);
        });

        // Bug 242363: a row rendered with renderNewRow had no cell under the expanders.
        it('renderNewRow renders the new row with an empty cell under the expanders', async () => {
            const $grid = await peopleGrid({
                autoCommit: false,
                dataSource: [],
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'active', isGroupBy: true }] }],
            });

            $grid.igGrid('renderNewRow', { ID: 100, Name: 'Name', Age: 20, active: true });

            const $row = $grid.igGrid('rowById', 100);
            expect($row).toHaveLength(1);
            expect($row.children('td[data-skip]')).toHaveLength(1);
            expect($row.children('td').first().is('[data-skip]')).toBe(true);
            expect($row.children('td').not('[data-skip]').map((_, td) => td.textContent).get()).toEqual(['100', 'Name', '20', 'true']);
        });
    });

    describe('events and options', () => {
        // Bug 258188: rowsRendered did not fire when a column was grouped.
        it('fires rowsRendered when the grid renders with a grouped column, and on every grouping and ungrouping', async () => {
            let renderedOnInit = 0;
            const $grid = await createGrid({
                height: '700px',
                primaryKey: 'Price',
                columns: carSaleColumns({ width: '200px' }),
                autofitLastColumn: false,
                autoGenerateColumns: false,
                dataSource: carSales(),
                rowsRendered: () => { renderedOnInit += 1; },
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'SalesEmployee', isGroupBy: true }] }],
            });
            expect(renderedOnInit).toBe(1);
            const fired = recordEvents($grid, ['iggridrowsrendered']);

            $grid.igGridGroupBy('ungroupByColumn', 'SalesEmployee');
            expect(fired).toHaveLength(1);

            $grid.igGridGroupBy('groupByColumn', 'SalesEmployee');
            expect(fired).toHaveLength(2);
        });

        // Bug 221164: the empty cells under the expanders had no tabIndex.
        it('gives the empty cells under the expanders the tabIndex of the grid', async () => {
            const $grid = await peopleGrid({
                tabIndex: 2,
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'Name', isGroupBy: true }] }],
            });

            const $cells = recordRows($grid).children('td.ui-iggrid-nongrouprowemptycell');
            expect($cells).toHaveLength(3);
            expect($cells.map((_, td) => td.getAttribute('tabindex')).get()).toEqual(['2', '2', '2']);
        });

        it('keeps the caption first in the grid, as wide as the grid, when a column is grouped', async () => {
            const caption = '<div>Products</div>';
            const $grid = await createGrid({
                caption,
                height: '700px',
                primaryKey: 'Price',
                columns: carSaleColumns({ width: '200px' }),
                autofitLastColumn: false,
                autoGenerateColumns: false,
                dataSource: carSales(),
                features: [{ name: 'GroupBy' }],
            });

            $grid.igGridGroupBy('groupByColumn', 'InvoiceNumber');

            const $container = $grid.igGrid('container');
            const $caption = $(`#${$grid.attr('id')}_caption`);
            expect($container.children().first().is($caption)).toBe(true);
            expect(Math.abs($caption.outerWidth() - $container.outerWidth())).toBeLessThan(1);
            expect($caption.html()).toBe(caption);
            expect(groupRows($grid)).toHaveLength(carSales().length);
        });
    });

    describe('destroying the grid', () => {
        /** The options of the old page's "Options" grid: non-default GroupBy options. */
        function optionsGridOptions(groupByAreaVisibility) {
            return {
                dataSource: parts(),
                autoGenerateColumns: false,
                width: 600,
                height: 500,
                columns: partColumns(),
                features: [{
                    name: 'GroupBy',
                    type: 'local',
                    indentation: 90,
                    groupByLabelWidth: 99,
                    groupByAreaVisibility,
                    initialExpand: false,
                    groupedRowTextTemplate: '${key}: ${val} kkur (${count})',
                    columnSettings: [{ columnKey: 'Color', isGroupBy: true }],
                    locale: { emptyGroupByAreaContent: 'Djami', expandTooltip: 'expand me', collapseTooltip: 'collapse me', removeButtonTooltip: 'remove me' },
                }],
            };
        }

        // Bug 183464: creating the grid again on the same element after destroy threw.
        it.each(['hidden', 'top'])('can create the grid again on its element after destroy, with groupByAreaVisibility: %s', async (visibility) => {
            const $grid = await createGrid(optionsGridOptions(visibility));

            $grid.igGrid('destroy');
            expect($grid.data('igGrid')).toBeUndefined();
            expect(() => $grid.igGrid(optionsGridOptions(visibility))).not.toThrow();

            expect($grid.data('igGrid')).toBeDefined();
            expect(groupRowTexts($grid)).toEqual([
                'Color: kkur (6)', 'Color: Black kkur (4)', 'Color: Red kkur (3)', 'Color: Silver kkur (2)', 'Color: Yellow kkur (1)',
            ]);
            expect(groupByArea($grid).root()).toHaveLength(visibility === 'hidden' ? 0 : 1);
            expect($grid.igGrid('container').find('.ui-iggrid-groupbyarea')).toHaveLength(visibility === 'hidden' ? 0 : 1);
        });

        // Bug 253315: destroying a grid with a grouped column rendered its data again first.
        it('does not render the data again when the grid is destroyed', async () => {
            let rendered = 0;
            const $grid = await peopleGrid({
                autoCommit: false,
                dataRendered: () => { rendered += 1; },
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'active', isGroupBy: true }] }],
            });
            expect(rendered).toBe(1);

            $grid.igGrid('destroy');

            expect(rendered).toBe(1);
        });
    });
});
