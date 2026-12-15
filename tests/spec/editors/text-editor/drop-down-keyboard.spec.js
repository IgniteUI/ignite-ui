// igTextEditor: its drop-down list with the keyboard: opening and closing it, moving the active item
// and choosing it, and what Enter does with typed text.
import { describe, expect, it } from 'vitest';
import { hover, press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { activeItems, highlightedItems, selectedItems } from './text-editor.js';

await loadEditors();
const listItems = ['item1', 'item2', 'item3'];
const sixItems = ['item1', 'abcd', 'item2', 'item3', 'more text', 'last'];

/** Presses `keys` and waits until the editor's list has finished opening (`true`) or closing. */
async function pressAndWait(editor, keys, open) {
    await press(keys);
    await expect.poll(open ? editor.dropDownShown : editor.dropDownHidden,
        { message: `the list did not ${open ? 'open' : 'close'} on ${keys}` }).toBe(true);
}

/** Selects all the text in the field and types `text` over it. */
async function retype(editor, text) {
    editor.setCaret(0, editor.text().length);
    await editor.type(text);
}

describe('igTextEditor drop-down list keyboard', () => {
    it('opens with Arrow Down and Alt+Down, and closes with Escape and Alt+Up', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });
        await editor.focus();

        await pressAndWait(editor, '{ArrowDown}', true);
        await pressAndWait(editor, '{ArrowDown}{ArrowDown}{ArrowDown}{Escape}', false);
        await pressAndWait(editor, '{Alt>}{ArrowDown}{/Alt}', true);
        // Also with the pointer over an item.
        await hover(editor.listItems().eq(0));
        expect(editor.listItems().eq(0).hasClass('ui-igedit-listitemhover')).toBe(true);
        await pressAndWait(editor, '{Alt>}{ArrowUp}{/Alt}', false);
    });

    it('moves the active item up from the selected one with Arrow Up, and closes above the first', async () => {
        const editor = createEditor('igTextEditor', { listItems, value: 'item3' });
        await editor.openDropDown();

        await press('{ArrowUp}');
        expect(activeItems(editor)).toEqual(['item2']);
        expect(editor.dropDownShown()).toBe(true);
        await press('{ArrowUp}');
        expect(activeItems(editor)).toEqual(['item1']);

        await pressAndWait(editor, '{ArrowUp}', false);
        // Arrow Up does not open it again.
        await press('{ArrowUp}');
        expect(editor.dropDownShown()).toBe(false);
        expect(editor.value()).toBe('item3');
    });

    it('closes with Arrow Up when no item is active', async () => {
        const editor = createEditor('igTextEditor', { listItems });
        await editor.openDropDown();

        await pressAndWait(editor, '{ArrowUp}', false);
    });

    it('takes the item Arrow Down makes active on Enter', async () => {
        const editor = createEditor('igTextEditor', {
            buttonType: 'dropdown,spin,clear',
            listItems,
            revertIfNotValid: false,
            isLimitedToListValues: true,
            preventSubmitOnEnter: true,
        });
        await editor.openDropDown();

        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['item1']);
        await pressAndWait(editor, '{Enter}', false);

        expect(editor.value()).toBe('item1');
        expect(selectedItems(editor)).toEqual(['item1']);
    });

    it('selects the item that matches the typed text, and clears the selection when none does', async () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, buttonType: 'dropdown, clear', value: 'item3' });
        await editor.openDropDown();

        await press('{ArrowUp}');
        expect(selectedItems(editor)).toEqual(['item3']);
        expect(activeItems(editor)).toEqual(['item2']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['item2']);

        await retype(editor, 'more text');
        expect(selectedItems(editor)).toEqual(['more text']);
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['last']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['last']);

        await retype(editor, 'item1a');
        expect(selectedItems(editor)).toEqual([]);
        expect(activeItems(editor)).toEqual([]);
        await expect.poll(() => highlightedItems(editor)).toEqual([]);

        await pressAndWait(editor, '{Enter}', false);
        expect(editor.value()).toBe('item1a');
        expect(selectedItems(editor)).toEqual([]);

        await editor.openDropDown();
        await retype(editor, 'item2');
        await pressAndWait(editor, '{Enter}', false);
        expect(editor.value()).toBe('item2');
        expect(selectedItems(editor)).toEqual(['item2']);
    });

    // #786: the value and the field kept the case of the typed text.
    it('takes typed text of a list item in the item\'s case on Enter with isLimitedToListValues', async () => {
        const editor = createEditor('igTextEditor', { listItems, revertIfNotValid: false, isLimitedToListValues: true, value: 'item1' });
        await editor.focus();

        await retype(editor, 'iTeM2');
        expect(selectedItems(editor)).toEqual(['item2']);
        await press('{Enter}');

        expect(editor.value()).toBe('item2');
        expect(editor.text()).toBe('item2');
        expect(selectedItems(editor)).toEqual(['item2']);
        expect(editor.dropDownHidden()).toBe(true);
    });

    it.each([
        [false, ''],
        [true, 'item2'],
    ])('with isLimitedToListValues and revertIfNotValid %s, takes %j for typed text the list does not have', async (revertIfNotValid, value) => {
        const editor = createEditor('igTextEditor', { listItems, revertIfNotValid, isLimitedToListValues: true, value: 'item2' });
        await editor.focus();

        await retype(editor, 'item22');
        await press('{Enter}');
        expect(editor.message()).toBe('Pick a value from the drop-down list');
        await editor.blur();

        expect(editor.value()).toBe(value);
    });

    it('moves through the list with the arrow keys when read-only with dropDownOnReadOnly', async () => {
        const editor = createEditor('igTextEditor', { listItems: sixItems, dropDownOnReadOnly: true, buttonType: 'dropdown, spin, clear' });
        editor.option('readOnly', true);
        await editor.openDropDown();

        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['item1']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['item1']);
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['abcd']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['abcd']);
        await press('{ArrowUp}');
        expect(activeItems(editor)).toEqual(['item1']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['item1']);
        await pressAndWait(editor, '{Enter}', false);
        expect(editor.value()).toBe('item1');

        await editor.openDropDown();
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['abcd']);
        expect(selectedItems(editor)).toEqual(['item1']);
        expect(editor.text()).toBe('item1');
    });
});
