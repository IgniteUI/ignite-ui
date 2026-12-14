// igTextEditor: the items of its drop-down list: choosing one into an empty editor, and new items set
// at runtime.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { itemTexts, selectedItems } from './text-editor.js';

await loadEditors();

describe('igTextEditor list items', () => {
    // Bug 210971: choosing an item of a list of six into an empty editor.
    it('leaves the field empty when the list opens, and takes the item a click chooses', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['1', '2', '3', '4', '5', '6'], width: 200 });

        await editor.openDropDown();
        expect(editor.text()).toBe('');
        expect(editor.dropDown().is(':visible')).toBe(true);
        expect(itemTexts(editor)).toEqual(['1', '2', '3', '4', '5', '6']);

        await editor.chooseItem(3);

        expect(editor.text()).toBe('4');
        expect(editor.value()).toBe('4');
    });

    // Bug 212374: new list items set at runtime did not replace the list, and the value of the item
    // chosen from the old list stayed.
    it('replaces its list with items set at runtime and clears the value chosen from the old one', async () => {
        const editor = createEditor('igTextEditor', { buttonType: 'dropdown', listItems: ['item 1', 'item 2', 'item 3'] });
        editor.call('selectedListIndex', 0);
        expect(editor.value()).toBe('item 1');

        editor.option('listItems', ['item 4', 'item 5', 'item 6']);

        expect(itemTexts(editor)).toEqual(['item 4', 'item 5', 'item 6']);
        expect(selectedItems(editor)).toEqual([]);
        expect(editor.dropDownButton().is(':visible')).toBe(true);
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');
        await editor.openDropDown();
        await editor.chooseItem(1);
        expect(editor.value()).toBe('item 5');
    });
});
