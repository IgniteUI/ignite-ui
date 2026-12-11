// igDataChart data operations: a line series draws the items of the chart's data source, and draws
// them again after an item is removed (`removeItem`), added (`addItem`) or replaced (`setItem`)
// through the chart, and after the chart gets a new data source.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { CHART_MODULES, categoryPositions, chartBlockedByXplatformDefect, createChart, expectPointsNear, mainShapes, pathFigures, seriesOf, visualData } from './chart.js';
import { categoryData } from './data.js';

await loadIgnite({ modules: CHART_MODULES });

/** The values of the old page's items were random; these go up and down between 0 and 100. */
const VALUES = [12, 85, 40, 3, 67, 91, 25, 58, 100, 34];
/** The item the old page added and set. */
const newItem = () => ({ Label: 'InsertedItem', Value: 10 });

/** A chart with a line series of `data` on a category X axis and a numeric Y axis from 0 to 100, without labels. */
const lineChart = (data) => createChart({
    width: '500px',
    height: '500px',
    dataSource: data,
    axes: [
        { name: 'xAxis', type: 'categoryX', label: 'Label', majorStroke: 'rgba(0,0,0,0)', labelVisibility: 'collapsed' },
        { name: 'yAxis', type: 'numericY', majorStroke: 'rgba(0,0,0,0)', minimumValue: 0, maximumValue: 100, labelVisibility: 'collapsed' },
    ],
    series: [{
        name: 'series1', title: 'Test Series', type: 'line', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value', brush: 'rgb(255, 0, 0)', thickness: 1,
    }],
});

/** The labels of `items`, in order. */
const labels = (items) => items.map(({ Label }) => Label);

/** The labels of the items the series holds, in order. */
function heldLabels($chart) {
    const items = seriesOf($chart, 'series1').fastItemsSource();
    return labels(Array.from({ length: items.count() }, (_, index) => items.item(index)));
}

/** Expects the line of the series to go through `values`, one point for each, within 2 pixels. */
function expectLineThrough($chart, values) {
    const series = visualData($chart).series().item(0);
    const shapes = mainShapes(series);
    expect(shapes).toHaveLength(1);
    const figures = pathFigures(shapes[0]);
    expect(figures).toHaveLength(1);
    expectPointsNear(figures[0], categoryPositions($chart, values), 2 / series.viewport().width(), 'line points');
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart data operations', () => {
    it('draws a line through the value of each item of its data source', async () => {
        const data = categoryData(VALUES);
        const $chart = await lineChart(data);

        expect(heldLabels($chart)).toEqual(labels(data));
        expectLineThrough($chart, VALUES);
    });

    it('removes an item from its data source and from the line with removeItem', async () => {
        const data = categoryData(VALUES);
        const $chart = await lineChart(data);

        $chart.igDataChart('removeItem', 0);

        expect(labels(data)).toEqual(['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);
        expect(heldLabels($chart)).toEqual(['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);
        expectLineThrough($chart, VALUES.slice(1));
    });

    it('adds an item to the end of its data source and of the line with addItem', async () => {
        const data = categoryData(VALUES);
        const $chart = await lineChart(data);

        $chart.igDataChart('addItem', newItem());

        expect(labels(data)).toEqual([...'ABCDEFGHIJ', 'InsertedItem']);
        expect(heldLabels($chart)).toEqual([...'ABCDEFGHIJ', 'InsertedItem']);
        expectLineThrough($chart, [...VALUES, 10]);
    });

    it('replaces an item of its data source and its point of the line with setItem', async () => {
        const data = categoryData(VALUES);
        const $chart = await lineChart(data);

        $chart.igDataChart('setItem', 1, newItem());

        expect(labels(data)).toEqual(['A', 'InsertedItem', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);
        expect(heldLabels($chart)).toEqual(['A', 'InsertedItem', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);
        expectLineThrough($chart, VALUES.with(1, 10));
    });

    it('draws the items of a new data source', async () => {
        const $chart = await lineChart(categoryData(VALUES));
        const values = [50, 20, 75, 5, 95, 60, 30, 80, 15, 45, 70, 10, 90, 35, 65];
        const data = categoryData(values);

        // The old page set it the way a page creates a chart, with the options as an object.
        $chart.igDataChart({ dataSource: data });

        expect($chart.igDataChart('option', 'dataSource')).toBe(data);
        expect(heldLabels($chart)).toEqual(labels(data));
        expectLineThrough($chart, values);
    });
});
