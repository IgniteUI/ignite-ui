// The igCombo Knockout binding when Knockout cleans the combo's node (`ko.cleanNode`, which Knockout
// runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the combo is
// destroyed, also by jQuery's remove: no subscription to the view model's observables and no handler
// may outlive the combo, or the view model keeps the removed combo in memory, and nothing the view
// model changes afterwards may reach the removed combo.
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

    // #2461: until it was fixed, the bindings the combo binding put on its drop-down and on the items of
    // observable records were outside the cleaned node, so they stayed subscribed to the data source and
    // to the records until these changed.
    it('leaves no subscription to the view model when Knockout cleans its node', async () => {
        const { observables, $combo, $root } = bindCombo();
        await pickItem($combo, 'name2');
        expect(subscriptionCounts(observables)).not.toEqual(NONE);

        ko.cleanNode($root[0]);

        expect(subscriptionCounts(observables)).toEqual(NONE);
    });

    // #2461: until it was fixed, the bindings of the items rendered before a change of the data stayed
    // subscribed to their records as well, until the records changed.
    it('adds no subscription to a record each time the items are rendered again, and leaves none after Knockout cleans its node', () => {
        const { model, observables, $root } = bindCombo();
        model.data.push(ko.observable({ value: 5, name: 'name5' }));
        const afterOneChange = model.data()[0].getSubscriptionsCount();

        model.data.push({ value: 6, name: 'name6' });
        model.data.push({ value: 7, name: 'name7' });

        expect(model.data()[0].getSubscriptionsCount()).toBe(afterOneChange);

        ko.cleanNode($root[0]);

        expect(subscriptionCounts(observables)).toEqual(NONE);
        expect(model.data()[5].getSubscriptionsCount()).toBe(0);
    });

    // #2461: until it was fixed, nothing disposed the bindings when the combo was destroyed, so its
    // subscriptions and its handler of igcomboselectionchanged stayed.
    it('leaves no subscription to the view model and no handler when the combo is destroyed', () => {
        const { observables, $combo } = bindCombo();

        $combo.igCombo('destroy');

        expect(subscriptionCounts(observables)).toEqual(NONE);
        expect(handlersOn($combo[0])).toEqual([]);
    });

    it('leaves no subscription to the view model when the page removes the combo with jQuery', () => {
        const { observables, $root } = bindCombo();

        $root.remove();

        expect(subscriptionCounts(observables)).toEqual(NONE);
    });

    // #2461: until it was fixed, the binding of the selection outlived the destroyed combo and called a
    // method of it, which threw.
    it('does not call the destroyed combo when the view model changes the selection or the data', () => {
        const { model, $combo } = bindCombo();
        $combo.igCombo('destroy');

        expect(() => model.selectedItems([2])).not.toThrow();
        expect(() => model.data.push({ value: 5, name: 'name5' })).not.toThrow();
        expect(() => model.data()[0]({ value: 0, name: 'name0 again' })).not.toThrow();
    });

    it('lets igComboVisible and igComboDisable ignore their observables once the combo is destroyed', () => {
        const model = { data: mixedRecords(), isVisible: ko.observable(true), isDisabled: ko.observable(false) };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value' }, igComboVisible: isVisible, igComboDisable: isDisabled">`);
        $combo.igCombo('destroy');

        expect(() => model.isVisible(false)).not.toThrow();
        expect(() => model.isDisabled(true)).not.toThrow();
        expect($combo[0]).toBeVisible();
    });

    it('binds again after Knockout cleaned the node of a destroyed combo', async () => {
        const { model, $combo, $root } = bindCombo();
        $combo.igCombo('destroy');
        ko.cleanNode($root[0]);

        ko.applyBindings(model, $root[0]);
        await pickItem($combo, 'name3');

        expect(model.selectedItems()).toEqual([3]);
    });
});
