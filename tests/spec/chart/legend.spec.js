// igChartLegend with an igDataChart: the chart creates the legend in the element its `legend` option
// names, with an item for each series that shows its title, adds and changes items as series are
// added and changed, and the legend fires its item events with the chart, the series and the legend.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, hoverExactly, loadIgnite, track, uniqueId, unhover } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect, createChart } from './chart.js';
import { categoryData } from './data.js';

// By module name: the widget name igChartLegend would load `infragistics.ui.chart.template.js`, an
// older variant of the chart widgets that the xplatform package also ships, which defines it first.
const $ = await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.ui.chartlegend'] });

const EVENTS = ['legendItemMouseEnter', 'legendItemMouseLeave', 'legendItemMouseLeftButtonDown', 'legendItemMouseLeftButtonUp'];

/**
 * Legend options for the element `id`, 100 by 100 pixels, whose item events are recorded in `fired`
 * as `{ name, series, chart, legend }`: the event, the name of the series its `ui.series` is, and its
 * `ui.chart` and `ui.legend`.
 */
function legendOptions(id, fired) {
    const options = { element: id, width: 100, height: 100 };
    for (const name of EVENTS) {
        options[name] = (event, ui) => {
            fired.push({ name, series: ui.series.name, chart: ui.chart, legend: ui.legend });
        };
    }
    return options;
}

/**
 * A `<div>` for the legend and a chart with a line series titled "Test Series" whose `legend` option
 * names it, as the old page had. Resolves with both and the events the legend fired.
 */
async function chartWithLegend() {
    const id = uniqueId('legend');
    const $legend = track($('<div></div>').attr('id', id).appendTo(fixture()), 'igChartLegend');
    const fired = [];
    const $chart = await createChart({
        width: '500px',
        height: '500px',
        dataSource: categoryData(),
        axes: [
            { name: 'xAxis', type: 'categoryX', label: 'Label' },
            { name: 'yAxis', type: 'numericY', minimumValue: 0, maximumValue: 100 },
        ],
        series: [{ name: 'series1', title: 'Test Series', type: 'line', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value' }],
        legend: legendOptions(id, fired),
    });
    return { $chart, $legend, fired };
}

/** Adds an area series named series2, titled "new series", to the chart, as the old page did. */
function addSeries($chart) {
    $chart.igDataChart('option', 'series', [{ name: 'series2', title: 'new series', type: 'area', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value' }]);
}

/**
 * The items of the legend: the rows of its table (directly in the table, or in a `<tbody>`, as the
 * legend created again on jQuery 1.9 has them).
 */
const items = ($legend) => $legend.children('table').find('tr');

/** The texts of the legend's items, in order. */
const itemTexts = ($legend) => items($legend).map((_, row) => $(row).children('td').eq(1).text()).get();

/** Expects the legend's element, its list and each item to have the legend's classes. */
function expectLegendMarkup($legend) {
    expect($legend.attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-corner-all', 'ui-widget-content', 'ui-chart-legend']));
    expect($legend.children('table').hasClass('ui-chart-legend-items-list')).toBe(true);
    items($legend).each((index, row) => {
        expect($(row).hasClass('ui-chart-legend-item'), `item ${index}`).toBe(true);
        expect($(row).children('td').eq(0).hasClass('ui-chart-legend-item-badge'), `badge of item ${index}`).toBe(true);
        expect($(row).children('td').eq(1).hasClass('ui-chart-legend-item-text'), `text of item ${index}`).toBe(true);
    });
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igChartLegend of an igDataChart', () => {
    it('is created in the element the legend option names, with an item showing the title of each series', async () => {
        const { $legend } = await chartWithLegend();

        expect($legend.data('igChartLegend')).toBeDefined();
        expect($legend.css('width')).toBe('100px');
        expect($legend.css('height')).toBe('100px');
        expectLegendMarkup($legend);
        expect(itemTexts($legend)).toEqual(['Test Series']);
    });

    it('adds an item for a series added to the chart, and shows the new title of a series', async () => {
        const { $chart, $legend } = await chartWithLegend();

        addSeries($chart);

        expect(itemTexts($legend)).toEqual(['Test Series', 'new series']);
        expectLegendMarkup($legend);

        $chart.igDataChart('option', 'series', [{ name: 'series2', title: 'new title' }]);

        expect(itemTexts($legend)).toEqual(['Test Series', 'new title']);
    });

    it('fires legendItemMouseEnter and legendItemMouseLeave with the chart, the series and the legend when the pointer enters and leaves an item', async () => {
        const { $chart, $legend, fired } = await chartWithLegend();
        addSeries($chart);
        const item = items($legend)[1];

        await hoverExactly(item);
        await unhover(item);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual(['legendItemMouseEnter series2', 'legendItemMouseLeave series2']);
        for (const { chart, legend } of fired) {
            expect(chart).toBe($chart.data('igDataChart').options);
            expect(legend).toBe($legend.data('igChartLegend').options);
        }
    });

    it('fires legendItemMouseLeftButtonDown and legendItemMouseLeftButtonUp with the chart, the series and the legend when an item is clicked', async () => {
        const { $chart, $legend, fired } = await chartWithLegend();
        addSeries($chart);

        await clickExactly(items($legend)[1]);

        const buttonEvents = fired.filter(({ name }) => name.includes('Button'));
        expect(buttonEvents.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseLeftButtonDown series2', 'legendItemMouseLeftButtonUp series2',
        ]);
        for (const { chart, legend } of buttonEvents) {
            expect(chart).toBe($chart.data('igDataChart').options);
            expect(legend).toBe($legend.data('igChartLegend').options);
        }
    });

    it('removes its classes, width and items when it is destroyed', async () => {
        const { $legend } = await chartWithLegend();

        $legend.igChartLegend('destroy');

        expect($legend.data('igChartLegend')).toBeUndefined();
        expect($legend.attr('class') ?? '').toBe('');
        // Not its height: the legend restores the height to the width it was given (100px), a defect
        // of the xplatform package (Infragistics-Developer-Tools/dev-tools#4243).
        expect($legend[0].style.width).toBe('');
        expect($legend.children()).toHaveLength(0);
    });

    it('is created again from the legend option of the series after it was destroyed, and fires its events', async () => {
        const { $chart, $legend } = await chartWithLegend();
        addSeries($chart);
        $legend.igChartLegend('destroy');
        const fired = [];

        // As the old page did: the legend option of each series names the element.
        $chart.igDataChart('option', 'series', [{ name: 'series1', legend: legendOptions($legend.attr('id'), fired) }]);
        $chart.igDataChart('option', 'series', [{ name: 'series2', legend: legendOptions($legend.attr('id'), fired) }]);

        expect($legend.data('igChartLegend')).toBeDefined();
        expect($legend.css('width')).toBe('100px');
        expect($legend.css('height')).toBe('100px');
        expectLegendMarkup($legend);
        expect(itemTexts($legend)).toEqual(['Test Series', 'new series']);

        const item = items($legend)[1];
        await hoverExactly(item);
        await unhover(item);
        await clickExactly(item);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseEnter series2', 'legendItemMouseLeave series2', 'legendItemMouseEnter series2',
            'legendItemMouseLeftButtonDown series2', 'legendItemMouseLeftButtonUp series2',
        ]);
        for (const { chart, legend } of fired) {
            expect(chart).toBe($chart.data('igDataChart').options);
            expect(legend).toBe($legend.data('igChartLegend').options);
        }
    });
});
