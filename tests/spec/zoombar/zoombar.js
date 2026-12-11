// Page object for igZoombar: a bar under a chart that shows a smaller copy of it (the clone) with
// the part of it the chart shows, the zoom window, left clear between two faded areas. The scrollbar
// below holds a button at each end and the thumb, which is the zoom window: it is dragged to pan
// and its handles are dragged to zoom.
//
// The zoombar's target is an igDataChart from the xplatform package (see spec/chart/chart.js): on
// jQuery 4 a chart cannot be created, and the specs skip like the chart specs do.
import { expect } from 'vitest';
import { dragAndDrop, fixture, track, uniqueId } from '#harness';
import { createChart, innerChart } from '../chart/chart.js';

const jq = () => window.jQuery;

/** Ten records with a label and three values, the same on every call. */
export function records() {
    return Array.from({ length: 10 }, (_, i) => ({ Label: `${i}`, Value1: (i * 37) % 100, Value2: (i * 53 + 11) % 100, Value3: (i * 71 + 29) % 100 }));
}

/** A 500×200 igDataChart with an area series of `records()` that zooms horizontally, or with `options`. */
export function areaChart(options = {}) {
    return createChart({
        width: '500px',
        height: '200px',
        horizontalZoomable: true,
        dataSource: records(),
        axes: [{ name: 'xAxis', type: 'categoryX', label: 'Label' }, { name: 'yAxis', type: 'numericY' }],
        series: [{ name: 'series1', type: 'area', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value3', showTooltip: false }],
        ...options,
    });
}

/** Creates an igZoombar with `options` on a `<div>` with a unique id in the fixture; destroyed after the test. */
export function createZoombar(options, { id = uniqueId('zoombar') } = {}) {
    const $zoombar = jq()('<div></div>').attr('id', id).appendTo(fixture());
    track($zoombar, 'igZoombar');
    $zoombar.igZoombar(options);
    return $zoombar;
}

/** The zoom window of the zoombar, in percent: `{ left, width }`. */
export const zoomWindow = ($zoombar) => $zoombar.igZoombar('zoom');

/** The part of the chart the chart shows, in percent: `{ left, width }`. */
export function chartWindow($chart) {
    const rect = innerChart($chart).windowRect();
    return { left: rect.left() * 100, width: rect.width() * 100 };
}

/**
 * Expects a window (`zoomWindow`, `chartWindow`) to be `left` and `width`, to a hundredth of a
 * percent, or to half a percent after a drag (`{ drag: true }`), whose pixels do not make whole percents.
 */
export function expectWindow(actual, { left, width }, { drag = false } = {}) {
    const digits = drag ? 0 : 2;
    expect(actual.left).toBeCloseTo(left, digits);
    expect(actual.width).toBeCloseTo(width, digits);
}

const part = ($zoombar, suffix) => jq()(`#${$zoombar.attr('id')}_zoombar_${suffix}`);
export const container = ($zoombar) => $zoombar.igZoombar('container');
export const clone = ($zoombar) => $zoombar.igZoombar('clone');
export const leftButton = ($zoombar) => part($zoombar, 'buttons_left');
export const rightButton = ($zoombar) => part($zoombar, 'buttons_right');
/** The scrollbar thumb: the zoom window, which a drag pans. */
export const thumb = ($zoombar) => part($zoombar, 'scrollbar_thumb');
export const leftFade = ($zoombar) => part($zoombar, 'mask_left');
export const rightFade = ($zoombar) => part($zoombar, 'mask_right');
export const leftHandle = ($zoombar) => container($zoombar).find('.ui-igzoombar-window-handle-left');
export const rightHandle = ($zoombar) => container($zoombar).find('.ui-igzoombar-window-handle-right');

/** The width of the area the window moves in: the zoombar less its two buttons. */
export function trackWidth($zoombar) {
    return container($zoombar).width() - leftButton($zoombar).outerWidth() - rightButton($zoombar).outerWidth();
}

/**
 * Drags `$part` (the thumb, a handle) horizontally by `by` pixels with the mouse, from its middle.
 * The part follows the pointer, so `force` skips Playwright's check of what is under the pointer.
 */
export function dragBy($part, by) {
    const box = $part[0].getBoundingClientRect();
    const grab = { x: $part[0].clientWidth / 2, y: $part[0].clientHeight / 2 };
    const body = document.body.getBoundingClientRect();
    return dragAndDrop($part, document.body, {
        sourcePosition: grab,
        targetPosition: { x: box.left + $part[0].clientLeft + grab.x + by - body.left, y: box.top + $part[0].clientTop + grab.y - body.top },
        steps: 5,
        force: true,
    });
}
