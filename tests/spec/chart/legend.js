// igChartLegend for the chart specs: a legend element for a chart's `legend` option that records the
// legend's item events, its items, and real pointer input on an item.
//
// Specs that use it load the legend by its module name, `infragistics.ui.chartlegend`: the widget
// name igChartLegend would load `infragistics.ui.chart.template.js`, an older variant of the chart
// widgets that the xplatform package also ships, which defines it first.
import { clickExactly, fixture, hoverExactly, track, uniqueId, unhover } from '#harness';

/** The legend's item events, in the order a pointer that enters an item, clicks it and leaves fires them. */
export const LEGEND_ITEM_EVENTS = ['legendItemMouseEnter', 'legendItemMouseLeftButtonDown', 'legendItemMouseLeftButtonUp', 'legendItemMouseLeave'];

/**
 * A `<div>` 100 pixels wide in the fixture for a legend, and the chart's `legend` option that names
 * it, with a handler for each item event that records it in `fired` as `{ name, series }`: the event
 * and the name of the series its `ui.series` is.
 */
export function legendFor() {
    const $ = window.jQuery;
    const id = uniqueId('legend');
    const $legend = track($('<div></div>').attr('id', id).css('width', '100px').appendTo(fixture()), 'igChartLegend');
    const fired = [];
    const legend = { element: id };
    for (const name of LEGEND_ITEM_EVENTS) {
        legend[name] = (event, ui) => {
            fired.push({ name, series: ui.series.name });
        };
    }
    return { legend, $legend, fired };
}

/**
 * The items of the legend: the rows of its table (directly in the table, or in a `<tbody>`, as a
 * legend created again on jQuery 1.9 has them).
 */
export function legendItems($legend) {
    return $legend.children('table').find('tr');
}

/** The texts of the legend's items, in order. */
export function legendTexts($legend) {
    return legendItems($legend).map((_, row) => window.jQuery(row).children('td').eq(1).text()).get();
}

/** Moves the pointer onto a legend item, clicks it and moves the pointer off it again. */
export async function enterClickAndLeave(item) {
    await hoverExactly(item);
    await clickExactly(item);
    await unhover(item);
}
