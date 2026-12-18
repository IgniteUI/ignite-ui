// How the pivot grid and the data selector of an igPivotView work together: the data source they share, the
// deferred update, the filter popup inside the splitter's panels, the options the view hands on, and destroy.
// What each of them does on its own is in ../pivotgrid and ../pivotdataselector.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { sales, salesMetadata } from '../pivotgrid/data.js';
import { captions, clickRemove, COLLAPSED, dragTo, expand, gridArea, item, memberHeaders, openTreeNode, pivotTable, rendered, salesDataSource, selectorArea, treeItem } from '../pivotgrid/pivot.js';
import { dragBar } from '../splitter/splitter.js';
import { gridOf, pivotView, salesPivotView, selectorOf, splitterOf } from './pivot-view.js';

const $ = await loadIgnite({ modules: ['igPivotView', ...FLAT_DATA_SOURCE] });

/** What the grid of `salesPivotView()` shows without a measure: the headers, and no value. */
const WITHOUT_MEASURE = { columns: ['All Sellers'], rows: [['All Periods', '']] };

/** The sales of one seller, 282 units. */
const oneSale = () => sales().slice(0, 1);
const ONE_SALE = { columns: ['All Sellers'], rows: [['All Periods', '282']] };

const popup = () => $('.ui-igpivot-filterdropdown');

/** Opens the filter popup of an item in a drop area with its filter icon, and returns the icon. */
async function openFilter($area, caption) {
    const $icon = item($area, caption).children('.ui-icon-pivot-smallfilter');
    await clickExactly($icon);
    await expect.poll(() => popup().is(':visible') && !popup().is(':animated')).toBe(true);
    return $icon;
}

