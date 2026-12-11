// igDataChart radial series: a radial area series draws a marker for each item at the angle of its
// category and the radius of its value, and fills the area through them; it shows in the chart's
// legend, whose item fires its events; and a radial line series added in place of it draws a line in
// its brush through the values of a new data source.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    appearanceOf, axisOf, CHART_MODULES, chartBlockedByXplatformDefect, createChart, expectPointsNear, itemsOf, markerPositions, pathFigures,
    seriesOf, visualData,
} from './chart.js';
import { threeValueData } from './data.js';
import { enterClickAndLeave, legendFor, legendItems, legendTexts } from './legend.js';

await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.datachart_radial', 'infragistics.ui.chartlegend'] });

const RED = { a: 255, r: 255, g: 0, b: 0 };

/**
 * A chart 400 pixels square with the old page's radial area series of the `Value2` of 10 items on a
 * category angle axis and a numeric radius axis, and `options`.
 */
const radialChart = (options) => createChart({
    width: '400px',
    height: '400px',
    dataSource: threeValueData(10),
    axes: [
        { name: 'x', type: 'categoryAngle', label: 'Label' },
        { name: 'y', type: 'numericRadius' },
    ],
    series: [{ name: 'ser1', type: 'radialArea', angleAxis: 'x', valueAxis: 'y', valueMemberPath: 'Value2', showTooltip: true }],
    ...options,
});

/** The values of the labels of each axis in the chart's visual data. */
const axisLabels = (data) => itemsOf(data.axes()).map((axis) => itemsOf(axis.labels()).map((label) => String(label.labelValue())));

/** The sizes of the canvases the chart draws on. */
const canvasSizes = ($chart) => $chart.children('.ui-chart-container').children('canvas').map((_, canvas) => `${canvas.width}x${canvas.height}`).get();

/**
 * Where a radial series puts `values`, scaled to the viewport like `visualData`: around the middle of
 * the chart, clockwise from the right, an equal share of a full turn for each category, and away from
 * the middle by the radius of each value on the radius axis `y` (from its minimum to its maximum over
 * the share of half the chart its radius extent scale gives).
 */
function radialPositions($chart, values) {
    const minimum = $chart.igDataChart('getActualMinimumValue', 'y');
    const maximum = $chart.igDataChart('getActualMaximumValue', 'y');
    const radiusAxis = axisOf($chart, 'y');
    const inner = radiusAxis.innerRadiusExtentScale() / 2;
    const outer = radiusAxis.radiusExtentScale() / 2;
    return values.map((value, index) => {
        const angle = 2 * Math.PI * index / values.length;
        const radius = inner + ((outer - inner) * (value - minimum) / (maximum - minimum));
        return { x: 0.5 + (radius * Math.cos(angle)), y: 0.5 + (radius * Math.sin(angle)) };
    });
}

/**
 * Expects the only series of the chart to draw a marker at the position of each of `values`, and
 * returns the chart's visual data, the shapes of the series by name, the expected positions and the
 * tolerance of the position checks (2 pixels).
 */
function expectMarkersAt($chart, values) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    const series = data.series().item(0);
    const expected = radialPositions($chart, values);
    const tolerance = 2 / series.viewport().width();
    expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
    const shapes = Object.fromEntries(itemsOf(series.shapes()).map((shape) => [shape.name(), shape]));
    return { data, shapes, expected, tolerance };
}

/** Expects `shape` to be one figure through `expected`, closed back to the first point. */
function expectClosedFigureThrough(shape, expected, tolerance) {
    const figures = pathFigures(shape);
    expect(figures).toHaveLength(1);
    expectPointsNear(figures[0], [...expected, expected[0]], tolerance, `points of ${shape.name()}`);
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart radial series', () => {
    it('draws a radial area series with a marker for each item, and fills the area through them, on three canvases of the chart\'s size', async () => {
        const items = threeValueData(10);
        const $chart = await radialChart({ dataSource: items });

        expect(canvasSizes($chart)).toEqual(['400x400', '400x400', '400x400']);
        const { data, shapes, expected, tolerance } = expectMarkersAt($chart, items.map(({ Value2 }) => Value2));
        // The values go from 6 to 64.
        expect(axisLabels(data)).toEqual([items.map(({ Label }) => Label), ['0', '20', '40', '60', '70']]);
        expect(Object.keys(shapes)).toEqual(['trendLine', 'lowerShape', 'upperShape', 'translucentShape', 'fillShape']);
        expectClosedFigureThrough(shapes.upperShape, expected, tolerance);
        expectClosedFigureThrough(shapes.fillShape, expected, tolerance);
    });

    it('shows the series in the legend, whose item fires its mouse events with the series', async () => {
        const { legend, $legend, fired } = legendFor();
        await radialChart({ legend });

        // The series has no title.
        expect(legendTexts($legend)).toEqual(['Series Title']);

        await enterClickAndLeave(legendItems($legend)[0]);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseEnter ser1', 'legendItemMouseLeftButtonDown ser1', 'legendItemMouseLeftButtonUp ser1', 'legendItemMouseLeave ser1',
        ]);
    });

    it('draws a radial line series added in place of the area series in its brush, through the values of a new data source', async () => {
        const $chart = await radialChart();

        $chart.igDataChart('option', 'series', [{ name: 'ser1', remove: true }]);
        $chart.igDataChart('option', 'series', [{ name: 'ser1', type: 'radialLine', brush: 'red', angleAxis: 'x', valueAxis: 'y', valueMemberPath: 'Value1' }]);
        const items = threeValueData(7);
        $chart.igDataChart('option', 'dataSource', items);

        const series = seriesOf($chart, 'ser1');
        expect(series.$type.name).toBe('RadialLineSeries');
        expect(series.fastItemsSource().count()).toBe(7);
        const { data, shapes, expected, tolerance } = expectMarkersAt($chart, items.map(({ Value1 }) => Value1));
        // The values go from 6 to 45.
        expect(axisLabels(data)).toEqual([items.map(({ Label }) => Label), ['5', '15', '25', '35', '45']]);
        // A line, without the filled area.
        expect(Object.keys(shapes)).toEqual(['trendLine', 'lowerShape', 'upperShape', 'translucentShape']);
        expect(appearanceOf(shapes.lowerShape).stroke).toEqual(RED);
        expectClosedFigureThrough(shapes.lowerShape, expected, tolerance);
    });
});
