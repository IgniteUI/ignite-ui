// The igCombo Knockout binding and the selection, in both directions: the items the user picks go into
// the view model's `selectedItems` (as values or as records, the way the array already holds them),
// and what the view model puts there is selected in the combo; with custom values, filtering and a
// virtual list too.
import { afterEach, describe, expect, it } from 'vitest';
import { click, nextFrame, press } from '#harness';
import { clickItem, comboParts, dropDownSettled, openWithButton, selectedTexts, typeText } from '../../combo/combo.js';
import { bindView, cleanViews, loadKnockoutCombo, pickItem } from './combo.js';
import { mixedRecords, numbers, plainRecords } from './data.js';

const { ko } = await loadKnockoutCombo();

afterEach(cleanViews);

/** Clicks the item with text `text` in the open drop-down with Ctrl held, which adds it to the selection. */
async function ctrlClickItem($combo, text) {
    await press('{Control>}');
    try {
        await clickItem($combo, text);
    } finally {
        await press('{/Control}');
    }
}

/** Three records with string values, `{ name: 'name1', value: 'value1' }` to `name3`. */
function valueRecords() {
    return ko.observableArray([1, 2, 3].map((n) => ({ name: `name${n}`, value: `value${n}` })));
}

describe('igCombo Knockout binding: selection', () => {
    it('puts the item the user picks into selectedItems, which another combo and a <select> bound to it follow', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const view = bindView(model, `
            <input data-ref="external" type="text">
            <select data-ref="select" data-bind="options: data, optionsText: 'name', optionsValue: 'value', selectedOptions: selectedItems"></select>
            <input data-ref="single" type="text"
                data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">
            <input data-ref="multi" type="text" data-bind="igCombo: { dataSource: data, textKey: 'name', valueKey: 'value',
                selectedItems: selectedItems, multiSelection: { enabled: true, addWithKeyModifier: true } }">`);
        const { external: $external, select: $select, single: $single, multi: $multi } = view;
        // An event handler set as an option after binding runs next to the binding's own handler.
        $single.igCombo({
            selectionChanged: (event, ui) => $external.val(ui.owner.text()),
        });

        for (const [text, value] of [['name4', 4], ['name3', 3], ['name1', 1]]) {
            await pickItem($single, text);

            expect(model.selectedItems(), text).toEqual([value]);
            expect(comboParts($single).text(), text).toBe(text);
            expect(comboParts($single).value(), text).toBe(String(value));
            expect(comboParts($multi).text(), text).toBe(text);
            expect(comboParts($multi).value(), text).toBe(String(value));
            expect($select.val(), text).toBe(String(value));
            expect($external.val(), text).toBe(text);
        }

        model.selectedItems([2]);

        expect(comboParts($single).text()).toBe('name2');
        expect(comboParts($single).value()).toBe('2');
        expect(comboParts($multi).text()).toBe('name2');
        expect($multi.igCombo('value')).toEqual([2]);
        expect($select.val()).toBe('2');
    });

    it('puts the value of a picked record that is an observable into selectedItems', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">`);

        await pickItem($combo, 'name0');

        expect(model.selectedItems()).toEqual([0]);
        expect(comboParts($combo).text()).toBe('name0');
        expect(comboParts($combo).value()).toBe('0');
    });

    it('adds the value of an item the user adds to selectedItems that holds values, and selects the values the view model sets', async () => {
        const model = { data: valueRecords(), selectedItems: ko.observableArray(['value2']) };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name',
            valueKey: 'value', selectedItems: selectedItems, multiSelection: { enabled: true, addWithKeyModifier: true } }">`);
        expect($combo.igCombo('value')).toEqual(['value2']);

        await openWithButton($combo);
        await ctrlClickItem($combo, 'name3');

        expect(model.selectedItems()).toEqual(['value2', 'value3']);

        model.selectedItems(['value1']);

        expect($combo.igCombo('value')).toEqual(['value1']);
        expect(selectedTexts($combo)).toEqual(['name1']);
    });

    it('adds the record of an item the user adds to selectedItems that holds records, and deselects a record the view model removes', async () => {
        const model = { data: valueRecords(), selectedItems: ko.observableArray([{ name: 'name2', value: 'value2' }]) };
        const { combo: $combo } = bindView(model, `<div data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name',
            valueKey: 'value', selectedItems: selectedItems, multiSelection: { enabled: true, addWithKeyModifier: true },
            autoComplete: true }"></div>`);
        const [first, second] = model.data();
        // A copy of the second record selects it: the binding compares values.
        expect($combo.igCombo('value')).toEqual(['value2']);

        await openWithButton($combo);
        await ctrlClickItem($combo, 'name1');

        expect(model.selectedItems()).toHaveLength(2);
        expect(model.selectedItems()[0]).toBe(second);
        expect(model.selectedItems()[1]).toBe(first);

        model.selectedItems.remove(second);

        expect($combo.igCombo('value')).toEqual(['value1']);
        expect(selectedTexts($combo)).toEqual(['name1']);
    });

    it.each([
        { label: 'no selectedItemType', selectedItemType: undefined, expected: (record) => record.value },
        { label: 'selectedItemType "object"', selectedItemType: 'object', expected: (record) => record },
        { label: 'selectedItemType "primitive"', selectedItemType: 'primitive', expected: (record) => record.value },
    ])('puts the picked item into an empty selectedItems as $label says', async ({ selectedItemType, expected }) => {
        const model = { data: plainRecords(), selectedItems: ko.observableArray(), selectedItemType };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name',
            valueKey: 'value', selectedItems: selectedItems, selectedItemType: selectedItemType }">`);

        await pickItem($combo, 'name2');

        expect(model.selectedItems()).toHaveLength(1);
        expect(model.selectedItems()[0]).toBe(expected(model.data()[2]));
    });

    // Known bug COMBO-VALUE-OBSERVABLE, #2462 (tests/README.md): value() reads the value of the selected
    // record without unwrapping the record or its value, as the rest of igCombo does.
    it.each([
        { label: 'a record that is an observable', record: () => ko.observable({ value: 7, name: 'seven' }) },
        { label: 'an observable value', record: () => ({ value: ko.observable(7), name: 'seven' }) },
    ])('returns the value of the picked item from value() for $label', async ({ record }) => {
        const model = { data: ko.observableArray([{ value: 1, name: 'one' }, record()]), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">`);

        await pickItem($combo, 'seven');

        expect(model.selectedItems()).toEqual([7]);
        expect(comboParts($combo).value()).toBe('7');
        // On the instance: the widget bridge returns the jQuery object when a method returns undefined.
        expect($combo.data('igCombo').value()).toBe(7);
    });

    // #1381: emptying selectedItems in the view model left the selected item's text in the combo.
    it('clears the combo when the view model empties selectedItems', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems }">`);
        await pickItem($combo, 'name2');
        expect(comboParts($combo).text()).toBe('name2');

        model.selectedItems([]);

        expect($combo.igCombo('selectedItems') || []).toHaveLength(0);
        expect(comboParts($combo).text()).toBe('');
        expect(comboParts($combo).value()).toBe('');
    });

    // Known bug KO-COMBO-CUSTOM-CLEAR, #2460 (tests/README.md): with allowCustomValue the binding ignores
    // an empty selectedItems (to keep a custom value, #746), so the combo keeps the item the view model cleared.
    it('with allowCustomValue, clears the combo when the view model empties selectedItems', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems, allowCustomValue: true }">`);
        await pickItem($combo, 'name2');
        expect(model.selectedItems()).toEqual([2]);

        model.selectedItems([]);

        expect($combo.igCombo('selectedItems') || []).toHaveLength(0);
        expect(comboParts($combo).text()).toBe('');
        expect(comboParts($combo).value()).toBe('');
    });

    it('clears the selection and the field when the observable array is emptied', async () => {
        const model = { data: mixedRecords(), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: {
            dataSource: data, textKey: 'name', valueKey: 'value', selectedItems: selectedItems, multiSelection: { enabled: true } }">`);
        await openWithButton($combo);
        await clickItem($combo, 'name3');
        expect($combo.igCombo('selectedItems')).toHaveLength(1);
        expect(comboParts($combo).text()).not.toBe('');

        model.data.removeAll();

        expect($combo.igCombo('selectedItems') || []).toHaveLength(0);
        expect(comboParts($combo).text()).toBe('');
    });

    // #746: with the binding, a custom value the user typed after a match was cleared from the field.
    it.each([
        { label: 'without', binding: '' },
        { label: 'with', binding: ', selectedItems: selectedItems' },
    ])('keeps a custom value the user typed when the field loses focus, $label a selectedItems binding', async ({ binding }) => {
        const model = {
            colors: ko.observableArray([{ Color: 'Black' }, { Color: 'Blue' }, { Color: 'Red' }]),
            selectedItems: ko.observableArray(),
        };
        const { combo: $combo, outside: $outside } = bindView(model, `
            <input data-ref="combo" data-bind="igCombo: { dataSource: colors, textKey: 'Color', valueKey: 'Color', allowCustomValue: true${binding} }">
            <button data-ref="outside" type="button">outside</button>`);

        // "Bl" selects Black, the first match; "o" then matches nothing and deselects it.
        await typeText($combo, 'Bl');
        await typeText($combo, 'o');

        expect(comboParts($combo).text()).toBe('Blo');

        await click($outside);
        await dropDownSettled($combo, false);

        expect(comboParts($combo).text()).toBe('Blo');
        expect($combo.igCombo('text')).toBe('Blo');
    });

    // #1840: a selection made while filtering bound the data again, which cleared the typed text.
    it('keeps the text the user types while filtering selects the first match', async () => {
        const model = { data: plainRecords(), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<span data-ref="combo" data-bind="igCombo: { dataSource: data, textKey: 'name',
            valueKey: 'value', selectedItems: selectedItems, width: '200', mode: 'editable', virtualization: true,
            filteringType: 'local', autoComplete: false, autoSelectFirstMatch: true, allowCustomValue: false,
            enableClearButton: false }"></span>`);

        await typeText($combo, 'c');

        expect(comboParts($combo).text()).toBe('c');
        expect(model.selectedItems()).toEqual([]);

        await typeText($combo, '{Backspace}nam');

        expect(comboParts($combo).text()).toBe('nam');
        expect(model.selectedItems()).toEqual([0]);
        expect(comboParts($combo).itemTexts()).toEqual(['name0', 'name1', 'name2', 'name3', 'name4']);
    });
});