// On jQuery 4 the pivot widgets cannot take a data source, a defect of the xplatform package (see
// collectionBindingBlockedByXplatformDefect).
describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotView parts', () => {
    it('shows in the grid what is removed and dropped in the data selector', async () => {
        const $view = await salesPivotView();
        const [$grid, $selector] = [gridOf($view), selectorOf($view)];

        await rendered($grid, () => clickRemove(selectorArea($selector, 'measures'), 'Units Sold'));
        expect(pivotTable($grid)).toEqual(WITHOUT_MEASURE);

        await openTreeNode($selector, '[Measures]');
        await rendered($grid, () => dragTo(treeItem($selector, '[Measures].[UnitsSold]'), selectorArea($selector, 'measures')));
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    it('takes a hierarchy dragged from the grid to the data selector', async () => {
        const $view = await salesPivotView();
        const [$grid, $selector] = [gridOf($view), selectorOf($view)];

        await rendered($grid, () => dragTo(item(gridArea($grid, 'columns'), 'Seller'), selectorArea($selector, 'filters')));

        expect(captions(gridArea($grid, 'filters'))).toEqual(['Seller']);
        expect(captions(selectorArea($selector, 'filters'))).toEqual(['Seller']);
        expect(pivotTable($grid)).toEqual({ columns: [''], rows: [['All Periods', '2127']] });
    });

    // The check box is in the data selector; the view sets the deferUpdate option of the grid with it.
    it('defers also the changes made in the grid while Defer Update is checked', async () => {
        const $view = await salesPivotView();
        const [$grid, $selector] = [gridOf($view), selectorOf($view)];
        const $deferUpdate = $selector.find('.ui-igpivotdataselector-deferupdate');
        await clickExactly($deferUpdate);

        await clickRemove(gridArea($grid, 'measures'), 'Units Sold');
        expect(captions(gridArea($grid, 'measures'))).toEqual([]);
        expect(pivotTable($grid)).toEqual(COLLAPSED);

        await rendered($grid, () => clickExactly($selector.find('.ui-igpivotdataselector-updatelayout')));
        expect(pivotTable($grid)).toEqual(WITHOUT_MEASURE);

        await rendered($grid, () => clickExactly($deferUpdate));
        await rendered($grid, () => clickRemove(gridArea($grid, 'columns'), 'Seller'));
        expect(pivotTable($grid)).toEqual({ columns: [''], rows: [['All Periods', '']] });
    });

    it('creates the data source from dataSourceOptions', async () => {
        const $view = pivotView({
            dataSourceOptions: {
                flatDataOptions: { dataSource: oneSale(), metadata: salesMetadata() },
                rows: '[Date].[Dates]', columns: '[Seller].[Seller]', measures: '[Measures].[UnitsSold]',
            },
        });

        await expect.poll(() => pivotTable(gridOf($view))).toEqual(ONE_SALE);
        expect(captions(selectorArea(selectorOf($view), 'columns'))).toEqual(['Seller']);
    });

    it('gives a new data source to the grid and the data selector', async () => {
        const $view = await salesPivotView();
        const [$grid, $selector] = [gridOf($view), selectorOf($view)];

        $view.igPivotView('option', 'dataSource', salesDataSource({ dataSource: oneSale() }));
        await expect.poll(() => pivotTable($grid)).toEqual(ONE_SALE);

        // Both follow the new one.
        await rendered($grid, () => clickRemove(selectorArea($selector, 'columns'), 'Seller'));
        expect(captions(gridArea($grid, 'columns'))).toEqual([]);
        expect(pivotTable($grid)).toEqual({ columns: [''], rows: [['All Periods', '282']] });
    });

    it('hands pivotGridOptions and dataSelectorOptions on', async () => {
        const $view = await salesPivotView({
            pivotGridOptions: { compactColumnHeaders: true },
            dataSelectorOptions: { disableRowsDropArea: true },
        });
        const $grid = gridOf($view);

        await expand($grid, 'All Sellers');
        // With headers that are not compact there are two.
        expect(memberHeaders($grid, 'All Sellers')).toHaveLength(1);
        // A disabled drop area shows its items without the cross that removes them.
        const crosses = (role) => selectorArea(selectorOf($view), role).find('.ui-icon-close').length;
        expect([crosses('rows'), crosses('columns')]).toEqual([0, 1]);
    });
});

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotView filter popup', () => {
    // Bug 235921 of the old tracker: inside the panel of a splitter the popup opened away from its item.
    it.each(['grid', 'data selector'])('opens under the filter icon in the %s', async (part) => {
        const $view = await salesPivotView({ height: 350 });
        const $area = part === 'grid' ? gridArea(gridOf($view), 'rows') : selectorArea(selectorOf($view), 'rows');

        // The rows of the data selector are below the fold: the click scrolls its panel.
        const $icon = await openFilter($area, 'Date');

        const icon = $icon[0].getBoundingClientRect();
        const { left, top } = popup()[0].getBoundingClientRect();
        expect(Math.abs(left - icon.left)).toBeLessThanOrEqual(1);
        expect(Math.abs(top - icon.bottom)).toBeLessThanOrEqual(1);
    });

    it('closes when the user drags the splitter\'s bar', async () => {
        const $view = await salesPivotView();
        await openFilter(gridArea(gridOf($view), 'rows'), 'Date');

        await dragBar(splitterOf($view), -100);

        expect(popup()).toHaveLength(0);
    });
});

describe('igPivotView destroy', () => {
    it('leaves the element as it was, apart from its size', () => {
        const $view = pivotView();

        $view.igPivotView('destroy');

        expect($view.children()).toHaveLength(0);
        expect($view.attr('class') ?? '').toBe('');
        expect($view.data('igPivotView') ?? $view.data('ui-igPivotView')).toBeUndefined();
    });

    it('can be created again on the element', () => {
        const $view = pivotView();
        $view.igPivotView('destroy');

        $view.igPivotView({ width: 800, height: 400 });

        expect(gridOf($view).attr('id')).toBe(`${$view.attr('id')}_pivotGrid`);
        expect(splitterOf($view).width()).toBe(800);
    });
});
