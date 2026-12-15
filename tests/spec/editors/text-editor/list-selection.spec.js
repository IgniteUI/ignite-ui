// igTextEditor: the selected item of its list follows its value, and the methods that find, read and
// set it; isLimitedToListValues keeps the value to the list's items.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { activeItems, highlightedItems, selectedItems } from './text-editor.js';

await loadEditors();
const listItems = ['item1', 'item2', 'item3'];
const sixItems = ['item1', 'abcd', 'item2', 'item3', 'more text', 'last'];

describe('igTextEditor selected list item', () => {
    it('selects the item of its initial value', () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, buttonType: 'dropdown, clear', value: 'item2' });

        expect(selectedItems(editor)).toEqual(['item2']);
        expect(editor.call('getSelectedListItem').text()).toBe('item2');
        expect(editor.call('selectedListIndex')).toBe(2);
    });

    it('selects no item for a value the list does not have', () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, value: 'item2' });

        editor.value('notAnItem');

        expect(selectedItems(editor)).toEqual([]);
        expect(editor.call('getSelectedListItem')).toHaveLength(0);
        expect(editor.call('selectedListIndex')).toBe(-1);
    });

    it('selects the item of a value in another case, and keeps the value as it was set', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });

        editor.value('ITEM1');
        await editor.openDropDown();

        expect(selectedItems(editor)).toEqual(['item1']);
        expect(editor.call('selectedListIndex')).toBe(0);
        expect(editor.value()).toBe('ITEM1');
    });

    it('takes the item at the index selectedListIndex sets as its value, and ignores indexes outside the list', () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown,spin,clear', spinWrapAround: true, isLimitedToListValues: true });
        expect(editor.call('selectedListIndex')).toBe(-1);

        editor.call('selectedListIndex', 2);
        expect(editor.value()).toBe('item3');
        expect(editor.call('selectedListIndex')).toBe(2);
        expect(editor.call('getSelectedListItem').text()).toBe('item3');

        editor.call('selectedListIndex', -1);
        editor.call('selectedListIndex', 4);
        expect(editor.value()).toBe('item3');

        editor.call('selectedListIndex', 1);
        expect(editor.value()).toBe('item2');
        expect(editor.call('selectedListIndex')).toBe(1);
    });

    it('selects the item a click chooses', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown', value: 'item1' });
        await editor.openDropDown();

        await editor.chooseItem(1);

        expect(selectedItems(editor)).toEqual(['item2']);
        expect(editor.call('getSelectedListItem').text()).toBe('item2');
    });

    it('selects the item of typed text in another case, and takes the item\'s text on Enter', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });
        await editor.openDropDown();

        await editor.type('iTem3');
        expect(selectedItems(editor)).toEqual(['item3']);
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);

        expect(editor.value()).toBe('item3');
        expect(selectedItems(editor)).toEqual(['item3']);
    });

    it('removes the selection with the clear button, with the focus in the field and without it', async () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, buttonType: 'dropdown, clear', value: 'item2' });
        await editor.openDropDown();
        expect(activeItems(editor)).toEqual(['item2']);
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['item3']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['item3']);

        await editor.clear();
        expect(editor.focused()).toBe(true);
        expect(editor.text()).toBe('');
        expect(selectedItems(editor)).toEqual([]);
        expect(activeItems(editor)).toEqual([]);
        await expect.poll(() => highlightedItems(editor)).toEqual([]);

        await editor.blur();
        expect(editor.value()).toBe('');
        editor.value('last');
        expect(selectedItems(editor)).toEqual(['last']);
        await editor.clear();
        expect(editor.focused()).toBe(false);
        expect(selectedItems(editor)).toEqual([]);
        expect(editor.value()).toBe('');
    });

    it('selects an item chosen again after the clear button emptied the field', async () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, buttonType: 'dropdown, spin, clear', value: 'last' });
        await editor.openDropDown();

        await editor.clear();
        expect(editor.text()).toBe('');
        await editor.chooseItem(5);

        expect(editor.text()).toBe('last');
        expect(selectedItems(editor)).toEqual(['last']);
    });
});

describe('igTextEditor findListItemIndex', () => {
    it.each([
        ['2', undefined, 1],
        ['2', 'contains', 1],
        ['2', 'endsWith', 1],
        ['2', 'startsWith', -1],
        ['ITEM', 'startsWith', 2],
        ['item3', 'exact', 2],
        ['iTem3', 'exact', -1],
        ['none', undefined, -1],
    ])('finds %j with %s at index %i', (text, matchType, index) => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });

        expect(editor.call('findListItemIndex', text, matchType)).toBe(index);
    });

    it('finds nothing without list items', () => {
        const editor = createEditor('igTextEditor');

        expect(editor.call('findListItemIndex', 'item')).toBe(-1);
    });
});

describe('igTextEditor isLimitedToListValues', () => {
    it('takes a value in the list\'s case, and clears for a value the list does not have', () => {
        const editor = createEditor('igTextEditor', { listItems, isLimitedToListValues: true });

        editor.value('ITEM1');
        expect(editor.value()).toBe('item1');
        expect(editor.text()).toBe('item1');

        editor.value('newVal1');
        expect(editor.value()).toBe('');
        expect(editor.message()).toBe('Pick a value from the drop-down list');
    });

    it('takes a value in the list\'s case once it is turned on at runtime', () => {
        const editor = createEditor('igTextEditor', { listItems });
        editor.value('ITEM1');
        expect(editor.value()).toBe('ITEM1');

        editor.option('isLimitedToListValues', true);
        editor.value('ITEM1');

        expect(editor.value()).toBe('item1');
        expect(editor.text()).toBe('item1');
    });

    it('takes any value once it is turned off, up to a maxLength set later', () => {
        const editor = createEditor('igTextEditor', { listItems, isLimitedToListValues: true, revertIfNotValid: false, value: 'item1' });

        editor.option('isLimitedToListValues', false);
        editor.option('maxLength', 10);

        editor.value('newValnewVal');
        expect(editor.value()).toBe('newValnewV');
        editor.value('newVal1');
        expect(editor.value()).toBe('newVal1');
    });
});
