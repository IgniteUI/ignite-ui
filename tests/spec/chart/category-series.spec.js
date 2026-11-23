// igDataChart category series: where a line, column, area, spline and spline area series draw their
// values on a category X axis and a numeric Y axis, in which colors and thickness, and again after the
// Y axis is inverted and the series gets a green brush and a thickness of 4.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    appearanceOf, CHART_MODULES, categoryPositions, chartBlockedByXplatformDefect, createChart, expectPointsNear, mainShapes, markerPositions,
    pathFigures, visualData,
} from './chart.js';
import { categoryData } from './data.js';

await loadIgnite({ modules: CHART_MODULES });

const VALUES = [0, 1, 0, 3];
const RED = { a: 255, r: 255, g: 0, b: 0 };
const GREEN = { a: 255, r: 0, g: 255, b: 0 };
const BLACK = { a: 255, r: 0, g: 0, b: 0 };

/**
 * A chart of `categoryData` with one series of `type`: circle markers, a red brush, a black outline
 * and a thickness of 1.
 */
const seriesChart = (type) => createChart({
    width: '500px',
    height: '500px',
    dataSource: categoryData(VALUES),
    axes: [
        { name: 'xAxis', type: 'categoryX', label: 'Label' },
        { name: 'yAxis', type: 'numericY' },
    ],
    series: [{
        name: 'series1', title: 'Test Series', type, xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value', markerType: 'circle',
        brush: 'rgb(255,0,0)', outline: 'rgb(0,0,0)', thickness: 1,
    }],
});

/** Inverts the Y axis and gives the series a green brush and a thickness of 4, as the old page did. */
function invertAndTurnGreen($chart) {
    $chart.igDataChart('option', 'axes', [{ name: 'yAxis', isInverted: true }]);
    $chart.igDataChart('option', 'series', [{ name: 'series1', brush: 'rgb(0,255,0)', thickness: 4 }]);
}

/**
 * The visual data of the chart's only series, after checking that the chart drew one series and two
 * axes, with the tolerance of the position checks: 2 pixels.
 */
function seriesData($chart) {
    const data = visualData($chart);
    expect(data.series().count(), 'series').toBe(1);
    expect(data.axes().count(), 'axes').toBe(2);
    const series = data.series().item(0);
    return { series, tolerance: 2 / series.viewport().width() };
}

