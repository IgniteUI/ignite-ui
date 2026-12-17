// What igPivotGrid and igPivotDataSelector leave behind when they are destroyed or get another data source.
// The data source can outlive them: the page creates it, and the two widgets, or a chart, share it.
//
// https://github.com/IgniteUI/ignite-ui/issues/2574
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fakeRemote, fixture, http, HttpResponse, loadIgnite, mount, recordEvents } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE, updated } from '../olap/olap.js';
import { sales } from './data.js';
import { captions, clickRemove, COLLAPSED, gridArea, pivotPage, pivotTable, rendered, salesDataSource, selectorArea } from './pivot.js';

const $ = await loadIgnite({ modules: ['igPivotGrid', 'igPivotDataSelector', ...FLAT_DATA_SOURCE] });

afterEach(() => {
    vi.restoreAllMocks();
});

/**
 * How many handlers are on the events of a data source and on its collections, the filters, the rows, the
 * columns and the measures. Once it is initialized, the data source has one of its own on each collection.
 */
function handlers(dataSource) {
    const events = Object.values($._data(dataSource, 'events') ?? {}).flat().length;
    const [filters, rows, columns, measures] = ['_filters', '_rowAxis', '_columnAxis', '_measures'].map((name) => {
        // A $.ig.Delegate: a function, which lists its handlers when it is made of several.
        const changed = dataSource.dataSource()[name].collectionChanged;
        const list = [];
        changed?.enumerate?.(list);
        return list.length || (changed ? 1 : 0);
    });
    return { events, filters, rows, columns, measures };
}

/** The handlers of an initialized data source no widget uses, and of one that one widget uses. */
const UNUSED = { events: 0, filters: 1, rows: 1, columns: 1, measures: 1 };
const USED = { events: 2, filters: 2, rows: 2, columns: 2, measures: 2 };

const WIDGETS = ['igPivotGrid', 'igPivotDataSelector'];

/** Creates one of the widgets on `dataSource`. */
function pivotWidget(widget, dataSource, parent) {
    return mount(widget, { dataSource }, { tag: widget === 'igPivotGrid' ? 'table' : 'div', parent });
}

describe.skipIf(collectionBindingBlockedByXplatformDefect())('destroying the pivot widgets', () => {
    it.each(WIDGETS)('leaves no handler of %s on its data source', (widget) => {
        const dataSource = salesDataSource();
        const $element = pivotWidget(widget, dataSource);
        expect(handlers(dataSource)).toEqual(USED);

        $element[widget]('destroy');

        expect(handlers(dataSource)).toEqual(UNUSED);
    });

    it('leaves the data selector working when the grid is destroyed', async () => {
        const { $grid, $selector } = await pivotPage();

        $grid.igPivotGrid('destroy');
        await clickRemove(selectorArea($selector, 'columns'), 'Seller');

        expect(captions(selectorArea($selector, 'columns'))).toEqual([]);
    });

    it('leaves the grid working when the data selector is destroyed', async () => {
        const { $grid, $selector } = await pivotPage();

        $selector.igPivotDataSelector('destroy');
        await rendered($grid, () => clickRemove(gridArea($grid, 'columns'), 'Seller'));

        expect(captions(gridArea($grid, 'columns'))).toEqual([]);
        expect(pivotTable($grid)).toEqual({ columns: [''], rows: [['All Periods', '2127']] });
    });

    it.each(WIDGETS)('leaves no drop target of %s', (widget) => {
        const targets = () => Object.values($.ui.ddmanager.droppables).flat().length;
        const before = targets();
        const $element = pivotWidget(widget, salesDataSource());
        expect(targets()).toBeGreaterThan(before);

        $element[widget]('destroy');

        expect(targets()).toBe(before);
        expect($element.hasClass('ui-droppable')).toBe(false);
    });

    // A grid created in a hidden element looks every 300 ms whether it is visible, to measure its drop areas
    // then. So does the igGrid it draws with.
    it('stops the timers of a grid that is hidden', () => {
        const $hidden = $('<div>').hide().appendTo(fixture());
        const started = vi.spyOn(window, 'setInterval');
        const stopped = vi.spyOn(window, 'clearInterval');
        const $grid = pivotWidget('igPivotGrid', salesDataSource(), $hidden);
        const running = () => started.mock.results.map((result) => result.value).filter((timer) => !stopped.mock.calls.flat().includes(timer));
        expect(running()).not.toEqual([]);

        $grid.igPivotGrid('destroy');

        expect(running()).toEqual([]);
    });

    it.each(WIDGETS)('leaves no handler of %s when it is destroyed before the data arrives', async (widget) => {
        fakeRemote(http.get('/api/sales', () => HttpResponse.json(sales())));
        const dataSource = salesDataSource({ dataSource: '/api/sales' });
        const $element = pivotWidget(widget, dataSource);
        expect(dataSource.isInitialized()).toBe(false);

        $element[widget]('destroy');
        await expect.poll(() => dataSource.isInitialized()).toBe(true);

        expect(handlers(dataSource)).toEqual(UNUSED);
    });
});

describe.skipIf(collectionBindingBlockedByXplatformDefect())('giving the pivot widgets another data source', () => {
    it.each(WIDGETS)('leaves no handler of %s on the old one', (widget) => {
        const old = salesDataSource();
        const dataSource = salesDataSource();
        const $element = pivotWidget(widget, old);

        $element[widget]('option', 'dataSource', dataSource);

        expect(handlers(old)).toEqual(UNUSED);
        expect(handlers(dataSource)).toEqual(USED);
    });

    it.each(WIDGETS)('leaves no handler of %s on the old one when its data arrives later', async (widget) => {
        fakeRemote(http.get('/api/sales', () => HttpResponse.json(sales())));
        const old = salesDataSource({ dataSource: '/api/sales' });
        const $element = pivotWidget(widget, old);
        expect(old.isInitialized()).toBe(false);

        $element[widget]('option', 'dataSource', salesDataSource());
        await expect.poll(() => old.isInitialized()).toBe(true);

        expect(handlers(old)).toEqual(UNUSED);
    });

    it('does not render the grid when the old one is updated', async () => {
        const { $grid, dataSource: old } = await pivotPage();
        $grid.igPivotGrid('option', 'dataSource', salesDataSource());
        const renders = recordEvents($grid, ['igpivotgridpivotgridrendered', 'igpivotgriddatasourceupdated']);

        old.removeColumnItem(old.columnAxis()[0]);
        await updated(old);

        expect(renders).toHaveLength(0);
        expect(captions(gridArea($grid, 'columns'))).toEqual(['Seller']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });
});
