// igDataChart stacked area series: a stacked area series fills an area for each of its fragments,
// from the top of the fragment below it up to the stacked values; its fragments show in the chart's
// legend, whose items fire their events; and a series added in place of a removed one draws its
// fragments in their brushes from a new data source.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { appearanceOf, CHART_MODULES, chartBlockedByXplatformDefect, createChart, itemsOf, pathFigures, visualData } from './chart.js';
import { threeValueData } from './data.js';
import { enterClickAndLeave, legendFor, legendItems, legendTexts } from './legend.js';

await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.datachart_stacked', 'infragistics.ui.chartlegend'] });

const FIELDS = ['Value', 'Value1', 'Value2'];
const CYAN = { a: 255, r: 0, g: 255, b: 255 };
const RED = { a: 255, r: 255, g: 0, b: 0 };
const ORANGE = { a: 255, r: 255, g: 165, b: 0 };

/** The old page's stacked area series, with a fragment for each of `FIELDS`, with `brushes` if given. */
const stackedArea = (brushes = []) => ({
    type: 'stackedArea',
    name: 'ser1',
    xAxis: 'x',
    yAxis: 'y',
    series: FIELDS.map((valueMemberPath, index) => ({
        type: 'stackedFragment', name: `ser1${index + 1}`, valueMemberPath, ...(brushes[index] ? { brush: brushes[index] } : {}),
    })),
});

/**
 * A chart 400 pixels square with the stacked area series of 10 items on a category X axis and a
 * numeric Y axis, and `options`.
 */
const stackedChart = (options) => createChart({
    width: '400px',
    height: '400px',
    dataSource: threeValueData(10),
    axes: [
        { type: 'categoryX', name: 'x', label: 'Label' },
        { type: 'numericY', name: 'y' },
    ],
    series: [stackedArea()],
    ...options,
});

/** The values of the labels of each axis in the chart's visual data. */
const axisLabels = (data) => itemsOf(data.axes()).map((axis) => itemsOf(axis.labels()).map((label) => String(label.labelValue())));

/** The sizes of the canvases the chart draws on. */
const canvasSizes = ($chart) => $chart.children('.ui-chart-container').children('canvas').map((_, canvas) => `${canvas.width}x${canvas.height}`).get();

/**
 * The height of a line through `points` (from left to right) at `x`. The series leaves out the
 * points of its outline that lie on a straight line between their neighbours, so the heights at the
 * categories are read from the line, not from its points.
 */
function heightAt(points, x) {
    const after = points.findIndex((point) => point.x >= x - 1e-9);
    expect(after, `a point at or after ${x}`).toBeGreaterThanOrEqual(0);
    if (after === 0 || Math.abs(points[after].x - x) < 1e-9) {
        return points[after].y;
    }
    const [from, to] = [points[after - 1], points[after]];
    return from.y + ((to.y - from.y) * (x - from.x) / (to.x - from.x));
}

/** Expects a line through `points` to be at `heights` (scaled to the viewport) at each category, within `tolerance`. */
function expectLineAt(points, heights, tolerance, what) {
    heights.forEach((height, index) => {
        const x = index / (heights.length - 1);
        const y = heightAt(points, x);
        expect(Math.abs(y - height), `${what} at category ${index}: ${y}, expected ${height}`).toBeLessThanOrEqual(tolerance);
    });
}

/**
 * Expects the chart's only series to have a fragment for each of `FIELDS` with the four shapes of an
 * area, whose outline (`upperShape`) goes through the stacked values of `items` up to it (on the
 * numeric Y axis, from its minimum, 0, to its maximum), and whose fill (`fillShape`) is the area from
 * there down to the outline of the fragment below it (or the bottom of the chart), in `fills` if
 * given (the outline is in the fragment's outline color, not its brush). Returns the chart's visual data.
 */
