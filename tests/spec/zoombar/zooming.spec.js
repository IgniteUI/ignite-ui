// Zooming with igZoombar: the zoom method, the zoombar following zooms made on the chart, dragging
// the zoom window and its handles with the mouse (at once, or on the drop with zoomAction
// "deferred"), clicks beside the window, and the events of a zoom and a drag.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, recordEvents } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect } from '../chart/chart.js';
import {
    areaChart, chartWindow, createZoombar, dragBy, expectWindow, leftButton, leftFade, rightFade, rightHandle, thumb, trackWidth, zoomWindow,
} from './zoombar.js';

await loadIgnite({ modules: [...CHART_MODULES, 'igZoombar'] });

/** Expects `actual` to be within `tolerance` of `expected`. */
function expectNear(actual, expected, tolerance) {
    expect(Math.abs(actual - expected), `${actual} near ${expected}`).toBeLessThanOrEqual(tolerance);
}

/** A chart and a zoombar on it whose window starts at 40% and is 20% wide, without animations. */
async function zoomedChart(options) {
    const $chart = await areaChart();
    const $zoombar = createZoombar({ target: $chart, defaultZoomWindow: { left: 40, width: 20 }, windowPanDuration: 0, ...options });
    return { $chart, $zoombar };
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igZoombar zoom method', () => {
    it('zooms itself and its target to the window it is given, in percent', async () => {
        const { $chart, $zoombar } = await zoomedChart();

        $zoombar.igZoombar('zoom', 10, 50);

        expectWindow(zoomWindow($zoombar), { left: 10, width: 50 });
        expectWindow(chartWindow($chart), { left: 10, width: 50 });
    });

    it('keeps the window inside the chart', async () => {
        const { $chart, $zoombar } = await zoomedChart();

        $zoombar.igZoombar('zoom', -100, 200);

        expectWindow(zoomWindow($zoombar), { left: 0, width: 100 });
        expectWindow(chartWindow($chart), { left: 0, width: 100 });
        // The window takes the whole track: no faded area beside it.
        expect(parseFloat(thumb($zoombar).css('left'))).toBe(leftButton($zoombar).outerWidth());
        expect([leftFade($zoombar).width(), rightFade($zoombar).width()]).toEqual([0, 0]);
    });

    it('moves a window that would end beyond the chart back to its end', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        // The width the window moves in: the faded areas and the thumb between them.
        const track = leftFade($zoombar).width() + thumb($zoombar).width() + rightFade($zoombar).width();

        $zoombar.igZoombar('zoom', 90, 20);

        expectWindow(zoomWindow($zoombar), { left: 80, width: 20 });
        expectWindow(chartWindow($chart), { left: 80, width: 20 });
        expectNear(parseFloat(thumb($zoombar).css('left')), leftButton($zoombar).outerWidth() + track * 0.8, 3);
        expect(rightFade($zoombar).width()).toBe(0);
    });

    it('gives the current window without arguments', async () => {
        const { $zoombar } = await zoomedChart();

        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
    });

    it('fires no zoomChanging or zoomChanged for a zoom made in code', async () => {
        const { $zoombar } = await zoomedChart();
        const events = recordEvents($zoombar, ['igzoombarzoomchanging', 'igzoombarzoomchanged']);

        $zoombar.igZoombar('zoom', 10, 50);

        expect(events).toHaveLength(0);
    });
});

describe.skipIf(chartBlockedByXplatformDefect())('igZoombar following its target', () => {
    it('moves its window when the chart zooms, with zoomChanged', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        const events = recordEvents($zoombar, ['igzoombarzoomchanged']);
        const before = thumb($zoombar).position().left;

        $chart.igDataChart('option', 'windowRect', { left: 0.1, top: 0, width: 0.5, height: 1 });

        expectWindow(zoomWindow($zoombar), { left: 10, width: 50 });
        expect(thumb($zoombar).position().left).toBeLessThan(before);
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.5, 3);
        expect(events.map(({ ui }) => [ui.previousZoom, ui.newZoom].map(({ left, width }) => [Math.round(left), Math.round(width)])))
            .toEqual([[[40, 20], [10, 50]]]);
    });

    // Issue #454: a zoom to the window the chart already shows was passed on to the chart, which
    // ignores it without an event, and the zoombar then ignored the next zoom of the chart.
    it('still follows the chart after a zoom to the window it already has', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        $zoombar.igZoombar('zoom', 10, 50);
        const events = recordEvents($zoombar, ['igzoombarzoomchanged']);

        $zoombar.igZoombar('zoom', 10, 50);
        $chart.igDataChart('option', 'windowRect', { left: 0.3, top: 0, width: 0.25, height: 1 });

        expect(events).toHaveLength(1);
        expectWindow(zoomWindow($zoombar), { left: 30, width: 25 });
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.25, 3);
    });
});

