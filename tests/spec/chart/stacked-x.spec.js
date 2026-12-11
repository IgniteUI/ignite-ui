// igDataChart stacked bar series: a stacked bar series draws a bar for each item of each of its
// fragments, stacked from the left in the order of the fragments; its fragments show in the chart's
// legend, whose items fire their events; and a series added in place of a removed one draws its
// fragments in their brushes from a new data source.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { appearanceOf, CHART_MODULES, chartBlockedByXplatformDefect, createChart, expectPointsNear, itemsOf, visualData } from './chart.js';
import { threeValueData } from './data.js';
import { enterClickAndLeave, legendFor, legendItems, legendTexts } from './legend.js';

await loadIgnite({
    modules: [...CHART_MODULES, 'infragistics.datachart_stacked', 'infragistics.datachart_verticalcategory', 'infragistics.ui.chartlegend'],
});

const FIELDS = ['Value', 'Value1', 'Value2'];
const CYAN = { a: 255, r: 0, g: 255, b: 255 };
const RED = { a: 255, r: 255, g: 0, b: 0 };
const ORANGE = { a: 255, r: 255, g: 165, b: 0 };

/** The old page's stacked bar series, with a fragment for each of `FIELDS`, with `brushes` if given. */
const stackedBar = (brushes = []) => ({
    name: 'ser1',
    type: 'stackedBar',
    xAxis: 'x',
    yAxis: 'y',
    series: FIELDS.map((valueMemberPath, index) => ({
        type: 'stackedFragment', name: `ser1${index + 1}`, valueMemberPath, ...(brushes[index] ? { brush: brushes[index] } : {}),
    })),
});

/**
 * A chart 400 pixels square with the stacked bar series of 10 items on a category Y axis and a
 * numeric X axis, and `options`.
 */
const stackedChart = (options) => createChart({
    width: '400px',
    height: '400px',
    dataSource: threeValueData(10),
    axes: [
        { name: 'y', type: 'categoryY', label: 'Label' },
        { name: 'x', type: 'numericX' },
    ],
    series: [stackedBar()],
    ...options,
});

/** The values of the labels of each axis in the chart's visual data. */
const axisLabels = (data) => itemsOf(data.axes()).map((axis) => itemsOf(axis.labels()).map((label) => String(label.labelValue())));

/** The sizes of the canvases the chart draws on. */
const canvasSizes = ($chart) => $chart.children('.ui-chart-container').children('canvas').map((_, canvas) => `${canvas.width}x${canvas.height}`).get();

/**
 * The bars of a fragment's visual data, from the bottom up (the first item's at the bottom), each as
 * the middle of its left edge and its right end.
 */
function bars(fragment) {
    return itemsOf(fragment.shapes())
        .map((shape) => ({ left: shape.appearance().canvasLeft(), top: shape.appearance().canvasTop(), width: shape.width(), height: shape.height() }))
        .sort((a, b) => b.top - a.top)
        .map(({ left, top, width, height }) => ({ start: { x: left, y: top + (height / 2) }, end: { x: left + width, y: top + (height / 2) } }));
}

/**
 * Expects the chart's only series to have a fragment for each of `FIELDS` that draws a bar for each
 * of `items` in the middle of its category, from where the bars of the fragments before it end, as
 * long as its value on the numeric X axis (from its minimum, 0, to its maximum); in `fills`, if given.
 * Returns the chart's visual data.
 */
function expectStackedBars($chart, items, fills) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    const fragments = itemsOf(data.series().item(0).fragmentSeries());
    expect(fragments.map((fragment) => fragment.name())).toEqual(['ser11', 'ser12', 'ser13']);
    const maximum = $chart.igDataChart('getActualMaximumValue', 'x');
    expect($chart.igDataChart('getActualMinimumValue', 'x')).toBe(0);
    const viewport = fragments[0].viewport();
    const tolerance = 2 / Math.min(viewport.width(), viewport.height());
    const ends = items.map(() => 0);
    fragments.forEach((fragment, index) => {
        const starts = [...ends];
        items.forEach((item, itemIndex) => {
            ends[itemIndex] += item[FIELDS[index]];
        });
        const middle = (itemIndex) => 1 - ((itemIndex + 0.5) / items.length);
        const fragmentBars = bars(fragment);
        expectPointsNear(fragmentBars.map(({ start }) => start), starts.map((start, itemIndex) => ({ x: start / maximum, y: middle(itemIndex) })), tolerance, `starts of the bars of ${fragment.name()}`);
        expectPointsNear(fragmentBars.map(({ end }) => end), ends.map((end, itemIndex) => ({ x: end / maximum, y: middle(itemIndex) })), tolerance, `ends of the bars of ${fragment.name()}`);
        if (fills) {
            itemsOf(fragment.shapes()).forEach((shape, shapeIndex) => {
                expect(appearanceOf(shape).fill, `fill of bar ${shapeIndex} of ${fragment.name()}`).toEqual(fills[index]);
            });
        }
    });
    return data;
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart stacked bar series', () => {
    it('draws a bar for each item of each fragment, stacked from the left, on three canvases of the chart\'s size', async () => {
        const items = threeValueData(10);
        const $chart = await stackedChart({ dataSource: items });

        expect(canvasSizes($chart)).toEqual(['400x400', '400x400', '400x400']);
        const data = expectStackedBars($chart, items);
        // The stacks are up to 129 long.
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
        $chart.igDataChart('option', 'series', [stackedBar(['cyan', 'red', 'orange'])]);
        const items = threeValueData(7);
        $chart.igDataChart('option', 'dataSource', items);

        const data = expectStackedBars($chart, items, [CYAN, RED, ORANGE]);
        // The stacks are up to 98 long.
        expect(axisLabels(data)).toEqual([items.map(({ Label }) => Label), ['0', '10', '20', '30', '40', '50', '60', '70', '80', '90', '100']]);
    });
});