function expectStackedAreas($chart, items, fills) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    const fragments = itemsOf(data.series().item(0).fragmentSeries());
    expect(fragments.map((fragment) => fragment.name())).toEqual(['ser11', 'ser12', 'ser13']);
    expect($chart.igDataChart('getActualMinimumValue', 'y')).toBe(0);
    const maximum = $chart.igDataChart('getActualMaximumValue', 'y');
    const tolerance = 2 / fragments[0].viewport().height();
    const tops = items.map(() => 0);
    fragments.forEach((fragment, index) => {
        const bottoms = tops.map((top) => 1 - (top / maximum));
        items.forEach((item, itemIndex) => {
            tops[itemIndex] += item[FIELDS[index]];
        });
        const heights = tops.map((top) => 1 - (top / maximum));
        const shapes = Object.fromEntries(itemsOf(fragment.shapes()).map((shape) => [shape.name(), shape]));
        expect(Object.keys(shapes), `shapes of ${fragment.name()}`).toEqual(['lowerShape', 'upperShape', 'translucentShape', 'fillShape']);

        const [outline] = pathFigures(shapes.upperShape);
        expectLineAt(outline, heights, tolerance, `outline of ${fragment.name()}`);

        // The fill goes along the outline from left to right, and back along the bottom of the area.
        const fillFigures = pathFigures(shapes.fillShape);
        expect(fillFigures).toHaveLength(1);
        const turn = fillFigures[0].findIndex((point) => point.x > 1 - 1e-9);
        expectLineAt(fillFigures[0].slice(0, turn + 1), heights, tolerance, `top of the fill of ${fragment.name()}`);
        expectLineAt(fillFigures[0].slice(turn + 1).reverse(), bottoms, tolerance, `bottom of the fill of ${fragment.name()}`);
        if (fills) {
            expect(appearanceOf(shapes.fillShape).fill, `fill of ${fragment.name()}`).toEqual(fills[index]);
        }
    });
    return data;
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart stacked area series', () => {
    it('fills an area for each fragment, stacked from the bottom, on three canvases of the chart\'s size', async () => {
        const items = threeValueData(10);
        const $chart = await stackedChart({ dataSource: items });

        expect(canvasSizes($chart)).toEqual(['400x400', '400x400', '400x400']);
        const data = expectStackedAreas($chart, items);
        // The stacks are up to 129 high.
        expect(axisLabels(data)).toEqual([items.map(({ Label }) => Label), ['0', '20', '40', '60', '80', '100', '120', '140']]);
    });

    it('shows the fragments in the legend, whose items fire their mouse events with their fragment', async () => {
        const { legend, $legend, fired } = legendFor();
        await stackedChart({ legend });

        // The fragments have no titles.
        expect(legendTexts($legend)).toEqual(['Series Title', 'Series Title', 'Series Title']);

        await enterClickAndLeave(legendItems($legend)[0]);
        await enterClickAndLeave(legendItems($legend)[1]);

        expect(fired.map(({ name, series }) => `${name} ${series}`)).toEqual([
            'legendItemMouseEnter ser11', 'legendItemMouseLeftButtonDown ser11', 'legendItemMouseLeftButtonUp ser11', 'legendItemMouseLeave ser11',
            'legendItemMouseEnter ser12', 'legendItemMouseLeftButtonDown ser12', 'legendItemMouseLeftButtonUp ser12', 'legendItemMouseLeave ser12',
        ]);
    });

    it('draws the fragments of a series added in place of a removed one in their brushes, from a new data source', async () => {
        const $chart = await stackedChart();

        $chart.igDataChart('option', 'series', [{ name: 'ser1', remove: true }]);
        $chart.igDataChart('option', 'series', [stackedArea(['cyan', 'red', 'orange'])]);
        const items = threeValueData(7);
        $chart.igDataChart('option', 'dataSource', items);

        const data = expectStackedAreas($chart, items, [CYAN, RED, ORANGE]);
        // The stacks are up to 98 high.
        expect(axisLabels(data)).toEqual([items.map(({ Label }) => Label), ['0', '10', '20', '30', '40', '50', '60', '70', '80', '90', '100']]);
    });
});
