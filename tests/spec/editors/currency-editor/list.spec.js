// igCurrencyEditor: its drop-down list of amounts. The items show the plain numbers (with the decimal
// separator, without the symbol), the field shows the value with the symbol while it does not have
// focus, and the item that matches the value is selected. How the list opens, closes and takes the
// arrow keys is igNumericEditor's, and numeric-editor/list.spec.js checks it.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, itemTexts, retype, selectedItems } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igCurrencyEditor drop-down list', () => {
    it('lists plain numbers and selects the item of its value, which the field shows with the symbol', async () => {
        const editor = createEditor('igCurrencyEditor', { listItems: [1, 2, 3], buttonType: 'dropdown', dropDownAnimationDuration: -1, value: 1 });
        expect(editor.text()).toBe('$1.00');

        await editor.openDropDown();
        expect(itemTexts(editor)).toEqual(['1', '2', '3']);
        expect(editor.call('getSelectedListItem').hasClass('ui-igedit-listitemselected')).toBe(true);
        expect(editor.call('selectedListIndex')).toBe(0);
        expect(editor.call('getSelectedListItem').text()).toBe('1');

        await editor.chooseItem(1);
        expect(editor.value()).toBe(2);
        expect(editor.call('getSelectedListItem').text()).toBe('2');
        await editor.blur();
        expect(editor.text()).toBe('$2.00');

        await editor.openDropDown();
        await retype(editor, '3');
        expect(selectedItems(editor)).toEqual(['3']);
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe(3);
        expect(editor.call('getSelectedListItem').text()).toBe('3');
        await editor.blur();
        expect(editor.text()).toBe('$3.00');
    });

    it('selects the item of its initial value, none for a value the list does not have, and none after the clear button', async () => {
        const editor = createEditor('igCurrencyEditor', { listItems: [1, 123, 2, 3, 156, 99], buttonType: 'dropdown, clear', value: 2, dropDownAnimationDuration: -1 });
        expect(editor.call('getSelectedListItem').text()).toBe('2');
        expect(editor.call('selectedListIndex')).toBe(2);

        editor.value(999);
        expect(editor.call('getSelectedListItem')).toHaveLength(0);

        editor.value(99);
        expect(selectedItems(editor)).toEqual(['99']);
        await editor.clear();
        expect(editor.text()).toBe('$0.00');
        expect(selectedItems(editor)).toEqual([]);
    });

    it('lists the items with its decimal separator and selects the item of its value', async () => {
        const editor = createEditor('igCurrencyEditor', {
            listItems: [10, 0.15, 55.47, 12045, 2413.5],
            buttonType: 'dropdown, spin, clear',
            value: 55.47,
            isLimitedToListValues: true,
            decimalSeparator: ',',
            groupSeparator: '.',
            dropDownAnimationDuration: -1,
        });
        expect(editor.text()).toBe('$55,47');
        expect(itemTexts(editor)).toEqual(['10', '0,15', '55,47', '12045', '2413,5']);
        expect(selectedItems(editor)).toEqual(['55,47']);

        editor.value(12045);
        await editor.focus();
        await editor.blur();
        expect(editor.text()).toBe('$12.045,00');
        expect(selectedItems(editor)).toEqual(['12045']);

        await editor.openDropDown();
        await editor.chooseItem(1);
        expect(editor.text()).toBe('0,15');
        await editor.blur();
        expect(editor.value()).toBe(0.15);
        expect(editor.text()).toBe('$0,15');
        expect(selectedItems(editor)).toEqual(['0,15']);
    });
});

describe('igCurrencyEditor spinning through the list items with isLimitedToListValues', () => {
    const listItems = [5, 44.5, 44, 575, 55.4, 243, 10];
    const options = { spinDelta: 1, isLimitedToListValues: true, listItems, buttonType: 'dropdown, spin, clear', dropDownAnimationDuration: -1 };

    it('takes the previous and the next item as its value, shown with the symbol', async () => {
        const editor = createEditor('igCurrencyEditor', { ...options, value: 44 });

        editor.call('spinUp');
        expect(editor.value()).toBe(44.5);
        expect(editor.text()).toBe('$44.50');
        expect(selectedItems(editor)).toEqual(['44.5']);

        editor.call('spinUp');
        expect(editor.value()).toBe(5);
        expect(disabled(editor.spinUpButton())).toBe(true);

        await editor.focus();
        await press('{ArrowDown}');
        expect(editor.text()).toBe('44.5');
        expect(selectedItems(editor)).toEqual(['44.5']);
        expect(disabled(editor.spinUpButton())).toBe(false);
        await editor.blur();
        expect(editor.value()).toBe(44.5);
        expect(editor.text()).toBe('$44.50');
    });

    it('takes the next item with its decimal separator', async () => {
        const editor = createEditor('igCurrencyEditor', { ...options, listItems: [10, 0.15, 55.47, 12045, 2413.5], decimalSeparator: ',', groupSeparator: '.', value: 12045 });

        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
        expect(editor.text()).toBe('$2.413,50');

        await editor.focus();
        expect(editor.text()).toBe('2413,5');
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
    });
});
