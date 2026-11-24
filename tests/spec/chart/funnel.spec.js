// igFunnelChart: a funnel chart of items draws a slice for each, largest on top, with their labels,
// and shows them in its legend; it binds to a new data source with new member paths; its slices are
// selected through its methods and by clicks, which fire sliceClicked; it shows a tooltip over a
// slice; and its legend fires its item events, also after it was destroyed and created again through
// the chart's `legend` option.
//
// igFunnelChart (`infragistics.ui.funnelchart.js`, built on `infragistics.ui.basechart.js`) and its
// chart (`infragistics.funnelchart.js`) come from the xplatform package. It draws on a canvas, so the
// tests read what it exports as visual data: a slice for each item, with its place, its labels and
// whether it is selected.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, hoverExactly, loadIgnite, mount, recordEvents, track, uniqueId } from '#harness';
import { itemsOf } from './chart.js';
import { LEGEND_ITEM_EVENTS, enterClickAndLeave, legendItems, legendTexts } from './legend.js';

// igBaseChart binds its data through `$.ig.DataSource`, which neither its AMD list nor igFunnelChart's
// names (Infragistics-Developer-Tools/dev-tools#4246): load it too, as the old page did. The legend by
// its module name (see legend.js).
await loadIgnite({ modules: ['infragistics.datasource', 'igFunnelChart', 'infragistics.ui.chartlegend'] });

/**
 * The old page's items: `count` items `Label0`, `Label1`, … with a `Value` each, or, `short`, items
 * `Lbl0`, `Lbl1`, … with a `Val` each. The values go up and down, so the chart sorts the slices.
 */
function items(count, { short = false } = {}) {
    return Array.from({ length: count }, (_, index) => {
        const value = ((index % 4) * 5) + (index * 3);
        return short ? { Lbl: `Lbl${index}`, Val: value } : { Label: `Label${index}`, Value: value };
    });
}

/** The labels of `data` (`Label` or `Lbl`) from the largest value to the smallest, the order the chart draws them top to bottom. */
const byValue = (data) => [...data].sort((a, b) => (b.Value ?? b.Val) - (a.Value ?? a.Val)).map((item) => item.Label ?? item.Lbl);

/**
 * Creates an igFunnelChart 400 pixels square of 8 items, as the old page did, with its outer labels
 * (`Label`) visible and used for the legend and its `Value` as inner labels, and `options`. Any
 * handler of `options` is bound before the chart is created.
 */
function funnelChart(options) {
    return mount('igFunnelChart', {
        width: 400,
        height: 400,
        dataSource: items(8),
        valueMemberPath: 'Value',
        outerLabelVisibility: 'visible',
        outerLabelMemberPath: 'Label',
        innerLabelMemberPath: 'Value',
        useOuterLabelsForLegend: true,
        ...options,
    });
}

/** The slices the funnel chart drew, top to bottom, from its visual data. */
function slices($funnel) {
    $funnel.igFunnelChart('flush');
    return itemsOf($funnel.igFunnelChart('exportVisualData').slices()).sort((a, b) => a.top() - b.top());
}

/** The canvas on top of the funnel chart's canvases, which gets the pointer. */
const topCanvas = ($funnel) => $funnel.children('canvas').last();

/** The middle of the slice of the item at `index`, on the top canvas. */
function middleOf($funnel, index) {
    const slice = slices($funnel).find((item) => item.index() === index);
    return { x: $funnel.width() / 2, y: (slice.top() + slice.bottom()) / 2 };
}

/**
 * A `<div>` 100 pixels wide in the fixture for a legend, and the chart's `legend` option that names
 * it, with a handler for each item event that records it in `fired` as `{ name, chart, legend }`:
 * the event and the `ui.chart` and `ui.legend` it was given.
 */
function legendFor() {
    const $ = window.jQuery;
    const id = uniqueId('legend');
    const $legend = track($('<div></div>').attr('id', id).appendTo(fixture()), 'igChartLegend');
    const fired = [];
    const legend = { element: id, width: 100 };
    for (const name of LEGEND_ITEM_EVENTS) {
        legend[name] = (event, ui) => {
            fired.push({ name, chart: ui.chart, legend: ui.legend });
        };
    }
    return { legend, $legend, fired };
}

/**
 * Expects the legend to carry its classes and be 100 pixels wide, as the chart's `legend` option
 * asks, with an item for each slice of the chart, labelled with its outer label, top to bottom.
 */
function expectLegend($legend, labels) {
    expect($legend.data('igChartLegend'), 'legend widget').toBeDefined();
    expect($legend.width(), 'legend width').toBe(100);
    for (const name of ['ui-corner-all', 'ui-widget-content', 'ui-chart-legend']) {
        expect($legend.hasClass(name), `legend class ${name}`).toBe(true);
    }
    expect($legend.children('table').hasClass('ui-chart-legend-items-list'), 'items list class').toBe(true);
    expect(legendTexts($legend), 'legend items').toEqual(labels);
    legendItems($legend).each((index, row) => {
        const $row = window.jQuery(row);
        expect($row.hasClass('ui-chart-legend-item'), `item ${index} class`).toBe(true);
        expect($row.children('td').eq(0).hasClass('ui-chart-legend-item-badge'), `badge ${index} class`).toBe(true);
        expect($row.children('td').eq(1).hasClass('ui-chart-legend-item-text'), `text ${index} class`).toBe(true);
    });
}

