// igDataChart basics: creating a chart, the chart and series options it passes on to the chart it
// creates, and where a line series draws its values, before and after its axis is inverted.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    appearanceOf, CHART_MODULES, categoryPositions, chartBlockedByXplatformDefect, createChart, expectPointsNear, innerChart, itemsOf,
    mainShapes, markerPositions, pathFigures, seriesOf, visualData,
} from './chart.js';
import { categoryData } from './data.js';

// The overview plus detail pane is a module of its own, which nothing else loads.
const $ = await loadIgnite({ modules: [...CHART_MODULES, 'infragistics.dv_opd'] });

const fills = (brushes) => itemsOf(brushes).map((brush) => brush.fill());

/** A chart with a line series of `categoryData` on a category X axis and a numeric Y axis. */
const lineChart = () => createChart({
    width: '500px',
    height: '500px',
    dataSource: categoryData(),
    axes: [
        { name: 'xAxis', type: 'categoryX', label: 'Label' },
        { name: 'yAxis', type: 'numericY' },
    ],
    series: [{
        name: 'series1', title: 'Test Series', type: 'line', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value', markerType: 'circle',
        brush: 'rgb(255,0,0)', outline: 'rgb(0,0,0)',
    }],
});

const RED = { a: 255, r: 255, g: 0, b: 0 };
const GREEN = { a: 255, r: 0, g: 255, b: 0 };

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart', () => {
    it('creates a chart of the width and height it is given in its element', async () => {
        const $chart = await createChart({ width: '500px', height: '400px', dataSource: categoryData() });

        expect($chart.css('width')).toBe('500px');
        expect($chart.css('height')).toBe('400px');
        expect(innerChart($chart)).toBeTruthy();
        expect($chart.find('canvas').length).toBeGreaterThan(0);
    });

    it('passes its options on to the chart it creates', async () => {
        const $chart = await createChart({
            crosshairPoint: { x: 0.25, y: 0.75 },
            windowRect: { left: 0.1, top: 0.05, width: 0.5, height: 0.6 },
            horizontalZoomable: true,
            verticalZoomable: true,
            // The old page set "immediate", which is now the default.
            windowResponse: 'deferred',
            overviewPlusDetailPaneVisibility: 'visible',
            crosshairVisibility: 'visible',
            defaultInteraction: 'dragPan',
            dragModifier: 'windows',
            panModifier: 'apple',
            previewRect: { left: 0.2, top: 0.1, width: 0.3, height: 0.4 },
            gridMode: 'beforeSeries',
            brushes: ['red', 'green', 'blue'],
            outlines: ['orange', 'teal', 'gray'],
            markerBrushes: ['red', 'green', 'blue'],
            markerOutlines: ['orange', 'teal', 'gray'],
            width: '500px',
            height: '500px',
            dataSource: categoryData(),
        });
        const chart = innerChart($chart);
        const rect = (r) => ({ left: r.left(), top: r.top(), width: r.width(), height: r.height() });

        expect({ x: chart.crosshairPoint().__x, y: chart.crosshairPoint().__y }).toEqual({ x: 0.25, y: 0.75 });
        expect(rect(chart.actualWindowRect())).toEqual({ left: 0.1, top: 0.05, width: 0.5, height: 0.6 });
        expect(chart.horizontalZoomable()).toBe(true);
        expect(chart.verticalZoomable()).toBe(true);
        expect(chart.windowResponse()).toBe($.ig.WindowResponse.prototype.deferred);
        expect(chart.overviewPlusDetailPaneVisibility()).toBe($.ig.Visibility.prototype.visible);
        expect(chart.crosshairVisibility()).toBe($.ig.Visibility.prototype.visible);
        expect(chart.defaultInteraction()).toBe($.ig.InteractionState.prototype.dragPan);
        expect(chart.dragModifier()).toBe($.ig.ModifierKeys.prototype.windows);
        expect(chart.panModifier()).toBe($.ig.ModifierKeys.prototype.apple);
        expect(rect(chart.previewRect())).toEqual({ left: 0.2, top: 0.1, width: 0.3, height: 0.4 });
        expect(chart.gridMode()).toBe($.ig.GridMode.prototype.beforeSeries);
        expect(fills(chart.brushes())).toEqual(['red', 'green', 'blue']);
        expect(fills(chart.outlines())).toEqual(['orange', 'teal', 'gray']);
        expect(fills(chart.markerBrushes())).toEqual(['red', 'green', 'blue']);
        expect(fills(chart.markerOutlines())).toEqual(['orange', 'teal', 'gray']);
    });

    it('passes the options of a series on to the series it creates', async () => {
        const $chart = await createChart({
            width: '500px',
            height: '500px',
            series: [{
                name: 'testSeries',
                type: 'line',
                legendItemVisibility: 'collapsed',
                transitionDuration: 200,
                resolution: 2,
                title: 'test title',
                brush: 'red',
                outline: 'gray',
                // The old page set 2, which is now the default thickness of a line.
                thickness: 3,
            }],
            dataSource: categoryData(),
        });
        const series = seriesOf($chart, 'testSeries');

        expect(series.legendItemVisibility()).toBe($.ig.Visibility.prototype.collapsed);
        expect(series.transitionDuration()).toBe(200);
        expect(series.resolution()).toBe(2);
        expect(series.title()).toBe('test title');
        expect(series.brush().fill()).toBe('red');
        expect(series.outline().fill()).toBe('gray');
        expect(series.thickness()).toBe(3);
    });

    it('draws a line series through its values, and upside down in its new brush and thickness once its axis is inverted', async () => {
        const values = categoryData().map(({ Value }) => Value);
        const $chart = await lineChart();

        let data = visualData($chart);
        expect(data.series().count()).toBe(1);
        expect(data.axes().count()).toBe(2);
        let series = data.series().item(0);
        // Within 2 pixels.
        const tolerance = 2 / series.viewport().width();
        let expected = categoryPositions($chart, values);
        expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
        let line = mainShapes(series);
        expect(line).toHaveLength(1);
        expect(appearanceOf(line[0])).toMatchObject({ stroke: RED, opacity: 1, visible: true });
        let figures = pathFigures(line[0]);
        expect(figures).toHaveLength(1);
        expectPointsNear(figures[0], expected, tolerance, 'line points');

        $chart.igDataChart('option', 'axes', [{ name: 'yAxis', isInverted: true }]);
        $chart.igDataChart('option', 'series', [{ name: 'series1', brush: 'rgb(0,255,0)', thickness: 4 }]);

        data = visualData($chart);
        expect(data.series().count()).toBe(1);
        expect(data.axes().count()).toBe(2);
        series = data.series().item(0);
        expected = categoryPositions($chart, values, { inverted: true });
        expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
        line = mainShapes(series);
        expect(line).toHaveLength(1);
        expect(appearanceOf(line[0])).toMatchObject({ stroke: GREEN, strokeThickness: 4, opacity: 1, visible: true });
        figures = pathFigures(line[0]);
        expect(figures).toHaveLength(1);
        expectPointsNear(figures[0], expected, tolerance, 'line points');
    });
});
