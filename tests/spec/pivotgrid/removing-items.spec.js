// Removing the measure and the hierarchies of an igPivotGrid with the cross of their items, in the drop
// areas of the grid and of an igPivotDataSelector on the same data source.
//
// The first six tests are the scenarios "Remove measure/column/row from …" of the old browser tests
// (SpecFlow, pivotGrid-basic.feature), which checked only the text of the grid's drop area.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, recordEvents } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { captions, clickRemove, COLLAPSED, gridArea, pivotPage, pivotTable, rendered, selectorArea } from './pivot.js';

await loadIgnite({ modules: ['igPivotGrid', 'igPivotDataSelector', ...FLAT_DATA_SOURCE] });

// What is removed, the text its drop area in the grid then shows, and what is left in the grid.
const ITEMS = [
    {
        caption: 'Units Sold', role: 'measures', emptyText: 'Drop Data Items Here',
        table: { columns: ['All Sellers'], rows: [['All Periods', '']] },
    },
    {
        caption: 'Seller', role: 'columns', emptyText: 'Drop Column Fields Here',
        table: { columns: [''], rows: [['All Periods', '2127']] },
    },
    {
        caption: 'Date', role: 'rows', emptyText: 'Drop Row Fields Here',
        table: { columns: ['All Sellers'], rows: [['', '2127']] },
    },
];

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotGrid removing items', () => {
    it.each(ITEMS)('removes $caption from the $role with its cross in the grid', async ({ caption, role, emptyText, table }) => {
        const { $grid, $selector } = await pivotPage();

        await rendered($grid, () => clickRemove(gridArea($grid, role), caption));

        expect(gridArea($grid, role).text()).toBe(emptyText);
        expect(captions(selectorArea($selector, role))).toEqual([]);
        expect(pivotTable($grid)).toEqual(table);
    });

    it.each(ITEMS)('removes $caption from the $role with its cross in the data selector', async ({ caption, role, emptyText, table }) => {
        const { $grid, $selector } = await pivotPage();

        await rendered($grid, () => clickRemove(selectorArea($selector, role), caption));

        expect(captions(selectorArea($selector, role))).toEqual([]);
        expect(gridArea($grid, role).text()).toBe(emptyText);
        expect(pivotTable($grid)).toEqual(table);
    });

    it('keeps the item when metadataRemoving is canceled', async () => {
        const { $grid, $selector } = await pivotPage();
        const removing = [];
        $grid.on('igpivotgridmetadataremoving', (event, ui) => {
            removing.push(ui.metadata.uniqueName());
            return false;
        });
        const removed = recordEvents($grid, ['igpivotgridmetadataremoved']);

        await clickRemove(gridArea($grid, 'columns'), 'Seller');

        expect(removing).toEqual(['[Seller].[Seller]']);
        expect(removed).toHaveLength(0);
        expect(captions(gridArea($grid, 'columns'))).toEqual(['Seller']);
        expect(captions(selectorArea($selector, 'columns'))).toEqual(['Seller']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    // The old page set deferUpdate to false for every scenario; these are the other half.
    it('keeps the cells until updateGrid with deferUpdate', async () => {
        const { $grid } = await pivotPage({ deferUpdate: true });

        await clickRemove(gridArea($grid, 'measures'), 'Units Sold');

        expect(gridArea($grid, 'measures').text()).toBe('Drop Data Items Here');
        expect(pivotTable($grid)).toEqual(COLLAPSED);

        await rendered($grid, () => $grid.igPivotGrid('updateGrid'));

        expect(pivotTable($grid)).toEqual({ columns: ['All Sellers'], rows: [['All Periods', '']] });
    });

    it('keeps the cells until the data selector\'s Update Layout button is clicked with deferUpdate', async () => {
        const { $grid, $selector } = await pivotPage({ deferUpdate: true });

        await clickRemove(selectorArea($selector, 'measures'), 'Units Sold');

        expect(gridArea($grid, 'measures').text()).toBe('Drop Data Items Here');
        expect(pivotTable($grid)).toEqual(COLLAPSED);

        await rendered($grid, () => click($selector.find('.ui-igpivotdataselector-updatelayout')));

        expect(pivotTable($grid)).toEqual({ columns: ['All Sellers'], rows: [['All Periods', '']] });
    });
});
