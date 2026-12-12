// igZoombar options: its size, the zoom window it opens with, the distance its buttons move the
// window, the narrowest window, a zoombar without a copy of the chart (clone: "none"), the provider
// that connects it to its target, and the options that cannot change once it is created.
import { describe, expect, it } from 'vitest';
import { click, fixture, loadIgnite } from '#harness';
import { CHART_MODULES, chartBlockedByXplatformDefect, createChart, innerChart } from '../chart/chart.js';
import { areaChart, chartWindow, clone, createZoombar, expectWindow, leftButton, records, rightButton, zoomWindow } from './zoombar.js';

const $ = await loadIgnite({ modules: [...CHART_MODULES, 'igZoombar'] });

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igZoombar options', () => {
    it('is as wide as its target and 70px high by default', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });

        expect([$zoombar.outerWidth(), $zoombar.outerHeight()]).toEqual([500, 70]);
    });

    it('finds its target by a selector', async () => {
        const $chart = await areaChart();
        $chart.addClass('zoombar-target');
        const $zoombar = createZoombar({ target: '.zoombar-target' });

        expect($zoombar.outerWidth()).toBe(500);
        expect(clone($zoombar).data('igDataChart')).toBeDefined();
        $zoombar.igZoombar('zoom', 10, 50);
        expectWindow(chartWindow($chart), { left: 10, width: 50 });
    });

    it('is as wide as a target that has no width option', async () => {
        const $chart = await createChart({
            height: '200px',
            horizontalZoomable: true,
            dataSource: records(),
            axes: [{ name: 'xAxis', type: 'categoryX', label: 'Label' }, { name: 'yAxis', type: 'numericY' }],
            series: [{ name: 'series1', type: 'area', xAxis: 'xAxis', yAxis: 'yAxis', valueMemberPath: 'Value3', showTooltip: false }],
        });
        expect($chart.igDataChart('option', 'width')).toBeFalsy();

        const $zoombar = createZoombar({ target: $chart });

        // The chart's own width (igDataChart's default, 500px), not the width of the page.
        expect($zoombar.outerWidth()).toBe($chart.outerWidth());
        expect($zoombar.outerWidth()).toBeLessThan($(fixture()).width());
    });

    it('takes the default size and a clone when it is created again on the same element', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, clone: 'none', width: '600px', height: '300px' });
        $zoombar.igZoombar('destroy');

        $zoombar.igZoombar({ target: $chart, defaultZoomWindow: { left: 40, width: 20 } });

        expect([$zoombar.outerWidth(), $zoombar.outerHeight()]).toEqual([500, 70]);
        expect(clone($zoombar).data('igDataChart')).toBeDefined();
        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
        expectWindow(chartWindow($chart), { left: 40, width: 20 });
    });

    it('takes the width and height it is given', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, width: '600px', height: '300px' });

        expect([$zoombar.outerWidth(), $zoombar.outerHeight()]).toEqual([600, 300]);
    });

    it('opens with defaultZoomWindow, on itself and on its target', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, defaultZoomWindow: { left: 40, width: 20 } });

        expectWindow(zoomWindow($zoombar), { left: 40, width: 20 });
        expectWindow(chartWindow($chart), { left: 40, width: 20 });
    });

    it('opens from 35% to 65% by default', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });

        expectWindow(zoomWindow($zoombar), { left: 35, width: 30 });
    });

    // Known bug ZOOMBAR-BUTTONS, #2304 (tests/README.md): on jQuery UI 1.14 (the jQuery 3 and 4
    // lines) the scroll buttons have no icon, and the click handler needs it to tell left from right.
    it('shows an arrow on each scroll button', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });

        expect(leftButton($zoombar).find('.ui-icon.ui-icon-triangle-1-w')).toHaveLength(1);
        expect(rightButton($zoombar).find('.ui-icon.ui-icon-triangle-1-e')).toHaveLength(1);
    });

    // Known bug ZOOMBAR-BUTTONS, #2304 (tests/README.md).
    it('moves the window by zoomWindowMoveDistance when its buttons are clicked', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, zoomWindowMoveDistance: 20, defaultZoomWindow: { left: 40, width: 20 }, windowPanDuration: 0 });

        await click(rightButton($zoombar));
        expectWindow(zoomWindow($zoombar), { left: 60, width: 20 });
        expectWindow(chartWindow($chart), { left: 60, width: 20 });

        await click(leftButton($zoombar));
        await click(leftButton($zoombar));
        expectWindow(zoomWindow($zoombar), { left: 20, width: 20 });
        expectWindow(chartWindow($chart), { left: 20, width: 20 });
    });

    // Known bug ZOOMBAR-BUTTONS, #2304 (tests/README.md).
    it('moves the window by 10% per click by default, and not beyond the end', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, defaultZoomWindow: { left: 60, width: 30 }, windowPanDuration: 0 });

        await click(rightButton($zoombar));
        expectWindow(zoomWindow($zoombar), { left: 70, width: 30 });
        await click(rightButton($zoombar));

        expectWindow(zoomWindow($zoombar), { left: 70, width: 30 });
        expectWindow(chartWindow($chart), { left: 70, width: 30 });
    });

    it('gives its target the narrowest window, zoomWindowMinWidth', async () => {
        const $chart = await areaChart();
        createZoombar({ target: $chart, zoomWindowMinWidth: 10 });

        expect(innerChart($chart).windowRectMinWidth()).toBeCloseTo(0.1, 5);
    });

    it('shows no copy of the chart with clone: "none", and still zooms its target', async () => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart, clone: 'none', width: '600px', height: '300px' });

        expect(clone($zoombar).data('igDataChart')).toBeUndefined();
        expect(clone($zoombar).find('.ui-chart-container, canvas')).toHaveLength(0);
        $zoombar.igZoombar('zoom', 10, 50);
        expectWindow(chartWindow($chart), { left: 10, width: 50 });
    });

    it.each([
        ['zoomAction', 'deferred', false],
        ['zoomWindowMinWidth', 20, false],
        ['zoomWindowMoveDistance', 20, false],
        ['width', '300px', true],
        ['clone', 'none', true],
        ['defaultZoomWindow', { left: 0, width: 10 }, true],
    ])('%s: changes at runtime %s, or refuses to (%s)', async (option, value, refuses) => {
        const $chart = await areaChart();
        const $zoombar = createZoombar({ target: $chart });
        const change = () => $zoombar.igZoombar('option', option, value);

        if (refuses) {
            expect(change).toThrowError(`${$.ig.Zoombar.locale.optionChangeNotSupported} ${option}`);
        } else {
            change();
            expect($zoombar.igZoombar('option', option)).toEqual(value);
        }
    });

    it('refuses to be created without a target', () => {
        const $element = $('<div></div>').attr('id', 'no-target').appendTo('body');
        try {
            expect(() => $element.igZoombar({})).toThrowError($.ig.Zoombar.locale.zoombarTargetNotSpecified);
        } finally {
            // Not jQuery's remove: it would destroy the half-created zoombar, and that throws
            // (noticed, not logged).
            $element[0].remove();
        }
    });
});

