// The igCombo Knockout binding when Knockout cleans the combo's node (`ko.cleanNode`, which Knockout
// runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the combo is
// destroyed: no subscription to the view model's observables and no handler may outlive the combo,
// or the view model keeps the removed combo in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { comboParts } from '../../combo/combo.js';
import { bindView, cleanViews, handlersOn, loadKnockoutCombo, pickItem, subscriptionCounts } from './combo.js';
import { mixedRecords } from './data.js';

const { ko } = await loadKnockoutCombo();

afterEach(cleanViews);

/** A combo bound to the data and selection of a new view model, whose first record is an observable. */
function bindCombo() {
    const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
    const view = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
        dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">`);
    const observables = { data: model.data, selectedItems: model.selectedItems, 'the observable record': model.data()[0] };
    return { model, observables, $combo: view.combo, $root: view.root };
}

const NONE = { data: 0, selectedItems: 0, 'the observable record': 0 };

describe('igCombo Knockout binding cleanup', () => {
    it('destroys the combo and removes its drop-down when Knockout cleans its node', async () => {
        const { $combo, $root } = bindCombo();
        await pickItem($combo, 'name2');
        const $dropDown = comboParts($combo).dropDown();

        ko.cleanNode($root[0]);

        expect($combo.igCombo('instance')).toBeUndefined();
        expect($dropDown[0].isConnected).toBe(false);
        expect(handlersOn($combo[0])).toEqual([]);
    });

    it('leaves no subscription to the view model when Knockout cleans its node', async () => {
        const { observables, $combo, $root } = bindCombo();
        await pickItem($combo, 'name2');
        expect(subscriptionCounts(observables)).not.toEqual(NONE);

        ko.cleanNode($root[0]);

        expect(subscriptionCounts(observables)).toEqual(NONE);
    });

    // A change of the data source renders the list items again, and the binding binds the new items
    // of observable records.
    it('adds no subscription to an observable record each time the data source changes, and leaves none after Knockout cleans its node', () => {
        const { model, observables, $root } = bindCombo();
        model.data.push(ko.observable({ value: 5, name: 'name5' }));
        const records = { 'the observable record': model.data()[0], 'the pushed record': model.data()[5] };
        const afterOneChange = subscriptionCounts(records);

        model.data.push({ value: 6, name: 'name6' });
        model.data.push({ value: 7, name: 'name7' });

        expect(subscriptionCounts(records)).toEqual(afterOneChange);

        ko.cleanNode($root[0]);

        expect(subscriptionCounts({ ...observables, ...records })).toEqual({ ...NONE, 'the pushed record': 0 });
    });

    it('leaves no subscription to the view model and no handler when the combo is destroyed', () => {
        const { observables, $combo } = bindCombo();

        $combo.igCombo('destroy');

        expect(subscriptionCounts(observables)).toEqual(NONE);
        expect(handlersOn($combo[0])).toEqual([]);
    });

    it('does not call the destroyed combo when the view model changes the selection', () => {
        const { model, $combo } = bindCombo();
        $combo.igCombo('destroy');

        expect(() => model.selectedItems([2])).not.toThrow();
    });
});
