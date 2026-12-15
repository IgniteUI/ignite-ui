// igPercentEditor: its drop-down list. The list items are values, and the list shows them as numbers
// in the units of the text (0.12 is "12" with the display factor 100), with the editor's decimal
// separator. The item that matches the value or the typed text is selected; a chosen item becomes
// the value as it is in the list.
//
// The spin buttons step through the items with isLimitedToListValues. A click on one repeats if its
// mouseup comes 300 ms after the mousedown (see the igNumericEditor spin specs), so the tests click
// them only in the open list, where only they spin, and use the methods otherwise.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { disabled, enterText, highlightedItems, itemTexts, retype, selectedItems } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igPercentEditor drop-down list', () => {
    // #207200: values above 100% could not be entered or chosen with isLimitedToListValues.
    it('takes typed text and a chosen item above 100% with isLimitedToListValues (#207200)', async () => {
        const editor = createEditor('igPercentEditor', { listItems: [0.12, 0.53, 1.00, 1.50], isLimitedToListValues: true, buttonType: 'dropdown', dropDownAnimationDuration: -1 });
        expect(itemTexts(editor)).toEqual(['12', '53', '100', '150']);

        await enterText(editor, '100');
        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe('100.00%');

        await editor.openDropDown();
        await editor.chooseItem(3);
        expect(editor.value()).toBe(1.5);
        expect(editor.text()).toBe('150');
    });

    it('selects the item of the value, the item a click chooses and the item of typed text', async () => {
        const editor = createEditor('igPercentEditor', { listItems: [0.1, 0.2, 0.3], buttonType: 'dropdown', dropDownAnimationDuration: -1 });

        editor.value(0.1);
        await editor.openDropDown();
        expect(editor.call('getSelectedListItem').hasClass('ui-igedit-listitemselected')).toBe(true);
        expect(editor.call('selectedListIndex')).toBe(0);
        expect(editor.call('getSelectedListItem').text()).toBe('10');

        await editor.chooseItem(1);
        expect(editor.call('getSelectedListItem').text()).toBe('20');
        expect(editor.value()).toBe(0.2);

        await editor.openDropDown();
        await retype(editor, '30');
        expect(selectedItems(editor)).toEqual(['30']);
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe(0.3);
    });

    it('follows its initial value, the arrow keys and the typed text, and takes typed text on Enter', async () => {
        const editor = createEditor('igPercentEditor', { listItems: [0.01, 1.23, 0.02, 0.03, 1.56, 0.99], buttonType: 'dropdown, clear', value: 0.02, dropDownAnimationDuration: -1 });
        expect(selectedItems(editor)).toEqual(['2']);
        expect(editor.call('selectedListIndex')).toBe(2);

        editor.value(999);
        expect(selectedItems(editor)).toEqual([]);

        editor.value(0.03);
        await editor.openDropDown();
        await press('{ArrowUp}');
        expect(selectedItems(editor)).toEqual(['3']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['2']);

        await retype(editor, '156');
        expect(selectedItems(editor)).toEqual(['156']);
        await press('{ArrowDown}');
        await expect.poll(() => highlightedItems(editor)).toEqual(['99']);

        await retype(editor, '8');
        expect(selectedItems(editor)).toEqual([]);
        await expect.poll(() => highlightedItems(editor)).toEqual([]);
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe(0.08);
        expect(selectedItems(editor)).toEqual([]);
    });

    it('shows the items and takes them with its decimal separator', async () => {
        const editor = createEditor('igPercentEditor', {
            listItems: [0.1, 0.0015, 0.5547, 120.45, 24.135],
            buttonType: 'dropdown, spin, clear',
            value: 0.5547,
            isLimitedToListValues: true,
            decimalSeparator: ',',
            groupSeparator: '.',
        });
        expect(itemTexts(editor)).toEqual(['10', '0,15', '55,47', '12045', '2413,5']);
        expect(selectedItems(editor)).toEqual(['55,47']);

        editor.value(120.45);
        await editor.focus();
        await editor.blur();
        expect(selectedItems(editor)).toEqual(['12045']);

        await editor.openDropDown();
        await editor.chooseItem(1);
        expect(editor.text()).toBe('0,15');
        await editor.blur();
        expect(editor.value()).toBe(0.0015);
        expect(selectedItems(editor)).toEqual(['0,15']);

        editor.value(120.45);
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
        expect(editor.value()).toBe(24.135);

        await editor.focus();
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
    });
});

describe('igPercentEditor spinning through the list items with isLimitedToListValues', () => {
    const listItems = [0.05, 0.445, 0.44, 5.75, 0.554, 2.43, 0.1];
    const texts = ['5', '44.5', '44', '575', '55.4', '243', '10'];
    const options = { spinDelta: 1, isLimitedToListValues: true, listItems, buttonType: 'dropdown, spin, clear', dropDownAnimationDuration: -1 };

    it('takes the items as they are in the list, up to the first, where spin up is disabled', async () => {
        const editor = createEditor('igPercentEditor', { ...options, value: 0.44 });
        expect(itemTexts(editor)).toEqual(texts);

        editor.call('spinUp');
        expect(editor.value()).toBe(0.445);
        expect(selectedItems(editor)).toEqual(['44.5']);
        expect(editor.text()).toBe('44.50%');

        editor.call('spinUp');
        expect(editor.value()).toBe(0.05);
        await editor.spinUp();
        expect(editor.value()).toBe(0.05);
        expect(disabled(editor.spinUpButton())).toBe(true);

        editor.call('spinDown');
        expect(editor.value()).toBe(0.445);
        editor.call('spinUp');
        expect(editor.value()).toBe(0.05);
    });

    it('goes through the open list down to the last item with the spin buttons, where spin down is disabled', async () => {
        const editor = createEditor('igPercentEditor', { ...options, value: 0.05 });
        await editor.focus();
        await press('{ArrowDown}');
        expect(editor.text()).toBe('44.5');
        expect(disabled(editor.spinUpButton())).toBe(false);
        await editor.openDropDown();

        for (let index = 2; index < listItems.length; index += 1) {
            await editor.spinDown();
            expect(editor.call('getSelectedListItem').index()).toBe(index);
            expect(editor.text()).toBe(texts[index]);
        }
        expect(disabled(editor.spinDownButton())).toBe(true);

        editor.call('spinUp');
        expect(selectedItems(editor)).toEqual(['243']);
        await editor.blur();
        expect(editor.value()).toBe(2.43);
    });
});