/** The bounds of a column's rectangle in the visual data. */
function bounds(shape) {
    const appearance = shape.appearance();
    return { left: appearance.canvasLeft(), top: appearance.canvasTop(), width: shape.width(), height: shape.height() };
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart category series', () => {
    // Line and area series draw a marker and a point of their line at each value; the line of a line
    // series is in its brush, the outline of an area series in its outline color, in its thickness.
    for (const { type, name, stroke, invertedStroke } of [
        { type: 'line', name: 'a line series', stroke: RED, invertedStroke: GREEN },
        { type: 'area', name: 'an area series', stroke: BLACK, invertedStroke: BLACK },
    ]) {
        it(`draws ${name} through its values, and upside down once its axis is inverted`, async () => {
            const $chart = await seriesChart(type);

            let { series, tolerance } = seriesData($chart);
            let expected = categoryPositions($chart, VALUES);
            expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
            let shapes = mainShapes(series);
            expect(shapes).toHaveLength(1);
            expect(appearanceOf(shapes[0])).toMatchObject({ stroke, strokeThickness: 1, opacity: 1, visible: true });
            let figures = pathFigures(shapes[0]);
            expect(figures).toHaveLength(1);
            expectPointsNear(figures[0], expected, tolerance, 'line points');

            invertAndTurnGreen($chart);

            ({ series, tolerance } = seriesData($chart));
            expected = categoryPositions($chart, VALUES, { inverted: true });
            expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
            shapes = mainShapes(series);
            expect(shapes).toHaveLength(1);
            expect(appearanceOf(shapes[0])).toMatchObject({ stroke: invertedStroke, strokeThickness: 4, opacity: 1, visible: true });
            figures = pathFigures(shapes[0]);
            expect(figures).toHaveLength(1);
            expectPointsNear(figures[0], expected, tolerance, 'line points');
        });
    }

    it('draws the columns of a column series up from the bottom to each value, and down from the top once its axis is inverted', async () => {
        const $chart = await seriesChart('column');

        let { series, tolerance } = seriesData($chart);
        // A column series puts its markers in the middle of each category.
        let expected = categoryPositions($chart, VALUES, { centered: true });
        expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
        let columns = mainShapes(series);
        expect(columns.map((column) => column.type())).toEqual(['Rectangle', 'Rectangle', 'Rectangle', 'Rectangle']);
        columns.forEach((column, index) => {
            expect(appearanceOf(column), `column ${index}`).toMatchObject({ stroke: BLACK, fill: RED, opacity: 1, visible: true });
        });
        // The middle of the top of each column is at its value, and its bottom at the bottom of the chart.
        expectPointsNear(columns.map(bounds).map(({ left, top, width }) => ({ x: left + (width / 2), y: top })), expected, tolerance, 'column tops');
        expectPointsNear(columns.map(bounds).map(({ left, top, width, height }) => ({ x: left + (width / 2), y: top + height })), expected.map(({ x }) => ({ x, y: 1 })), tolerance, 'column bottoms');

        invertAndTurnGreen($chart);

        ({ series, tolerance } = seriesData($chart));
        expected = categoryPositions($chart, VALUES, { centered: true, inverted: true });
        expectPointsNear(markerPositions(series), expected, tolerance, 'markers');
        columns = mainShapes(series);
        expect(columns.map((column) => column.type())).toEqual(['Rectangle', 'Rectangle', 'Rectangle', 'Rectangle']);
        columns.forEach((column, index) => {
            expect(appearanceOf(column), `column ${index}`).toMatchObject({ stroke: BLACK, fill: GREEN, opacity: 1, visible: true });
        });
        expectPointsNear(columns.map(bounds).map(({ left, top, width, height }) => ({ x: left + (width / 2), y: top + height })), expected, tolerance, 'column bottoms');
        expectPointsNear(columns.map(bounds).map(({ left, top, width }) => ({ x: left + (width / 2), y: top })), expected.map(({ x }) => ({ x, y: 0 })), tolerance, 'column tops');
    });

    // A spline series draws a curve through its values. The old page did not check where the last
    // marker is: it is not quite at the last value (about 1 pixel left and 4 pixels below it).
    for (const { type, name, stroke, invertedStroke } of [
        { type: 'spline', name: 'a spline series', stroke: RED, invertedStroke: GREEN },
        { type: 'splineArea', name: 'a spline area series', stroke: BLACK, invertedStroke: BLACK },
    ]) {
        it(`draws ${name} as a curve through its values, and upside down once its axis is inverted`, async () => {
            const $chart = await seriesChart(type);

            let { series, tolerance } = seriesData($chart);
            let expected = categoryPositions($chart, VALUES);
            const markers = () => markerPositions(series);
            expect(markers()).toHaveLength(4);
            expectPointsNear(markers().slice(0, 3), expected.slice(0, 3), tolerance, 'markers');
            let shapes = mainShapes(series);
            expect(shapes).toHaveLength(1);
            expect(appearanceOf(shapes[0])).toMatchObject({ stroke, strokeThickness: 1, opacity: 1, visible: true });
            let figures = pathFigures(shapes[0]);
            expect(figures).toHaveLength(1);
            // A curve, not a polyline through the 4 values, starting at the first value.
            expect(figures[0].length).toBeGreaterThan(VALUES.length);
            expectPointsNear(figures[0].slice(0, 1), expected.slice(0, 1), tolerance, 'curve start');

            invertAndTurnGreen($chart);

            ({ series, tolerance } = seriesData($chart));
            expected = categoryPositions($chart, VALUES, { inverted: true });
            expect(markers()).toHaveLength(4);
            expectPointsNear(markers().slice(0, 3), expected.slice(0, 3), tolerance, 'markers');
            shapes = mainShapes(series);
            expect(shapes).toHaveLength(1);
            expect(appearanceOf(shapes[0])).toMatchObject({ stroke: invertedStroke, strokeThickness: 4, opacity: 1, visible: true });
            figures = pathFigures(shapes[0]);
            expect(figures).toHaveLength(1);
            expect(figures[0].length).toBeGreaterThan(VALUES.length);
            expectPointsNear(figures[0].slice(0, 1), expected.slice(0, 1), tolerance, 'curve start');
        });
    }
});
