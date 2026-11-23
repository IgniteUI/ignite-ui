// igDataChart polar series: a polar spline area series draws a marker at the angle and radius of each
// item and fills a curve through them, shows in the chart's legend, whose item fires its events, and
// a series added in place of a removed one draws in its brush from a new data source.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    appearanceOf, axisOf, CHART_MODULES, chartBlockedByXplatformDefect, createChart, expectPointsNear, itemsOf, markerPositions, pathFigures,
    seriesOf, visualData,
} from './chart.js';
import { threeValueData } from './data.js';
import { enterClickAndLeave, legendFor, legendItems, legendTexts } from './legend.js';

await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.datachart_polar', 'infragistics.ui.chartlegend'] });

const RED = { a: 255, r: 255, g: 0, b: 0 };

/** The old page's polar spline area series: the angle of each item from `Value`, its radius from `Value2`. */
const polarSeries = (options) => ({
    name: 'ser1', type: 'polarSplineArea', angleAxis: 'angleAxis', radiusAxis: 'radiusAxis', angleMemberPath: 'Value', radiusMemberPath: 'Value2', ...options,
});

/**
 * A chart 400 pixels square with a polar spline area series of 10 items on a numeric angle axis and a
 * numeric radius axis, and `options`.
 */
const polarChart = (options) => createChart({
    width: '400px',
    height: '400px',
    dataSource: threeValueData(10),
    axes: [
        { name: 'angleAxis', type: 'numericAngle' },
        { name: 'radiusAxis', type: 'numericRadius' },
    ],
    series: [polarSeries()],
    ...options,
});

/** The values of the labels of each axis in the chart's visual data. */
const axisLabels = (data) => itemsOf(data.axes()).map((axis) => itemsOf(axis.labels()).map((label) => String(label.labelValue())));

/** The sizes of the canvases the chart draws on. */
const canvasSizes = ($chart) => $chart.children('.ui-chart-container').children('canvas').map((_, canvas) => `${canvas.width}x${canvas.height}`).get();

/**
 * Where a polar series puts the items, scaled to the viewport like `visualData`: around the middle of
 * the chart, clockwise from the right at the angle of `Value` on the angle axis (a full turn from its
 * minimum to its maximum), and away from the middle by the radius of `Value2` on the radius axis (from
 * its minimum to its maximum over the share of half the chart its radius extent scale gives).
 */
function polarPositions($chart, items) {
    const range = (axis) => [$chart.igDataChart('getActualMinimumValue', axis), $chart.igDataChart('getActualMaximumValue', axis)];
    const [angleMinimum, angleMaximum] = range('angleAxis');
    const [radiusMinimum, radiusMaximum] = range('radiusAxis');
    const radiusAxis = axisOf($chart, 'radiusAxis');
    const inner = radiusAxis.innerRadiusExtentScale() / 2;
    const outer = radiusAxis.radiusExtentScale() / 2;
    return items.map(({ Value, Value2 }) => {
        const angle = 2 * Math.PI * (Value - angleMinimum) / (angleMaximum - angleMinimum);
        const radius = inner + ((outer - inner) * (Value2 - radiusMinimum) / (radiusMaximum - radiusMinimum));
        return { x: 0.5 + (radius * Math.cos(angle)), y: 0.5 + (radius * Math.sin(angle)) };
    });
}

/**
 * Expects the only series of the chart to draw a marker at the position of each of `items`, and a
 * curve and a filled area through them, each of one figure; returns the chart's visual data and the
 * shapes by name.
 */
function expectPolarSplineArea($chart, items) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    const series = data.series().item(0);
    expectPointsNear(markerPositions(series), polarPositions($chart, items), 2 / series.viewport().width(), 'markers');
    const shapes = Object.fromEntries(itemsOf(series.shapes()).map((shape) => [shape.name(), shape]));
    expect(Object.keys(shapes)).toEqual(['trendLine', 'polarShape', 'fillShape']);
    // A curve, not a polygon through the items.
    expect(pathFigures(shapes.polarShape).map((points) => points.length > items.length)).toEqual([true]);
    expect(pathFigures(shapes.fillShape).map((points) => points.length > items.length)).toEqual([true]);
    return { data, shapes };
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart polar series', () => {
    it('draws a marker at the angle and radius of each item, and a filled curve through them, on three canvases of the chart\'s size', async () => {
        const items = threeValueData(10);
        const $chart = await polarChart({ dataSource: items });

        expect(canvasSizes($chart)).toEqual(['400x400', '400x400', '400x400']);
        const { data } = expectPolarSplineArea($chart, items);
        // The angles go from 6 to 36, the radii from 6 to 64.
        expect(axisLabels(data)).toEqual([['5', '10', '15', '20', '25', '30', '35'], ['0', '20', '40', '60', '70']]);
    });

    it('shows the series in the legend, whose item fires its mouse events with the series', async () => {
        const { legend, $legend, fired } = legendFor();
        await polarChart({ legend });

        // The series has no title.
        expect(legendTexts($legend)).toEqual(['Series Title']);

        await enterClickAndLeave(legendItems($legend)[0]);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseEnter ser1', 'legendItemMouseLeftButtonDown ser1', 'legendItemMouseLeftButtonUp ser1', 'legendItemMouseLeave ser1',
        ]);
    });

    it('draws a series added in place of a removed one in its brush, from a new data source', async () => {
        const $chart = await polarChart();

        $chart.igDataChart('option', 'series', [{ name: 'ser1', remove: true }]);
        $chart.igDataChart('option', 'series', [polarSeries({ brush: 'red' })]);
        const items = threeValueData(7);
        $chart.igDataChart('option', 'dataSource', items);

        expect(seriesOf($chart, 'ser1').fastItemsSource().count()).toBe(7);
        const { shapes } = expectPolarSplineArea($chart, items);
        expect(appearanceOf(shapes.fillShape).fill).toEqual(RED);
    });
});
