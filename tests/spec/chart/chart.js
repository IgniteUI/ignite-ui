// igDataChart for the chart specs: loading it, creating a chart in the fixture, and reading what a
// chart holds and what it drew.
//
// igDataChart and its modules come from the xplatform package. The chart draws on a canvas, so the
// specs do not look at pixels: they read the chart it creates (`_chart`, the cross-platform
// `XamDataChart`), its series and axes, and the visual data it exports (`exportVisualData`), which
// describes every shape it drew, with its position and appearance.
import { expect } from 'vitest';
import { fixture, track, uniqueId, waitForEvent } from '#harness';

/**
 * igDataChart with its category series (line, column, area, spline, …) and the visual data export
 * (`exportVisualData` needs `infragistics.datachart_visualdata`, which nothing else loads).
 */
export const CHART_MODULES = ['igDataChart', 'infragistics.datachart_category', 'infragistics.datachart_visualdata'];

/**
 * Whether igDataChart cannot be created on this page's jQuery because of a known defect of the
 * xplatform package: on jQuery 4, its chart widget (`infragistics.dvcommonwidget.js`, 25.1.86) calls
 * `$.type`, which jQuery 4 removed, while it creates the chart, and creating it throws
 * "$.type is not a function". The defect is in the cross-platform build and is logged there
 * (Infragistics-Developer-Tools/dev-tools#4230), not here; while it lasts, the specs skip their tests
 * on jQuery 4 (the job lists them as skipped), and they run again by themselves once the package no
 * longer throws. Any other error while the chart is created is not covered and fails the tests.
 */
export function chartBlockedByXplatformDefect() {
    const $ = window.jQuery;
    const $probe = $('<div></div>').appendTo(fixture());
    try {
        $probe.igDataChart({ width: '100px', height: '100px' });
        $probe.igDataChart('destroy');
        return false;
    } catch (error) {
        return error instanceof TypeError && error.message.includes('$.type is not a function');
    } finally {
        $probe.remove();
    }
}

/**
 * Creates an igDataChart with `options` on a `<div>` with a unique id in the fixture, and resolves
 * with the `<div>` once the chart has drawn for the first time (`refreshCompleted`, which follows
 * the creation on a timer). The chart is destroyed after the test.
 */
export async function createChart(options, { id = uniqueId('chart'), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $chart = $('<div></div>').attr('id', id).appendTo(parent);
    track($chart, 'igDataChart');
    const drawn = waitForEvent($chart, 'igdatachartrefreshcompleted');
    $chart.igDataChart(options);
    await drawn;
    return $chart;
}

/** The chart igDataChart created (`XamDataChart`), which holds the series and axes. */
export function innerChart($chart) {
    return $chart.data('igDataChart')._chart;
}

/** The items of a collection of the chart (`series()`, `axes()`, `brushes()`, …) as an array. */
export function itemsOf(collection) {
    return Array.from({ length: collection.count() }, (_, index) => collection.item(index));
}

/** The series of the chart named `name`. */
export function seriesOf($chart, name) {
    const series = itemsOf(innerChart($chart).series()).find((item) => item.name() === name);
    expect(series, `series "${name}"`).toBeDefined();
    return series;
}

/** The axis of the chart named `name`. */
export function axisOf($chart, name) {
    const axis = itemsOf(innerChart($chart).axes()).find((item) => item.name() === name);
    expect(axis, `axis "${name}"`).toBeDefined();
    return axis;
}

/**
 * What the chart drew, as visual data: the chart finishes any deferred drawing first (`flush`), and
 * the positions are scaled to the viewport of each series, from 0 (left, top) to 1 (right, bottom),
 * so that they do not depend on the chart's size in pixels.
 */
export function visualData($chart) {
    $chart.igDataChart('flush');
    const data = $chart.igDataChart('exportVisualData');
    data.scaleByViewport();
    return data;
}

/** The positions of the markers of a series' visual data, in order. */
export function markerPositions(seriesData) {
    return itemsOf(seriesData.markerShapes()).map((marker) => ({ x: marker.x(), y: marker.y() }));
}

/** The main shapes of a series' visual data: the line of a line series, the columns of a column series. */
export function mainShapes(seriesData) {
    return itemsOf(seriesData.shapes().containingTag('Main'));
}

/** The figures of a path shape, each a list of its points, without the start point of each figure. */
export function pathFigures(shape) {
    const settings = new window.jQuery.ig.GetPointsSettings();
    settings.ignoreFigureStartPoint(true);
    return itemsOf(shape.getPoints(settings)).map((points) => itemsOf(points).map((point) => ({ x: point.x(), y: point.y() })));
}

/** A color of the visual data as `{ a, r, g, b }`. */
export function argb(color) {
    return { a: color.a(), r: color.r(), g: color.g(), b: color.b() };
}

/** How a shape of the visual data looks: its stroke and fill, stroke thickness, opacity and visibility. */
export function appearanceOf(shape) {
    const appearance = shape.appearance();
    return {
        stroke: argb(appearance.stroke()),
        fill: argb(appearance.fill()),
        strokeThickness: appearance.strokeThickness(),
        opacity: appearance.opacity(),
        visible: appearance.isVisible(),
    };
}

/**
 * Where a category series with a marker for each of `values` should put them, scaled to the
 * viewport like `visualData`: evenly from the left edge to the right edge (or, `centered`, in the
 * middle of each category, as column series do), and at the height of each value on the numeric axis
 * `yAxis` (at the range the chart chose for it), from the bottom, or from the top when the axis is
 * inverted.
 */
export function categoryPositions($chart, values, { yAxis = 'yAxis', inverted = false, centered = false } = {}) {
    const minimum = $chart.igDataChart('getActualMinimumValue', yAxis);
    const maximum = $chart.igDataChart('getActualMaximumValue', yAxis);
    return values.map((value, index) => {
        const fromBottom = (value - minimum) / (maximum - minimum);
        const x = centered ? (index + 0.5) / values.length : index / (values.length - 1);
        return { x, y: inverted ? fromBottom : 1 - fromBottom };
    });
}

/**
 * Expects `actual` points to be where `expected` ones are, each coordinate within `tolerance` (a
 * share of the viewport, as in `visualData`).
 */
export function expectPointsNear(actual, expected, tolerance, what = 'points') {
    expect(actual, `number of ${what}`).toHaveLength(expected.length);
    actual.forEach((point, index) => {
        expect(Math.abs(point.x - expected[index].x), `x of ${what} ${index}: ${point.x}, expected ${expected[index].x}`).toBeLessThanOrEqual(tolerance);
        expect(Math.abs(point.y - expected[index].y), `y of ${what} ${index}: ${point.y}, expected ${expected[index].y}`).toBeLessThanOrEqual(tolerance);
    });
}