describe.skipIf(chartBlockedByXplatformDefect())('igZoombar provider', () => {
    it('creates the provider it is given and reports it with providerCreated', async () => {
        const $chart = await areaChart();
        const created = [];

        const $zoombar = createZoombar({
            target: $chart,
            provider: $.ig.ZoombarProviderDataChart,
            providerCreated: (event, ui) => created.push(ui),
        });

        expect(created).toHaveLength(1);
        expect(created[0].provider).toBeInstanceOf($.ig.ZoombarProviderDataChart);
        expect(created[0].owner).toBe($zoombar.data('igZoombar'));
        expect(created[0].provider.targetObject()).toBe($chart.data('igDataChart'));
    });

    it('takes a provider that extends the data chart one', async () => {
        const $chart = await areaChart();
        const CustomProvider = $.ig.ZoombarProviderDataChart.extend({});
        let provider;

        const $zoombar = createZoombar({
            target: $chart,
            provider: CustomProvider,
            providerCreated: (event, ui) => {
                provider = ui.provider;
                ui.provider.targetObject($chart.data('igDataChart'));
            },
            clone: 'none',
            width: '600px',
            height: '300px',
        });

        expect(provider).toBeInstanceOf(CustomProvider);
        expect(provider.targetObject()).toBe($chart.data('igDataChart'));
        expect(clone($zoombar).data('igDataChart')).toBeUndefined();
        expect([$zoombar.outerWidth(), $zoombar.outerHeight()]).toEqual([600, 300]);
        $zoombar.igZoombar('zoom', 20, 30);
        expectWindow(chartWindow($chart), { left: 20, width: 30 });
    });
});
