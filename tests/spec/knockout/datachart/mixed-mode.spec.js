// igDataChart bound with Knockout to an observable array of items that mix plain and observable
// properties (a plain `value`, the series' member, and an observable `label`, the categories'): the
// charts hold the array's items with their plain values, and the binding handler tells them about
// items added to and removed from the array at the start, in the middle and at the end.
//
// The old page also set the plain value of an item and then its observable label, and expected the
// chart to take the new value when the label changed. It does not: a change of an item's label alone
// does not reach the chart (a defect of the binding handler in the xplatform package,
// Infragistics-Developer-Tools/dev-tools#4244), so those steps are left out.
import { describe, expect, it } from 'vitest';
import {
    bindCharts, DataItem, expectChartsToHold, initialItems, labels, loadKnockoutChart, recordNotifications,
    takeNotifications,
} from './chart.js';
import { chartBlockedByXplatformDefect } from '../../chart/chart.js';

const { ko } = await loadKnockoutChart();

/** An item of the old page: a plain value, an observable label and value2. */
const mixedItem = (label, value, value2) => new DataItem(label, value, value2, { plain: ['value'] });

/**
 * A view model with an observable array `data` of `items`, the line and column charts bound to it,
 * and `told()`, which sums up what the binding handler told each chart since the last call (see
 * `takeNotifications`).
 */
function boundCharts(items = initialItems({ plain: ['value'] })) {
    const model = { data: ko.observableArray(items) };
    const $charts = bindCharts(model);
    const calls = $charts.map(recordNotifications);
    return { model, $charts, told: () => calls.map((list) => takeNotifications(list, model.data())) };
}

/** What both charts should have been told: items inserted or removed, and the indexes of items set. */
const both = (changed, set = []) => [{ changed, set }, { changed, set }];

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart bound with Knockout to an observable array of items with plain and observable properties', () => {
    it('creates the charts declared with data-bind on the items, with their plain values', () => {
        const { model, $charts } = boundCharts();

        for (const $chart of $charts) {
            expect($chart.igDataChart('option', 'dataSource')).toBe(model.data());
        }
        expect(model.data().every((item) => !ko.isObservable(item.value) && ko.isObservable(item.label))).toBe(true);
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['A', 'B', 'C', 'D', 'E']);
    });

    it('tells the charts about items added at the end, at the start and in the middle', () => {
        const { model, $charts, told } = boundCharts();

        model.data.push(mixedItem('F', 3, 7));

        // The handler starts to watch the new item's observables, which tells the chart about it once more.
        expect(told()).toEqual(both(['insert 5 F'], [5]));
        expectChartsToHold($charts, model.data());

        model.data.unshift(mixedItem('Z', 14, 7));

        expect(told()).toEqual(both(['insert 0 Z'], [0]));
        expectChartsToHold($charts, model.data());

        model.data.splice(4, 0, mixedItem('M', 22, 12));

        expect(told()).toEqual(both(['insert 4 M'], [4]));
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['Z', 'A', 'B', 'C', 'M', 'D', 'E', 'F']);
    });

    it('tells the charts about items removed at the start, in the middle and at the end', () => {
        const { model, $charts, told } = boundCharts([
            ...initialItems({ plain: ['value'] }), mixedItem('F', 6, 7), mixedItem('G', 7, 3), mixedItem('H', 8, 6),
        ]);

        model.data.shift();

        expect(told()).toEqual(both(['remove 0 A']));
        expectChartsToHold($charts, model.data());

        model.data.splice(3, 1);

        expect(told()).toEqual(both(['remove 3 E']));
        expectChartsToHold($charts, model.data());

        model.data.pop();

        expect(told()).toEqual(both(['remove 5 H']));
        expectChartsToHold($charts, model.data());

        model.data.shift();

        expect(told()).toEqual(both(['remove 0 B']));
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['C', 'D', 'F', 'G']);
    });
});
