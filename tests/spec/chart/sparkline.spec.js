// igSparkline: a sparkline binds its items, firing dataBinding and dataBound, and draws a line
// through their values; it shows a tooltip with the highest and lowest value over what it drew; it
// draws its axes on canvases of their own, which collapse when the axes are hidden; it draws a trend
// line of the type it is given; and it binds a new data source with new member paths.
//
// igSparkline (`infragistics.ui.sparkline.js`, built on `infragistics.ui.basechart.js`) and its chart
// (`infragistics.sparkline.js`) come from the xplatform package. It draws on a canvas, so the tests
// read what its chart (`_chart`, the cross-platform `XamSparkline`) exports as visual data: the paths
// of the line and the trend line, and the viewport they are drawn in.
import { describe, expect, it } from 'vitest';
import { hoverExactly, loadIgnite, mount } from '#harness';
import { itemsOf } from './chart.js';

// igBaseChart binds its data through `$.ig.DataSource`, which its AMD list does not name.
// igSparkline's list does (`./infragistics.datasource.js`), and the harness loads it from there; but
// every id in that list ends in `.js`, which an AMD loader takes for a path relative to the page, so
// igSparkline does not load through one (Infragistics-Developer-Tools/dev-tools#4246). Named here
// too, as the old page did.
await loadIgnite({ modules: ['infragistics.datasource', 'igSparkline'] });

/**
 * The old page's items: `count` items `Label0`, `Label1`, … with a `Value` each, or, `short`, items
 * `Lbl0`, `Lbl1`, … with a `Val` each. The values go up and down, and some are negative.
 */
function items(count, { short = false } = {}) {
    return Array.from({ length: count }, (_, index) => {
        const value = ((index % 4) * 5) + (index * 3);
        return short ? { Lbl: `Lbl${index}`, Val: value - 5 } : { Label: `Label${index}`, Value: value - 7 };
    });
}

/**
 * Creates an igSparkline 400 pixels square of 15 items with the old page's options: a line with a
 * cubic trend line, a normal range from 15 to 35 and both axes visible, and `options`. Any handler of
 * `options` is bound before the sparkline is created.
 */
function sparkline(options) {
    return mount('igSparkline', {
        width: 400,
        height: 400,
        dataSource: items(15),
        displayType: 'line',
        valueMemberPath: 'Value',
        labelMemberPath: 'Label',
        trendLineType: 'cubicFit',
        normalRangeVisibility: 'visible',
        normalRangeMinimum: 15,
        normalRangeMaximum: 35,
        verticalAxisVisibility: 'visible',
        horizontalAxisVisibility: 'visible',
        ...options,
    });
}

/** What the sparkline drew, as visual data, once it has finished any deferred drawing. */
function visualData($sparkline) {
    $sparkline.igSparkline('flush');
    return $sparkline.data('igSparkline')._chart.exportVisualData();
}

/** The points of the first figure of a path of the visual data. */
function pathPoints(path) {
    const figures = path.getPoints(new window.jQuery.ig.GetPointsSettings());
    return figures.count() === 0 ? [] : itemsOf(figures.item(0)).map((point) => ({ x: point.x(), y: point.y() }));
}

/**
 * Expects the sparkline to draw a line through `values`: evenly from the left edge of its viewport
 * to the right edge, from the highest value at the top to the lowest at the bottom. (The line is a
 * figure that goes there and back again.)
 */
function expectLineThrough($sparkline, values) {
    const data = visualData($sparkline);
    const width = data.viewport().width();
    const height = data.viewport().height();
    const highest = Math.max(...values);
    const lowest = Math.min(...values);
    const points = pathPoints(data.sparkPath()).slice(0, values.length);
    expect(points.length, 'points of the line').toBe(values.length);
    points.forEach((point, index) => {
        expect(point.x, `x of point ${index}`).toBeCloseTo((index / (values.length - 1)) * width, 3);
        expect(point.y, `y of point ${index}`).toBeCloseTo(((highest - values[index]) / (highest - lowest)) * height, 3);
    });
}

/** The sizes of the sparkline's canvases: the chart, the horizontal axis and the vertical axis. */
const canvasSizes = ($sparkline) => $sparkline.children('canvas').map((_, canvas) => ({ width: canvas.width, height: canvas.height })).get();

/** The point at the height of `value` in the middle of the chart canvas, as an offset into it. */
function pointAt($sparkline, value, values) {
    const data = visualData($sparkline);
    const highest = Math.max(...values);
    const lowest = Math.min(...values);
    return { x: data.viewport().width() / 2, y: ((highest - value) / (highest - lowest)) * data.viewport().height() };
}

