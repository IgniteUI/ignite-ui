// igDataChart bound with Knockout to a plain array (not an observable array) of items whose
// properties are observables: the binding handler creates the charts on a copy of the array, so items
// added to or removed from the view model's array later do not change the charts, while a new value of
// an observable of an item the charts hold reaches them at the item's index in the charts.
import { describe, expect, it } from 'vitest';
import {
    bindCharts, DataItem, expectChartsToHold, initialItems, loadKnockoutChart, recordNotifications,
    takeNotifications,
} from './chart.js';
import { chartBlockedByXplatformDefect } from '../../chart/chart.js';

await loadKnockoutChart();

/**
 * A view model with a plain array `data` of the old page's items, the line and column charts bound
 * to it, the items they start with (`held`), and `told()`, which sums up what the binding handler told
 * each chart since the last call (see `takeNotifications`; each chart names its own copy of the array).
 */
function boundCharts() {
    const model = { data: initialItems() };
    const held = [...model.data];
    const $charts = bindCharts(model);
    const calls = $charts.map(recordNotifications);
    const told = () => calls.map((list, index) => takeNotifications(list, $charts[index].igDataChart('option', 'dataSource')));
    return { model, held, $charts, told };
}

/** What both charts should have been told: the indexes of the items set, nothing inserted or removed. */
const both = (set = []) => [{ changed: [], set }, { changed: [], set }];

/** Sets the value and then the label of `item`, as the old page did. */
function edit(item, value, label) {
    item.value(value).label(label);
}

// On jQuery 4 igDataChart cannot be created at all, a defect of the xplatform package (see chartBlockedByXplatformDefect).
describe.skipIf(chartBlockedByXplatformDefect())('igDataChart bound with Knockout to a plain array of observable items', () => {
    it('creates the charts declared with data-bind on a copy of the array, with its items', () => {
        const { model, held, $charts } = boundCharts();

        const [line, column] = $charts.map(($chart) => $chart.igDataChart('option', 'dataSource'));
        expect(line).not.toBe(model.data);
        expect(column).not.toBe(model.data);
        expect(line).not.toBe(column);
        expectChartsToHold($charts, held);
    });

    it('does not change the charts for items added to the array, and tells them about changes of the items they hold', () => {
        const { model, held, $charts, told } = boundCharts();
        const [A, , C, D, E] = held;

        model.data.push(new DataItem('F', 3, 7));

        expect(model.data).toHaveLength(6);
        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(A, 5, 'AU');
        edit(D, 12, 'DU');
        edit(E, 25, 'FU');

        expect(told()).toEqual(both([0, 3, 4]));
        expectChartsToHold($charts, held);

        model.data.unshift(new DataItem('Z', 14, 7));

        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(model.data[1], 22, 'ZU');
        edit(model.data[3], 16, 'DU2');
        edit(model.data[5], 10, 'FU2');

        expect([model.data[1], model.data[3], model.data[5]]).toEqual([A, C, E]);
        expect(told()).toEqual(both([0, 2, 4]));
        expectChartsToHold($charts, held);

        model.data.splice(4, 0, new DataItem('M', 22, 12));

        expect(model.data).toHaveLength(8);
        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(model.data[1], 11, 'ZU2');
        edit(model.data[5], 26, 'MU');
        edit(model.data[6], 20, 'FU3');
        // Items added to the array later are not in the charts.
        edit(model.data[0], 30, 'ZZ');
        edit(model.data[4], 31, 'MM');

        expect(told()).toEqual(both([0, 3, 4]));
        expectChartsToHold($charts, held);
    });

    it('does not change the charts for items removed from the array, and tells them about changes of the items they hold', () => {
        const { model, held, $charts, told } = boundCharts();
        const [A, B, C, D, E] = held;
        model.data.splice(0, model.data.length, new DataItem('Z', 14, 7), A, B, C, new DataItem('M', 22, 12), D, E, new DataItem('F', 3, 7));
        expect(told()).toEqual(both());

        model.data.shift();

        expect(model.data).toHaveLength(7);
        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(model.data[0], 22, 'ZU3');
        edit(model.data[2], 16, 'DU3');
        edit(model.data[5], 10, 'FU4');

        expect([model.data[0], model.data[2], model.data[5]]).toEqual([A, C, E]);
        expect(told()).toEqual(both([0, 2, 4]));
        expectChartsToHold($charts, held);

        model.data.splice(3, 1);

        expect(model.data).toEqual([A, B, C, D, E, expect.any(DataItem)]);
        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(model.data[0], 42, 'ZU4');
        edit(model.data[3], 33, 'DU4');
        edit(model.data[4], 15, 'FU5');

        expect(told()).toEqual(both([0, 3, 4]));
        expectChartsToHold($charts, held);

        model.data.pop();

        expect(model.data).toEqual([A, B, C, D, E]);
        expect(told()).toEqual(both());
        expectChartsToHold($charts, held);

        edit(A, 25, 'BU');
        edit(C, 11, 'DU4');
        edit(D, 33, 'EU');

        expect(told()).toEqual(both([0, 2, 3]));
        expectChartsToHold($charts, held);
    });
});
