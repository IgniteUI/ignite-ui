// igZoombar destroy: nothing of the zoombar stays behind, neither its handlers on window nor its
// handler on the chart, and the chart zooms on its own afterwards.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect } from '../chart/chart.js';
import { areaChart, chartWindow, createZoombar, expectWindow } from './zoombar.js';

const $ = await loadIgnite({ modules: [...CHART_MODULES, 'igZoombar'] });

const TYPES = ['mousedown', 'mouseup', 'touchstart', 'touchend', 'mousewheel', 'DOMMouseScroll'];
/** The number of handlers jQuery holds on `target` for each of `types`. */
const handlers = (target, types) => Object.fromEntries(types.map((type) => [type, ($._data(target, 'events')?.[type] ?? []).length]));

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igZoombar destroy', () => {
    it('removes its handlers from window', async () => {
        const $chart = await areaChart();
        const before = handlers(window, TYPES);
        const $zoombar = createZoombar({ target: $chart });
        expect(handlers(window, TYPES).mousedown).toBe(before.mousedown + 1);

        $zoombar.igZoombar('destroy');

        expect(handlers(window, TYPES)).toEqual(before);
    });

    it('stops listening to the chart, which zooms on its own afterwards', async () => {
        const $chart = await areaChart();
        const before = handlers($chart[0], ['igdatachartwindowrectchanged']).igdatachartwindowrectchanged;
        const $zoombar = createZoombar({ target: $chart });

        $zoombar.igZoombar('destroy');

        expect(handlers($chart[0], ['igdatachartwindowrectchanged']).igdatachartwindowrectchanged).toBe(before);
        $chart.igDataChart('option', 'windowRect', { left: 0.2, top: 0, width: 0.3, height: 1 });
        expectWindow(chartWindow($chart), { left: 20, width: 30 });
    });

    it('is destroyed after its target chart was', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });
        $chart.igDataChart('destroy');

        $zoombar.igZoombar('destroy');

        expect($zoombar.data('igZoombar')).toBeUndefined();
        expect($zoombar.children()).toHaveLength(0);
    });

    it('removes what it rendered from its element', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });

        $zoombar.igZoombar('destroy');

        expect($zoombar.children()).toHaveLength(0);
        expect($zoombar.data('igZoombar')).toBeUndefined();
    });
});