describe('igSparkline', () => {
    it('binds its items, firing dataBinding and dataBound, and draws a line through their values', async () => {
        const data = items(15);
        const fired = [];
        const $sparkline = sparkline({
            dataSource: data,
            dataBinding: () => fired.push('dataBinding'),
            dataBound: () => fired.push('dataBound'),
        });

        expect($sparkline.data('igSparkline'), 'widget').toBeDefined();
        expect(fired, 'events').toEqual(['dataBinding', 'dataBound']);
        expectLineThrough($sparkline, data.map(({ Value }) => Value));
    });

    it('shows a tooltip with the highest and lowest value over what it drew, and hides it over an empty spot', async () => {
        const data = items(15);
        const values = data.map(({ Value }) => Value);
        const fired = [];
        const $sparkline = sparkline({
            dataSource: data,
            tooltipTemplate: 'High:${High}<br>Low:${Low}',
            updateTooltip: (event, ui) => fired.push(['updateTooltip', ui.text]),
            hideTooltip: () => fired.push(['hideTooltip']),
        });
        const text = `High:${Math.max(...values)}<br>Low:${Math.min(...values)}`;
        const $chartCanvas = $sparkline.children('canvas').first();

        // In the middle of the normal range, which the sparkline fills: it shows the tooltip when
        // there is something drawn under the pointer (10 pixels up and to the left of it).
        await hoverExactly($chartCanvas, { position: pointAt($sparkline, 25, values) });

        await expect.poll(() => fired.at(-1), { timeout: 5000 }).toEqual(['updateTooltip', text]);
        const $tooltip = $sparkline.children('div.ui-sparkline-tooltip');
        expect($tooltip.length, 'tooltip element').toBe(1);
        expect($tooltip.css('display'), 'tooltip shown').toBe('block');
        expect($tooltip.html(), 'tooltip text').toBe(text);

        // Near the top, above the normal range and the line: nothing is drawn there.
        await hoverExactly($chartCanvas, { position: { x: pointAt($sparkline, 25, values).x, y: 20 } });

        await expect.poll(() => fired.at(-1), { timeout: 5000 }).toEqual(['hideTooltip']);
        expect($tooltip.css('display'), 'tooltip hidden').toBe('none');
    });

    it('draws its axes on canvases of their own, and collapses them when the axes are hidden', async () => {
        const $sparkline = sparkline();

        const [chart, horizontal, vertical] = canvasSizes($sparkline);
        expect(canvasSizes($sparkline).length, 'canvases').toBe(3);
        expect(chart.width > 5 && chart.height > 5, `chart canvas ${chart.width}x${chart.height}`).toBe(true);
        expect(horizontal.width > 5 && horizontal.height > 5, `horizontal axis canvas ${horizontal.width}x${horizontal.height}`).toBe(true);
        expect(vertical.width > 5 && vertical.height > 5, `vertical axis canvas ${vertical.width}x${vertical.height}`).toBe(true);

        $sparkline.igSparkline('option', 'horizontalAxisVisibility', 'collapsed');

        expect($sparkline.igSparkline('option', 'horizontalAxisVisibility'), 'horizontalAxisVisibility').toBe('collapsed');
        await expect.poll(() => canvasSizes($sparkline)[1].height, { timeout: 5000 }).toBe(0);
        expect(canvasSizes($sparkline)[2].width, 'vertical axis canvas width').toBe(vertical.width);

        $sparkline.igSparkline('option', 'verticalAxisVisibility', 'collapsed');

        expect($sparkline.igSparkline('option', 'verticalAxisVisibility'), 'verticalAxisVisibility').toBe('collapsed');
        await expect.poll(() => canvasSizes($sparkline)[2].width, { timeout: 5000 }).toBe(0);
        expect(canvasSizes($sparkline)[0], 'chart canvas').toEqual({ width: 400, height: 400 });
    });

    it('draws a trend line of its trendLineType, and another one when the type changes', async () => {
        const $sparkline = sparkline({ trendLineType: 'none' });
        expect(pathPoints(visualData($sparkline).trendLinePath()), 'trend line of none').toEqual([]);

        $sparkline.igSparkline('option', 'trendLineType', 'cubicFit');
        const cubic = pathPoints(visualData($sparkline).trendLinePath());
        expect(cubic.length, 'points of the cubic trend line').toBeGreaterThan(1);

        $sparkline.igSparkline('option', 'trendLineType', 'quadraticFit');

        expect($sparkline.igSparkline('option', 'trendLineType'), 'trendLineType').toBe('quadraticFit');
        const quadratic = pathPoints(visualData($sparkline).trendLinePath());
        expect(quadratic.length, 'points of the quadratic trend line').toBeGreaterThan(1);
        expect(quadratic, 'quadratic trend line').not.toEqual(cubic);
    });

    it('binds a new data source with new member paths, firing dataBinding and dataBound, and draws a line through its values', async () => {
        const fired = [];
        const $sparkline = sparkline({
            dataBinding: () => fired.push('dataBinding'),
            dataBound: () => fired.push('dataBound'),
        });
        fired.splice(0);

        $sparkline.igSparkline('option', 'valueMemberPath', 'Val');
        $sparkline.igSparkline('option', 'labelMemberPath', 'Lbl');
        const data = items(13, { short: true });
        $sparkline.igSparkline('option', 'dataSource', data);

        expect($sparkline.igSparkline('option', 'valueMemberPath'), 'valueMemberPath').toBe('Val');
        expect($sparkline.igSparkline('option', 'labelMemberPath'), 'labelMemberPath').toBe('Lbl');
        expect($sparkline.igSparkline('option', 'dataSource'), 'dataSource').toBe(data);
        expect(fired, 'events').toEqual(['dataBinding', 'dataBound']);
        expectLineThrough($sparkline, data.map(({ Val }) => Val));
    });
});
