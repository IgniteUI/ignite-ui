// igTimePicker: its drop-down list with the keyboard, when it takes only the list's times
// (isLimitedToListValues): the arrow keys take the items in the field, or move the active item of
// the open list, which Enter takes.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { activeItems, selectedItems, today } from './time-picker.js';

await loadEditors();

describe('igTimePicker drop-down list keyboard', () => {
    it('with isLimitedToListValues, refuses an initial value the list does not have', () => {
        const editor = createEditor('igTimePicker', {
            value: '10:10',
            itemsDelta: { hours: 1, minutes: 0 },
            isLimitedToListValues: true,
            timeInputFormat: 'HH:mm',
            buttonType: 'dropdown',
        }, { tag: 'div' });

        expect(editor.message()).toBe('Pick a value from the drop-down list');
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
    });

    it('with isLimitedToListValues, takes the list items with the arrow keys, and the active item of the open list with Enter', async () => {
        const editor = createEditor('igTimePicker', {
            value: '10:10',
            itemsDelta: { hours: 1, minutes: 0 },
            visibleItemsCount: 10,
            isLimitedToListValues: true,
            timeInputFormat: 'HH:mm',
            buttonType: 'dropdown',
        }, { tag: 'div' });
        await editor.focus();
        expect(editor.text()).toBe('__:__');
        // The warning that the initial value was refused is still shown.
        expect(editor.message()).toBe('Pick a value from the drop-down list');

        // From no item, Arrow Up takes the last one, and Arrow Down goes on around to the first.
        await press('{ArrowUp}');
        expect(editor.text()).toBe('23:00');
        expect(editor.message()).toBeNull();
        await press('{ArrowDown}');
        expect(editor.text()).toBe('00:00');

        await editor.openDropDown();
        expect(editor.listItems()).toHaveLength(24);
        expect(selectedItems(editor)).toEqual(['00:00']);

        // In the open list the arrow keys move the active item, and the field keeps its text.
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['01:00']);
        expect(editor.listItems().eq(1).hasClass('ui-igedit-listitemactive')).toBe(true);
        expect(editor.text()).toBe('00:00');
        await press('{ArrowDown}');
        expect(activeItems(editor)).toEqual(['02:00']);
        expect(editor.listItems().eq(2).hasClass('ui-igedit-listitemactive')).toBe(true);
        expect(editor.text()).toBe('00:00');
        await press('{ArrowUp}');
        expect(activeItems(editor)).toEqual(['01:00']);
        expect(editor.listItems().eq(1).hasClass('ui-igedit-listitemactive')).toBe(true);
        expect(editor.text()).toBe('00:00');

        await press('{Enter}');

        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.text()).toBe('01:00');
        expect(editor.call('selectedListIndex')).toBe(1);
        expect(editor.call('findListItemIndex', '01:00')).toBe(1);

        await editor.blur();

        expect(editor.text()).toBe('01:00');
        expect(editor.value()).toEqual(today('01:00'));
    });
});