describe.skipIf(chartBlockedByXplatformDefect())('igZoombar dragging', () => {
    it('pans the chart while the window is dragged, with the drag events and zoomChanged', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        const events = recordEvents($zoombar, ['igzoombarwindowdragstarting', 'igzoombarwindowdragstarted', 'igzoombarwindowdragging',
            'igzoombarwindowdragending', 'igzoombarwindowdragended', 'igzoombarzoomchanging', 'igzoombarzoomchanged']);
        const by = trackWidth($zoombar) * 0.2;

        await dragBy(thumb($zoombar), by);

        expectWindow(zoomWindow($zoombar), { left: 60, width: 20 }, { drag: true });
        expectWindow(chartWindow($chart), { left: 60, width: 20 }, { drag: true });
        const types = events.map(({ type }) => type.replace('igzoombar', ''));
        expect(types.slice(0, 2)).toEqual(['windowdragstarting', 'windowdragstarted']);
        expect(types).toContain('windowdragging');
        expect(types).toContain('zoomchanged');
        expect(types.slice(-2)).toEqual(['windowdragending', 'windowdragended']);
    });

    it('does not pan the window beyond the end of the chart', async () => {
        const { $chart, $zoombar } = await zoomedChart();

        await dragBy(thumb($zoombar), trackWidth($zoombar));

        expectWindow(zoomWindow($zoombar), { left: 80, width: 20 }, { drag: true });
        expectWindow(chartWindow($chart), { left: 80, width: 20 }, { drag: true });
    });

    it('zooms the chart when the right handle of the window is dragged, down to zoomWindowMinWidth', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomWindowMinWidth: 10 });

        await dragBy(rightHandle($zoombar), trackWidth($zoombar) * 0.2);
        expectWindow(zoomWindow($zoombar), { left: 40, width: 40 }, { drag: true });
        expectWindow(chartWindow($chart), { left: 40, width: 40 }, { drag: true });

        await dragBy(rightHandle($zoombar), -trackWidth($zoombar) * 0.39);
        expect(zoomWindow($zoombar).width).toBeGreaterThanOrEqual(10);
        expect(chartWindow($chart).width).toBeGreaterThanOrEqual(10);
    });

    it('moves the window and leaves the chart as it is while the window is dragged, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        const seen = [];
        const listener = () => seen.push({ thumb: thumb($zoombar).position().left, chart: chartWindow($chart).left });
        const start = thumb($zoombar).position().left;

        document.addEventListener('mousemove', listener);
        try {
            await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);
        } finally {
            document.removeEventListener('mousemove', listener);
        }

        expect(seen.some(({ thumb: left }) => left > start + 10)).toBe(true);
        expect(seen.every(({ chart }) => Math.abs(chart - 40) < 0.01)).toBe(true);
    });

    // Known bug ZOOMBAR-DEFERRED, #2379 (tests/README.md): on the drop the window goes back to where
    // it was and the chart is not zoomed.
    it('zooms the chart to the window where a drag ends, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });

        await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);

        expectWindow(zoomWindow($zoombar), { left: 60, width: 20 }, { drag: true });
        expectWindow(chartWindow($chart), { left: 60, width: 20 }, { drag: true });
    });
});

describe.skipIf(chartBlockedByXplatformDefect())('igZoombar clicks beside the window', () => {
    it('centres the window where the faded area beside it is clicked, with zoomChanging and zoomChanged', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        const events = recordEvents($zoombar, ['igzoombarzoomchanging', 'igzoombarzoomchanged']);
        const fade = leftFade($zoombar);
        // 10% of the track from its start: the window, 20% wide, then starts at 0%.
        const x = trackWidth($zoombar) * 0.1 - fade.position().left;

        await click(fade, { position: { x, y: fade.height() / 2 } });

        expectWindow(zoomWindow($zoombar), { left: 0, width: 20 });
        expectWindow(chartWindow($chart), { left: 0, width: 20 });
        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanging', 'igzoombarzoomchanged']);
    });

    it('does not move the window when zoomChanging is cancelled', async () => {
        const { $chart, $zoombar } = await zoomedChart();
        $zoombar.on('igzoombarzoomchanging', () => false);
        const fade = leftFade($zoombar);

        await click(fade, { position: { x: 5, y: fade.height() / 2 } });

        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
        expectWindow(chartWindow($chart), { left: 40, width: 20 });
    });
});
