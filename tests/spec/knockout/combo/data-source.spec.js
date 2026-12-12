// The igCombo Knockout binding and its data source: a combo declared with `data-bind` shows the records
// of the view model's observable array, plain or observable, and follows the array when records are
// pushed, removed or replaced, when it is emptied, when an observable gets a new array, and when an
// observable record gets a new record.
import { afterEach, describe, expect, it } from 'vitest';
import { comboParts } from '../../combo/combo.js';
import { itemValues } from '../../combo/binding.js';
import { bindView, cleanViews, loadKnockoutCombo, pickItem } from './combo.js';
import { mixedRecords, observableRecords, plainRecords } from './data.js';

const { ko } = await loadKnockoutCombo();

afterEach(cleanViews);

/** The records the combo's igDataSource holds. */
function dataSourceRecords($combo) {
    return $combo.igCombo('option', 'dataSource').data();
}

/** A combo on an <input> bound to `data`, with `selectedItems`, as most old tests declared it. */
function bindNamedCombo(model) {
    return bindView(model, `<input data-ref="combo" type="text"
        data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">`).combo;
}

describe('igCombo Knockout binding: data source', () => {
    it('registers its binding handlers and creates a combo declared with data-bind on the records of the observable array', () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };

        const $combo = bindNamedCombo(model);

        for (const name of ['igCombo', 'igComboSelection', 'igComboList', 'igComboItem', 'igComboVisible', 'igComboDisable']) {
            expect(typeof ko.bindingHandlers[name], name).toBe('object');
        }
        expect(comboParts($combo).wrapper()).toHaveLength(1);
        // The first record is an observable and the second has an observable name: both show unwrapped.
        expect(comboParts($combo).itemTexts()).toEqual(['name0', 'name1', 'name2', 'name3', 'name4']);
        expect(itemValues($combo)).toEqual(['0', '1', '2', '3', '4']);
        expect(dataSourceRecords($combo)).toEqual(model.data());
    });

    it('shows a record pushed to the observable array, which the user and the view model can then select', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const $combo = bindNamedCombo(model);
        const record = { value: 5, name: 'name5' };

        model.data.push(record);

        expect(comboParts($combo).itemTexts()).toEqual(['name0', 'name1', 'name2', 'name3', 'name4', 'name5']);
        expect(dataSourceRecords($combo)).toHaveLength(6);
        expect($combo.igCombo('itemsFromIndex', 5).data).toBe(record);

        await pickItem($combo, 'name5');

        expect(model.selectedItems()).toEqual([5]);
        expect(comboParts($combo).text()).toBe('name5');
        expect(comboParts($combo).value()).toBe('5');

        model.selectedItems([1]);
        expect(comboParts($combo).text()).toBe('name1');

        model.selectedItems([5]);
        expect(comboParts($combo).text()).toBe('name5');
        expect(comboParts($combo).value()).toBe('5');
    });

    it('takes away the item of a record removed from the observable array', () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const $combo = bindNamedCombo(model);
        const first = model.data()[0];

        model.data.remove(model.data()[4]);

        expect(comboParts($combo).itemTexts()).toEqual(['name0', 'name1', 'name2', 'name3']);
        expect(dataSourceRecords($combo)).toHaveLength(4);
        expect($combo.igCombo('itemsFromIndex', 0).data).toBe(first);
        expect(ko.unwrap($combo.igCombo('itemsFromIndex', 0).data)).toEqual({ value: 0, name: 'name0' });
    });

    it('shows the record the observable array puts in place of another', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const $combo = bindNamedCombo(model);

        model.data.replace(model.data()[0], { name: 'name007', value: 777 });

        expect(comboParts($combo).itemTexts()).toEqual(['name007', 'name1', 'name2', 'name3', 'name4']);
        expect(itemValues($combo)[0]).toBe('777');
        expect($combo.igCombo('itemsFromIndex', 0).data.name).toBe('name007');

        await pickItem($combo, 'name007');

        expect(model.selectedItems()).toEqual([777]);
    });

    it('shows the current text of a record whose text is an observable when the record is selected', () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const $combo = bindNamedCombo(model);
        const record = model.data()[1];

        record.name('name1 changed');
        model.selectedItems([1]);

        expect($combo.igCombo('itemsFromIndex', 1).data).toBe(record);
        expect(comboParts($combo).text()).toBe('name1 changed');
        expect(comboParts($combo).value()).toBe('1');
    });

    // As on the old page: the combo without virtualization also binds selectedItems.
    it.each([
        { virtualization: false, selectedItems: true },
        { virtualization: true, selectedItems: false },
    ])('empties the list when the observable array is emptied and shows a record pushed then (virtualization: $virtualization, selectedItems: $selectedItems)', ({ virtualization, selectedItems }) => {
        const model = { data: mixedRecords(), virtualization, selectedItems: ko.observableArray() };
        const selection = selectedItems ? ', selectedItems: selectedItems' : '';
        const { combo: $combo } = bindView(model, `<input data-ref="combo" type="text"
            data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', virtualization: virtualization${selection} }">`);

        model.data.removeAll();

        expect($combo.igCombo('listItems')).toHaveLength(0);
        expect(dataSourceRecords($combo)).toHaveLength(0);

        model.data.push({ name: 'name5', value: 5 });

        expect($combo.igCombo('listItems')).toHaveLength(1);
        expect(comboParts($combo).itemTexts()).toEqual(['name5']);
    });

    // #1852: an array of the same length was taken for the array the combo already had.
    it('shows the records of a new array of the same length that the observable gets', () => {
        const model = { oneItemData: ko.observable([{ id: 0, name: 'Item 0' }]) };
        const { combo: $combo } = bindView(model, `<span data-ref="combo" data-bind="igCombo: {
            dataSource: oneItemData, textKey: 'name', valueKey: 'id', width: '200', mode: 'dropdown', enableClearButton: false }"></span>`);

        model.oneItemData([{ id: 6, name: 'Item 6' }]);

        expect(comboParts($combo).itemTexts()).toEqual(['Item 6']);
        expect(itemValues($combo)).toEqual(['6']);
        expect(dataSourceRecords($combo)[0].id).toBe(6);
    });

    it('updates the item of an observable record when it gets a new record, and the field when that item is selected', async () => {
        const model = { data: observableRecords() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo"
            data-bind="igCombo: { dataSource: data, width: '150', valueKey: 'value', textKey: 'text' }">`);
        const p = comboParts($combo);

        await pickItem($combo, 'item2');
        expect(p.text()).toBe('item2');
        expect(p.value()).toBe('2');

        model.data()[1]({ value: 99, text: 'item99' });

        expect(p.itemTexts()).toEqual(['item1', 'item99', 'item3']);
        expect(itemValues($combo)).toEqual(['1', '99', '3']);
        expect(p.text()).toBe('item99');
        expect(p.value()).toBe('99');

        model.data()[2]({ value: 33, text: 'item33' });

        expect(p.itemTexts()).toEqual(['item1', 'item99', 'item33']);
        expect(p.text()).toBe('item99');

        await pickItem($combo, 'item33');
        expect(p.text()).toBe('item33');
        expect(p.value()).toBe('33');
    });

    it('still updates the item of an observable record after the observable array changed', () => {
        const model = { data: observableRecords() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo"
            data-bind="igCombo: { dataSource: data, width: '150', valueKey: 'value', textKey: 'text' }">`);

        model.data.push(ko.observable({ value: 4, text: 'item4' }));
        model.data()[1]({ value: 22, text: 'item22' });
        model.data()[3]({ value: 44, text: 'item44' });

        expect(comboParts($combo).itemTexts()).toEqual(['item1', 'item22', 'item3', 'item44']);
        expect(itemValues($combo)).toEqual(['1', '22', '3', '44']);
    });

    it('binds 5000 records within 5 seconds', () => {
        const records = plainRecords(5000)();
        const model = { bigData: ko.observable(records) };

        const start = performance.now();
        const { combo: $combo } = bindView(model, `<span data-ref="combo" data-bind="igCombo: {
            dataSource: bigData, textKey: 'name', valueKey: 'value', width: '200', mode: 'dropdown', enableClearButton: false }"></span>`);
        const elapsed = performance.now() - start;

        expect(comboParts($combo).items()).toHaveLength(5000);
        expect(elapsed).toBeLessThan(5000);
    });
});
