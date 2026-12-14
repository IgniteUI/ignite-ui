// Zooming with igZoombar: the zoom method, the zoombar following zooms made on the chart, dragging
// the zoom window and its handles with the mouse (at once, or on the drop with zoomAction
// "deferred"), clicks beside the window, and the events of a zoom and a drag.
import { describe, expect, it } from 'vitest';
import { click, fixture, loadIgnite, recordEvents } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect } from '../chart/chart.js';
import {
    areaChart, chartWindow, createZoombar, dragBy, expectWindow, leftButton, leftFade, leftHandle, rightFade, rightHandle, thumb, trackWidth,
    zoomWindow,
} from './zoombar.js';

const $ = await loadIgnite({ modules: [...CHART_MODULES, 'igZoombar'] });

/** Expects `actual` to be within `tolerance` of `expected`. */
function expectNear(actual, expected, tolerance) {
    expect(Math.abs(actual - expected), `${actual} near ${expected}`).toBeLessThanOrEqual(tolerance);
}

/** The events of a drag of the window or a handle, and of a zoom. */
const DRAG_AND_ZOOM_EVENTS = ['igzoombarwindowdragstarting', 'igzoombarwindowdragstarted', 'igzoombarwindowdragging', 'igzoombarwindowdragending',
    'igzoombarwindowdragended', 'igzoombarwindowresizing', 'igzoombarwindowresized', 'igzoombarzoomchanging', 'igzoombarzoomchanged'];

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

    // Issue #454 as it was reported: once a handle reached the end of the chart, every further move
    // of the pointer passed the same window on to the chart, and the zoombar then ignored the next
    // zoom of the chart. With zoomAction "deferred", until #2379 was fixed, the drop passed the
    // window the drag started from back to the chart, which already showed it, with the same result.
    it.each(['immediate', 'deferred'])('still follows the chart after a handle is dragged beyond its end, with zoomAction "%s"', async (zoomAction) => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction });
        await dragBy(rightHandle($zoombar), trackWidth($zoombar));
        expectWindow(chartWindow($chart), { left: 40, width: 60 }, { drag: true });
        const events = recordEvents($zoombar, ['igzoombarzoomchanged']);

        $chart.igDataChart('option', 'windowRect', { left: 0.1, top: 0, width: 0.3, height: 1 });

        expect(events).toHaveLength(1);
        expectWindow(zoomWindow($zoombar), { left: 10, width: 30 });
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.3, 3);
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

    // #2379: until it was fixed, the window went back to where it was on the drop, and the chart was
    // not zoomed.
    it('zooms the chart to the window where a drag ends, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });

        await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);

        expectWindow(zoomWindow($zoombar), { left: 60, width: 20 }, { drag: true });
        expectWindow(chartWindow($chart), { left: 60, width: 20 }, { drag: true });
    });

    // #2379: the same for the handles, whose drop went back too.
    it.each([
        ['left', leftHandle, -0.2, { left: 20, width: 40 }],
        ['right', rightHandle, 0.2, { left: 40, width: 40 }],
    ])('zooms the chart to the window where a drag of the %s handle ends, with zoomAction "deferred"', async (side, handle, by, expected) => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });

        await dragBy(handle($zoombar), trackWidth($zoombar) * by);

        expectWindow(zoomWindow($zoombar), expected, { drag: true });
        expectWindow(chartWindow($chart), expected, { drag: true });
    });

    // #2379: until it was fixed, neither event fired. They fire once, on the drop, after the events of
    // the drag, from the window the drag started from (in percent, like every zoomChanging).
    it.each([
        ['the window', thumb, 0.2, { left: 60, width: 20 }, ['windowdragstarting', 'windowdragstarted'], ['windowdragging'], ['windowdragending', 'windowdragended']],
        ['the left handle', leftHandle, -0.2, { left: 20, width: 40 }, [], ['windowresizing', 'windowresized'], []],
        ['the right handle', rightHandle, 0.2, { left: 40, width: 40 }, [], ['windowresizing', 'windowresized'], []],
    ])('fires zoomChanging and zoomChanged once when a drag of %s ends, with zoomAction "deferred"', async (part, partOf, by, expected, starts, moves, ends) => {
        const { $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        const events = recordEvents($zoombar, DRAG_AND_ZOOM_EVENTS);

        await dragBy(partOf($zoombar), trackWidth($zoombar) * by);

        const types = events.map(({ type }) => type.replace('igzoombar', ''));
        const zoomsAt = types.length - 2;
        expect(types.slice(0, starts.length)).toEqual(starts);
        expect(types.slice(zoomsAt - ends.length)).toEqual([...ends, 'zoomchanging', 'zoomchanged']);
        const whileMoving = types.slice(starts.length, zoomsAt - ends.length);
        expect(whileMoving.length).toBeGreaterThan(0);
        expect(whileMoving.filter((type) => !moves.includes(type))).toEqual([]);
        // The last event of the drag gives the window it ended with, as a fraction.
        const { zoomWindow: last } = events[zoomsAt - 1].ui;
        expectWindow({ left: last.left * 100, width: last.width * 100 }, expected, { drag: true });
        for (const { ui } of events.slice(zoomsAt)) {
            expectWindow(ui.previousZoom, { left: 40, width: 20 });
            expectWindow(ui.newZoom, expected, { drag: true });
            expect(ui.owner).toBe($zoombar.data('igZoombar'));
        }
    });

    // #2379: a drag that ends where it started changes nothing, and passes nothing on to the chart:
    // the chart ignores a window it already shows, and the zoombar would then ignore its next zoom (#454).
    it.each([
        ['the window', thumb, ['windowdragstarting', 'windowdragstarted', 'windowdragending', 'windowdragended']],
        ['the left handle', leftHandle, []],
        ['the right handle', rightHandle, []],
    ])('changes nothing when %s is pressed and released without moving, with zoomAction "deferred"', async (part, partOf, dragEvents) => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        const events = recordEvents($zoombar, DRAG_AND_ZOOM_EVENTS);
        const before = thumb($zoombar).position().left;

        await click(partOf($zoombar));

        expect(events.map(({ type }) => type.replace('igzoombar', ''))).toEqual(dragEvents);
        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
        expectWindow(chartWindow($chart), { left: 40, width: 20 });
        expect(thumb($zoombar).position().left).toBe(before);

        events.length = 0;
        $chart.igDataChart('option', 'windowRect', { left: 0.1, top: 0, width: 0.3, height: 1 });

        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanged']);
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.3, 3);
    });

    // #2379: the chart never left the window the drag started from, so the window goes back there
    // and the zoombar still follows the chart.
    it('puts the window back where a drag started when zoomChanging is cancelled, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        const before = thumb($zoombar).position().left;
        $zoombar.on('igzoombarzoomchanging', () => false);
        const events = recordEvents($zoombar, ['igzoombarzoomchanging', 'igzoombarzoomchanged']);

        await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);

        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanging']);
        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
        expectWindow(chartWindow($chart), { left: 40, width: 20 });
        expect(thumb($zoombar).position().left).toBe(before);

        events.length = 0;
        $chart.igDataChart('option', 'windowRect', { left: 0.1, top: 0, width: 0.3, height: 1 });

        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanged']);
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.3, 3);
    });

    // #2379: the drop is compared with the window the chart shows when it comes, also when the chart
    // was zoomed while the drag was in progress (here from windowDragEnded, the last event before the
    // drop), by the zoombar (as a turn of the wheel or the zoom method does) or by the page. Compared
    // with the window the drag started from, the drop passed the chart the window it already showed,
    // with zoomChanging and zoomChanged, and the zoombar then ignored the next zoom of the chart (#454).
    it.each([
        ['the zoombar', ($chart, $zoombar) => $zoombar.igZoombar('zoom', 10, 30), []],
        ['the page', ($chart) => $chart.igDataChart('option', 'windowRect', { left: 0.1, top: 0, width: 0.3, height: 1 }), ['igzoombarzoomchanged']],
    ])('changes nothing on the drop when %s zooms the chart while the window is dragged, with zoomAction "deferred"', async (by, zoomChart, zoomEvents) => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        $zoombar.one('igzoombarwindowdragended', () => {
            zoomChart($chart, $zoombar);
        });
        const events = recordEvents($zoombar, ['igzoombarzoomchanging', 'igzoombarzoomchanged']);

        await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);

        expect(events.map(({ type }) => type)).toEqual(zoomEvents);
        expectWindow(zoomWindow($zoombar), { left: 10, width: 30 });
        expectWindow(chartWindow($chart), { left: 10, width: 30 });

        events.length = 0;
        $chart.igDataChart('option', 'windowRect', { left: 0.3, top: 0, width: 0.25, height: 1 });

        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanged']);
        expectNear(thumb($zoombar).width(), trackWidth($zoombar) * 0.25, 3);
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

    // #2379: until it was fixed, with zoomAction "deferred" every mouseup on the page was taken for the
    // end of a drag, also without one, and before the first drag that threw.
    it('centres the window where the faded area beside it is clicked, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        const events = recordEvents($zoombar, ['igzoombarzoomchanging', 'igzoombarzoomchanged']);
        const fade = leftFade($zoombar);
        const x = trackWidth($zoombar) * 0.1 - fade.position().left;
        const errors = [];
        const onError = (event) => errors.push(event.message);
        window.addEventListener('error', onError);
        try {
            await click(fade, { position: { x, y: fade.height() / 2 } });
        } finally {
            window.removeEventListener('error', onError);
        }

        expect(errors).toEqual([]);
        expectWindow(zoomWindow($zoombar), { left: 0, width: 20 });
        expectWindow(chartWindow($chart), { left: 0, width: 20 });
        expect(events.map(({ type }) => type)).toEqual(['igzoombarzoomchanging', 'igzoombarzoomchanged']);
    });

    // #2379: until it was fixed, after a drag with zoomAction "deferred" every mouseup on the page
    // put the window and the chart back where that drag started, and zoomChanging gave that window,
    // as a fraction, as previousZoom.
    it('leaves the window where a later click or zoom of the chart puts it after a drag, with zoomAction "deferred"', async () => {
        const { $chart, $zoombar } = await zoomedChart({ zoomAction: 'deferred' });
        await dragBy(thumb($zoombar), trackWidth($zoombar) * 0.2);
        const changing = recordEvents($zoombar, ['igzoombarzoomchanging']);
        const fade = leftFade($zoombar);

        await click(fade, { position: { x: trackWidth($zoombar) * 0.1 - fade.position().left, y: fade.height() / 2 } });

        expectWindow(zoomWindow($zoombar), { left: 0, width: 20 });
        expectWindow(chartWindow($chart), { left: 0, width: 20 });
        expect(changing).toHaveLength(1);
        expectWindow(changing[0].ui.previousZoom, { left: 60, width: 20 }, { drag: true });

        $chart.igDataChart('option', 'windowRect', { left: 0.3, top: 0, width: 0.25, height: 1 });
        await click($('<button>elsewhere</button>').appendTo(fixture()));

        expectWindow(zoomWindow($zoombar), { left: 30, width: 25 });
        expectWindow(chartWindow($chart), { left: 30, width: 25 });
    });
});
