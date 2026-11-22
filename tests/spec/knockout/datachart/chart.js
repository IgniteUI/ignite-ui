// igDataChart bound with Knockout, as the knockout datachart specs use it: loading the chart with its
// Knockout binding handler, binding charts to a view model the way the old pages did, recording what
// the binding handler tells a chart, and reading what a chart holds.
//
// igDataChart and its binding handler (`extensions/infragistics.ui.datachart.knockout-extensions`)
// come from the xplatform package. The binding handler creates the chart with the items of the
// array, then subscribes to the observable array and to the observables of every item, and tells the
// chart about each change with `notifyInsertItem`, `notifyRemoveItem` and `notifySetItem`. The chart
// draws on a canvas: the specs read what it holds from its series instead, the items it has and the
// values it took from them, which change only when it is notified.
import { expect } from 'vitest';
import { fixture, loadIgnite, track, uniqueId } from '#harness';

/** igDataChart, its category series (line, column) and the binding handler. */
export const CHART_MODULES = [
    'igDataChart',
    'infragistics.datachart_category',
    'extensions/infragistics.ui.datachart.knockout-extensions',
];

/** Loads igDataChart with its Knockout binding handler and Knockout. Returns the page's jQuery and Knockout. */
export async function loadKnockoutChart() {
    const $ = await loadIgnite({ modules: CHART_MODULES });
    return { $, ko: window.ko };
}

/**
 * Whether igDataChart cannot be created on this page's jQuery because of a known defect of the
 * xplatform package: on jQuery 4, its chart widget (`infragistics.dvcommonwidget.js`, 25.1.86) calls
 * `$.type`, which jQuery 4 removed, while it creates the chart, and creating it throws
 * "$.type is not a function". The defect is in the cross-platform build and is reported to its team,
 * not logged here; while it lasts, the specs skip their tests on jQuery 4 (the job lists them as
 * skipped), and they run again by themselves once the package no longer throws. Any other error
 * while the chart is created is not covered and fails the tests.
 */
export function chartBlockedByXplatformDefect() {
    const $ = window.jQuery;
    const $probe = $('<div></div>').appendTo(fixture());
    try {
        $probe.igDataChart({ width: '100px', height: '100px' });
        $probe.igDataChart('destroy');
        return false;
    } catch (error) {
        return error instanceof TypeError && error.message.includes('$.type is not a function');
    } finally {
        $probe.remove();
    }
}

/**
 * An item of the old pages: a constructor (not an object literal, which the binding handler would
 * copy along with the options) whose `label` (the category) and `value` (the series value) are
 * observables, or plain values where `plain` names them.
 */
export function DataItem(label, value, value2, { plain = [] } = {}) {
    const { ko } = window;
    const property = (name, initial) => (plain.includes(name) ? initial : ko.observable(initial));
    this.label = property('label', label);
    this.value = property('value', value);
    this.value2 = property('value2', value2);
}

/** The items the old pages start with. */
export function initialItems(options) {
    return [['A', 1, 5], ['B', 2, 4], ['C', 3, 8], ['D', 4, 2], ['E', 5, 1]].map(([label, value, value2]) => new DataItem(label, value, value2, options));
}

/**
 * The options of the old pages' charts, on `dataSource`: a category X axis of the items' labels, a
 * numeric Y axis from 0 to 40 and a series of `type` (`'line'` or `'column'`) of their values.
 */
export function chartOptions(dataSource, type) {
    return {
        dataSource,
        width: '400px',
        height: '300px',
        axes: [
            { name: 'xAxis', type: 'categoryX', label: 'label' },
            { name: 'yAxis', type: 'numericY', minimumValue: 0, maximumValue: 40 },
        ],
        series: [{ name: 'series1', type, xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'value', markerType: 'automatic' }],
    };
}

/**
 * Binds a new igDataChart to the view model `model` the way a page does, with
 * `data-bind="igDataChart: …"` on a `<div>` and `ko.applyBindings`; `options` are the chart's options,
 * read from the binding context. Returns the `<div>`. The binding handler creates the chart at once.
 */
export function bindChart(model, options, { id = uniqueId('chart'), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $chart = $('<div></div>').attr({ id, 'data-bind': 'igDataChart: $igDataChart' }).appendTo(parent);
    track($chart, 'igDataChart');
    window.ko.applyBindings(model, $chart[0], (context) => {
        context.$igDataChart = options;
    });
    return $chart;
}

/** The old pages' two charts bound to `model.data`: a line chart and a column chart. */
export function bindCharts(model) {
    return [bindChart(model, chartOptions(model.data, 'line')), bindChart(model, chartOptions(model.data, 'column'))];
}

/** The series of a chart (the first, the only one of the old pages' charts). */
function seriesOf($chart) {
    return $chart.data('igDataChart')._chart.series().item(0);
}

/**
 * What the series of a chart holds: its items, in order, and the value it took from each, which
 * it reads again only for an item it is notified about.
 */
export function chartItems($chart) {
    const series = seriesOf($chart);
    const items = series.fastItemsSource();
    const values = series.valueColumn();
    return Array.from({ length: items.count() }, (_, index) => ({ item: items.item(index), value: values.item(index) }));
}

/**
 * Expects the series of each chart to hold `items` (the view model's items, by identity), in this
 * order, with their values, and its category axis to have a category for each.
 */
export function expectChartsToHold($charts, items) {
    const { ko } = window;
    for (const $chart of $charts) {
        const held = chartItems($chart);
        expect(held.map(({ item }) => items.indexOf(item)), `items of #${$chart.attr('id')}`).toEqual(items.map((_, index) => index));
        expect(held.map(({ value }) => value), `values of #${$chart.attr('id')}`).toEqual(items.map((item) => ko.unwrap(item.value)));
        expect($chart.data('igDataChart')._chart.axes().item(0).itemsCount(), `categories of #${$chart.attr('id')}`).toBe(items.length);
    }
}

/** The labels of `items`, the categories a chart shows for them. */
export function labels(items) {
    return items.map((item) => window.ko.unwrap(item.label));
}

/**
 * Records what the binding handler tells a chart: each call of `notifyInsertItem` (`'insert'`),
 * `notifyRemoveItem` (`'remove'`) and `notifySetItem` (`'set'`), as `{ type, index, label, source }`
 * with the label the item had at the time and the data source the call names. The calls go on to
 * the chart.
 */
export function recordNotifications($chart) {
    const chart = $chart.data('igDataChart');
    const calls = [];
    for (const [method, type] of [['notifyInsertItem', 'insert'], ['notifyRemoveItem', 'remove'], ['notifySetItem', 'set']]) {
        const original = chart[method];
        chart[method] = function (source, index, item, ...rest) {
            calls.push({ type, index, label: window.ko.unwrap(item.label), source });
            return original.call(this, source, index, item, ...rest);
        };
    }
    return calls;
}

/**
 * Takes the calls `recordNotifications` recorded so far and sums them up: the items inserted and
 * removed, in order, as `'insert 5 F'` (type, index, label), and the indexes of the items the chart
 * was told had changed, in order, each once (the binding handler tells it once for each observable
 * of an item that changes, and once for each observable of an item it starts to watch). Expects every
 * call to name `source` as the data source.
 */
export function takeNotifications(calls, source) {
    const taken = calls.splice(0);
    for (const call of taken) {
        expect(call.source, `data source named by ${call.type} ${call.index}`).toBe(source);
    }
    return {
        changed: taken.filter(({ type }) => type !== 'set').map(({ type, index, label }) => `${type} ${index} ${label}`),
        set: [...new Set(taken.filter(({ type }) => type === 'set').map(({ index }) => index))],
    };
}
