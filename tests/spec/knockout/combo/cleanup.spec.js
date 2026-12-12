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

    // Known bug KO-COMBO-BINDING-LEAK, #2461 (tests/README.md): the bindings the combo binding puts on
    // its drop-down and on the items of observable records are outside the cleaned node, so they stay
    // subscribed to the data source and to the records until these change.
    it('leaves no subscription to the view model when Knockout cleans its node', async () => {
        const { observables, $combo, $root } = bindCombo();
        await pickItem($combo, 'name2');
        expect(subscriptionCounts(observables)).not.toEqual(NONE);

        ko.cleanNode($root[0]);

        expect(subscriptionCounts(observables)).toEqual(NONE);
    });

    // Known bug KO-COMBO-BINDING-LEAK, #2461 (tests/README.md): nothing disposes the bindings when the
    // combo is destroyed, so its subscriptions and its handler of igcomboselectionchanged stay.
    it('leaves no subscription to the view model and no handler when the combo is destroyed', () => {
        const { observables, $combo } = bindCombo();

        $combo.igCombo('destroy');

        expect(subscriptionCounts(observables)).toEqual(NONE);
        expect(handlersOn($combo[0])).toEqual([]);
    });

    // Known bug KO-COMBO-BINDING-LEAK, #2461 (tests/README.md): the binding of the selection outlives
    // the destroyed combo and calls a method of it, which throws.
    it('does not call the destroyed combo when the view model changes the selection', () => {
        const { model, $combo } = bindCombo();
        $combo.igCombo('destroy');

        expect(() => model.selectedItems([2])).not.toThrow();
    });
});
