// igPieChart: a pie chart of budgets draws a slice for each, and the options the old page set when it
// created its chart and changed afterwards (radiusFactor, explodedSlices, startAngle and
// explodedRadius) reach the chart it draws with and change what it draws.
//
// igPieChart and its chart come from the xplatform package (`infragistics.ui.chart.js`, which also
// defines igDataChart, and `infragistics.piechart.js`). It draws on a canvas, so the tests read the
// chart the widget created (`_chart`) and what it exports as visual data: a slice for each item, with
// its angles, radius and whether it is exploded.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { chartBlockedByXplatformDefect, itemsOf } from './chart.js';

await loadIgnite({ modules: ['igPieChart', 'infragistics.piechart'] });

/** The old page's budgets. */
const budgets = () => [
    { Budget: 60, Label: 'Administration' },
    { Budget: 40, Label: 'Sales' },
    { Budget: 60, Label: 'IT' },
    { Budget: 40, Label: 'Marketing' },
    { Budget: 60, Label: 'Development' },
    { Budget: 20, Label: 'Support' },
];

/** Half the size of the old page's chart, 500 pixels square: the radius of a pie that fills it. */
const HALF_SIZE = 250;

/** The slices the pie chart drew, from its visual data. */
const slices = ($pie) => itemsOf($pie.igPieChart('exportVisualData').slices());

/**
 * Creates an igPieChart of the budgets, 500 pixels square, with `options`, and resolves with it once
 * it has drawn a slice for each budget: the pie chart draws on a timer and has no event for it.
 */
async function pieChart(options) {
    const data = budgets();
    const $pie = mount('igPieChart', {
        width: 500, height: 500, dataSource: data, valueMemberPath: 'Budget', labelMemberPath: 'Label', ...options,
    });
    await expect.poll(() => slices($pie).length, { timeout: 5000 }).toBe(data.length);
    return $pie;
}

/** The chart igPieChart created, which holds the options it draws with. */
const innerChart = ($pie) => $pie.data('igPieChart')._chart;

/** How far the exploded slice `slice` is moved out of the pie: from its origin to its exploded origin. */
const explodedDistance = (slice) => Math.hypot(slice.explodedOrigin().x() - slice.origin().x(), slice.explodedOrigin().y() - slice.origin().y());

// On jQuery 4 igPieChart cannot be created at all: it is created through the same `_createWidget`
// of `infragistics.dvcommonwidget.js` as igDataChart, a defect of the xplatform package (see
// chartBlockedByXplatformDefect; `infragistics.ui.chart.js` defines igDataChart too).
describe.skipIf(chartBlockedByXplatformDefect())('igPieChart', () => {
    it('creates a pie chart that draws a slice for each item, labelled with the item\'s label, in order', async () => {
        const $pie = await pieChart();

        expect($pie.data('igPieChart'), 'widget').toBeDefined();
        expect($pie.children('.ui-chart-piechart-container').find('canvas').length, 'canvases in the pie chart\'s container').toBeGreaterThan(0);
        expect(slices($pie).map((slice) => slice.label())).toEqual(budgets().map(({ Label }) => Label));
    });

    it('draws the pie with the radiusFactor it was created with, and with a new one set later', async () => {
        // The default is 0.9.
        const $pie = await pieChart({ radiusFactor: 0.8 });

        expect(innerChart($pie).radiusFactor(), 'radiusFactor of the chart').toBe(0.8);
        expect($pie.igPieChart('exportVisualData').radiusFactor(), 'radiusFactor drawn').toBe(0.8);
        for (const slice of slices($pie)) {
            expect(slice.radius(), `radius of ${slice.label()}`).toBeCloseTo(0.8 * HALF_SIZE, 3);
        }

        $pie.igPieChart('option', 'radiusFactor', 0.5);

        expect(innerChart($pie).radiusFactor(), 'radiusFactor of the chart, set').toBe(0.5);
        await expect.poll(() => slices($pie).map((slice) => slice.radius()), { timeout: 5000 }).toEqual(budgets().map(() => 0.5 * HALF_SIZE));
    });

    it('explodes the slices of explodedSlices it was created with, and the ones of a new value set later', async () => {
        // The default is null: no slice is exploded.
        const $pie = await pieChart({ explodedSlices: [0] });

        expect(innerChart($pie).explodedSlices().contains(0), 'exploded slice 0 of the chart').toBe(true);
        expect(slices($pie).map((slice) => slice.isExploded()), 'exploded slices drawn').toEqual([true, false, false, false, false, false]);

        $pie.igPieChart('option', 'explodedSlices', [1]);

        expect(innerChart($pie).explodedSlices().contains(1), 'exploded slice 1 of the chart, set').toBe(true);
        expect(innerChart($pie).explodedSlices().contains(0), 'exploded slice 0 of the chart, set').toBe(false);
        await expect.poll(() => slices($pie).map((slice) => slice.isExploded()), { timeout: 5000 }).toEqual([false, true, false, false, false, false]);
    });

    it('starts the first slice at the startAngle it was created with, and at a new one set later', async () => {
        // The default is 0.
        const $pie = await pieChart({ startAngle: 20 });

        expect(innerChart($pie).startAngle(), 'startAngle of the chart').toBe(20);
        expect(slices($pie)[0].startAngle(), 'start of the first slice').toBeCloseTo(20, 3);

        $pie.igPieChart('option', 'startAngle', 180);

        expect(innerChart($pie).startAngle(), 'startAngle of the chart, set').toBe(180);
        await expect.poll(() => slices($pie)[0].startAngle(), { timeout: 5000 }).toBeCloseTo(180, 3);
    });

    it('moves an exploded slice out by the explodedRadius it was created with, and by a new one set later', async () => {
        // The default is 0.2, a share of the pie's radius.
        const $pie = await pieChart({ explodedSlices: [0], explodedRadius: 0.4 });

        expect(innerChart($pie).explodedRadius(), 'explodedRadius of the chart').toBe(0.4);
        const [exploded] = slices($pie);
        expect(exploded.isExploded(), 'first slice exploded').toBe(true);
        expect(explodedDistance(exploded), 'distance moved').toBeCloseTo(0.4 * exploded.radius(), 3);

        $pie.igPieChart('option', 'explodedRadius', 0.6);

        expect(innerChart($pie).explodedRadius(), 'explodedRadius of the chart, set').toBe(0.6);
        await expect.poll(() => explodedDistance(slices($pie)[0]) / slices($pie)[0].radius(), { timeout: 5000 }).toBeCloseTo(0.6, 3);
    });
});
