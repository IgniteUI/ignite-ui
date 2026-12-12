// The copy of the chart igZoombar shows (its clone), for each kind of series: a chart of the same
// series and axes, without the grid, tooltips, crosshair, zooming and axis labels, with thin lines.
// And destroying the zoombar of such a chart.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect } from '../chart/chart.js';
import { financialRecords } from './data.js';
import { areaChart, clone, createZoombar, records } from './zoombar.js';

const $ = await loadIgnite({
    modules: [...CHART_MODULES, 'igZoombar', 'infragistics.datachart_verticalcategory', 'infragistics.datachart_rangecategory',
        'infragistics.datachart_scatter', 'infragistics.datachart_financial',
        // The bar series highlights (isHighlightingEnabled), which takes the interactivity module.
        'infragistics.datachart_interactivity'],
});

const categoryAxes = [{ name: 'xAxis', type: 'categoryX', label: 'Label' }, { name: 'yAxis', type: 'numericY' }];
const scatterAxes = [{ name: 'xAxis', type: 'numericX' }, { name: 'yAxis', type: 'numericY' }];
const category = (type) => ({ axes: categoryAxes, series: [{ type, valueMemberPath: 'Value3', showTooltip: false }] });
const range = (type) => ({ axes: categoryAxes, series: [{ type, lowMemberPath: 'Value1', highMemberPath: 'Value2' }] });
const scatter = (type) => ({ axes: scatterAxes, series: [{ type, xMemberPath: 'Value2', yMemberPath: 'Value1', markerType: 'circle' }] });
const financial = (displayType) => ({
    dataSource: financialRecords(),
    axes: [{ name: 'xAxis', type: 'categoryX', label: 'DateString', labelVisibility: 'collapsed' }, { name: 'yAxis', type: 'numericY', labelVisibility: 'collapsed' }],
    series: [{
        type: 'financial', displayType, openMemberPath: 'Open', highMemberPath: 'High', lowMemberPath: 'Low', closeMemberPath: 'Close', showTooltip: true,
        thickness: 2, trendLineBrush: 'rgba(68, 172, 214, .8)', trendLineThickness: 5, trendLineType: 'exponentialAverage', negativeBrush: 'rgba(198, 45, 54, .8)',
    }],
});

const CHARTS = [
    ['area', category('area')],
    ['column', category('column')],
    ['line', category('line')],
    ['spline area', category('splineArea')],
    ['spline', category('spline')],
    ['step area', category('stepArea')],
    ['step line', category('stepLine')],
    ['waterfall', category('waterfall')],
    ['bar', {
        axes: [{ name: 'yAxis', type: 'categoryY', label: 'Label' }, { name: 'xAxis', type: 'numericX' }],
        series: [{ type: 'bar', valueMemberPath: 'Value1', markerType: 'circle', showTooltip: true, isHighlightingEnabled: true, trendLineType: 'linearFit', trendLineBrush: 'red' }],
    }],
    ['range area', range('rangeArea')],
    ['range column', range('rangeColumn')],
    ['scatter', scatter('scatter')],
    ['scatter line', scatter('scatterLine')],
    ['scatter spline', scatter('scatterSpline')],
    ['bubble', {
        axes: scatterAxes,
        series: [{
            type: 'bubble', xMemberPath: 'Value2', yMemberPath: 'Value1', radiusMemberPath: 'Value2', fillMemberPath: 'Value3', labelMemberPath: 'Value2', markerType: 'circle',
            fillScale: { type: 'value', brushes: ['red', 'blue'], minimumValue: 0, maximumValue: 20 },
        }],
    }],
    ['financial OHLC', financial('ohlc')],
    ['financial candlestick', financial('candlestick')],
];

/** A chart of `config` (its axes and its one series, named series1 on xAxis and yAxis). */
function chartOf({ axes, series: [series], dataSource = records() }) {
    return areaChart({ dataSource, axes, series: [{ name: 'series1', xAxis: 'xAxis', yAxis: 'yAxis', ...series }] });
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igZoombar clone', () => {
    it.each(CHARTS)('shows a plain copy of a %s chart', async (name, config) => {
        const $chart = await chartOf(config);
        const $zoombar = createZoombar({ target: $chart });

        expect($zoombar.data('igZoombar')).toBeDefined();
        const options = clone($zoombar).data('igDataChart').options;
        expect(options).toMatchObject({
            gridMode: 'none', isSurfaceInteractionDisabled: false, horizontalZoomable: false, verticalZoomable: false, crosshairVisibility: 'hidden',
        });
        expect(options.series).toHaveLength(1);
        expect(options.series[0]).toMatchObject({ type: config.series[0].type, showTooltip: false, thickness: 1 });
        // A trend line is left out, or turned off.
        expect(options.series[0].trendLineType ?? 'none').toBe('none');
        expect(options.axes.map((axis) => [axis.type, axis.labelVisibility])).toEqual(config.axes.map((axis) => [axis.type, 'collapsed']));
    });

    it.each(CHARTS)('can be destroyed with a %s chart, and takes its copy away', async (name, config) => {
        const $chart = await chartOf(config);
        const $zoombar = createZoombar({ target: $chart });
        const $clone = clone($zoombar);

        $zoombar.igZoombar('destroy');

        expect($zoombar.data('igZoombar')).toBeUndefined();
        expect($(`#${$zoombar.attr('id')}_zoombar_container`)).toHaveLength(0);
        expect($clone.data('igDataChart')).toBeUndefined();
        expect($.contains(document, $clone[0])).toBe(false);
        expect($chart.data('igDataChart')).toBeDefined();
    });
});
