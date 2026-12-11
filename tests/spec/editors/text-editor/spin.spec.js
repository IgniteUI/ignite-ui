// igTextEditor: the spin buttons and the spinUp and spinDown methods, which go through the list
// items.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { activeItems, selectedItems } from './text-editor.js';

await loadEditors();
const listItems = ['item1', 'abcd', 'item2', 'item3', 'more text', 'last'];
const disabled = ($button) => $button.hasClass('ui-state-disabled');

describe('igTextEditor spin buttons', () => {
    it('take the previous item with spin up, and spin up is disabled at the first', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown, spin, clear', value: 'item2' });

        await editor.spinUp();
        expect(editor.value()).toBe('abcd');
        expect(selectedItems(editor)).toEqual(['abcd']);

        await editor.spinUp();
        expect(editor.value()).toBe('item1');
        expect(disabled(editor.spinUpButton())).toBe(true);

        await editor.spinUp();
        expect(editor.value()).toBe('item1');
        expect(selectedItems(editor)).toEqual(['item1']);
    });

    it('take the next item with spin down in the field, which enables spin up again', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown, spin, clear', value: 'item1' });
        await editor.focus();
        expect(disabled(editor.spinUpButton())).toBe(true);

        await editor.spinDown();

        expect(editor.text()).toBe('abcd');
        expect(selectedItems(editor)).toEqual(['abcd']);
        expect(disabled(editor.spinUpButton())).toBe(false);
    });

    it('go through the open list down to the last item, where spin down is disabled', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown, spin, clear', value: 'abcd' });
        await editor.openDropDown();

        for (const item of listItems.slice(2)) {
            await editor.spinDown();
            expect(selectedItems(editor)).toEqual([item]);
            expect(activeItems(editor)).toEqual([item]);
        }

        expect(disabled(editor.spinDownButton())).toBe(true);
    });

    it('wrap around the ends of the list with spinWrapAround, also when it is turned on later', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown, spin, clear' });
        editor.option('spinWrapAround', true);
        editor.call('selectedListIndex', 1);
        await editor.openDropDown();

        await editor.spinUp();
        await editor.spinUp();
        expect(selectedItems(editor)).toEqual(['last']);
        await editor.spinDown();
        expect(selectedItems(editor)).toEqual(['item1']);
        await editor.blur();
        expect(editor.value()).toBe('item1');

        editor.option('spinWrapAround', false);
        expect(disabled(editor.spinUpButton())).toBe(true);
        editor.option('spinWrapAround', true);
        expect(disabled(editor.spinUpButton())).toBe(false);
        await editor.spinUp();
        expect(editor.value()).toBe('last');
    });

    it.each([
        ['the spin up button', (editor) => editor.spinUp()],
        ['the spinUp method', (editor) => editor.call('spinUp')],
    ])('take the last item from the first with %s and spinWrapAround, which Enter keeps in the open list', async (_, spinUp) => {
        const editor = createEditor('igTextEditor', { listItems: ['item1', 'item2', 'item3'], buttonType: 'spin', spinWrapAround: true });
        editor.call('selectedListIndex', 0);
        await editor.openDropDown();

        await spinUp(editor);
        await press('{Enter}');

        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe('item3');
    });
});

describe('igTextEditor spinUp and spinDown', () => {
    it('move the active item of the open list with the selection', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['item1', 'item2', 'item3'], buttonType: 'dropdown,spin,clear', revertIfNotValid: false, isLimitedToListValues: true });
        editor.option('disabled', true);
        editor.option('disabled', false);
        await editor.openDropDown();

        // From no selection, spin up takes the first item.
        await editor.spinUp();
        expect(activeItems(editor)).toEqual(['item1']);
        // At the first item, spinUp has nowhere to go.
        editor.call('spinUp');
        expect(activeItems(editor)).toEqual(['item1']);

        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['item2']);

        // The methods spin from the selected item, not the active one.
        editor.call('spinDown');
        expect(activeItems(editor)).toEqual(['item2']);
        editor.call('spinDown');
        expect(activeItems(editor)).toEqual(['item3']);
        expect(selectedItems(editor)).toEqual(['item3']);
        expect(editor.text()).toBe('item3');
    });
});
