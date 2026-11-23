// igDataChart axes: the options of a category X axis and of a numeric Y axis reach the axes the chart
// creates, and changing them later with `option` changes the axes.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { axisOf, CHART_MODULES, chartBlockedByXplatformDefect, createChart, innerChart, seriesOf } from './chart.js';
import { categoryData } from './data.js';

const $ = await loadIgnite({ modules: CHART_MODULES });

/** 30 items, so that an interval of 10 or 5 categories leaves several labels. */
const items = () => categoryData(Array.from({ length: 30 }, (_, index) => 1000 + ((index * 37) % 50)));

/**
 * A chart whose category X axis and line series take their items from data sources of their own
 * (the chart has none), as the old page's did, with a numeric Y axis without labels.
 */
function axesChart() {
    const data = items();
    return createChart({
        width: '500px',
        height: '500px',
        axes: [{
            dataSource: data,
            name: 'xAxis',
            type: 'categoryX',
            label: 'Label',
            interval: 10,
            stroke: 'red',
            minorStroke: 'grey',
            strip: 'blue',
            strokeThickness: 5,
            gap: 0.4,
            isInverted: true,
            overlap: 0.5,
            majorStrokeThickness: 3,
            minorStrokeThickness: 2,
        }, {
            name: 'yAxis',
            type: 'numericY',
            labelVisibility: 'collapsed',
        }],
        series: [{
            name: 'series1', title: 'Test Series', type: 'line', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value', dataSource: data, thickness: 1,
        }],
    });
}

/** The options of the old page's category X axis, as the axis reports them. */
function categoryAxisOptions(axis) {
    return {
        label: axis.label(),
        interval: axis.interval(),
        stroke: axis.stroke().fill(),
        strip: axis.strip().fill(),
        minorStroke: axis.minorStroke().fill(),
        strokeThickness: axis.strokeThickness(),
        gap: axis.gap(),
        overlap: axis.overlap(),
        isInverted: axis.isInverted(),
        majorStrokeThickness: axis.majorStrokeThickness(),
        minorStrokeThickness: axis.minorStrokeThickness(),
    };
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart axes', () => {
    it('creates the axes and a series that take their items from data sources of their own', async () => {
        const $chart = await axesChart();

        expect(innerChart($chart).axes().count()).toBe(2);
        expect(axisOf($chart, 'xAxis').itemsCount()).toBe(30);
        expect(seriesOf($chart, 'series1').fastItemsSource().count()).toBe(30);
        expect($chart.find('canvas').length).toBeGreaterThan(0);
    });

    it('passes the options of its axes on to the axes it creates', async () => {
        const $chart = await axesChart();
        const xAxis = axisOf($chart, 'xAxis');

        expect(xAxis.$type.name).toBe('CategoryXAxis');
        expect(categoryAxisOptions(xAxis)).toEqual({
            label: 'Label',
            interval: 10,
            stroke: 'red',
            strip: 'blue',
            minorStroke: 'grey',
            strokeThickness: 5,
            gap: 0.4,
            overlap: 0.5,
            isInverted: true,
            majorStrokeThickness: 3,
            minorStrokeThickness: 2,
        });
        expect(axisOf($chart, 'yAxis').$type.name).toBe('NumericYAxis');
        expect(axisOf($chart, 'yAxis').labelSettings().visibility()).toBe($.ig.Visibility.prototype.collapsed);
    });

    it('changes the options of its axes when they are set later', async () => {
        const $chart = await axesChart();

        $chart.igDataChart('option', 'axes', [{
            name: 'xAxis',
            interval: 5,
            stroke: 'blue',
            strip: 'red',
            minorStroke: 'black',
            strokeThickness: 6,
            gap: 0.3,
            overlap: 0.1,
            isInverted: false,
            minorStrokeThickness: 3,
            majorStrokeThickness: 4,
        }, {
            name: 'yAxis',
            labelVisibility: 'visible',
        }]);

        expect(categoryAxisOptions(axisOf($chart, 'xAxis'))).toEqual({
            label: 'Label',
            interval: 5,
            stroke: 'blue',
            strip: 'red',
            minorStroke: 'black',
            strokeThickness: 6,
            gap: 0.3,
            overlap: 0.1,
            isInverted: false,
            majorStrokeThickness: 4,
            minorStrokeThickness: 3,
        });
        expect(axisOf($chart, 'yAxis').labelSettings().visibility()).toBe($.ig.Visibility.prototype.visible);
    });
});
