// igNumericEditor with list items: the arrow keys and Enter in the open list, and what an empty or
// unlisted number becomes with isLimitedToListValues, on blur and with the clear button.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { retype } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor drop-down list and the keyboard', () => {
    // Bug 221118: Arrow Down in the open list changed the value before Enter chose the item.
    it('takes the item Arrow Down moves to in the open list only on Enter', async () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 2, 3, 4], value: 2 });
        await editor.openDropDown();

        await press('{ArrowDown}');
        expect(editor.value()).toBe(2);

        await press('{Enter}');
        expect(editor.value()).toBe(3);
    });
});

describe('igNumericEditor isLimitedToListValues', () => {
    const options = { listItems: [3, 4, 5], isLimitedToListValues: true };

    // Bug 809: with revertIfNotValid false, an emptied editor took a number that is not in the list.
    it('stays empty when its text is deleted, without revertIfNotValid and allowNullValue', async () => {
        const editor = createEditor('igNumericEditor', { ...options, buttonType: 'dropdown', revertIfNotValid: false, allowNullValue: false });
        await editor.focus();
        await press('{ArrowUp}');

        await retype(editor, '');
        await editor.blur();

        expect(editor.value()).toBe('');
    });

    // Bug 809
    it('takes null from the value method with allowNullValue, also after Enter took an item', async () => {
        const editor = createEditor('igNumericEditor', { ...options, buttonType: 'dropdown', revertIfNotValid: false, allowNullValue: true });
        await editor.focus();
        await press('{ArrowUp}');
        await press('{Enter}');

        editor.value(null);
        await editor.blur();

        expect(editor.value()).toBeNull();
    });

    // Bug 809
    it('goes back to the item it had for a number not in the list, with revertIfNotValid, and says so', async () => {
        const editor = createEditor('igNumericEditor', { ...options, buttonType: 'dropdown', revertIfNotValid: true, allowNullValue: false });
        await editor.focus();
        await press('{ArrowUp}');
        await editor.blur();
        expect(editor.value()).toBe(3);

        await editor.focus();
        await retype(editor, '55');
        await editor.blur();

        expect(editor.value()).toBe(3);
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
    });

    // Bug 942: the clear button set the value to 0, which is not in the list.
    it('empties the field with the clear button, with focus and without it, also for a value not in the list', async () => {
        const editor = createEditor('igNumericEditor', { ...options, buttonType: 'clear', revertIfNotValid: false, value: 3 });
        await editor.focus();
        expect(editor.text()).toBe('3');

        await editor.clear();
        expect(editor.text()).toBe('');

        await editor.blur();
        editor.value(4);
        await editor.clear();
        expect(editor.text()).toBe('');

        editor.value(666);
        await editor.clear();
        expect(editor.text()).toBe('');
    });
});
