// Dragging measures and hierarchies onto an igPivotGrid and an igPivotDataSelector on the same data source,
// with the mouse.
//
// The first three tests are the scenarios "Remove and add … with drag and drop" of the old browser tests
// (SpecFlow, pivotGrid-basic.feature). They were commented out there: their step that drags was never
// written.
import { describe, expect, it } from 'vitest';
import { loadIgnite, waitForEvent } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { captions, clickRemove, COLLAPSED, dragTo, gridArea, item, openTreeNode, pivotPage, pivotTable, rendered, selectorArea, treeItem } from './pivot.js';

await loadIgnite({ modules: ['igPivotGrid', 'igPivotDataSelector', ...FLAT_DATA_SOURCE] });

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotGrid dragging items', () => {
    it('adds a measure dropped on the measures of the grid', async () => {
        const { $grid, $selector } = await pivotPage();
        await rendered($grid, () => clickRemove(gridArea($grid, 'measures'), 'Units Sold'));
        await openTreeNode($selector, '[Measures]');

        await rendered($grid, () => dragTo(treeItem($selector, '[Measures].[UnitsSold]'), gridArea($grid, 'measures')));

        expect(captions(gridArea($grid, 'measures'))).toEqual(['Units Sold']);
        expect(captions(selectorArea($selector, 'measures'))).toEqual(['Units Sold']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    it('adds a measure dropped on the measures of the data selector', async () => {
        const { $grid, $selector } = await pivotPage();
        await rendered($grid, () => clickRemove(gridArea($grid, 'measures'), 'Units Sold'));
        await openTreeNode($selector, '[Measures]');

        await rendered($grid, () => dragTo(treeItem($selector, '[Measures].[UnitsSold]'), selectorArea($selector, 'measures')));

        expect(captions(selectorArea($selector, 'measures'))).toEqual(['Units Sold']);
        expect(captions(gridArea($grid, 'measures'))).toEqual(['Units Sold']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    it('adds the hierarchy of a dimension dropped on the columns of the grid', async () => {
        const { $grid, $selector } = await pivotPage();
        await rendered($grid, () => clickRemove(gridArea($grid, 'columns'), 'Seller'));

        await rendered($grid, () => dragTo(treeItem($selector, '[Seller]'), gridArea($grid, 'columns')));

        expect(captions(gridArea($grid, 'columns'))).toEqual(['Seller']);
        expect(captions(selectorArea($selector, 'columns'))).toEqual(['Seller']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    it('moves a hierarchy from the columns to the rows', async () => {
        const { $grid, $selector } = await pivotPage();

        await rendered($grid, () => dragTo(item(gridArea($grid, 'columns'), 'Seller'), gridArea($grid, 'rows')));

        expect(gridArea($grid, 'columns').text()).toBe('Drop Column Fields Here');
        expect(captions(gridArea($grid, 'rows'))).toEqual(['Date', 'Seller']);
        expect(captions(selectorArea($selector, 'columns'))).toEqual([]);
        expect(captions(selectorArea($selector, 'rows'))).toEqual(['Date', 'Seller']);
        expect(pivotTable($grid)).toEqual({ columns: [''], rows: [['All Periods', 'All Sellers', '2127']] });
    });

    it('does not take a measure on the rows', async () => {
        const { $grid, $selector } = await pivotPage();
        await openTreeNode($selector, '[Measures]');
        const dropped = waitForEvent($selector, 'igpivotdataselectordragstop');

        await dragTo(treeItem($selector, '[Measures].[UnitsSold]'), gridArea($grid, 'rows'));
        await dropped;

        expect(captions(gridArea($grid, 'rows'))).toEqual(['Date']);
        expect(captions(gridArea($grid, 'measures'))).toEqual(['Units Sold']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });
});
