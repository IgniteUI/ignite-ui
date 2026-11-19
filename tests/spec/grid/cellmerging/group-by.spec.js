// igGridCellMerging in a grid grouped with igGridGroupBy: merged groups stay inside the GroupBy
// groups, and the group and summary rows are left as they are.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, waitForEvent } from '#harness';
import { orderCount, orders, productColumns, products } from './data.js';
import { columnCells, physicalGroup, physicalMerging, unmerged, visualGroup, visualRows } from './merging.js';

await loadIgnite({ modules: ['igGridCellMerging', 'igGridGroupBy'] });

/** The visual rows of country N of `orders()`: its group row, its orders and its summary row. */
const countryRows = (country) => ['group', ...visualGroup(orderCount(country)), 'summary'];

describe('igGridCellMerging with igGridGroupBy', () => {
    // Known bug JQ4-SPLICE, #90 (Tests/README.md): red under JQUERY=4 until igGridCellMerging stops calling
    // .splice on jQuery objects.
    it('merges physically within each group, not across group rows', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '600px',
            height: '400px',
            primaryKey: 'ProductID',
            columns: productColumns(),
            dataSource: products(),
            features: [
                { name: 'CellMerging', mergeOn: 'always', mergeType: 'physical' },
                { name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] },
            ],
        });

        // Ten groups of two products, by stock: 15, 25, 32, 43, 65, 69, 98, 100, 998, 4356.
        expect(dataRows($grid).filter("[data-grouprow='true']")).toHaveLength(10);
        const pairs = (count) => Array.from({ length: count }, () => physicalGroup(2)).flat();
        expect(physicalMerging(columnCells($grid, 'UnitsInStock'))).toEqual(pairs(10));
        // Stock 998 is a mouse and a BMW 323 CI; every other pair shares its description.
        expect(physicalMerging(columnCells($grid, 'ProductDescription'))).toEqual([...pairs(8), ...unmerged(2), ...pairs(1)]);
        // Stock 15 costs $ 10 twice, 25 to 998 cost $ 1000 every time, 4356 costs $ 1000 and $ 500.
        expect(physicalMerging(columnCells($grid, 'UnitPrice'))).toEqual([...pairs(9), ...unmerged(2)]);
    });

    // Bug 255072: unmerging took the colspan off the group rows.
    // Known bug JQ4-SPLICE, #90 (Tests/README.md): red under JQUERY=4 until igGridCellMerging stops calling
    // .splice on jQuery objects.
    it('leaves the colspan of the group rows alone', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            height: '300px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: productColumns(),
            dataSource: products(),
            features: [
                { name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] },
                { name: 'CellMerging' },
            ],
        });

        // The last cell of a group row spans the four columns.
        const colspans = $grid.find('tr.ui-iggrid-groupedrow').map((_, row) => row.lastElementChild.getAttribute('colspan')).get();
        expect(colspans.length).toBeGreaterThan(0);
        expect(colspans).toEqual(colspans.map(() => '4'));
    });

    // Bug 255101: with group summaries and virtualization, the merged groups were drawn on the
    // wrong rows.
    // Known bug JQ4-SPLICE, #90 (Tests/README.md): red under JQUERY=4 until igGridCellMerging stops calling
    // .splice on jQuery objects.
    it('merges visually the orders between the group and summary rows, also after a scroll', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '800px',
            height: '500px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: [
                { headerText: 'Order ID', key: 'OrderID', dataType: 'number', hidden: true },
                { headerText: 'Ship Country', key: 'ShipCountry', dataType: 'string', width: '200px' },
                { headerText: 'Ship Name', key: 'ShipName', dataType: 'string', width: '200px' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '200px' },
            ],
            dataSource: orders(),
            features: [
                {
                    name: 'GroupBy',
                    groupSummaries: [{ summaryFunction: 'Sum', label: 'Sum = ', format: '.##' }],
                    columnSettings: [{ columnKey: 'ShipCountry', isGroupBy: true }],
                },
                // Merges the sorted columns; GroupBy sorts the grouped one.
                { name: 'CellMerging' },
            ],
        });

        // Countries 1–3 at the top.
        expect(visualRows($grid, 'ShipCountry').slice(0, 15)).toEqual([...countryRows(1), ...countryRows(2), ...countryRows(3)]);

        // Every five countries take 30 rows (20 orders, 5 group and 5 summary rows), so row 60 is the
        // summary row of country 10.
        const rendered = waitForEvent($grid, 'iggridvirtualrecordsrender');
        $grid.igGrid('virtualScrollTo', 60);
        await rendered;

        expect(visualRows($grid, 'ShipCountry').slice(0, 16)).toEqual([
            'summary', ...countryRows(11), ...countryRows(12), ...countryRows(13),
        ]);
    });
});
