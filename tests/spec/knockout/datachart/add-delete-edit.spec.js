// igDataChart bound with Knockout to an observable array of items whose properties are observables:
// a chart declared with `data-bind="igDataChart: { … }"` holds the array's items, and the binding
// handler tells it about items added to and removed from the array (at the start, in the middle and
// at the end) and about new values of the items' observables, at the index each item has after the
// changes before, so the chart holds the items and their values in the order of the array.
import { describe, expect, it } from 'vitest';
import {
    bindCharts, DataItem, expectChartsToHold, initialItems, labels, loadKnockoutChart, recordNotifications,
    takeNotifications,
} from './chart.js';
import { chartBlockedByXplatformDefect } from '../../chart/chart.js';

const { ko } = await loadKnockoutChart();

/**
 * A view model with an observable array `data` of `items`, the line and column charts bound to it,
 * and `told()`, which sums up what the binding handler told each chart since the last call (see
 * `takeNotifications`).
 */
function boundCharts(items = initialItems()) {
    const model = { data: ko.observableArray(items) };
    const $charts = bindCharts(model);
    const calls = $charts.map(recordNotifications);
    return { model, $charts, told: () => calls.map((list) => takeNotifications(list, model.data())) };
}

/** What both charts should have been told: items inserted or removed, and the indexes of items set. */
const both = (changed, set = []) => [{ changed, set }, { changed, set }];

/** Sets the value and then the label of `item`, as the old pages did. */
function edit(item, value, label) {
    item.value(value).label(label);
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart bound with Knockout to an observable array of observable items', () => {
    it('creates the charts declared with data-bind on the items of the observable array', () => {
        const { model, $charts } = boundCharts();

        for (const $chart of $charts) {
            expect($chart.data('igDataChart'), `#${$chart.attr('id')}`).toBeDefined();
            expect($chart.igDataChart('option', 'dataSource')).toBe(model.data());
        }
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['A', 'B', 'C', 'D', 'E']);
    });

    it('tells the charts about items added at the end, at the start and in the middle, and about later changes of the items', () => {
        const { model, $charts, told } = boundCharts();

        model.data.push(new DataItem('F', 3, 7));

        expect(told()).toEqual(both(['insert 5 F'], [5]));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 5, 'AU');
        edit(model.data()[3], 12, 'DU');
        edit(model.data()[5], 25, 'FU');

        expect(told()).toEqual(both([], [0, 3, 5]));
        expectChartsToHold($charts, model.data());

        model.data.unshift(new DataItem('Z', 14, 7));

        expect(told()).toEqual(both(['insert 0 Z'], [0]));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 22, 'ZU');
        edit(model.data()[4], 16, 'DU2');
        edit(model.data()[6], 10, 'FU2');

        expect(told()).toEqual(both([], [0, 4, 6]));
        expectChartsToHold($charts, model.data());

        model.data.splice(4, 0, new DataItem('M', 22, 12));

        expect(told()).toEqual(both(['insert 4 M'], [4]));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 11, 'ZU2');
        edit(model.data()[4], 26, 'MU');
        edit(model.data()[7], 20, 'FU3');

        expect(told()).toEqual(both([], [0, 4, 7]));
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['ZU2', 'AU', 'B', 'C', 'MU', 'DU2', 'E', 'FU3']);
    });

    it('tells the charts about items removed at the start, in the middle and at the end, and about later changes of the remaining items', () => {
        const { model, $charts, told } = boundCharts([
            ...initialItems(), new DataItem('F', 6, 7), new DataItem('G', 7, 3), new DataItem('H', 8, 6),
        ]);

        model.data.shift();

        expect(told()).toEqual(both(['remove 0 A']));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 22, 'BU');
        edit(model.data()[4], 16, 'FU');
        edit(model.data()[6], 10, 'HU');

        expect(told()).toEqual(both([], [0, 4, 6]));
        expectChartsToHold($charts, model.data());

        model.data.splice(3, 1);

        expect(told()).toEqual(both(['remove 3 E']));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 42, 'BU2');
        edit(model.data()[3], 33, 'FU2');
        edit(model.data()[5], 15, 'HU2');

        expect(told()).toEqual(both([], [0, 3, 5]));
        expectChartsToHold($charts, model.data());

        model.data.pop();

        expect(told()).toEqual(both(['remove 5 HU2']));
        expectChartsToHold($charts, model.data());

        model.data.shift();

        expect(told()).toEqual(both(['remove 0 BU2']));
        expectChartsToHold($charts, model.data());

        edit(model.data()[0], 25, 'CU');
        edit(model.data()[2], 11, 'FU3');
        edit(model.data()[3], 33, 'GU');

        expect(told()).toEqual(both([], [0, 2, 3]));
        expectChartsToHold($charts, model.data());
        expect(labels(model.data())).toEqual(['CU', 'D', 'FU3', 'GU']);
    });
});