describe('igCombo Knockout binding: selection in a virtual list', () => {
    /** A combo with a virtual list of the numbers 1 to 75 and check boxes, open and scrolled to its end with Ctrl+End. */
    async function bindScrolledToEnd() {
        const model = { numbers: numbers(75), selectedItems: ko.observableArray() };
        const { combo: $combo } = bindView(model, `<input data-ref="combo" data-bind="igCombo: { animationShowDuration: 0,
            animationHideDuration: 0, selectedItems: selectedItems, dataSource: numbers, textKey: 'Name', valueKey: 'Name',
            multiSelection: { enabled: true, showCheckboxes: true }, virtualization: true }">`);
        await openWithButton($combo);
        await press('{Control>}{End}{/Control}');
        await expect.poll(() => comboParts($combo).itemTexts().at(-1)).toBe('75');
        return { model, $combo };
    }

    // #246482: selecting an item at the bottom of a virtual list scrolled the list back to its top.
    it('stays at the end of the list when the user picks its last item', async () => {
        const { model, $combo } = await bindScrolledToEnd();
        const scrollTop = $combo.igCombo('listScrollTop');
        expect(scrollTop).toBeGreaterThan(0);

        await clickItem($combo, '75');
        await nextFrame();
        await nextFrame();

        expect(model.selectedItems()).toEqual([75]);
        expect(comboParts($combo).itemTexts().at(-1)).toBe('75');
        expect(comboParts($combo).selectedItems().text()).toBe('75');
        expect($combo.igCombo('listScrollTop')).toBe(scrollTop);
    });

    // #246482: binding the data again scrolls the list to its top; the binding puts it back.
    it('stays where it was in the list when the observable array changes', async () => {
        const { model, $combo } = await bindScrolledToEnd();
        const scrollTop = $combo.igCombo('listScrollTop');

        model.numbers.push({ Name: 76 });

        await expect.poll(() => comboParts($combo).itemTexts()).toContain('75');
        expect($combo.igCombo('listScrollTop')).toBeGreaterThan(scrollTop - 30);
        expect(comboParts($combo).itemTexts()).not.toContain('1');
    });
});
