// igDataChart point series: a point series draws a marker at the value of each item and no line,
// shows in the chart's legend, whose item fires its events, and draws the values a series added in
// place of a removed one takes from a new data source. Also the chart options the old page changed
// on its chart: zooming and the width.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    CHART_MODULES, categoryPositions, chartBlockedByXplatformDefect, createChart, expectPointsNear, innerChart, itemsOf, markerPositions,
    visualData,
} from './chart.js';
import { threeValueData } from './data.js';
import { enterClickAndLeave, legendFor, legendItems, legendTexts } from './legend.js';

await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.ui.chartlegend'] });

/** The options of the old page's point series of `valueMemberPath`. */
const pointSeries = (valueMemberPath) => ({
    name: 'ser1', title: 'Test Series', type: 'point', xAxis: 'x', yAxis: 'y', valueMemberPath, thickness: 1,
});

/**
 * A chart 400 pixels square with a point series of the `Value` of 10 items on a category X axis and
 * a numeric Y axis, and `options`.
 */
const pointChart = (options) => createChart({
    width: '400px',
    height: '400px',
    dataSource: threeValueData(10),
    axes: [
        { type: 'categoryX', name: 'x', label: 'Label' },
        { type: 'numericY', name: 'y' },
    ],
    series: [pointSeries('Value')],
    ...options,
});

/** The values of the labels of each axis in the chart's visual data. */
const axisLabels = (data) => itemsOf(data.axes()).map((axis) => itemsOf(axis.labels()).map((label) => String(label.labelValue())));

/** The labels the old page's numeric Y axis shows from `minimum` to `maximum`, every 5. */
const fives = (minimum, maximum) => Array.from({ length: ((maximum - minimum) / 5) + 1 }, (_, index) => String(minimum + (index * 5)));

/** The sizes of the canvases the chart draws on. */
const canvasSizes = ($chart) => $chart.children('.ui-chart-container').children('canvas').map((_, canvas) => `${canvas.width}x${canvas.height}`).get();

/** Expects the only series of the chart to draw a marker at each of `values` and no shape of its own. */
function expectMarkersAt($chart, values) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    const series = data.series().item(0);
    expect(series.shapes().count(), 'shapes').toBe(0);
    expectPointsNear(markerPositions(series), categoryPositions($chart, values, { yAxis: 'y' }), 2 / series.viewport().width(), 'markers');
    return data;
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart point series', () => {
    it('draws a marker at the value of each item, and no line, on three canvases of the chart\'s size', async () => {
        const data = threeValueData(10);
        const $chart = await pointChart({ dataSource: data });

        expect(canvasSizes($chart)).toEqual(['400x400', '400x400', '400x400']);
        const visual = expectMarkersAt($chart, data.map(({ Value }) => Value));
        // The values go from 6 to 36.
        expect(axisLabels(visual)).toEqual([data.map(({ Label }) => Label), fives(5, 40)]);
    });

    it('shows the series in the legend, whose item fires its mouse events with the series', async () => {
        const { legend, $legend, fired } = legendFor();
        await pointChart({ legend });

        expect(legendTexts($legend)).toEqual(['Test Series']);

        await enterClickAndLeave(legendItems($legend)[0]);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseEnter ser1', 'legendItemMouseLeftButtonDown ser1', 'legendItemMouseLeftButtonUp ser1', 'legendItemMouseLeave ser1',
        ]);
    });

    it('draws the values of a series added in place of a removed one, from a new data source', async () => {
        const $chart = await pointChart();

        $chart.igDataChart('option', 'series', [{ name: 'ser1', remove: true }]);

        expect(innerChart($chart).series().count()).toBe(0);

        $chart.igDataChart('option', 'series', [pointSeries('Value1')]);
        const data = threeValueData(7);
        $chart.igDataChart('option', 'dataSource', data);

        expect($chart.igDataChart('option', 'series')).toEqual([expect.objectContaining({ name: 'ser1', valueMemberPath: 'Value1' })]);
        expect($chart.igDataChart('option', 'dataSource')).toBe(data);
        const visual = expectMarkersAt($chart, data.map(({ Value1 }) => Value1));
        // The values go from 6 to 45.
        expect(axisLabels(visual)).toEqual([data.map(({ Label }) => Label), fives(5, 45)]);
    });

    it('turns horizontal and vertical zooming on and off', async () => {
        const $chart = await pointChart();
        const chart = innerChart($chart);

        for (const zoomable of [true, false]) {
            $chart.igDataChart('option', 'horizontalZoomable', zoomable);
            $chart.igDataChart('option', 'verticalZoomable', zoomable);

            expect($chart.igDataChart('option', 'horizontalZoomable')).toBe(zoomable);
            expect($chart.igDataChart('option', 'verticalZoomable')).toBe(zoomable);
            expect(chart.horizontalZoomable()).toBe(zoomable);
            expect(chart.verticalZoomable()).toBe(zoomable);
        }
    });

    it('takes a new width', async () => {
        const $chart = await pointChart();

        $chart.igDataChart('option', 'width', '500px');

        expect($chart.igDataChart('option', 'width')).toBe('500px');
        expect($chart.css('width')).toBe('500px');
        await expect.poll(() => canvasSizes($chart), { timeout: 5000 }).toEqual(['500x400', '500x400', '500x400']);
    });
});