/**
 * Moves the pointer onto the second item of the legend, clicks it and moves it off again, and
 * expects the legend to fire its four item events in order, each with the funnel chart's widget as
 * `ui.chart` and the legend's options as `ui.legend`.
 */
async function expectItemEvents($funnel, $legend, fired) {
    fired.splice(0);
    await enterClickAndLeave(legendItems($legend).eq(1));
    expect(fired.map(({ name }) => name), 'legend item events').toEqual(LEGEND_ITEM_EVENTS);
    for (const { name, chart, legend } of fired) {
        expect(chart, `ui.chart of ${name}`).toBe($funnel.data('igFunnelChart'));
        expect(legend, `ui.legend of ${name}`).toBe($legend.data('igChartLegend').options);
    }
}

describe('igFunnelChart', () => {
    it('binds the items, firing dataBinding and dataBound, and draws a slice for each, largest on top, with its labels, on four canvases', async () => {
        const data = items(8);
        const fired = [];
        const $funnel = funnelChart({
            dataSource: data,
            dataBinding: () => fired.push('dataBinding'),
            dataBound: () => fired.push('dataBound'),
        });

        expect($funnel.data('igFunnelChart'), 'widget').toBeDefined();
        expect(fired, 'events').toEqual(['dataBinding', 'dataBound']);
        expect($funnel.children('canvas').length, 'canvases').toBe(4);
        await expect.poll(() => slices($funnel).map((slice) => slice.outerLabel()), { timeout: 5000 }).toEqual(byValue(data));
        const values = Object.fromEntries(data.map(({ Label, Value }) => [Label, String(Value)]));
        expect(slices($funnel).map((slice) => slice.innerLabel()), 'inner labels').toEqual(byValue(data).map((label) => values[label]));
    });

    it('shows an item in its legend for each slice, labelled with its outer label, top to bottom', async () => {
        const { legend, $legend } = legendFor();
        const data = items(8);
        funnelChart({ dataSource: data, legend });

        expectLegend($legend, byValue(data));
    });

    it('binds a new data source with new member paths, firing dataBinding and dataBound, and draws and lists its items', async () => {
        const { legend, $legend } = legendFor();
        const fired = [];
        const $funnel = funnelChart({
            legend,
            dataBinding: () => fired.push('dataBinding'),
            dataBound: () => fired.push('dataBound'),
        });
        fired.splice(0);

        $funnel.igFunnelChart('option', 'valueMemberPath', 'Val');
        $funnel.igFunnelChart('option', 'innerLabelMemberPath', 'Val');
        $funnel.igFunnelChart('option', 'outerLabelMemberPath', 'Lbl');
        const data = items(5, { short: true });
        $funnel.igFunnelChart('option', 'dataSource', data);

        expect($funnel.igFunnelChart('option', 'valueMemberPath'), 'valueMemberPath').toBe('Val');
        expect($funnel.igFunnelChart('option', 'innerLabelMemberPath'), 'innerLabelMemberPath').toBe('Val');
        expect($funnel.igFunnelChart('option', 'outerLabelMemberPath'), 'outerLabelMemberPath').toBe('Lbl');
        expect($funnel.igFunnelChart('option', 'dataSource'), 'dataSource').toBe(data);
        expect(fired, 'events').toEqual(['dataBinding', 'dataBound']);
        await expect.poll(() => slices($funnel).map((slice) => slice.outerLabel()), { timeout: 5000 }).toEqual(byValue(data));
        const values = Object.fromEntries(data.map(({ Lbl, Val }) => [Lbl, String(Val)]));
        expect(slices($funnel).map((slice) => slice.innerLabel()), 'inner labels').toEqual(byValue(data).map((label) => values[label]));
        await expect.poll(() => legendTexts($legend), { timeout: 5000 }).toEqual(byValue(data));
    });

    it('selects slices with toggleSelection and selectedSliceIndexes, and tells which are selected', async () => {
        const $funnel = funnelChart({ allowSliceSelection: true });
        const selectedDrawn = () => slices($funnel).filter((slice) => slice.isSelected()).map((slice) => slice.index()).sort();

        expect($funnel.igFunnelChart('selectedSliceIndexes'), 'selected at first').toEqual([]);
        expect($funnel.igFunnelChart('isSelected', 2), 'item 2 selected at first').toBe(false);

        $funnel.igFunnelChart('toggleSelection', 2);

        expect($funnel.igFunnelChart('selectedSliceIndexes'), 'selected after toggleSelection').toEqual([2]);
        expect($funnel.igFunnelChart('isSelected', 2), 'item 2 selected after toggleSelection').toBe(true);
        await expect.poll(selectedDrawn, { timeout: 5000 }).toEqual([2]);

        $funnel.igFunnelChart('selectedSliceIndexes', [1, 3]);

        expect([...$funnel.igFunnelChart('selectedSliceIndexes')].sort(), 'selected after selectedSliceIndexes').toEqual([1, 3]);
        expect($funnel.igFunnelChart('isSelected', 2), 'item 2 selected after selectedSliceIndexes').toBe(false);
        await expect.poll(selectedDrawn, { timeout: 5000 }).toEqual([1, 3]);

        $funnel.igFunnelChart('selectedSliceIndexes', null);

        expect($funnel.igFunnelChart('selectedSliceIndexes'), 'selected after selectedSliceIndexes null').toEqual([]);
        await expect.poll(selectedDrawn, { timeout: 5000 }).toEqual([]);
    });

    // A click on a selected slice does not unselect it: it throws "Cannot read properties of undefined
    // (reading 'shift')" from `removeItem` of `FunnelChartSelectedItemsCollection` in
    // `infragistics.funnelchart.js` (xplatform package 25.1.86,
    // Infragistics-Developer-Tools/dev-tools#4242), so the test clicks once.
    it('selects a slice that is clicked, firing sliceClicked with the slice', async () => {
        const $funnel = funnelChart({ allowSliceSelection: true });
        const fired = recordEvents($funnel, ['igfunnelchartsliceclicked']);
        await expect.poll(() => slices($funnel).length, { timeout: 5000 }).toBe(8);

        await clickExactly(topCanvas($funnel), { position: middleOf($funnel, 2) });

        expect(fired.map(({ ui }) => [ui.index, ui.selected]), 'sliceClicked').toEqual([[2, true]]);
        expect(fired[0].ui.item, 'ui.item').toBe($funnel.igFunnelChart('option', 'dataSource')[2]);
        expect($funnel.igFunnelChart('selectedSliceIndexes'), 'selected after a click').toEqual([2]);
        await expect.poll(() => slices($funnel).filter((slice) => slice.isSelected()).map((slice) => slice.index()), { timeout: 5000 }).toEqual([2]);
    });

    it('shows a tooltip from its template over a slice, and hides it when the pointer leaves the funnel', async () => {
        const data = items(8);
        const fired = [];
        const $funnel = funnelChart({
            dataSource: data,
            tooltipTemplate: 'Value:${Value}<br>Label:${Label}',
            updateTooltip: (event, ui) => fired.push(['updateTooltip', ui.text]),
            hideTooltip: () => fired.push(['hideTooltip']),
        });
        await expect.poll(() => slices($funnel).length, { timeout: 5000 }).toBe(8);
        const middle = middleOf($funnel, 2);

        await hoverExactly(topCanvas($funnel), { position: middle });

        await expect.poll(() => fired.at(-1), { timeout: 5000 }).toEqual(['updateTooltip', `Value:${data[2].Value}<br>Label:Label2`]);
        const $tooltip = $funnel.children('div.ui-funnel-tooltip');
        expect($tooltip.css('display'), 'tooltip shown').toBe('block');
        expect($tooltip.html(), 'tooltip text').toBe(`Value:${data[2].Value}<br>Label:Label2`);

        // Left of the funnel, at the height of the slice: no slice is there.
        await hoverExactly(topCanvas($funnel), { position: { x: 5, y: middle.y } });

        await expect.poll(() => fired.at(-1), { timeout: 5000 }).toEqual(['hideTooltip']);
        expect($tooltip.css('display'), 'tooltip hidden').toBe('none');
    });

    it('fires the legend item events with the chart and the legend', async () => {
        const { legend, $legend, fired } = legendFor();
        const $funnel = funnelChart({ legend });

        await expectItemEvents($funnel, $legend, fired);
    });

    it('takes its legend element back to what it was when the legend is destroyed', async () => {
        const { legend, $legend } = legendFor();
        funnelChart({ legend });

        $legend.igChartLegend('destroy');

        expect($legend.data('igChartLegend'), 'legend widget').toBeUndefined();
        expect($legend.hasClass('ui-chart-legend'), 'legend class').toBe(false);
        expect($legend.children().length, 'legend items').toBe(0);
    });

    it('creates the legend again through its legend option, which lists the slices and fires the item events', async () => {
        const { legend, $legend, fired } = legendFor();
        const data = items(8);
        const $funnel = funnelChart({ dataSource: data, legend });
        $legend.igChartLegend('destroy');

        $legend.igChartLegend();
        $funnel.igFunnelChart('option', 'legend', legend);

        await expect.poll(() => legendTexts($legend), { timeout: 5000 }).toEqual(byValue(data));
        expectLegend($legend, byValue(data));
        await expectItemEvents($funnel, $legend, fired);
    });
});
