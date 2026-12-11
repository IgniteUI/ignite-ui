// igNumericEditor: its drop-down list of numbers: opening and choosing with the mouse, the selected
// item that follows the value, the arrow keys and Enter in the open list, and spinning through the
// items with isLimitedToListValues.
//
// The spin buttons step through the items with isLimitedToListValues. A click on one repeats if its
// mouseup comes 300 ms after the mousedown (see spin.spec.js), so the tests spin with the arrow keys
// while the list is closed, and click the buttons where a repeat cannot change the result or where
// only they spin (the open list takes the arrow keys).
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, hover, press, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { activeItems, disabled, highlightedItems, itemTexts, retype, selectedItems } from './numeric-editor.js';

await loadEditors();

/** Records the editor's events `names` (without the `ignumericeditor` prefix). */
function record(editor, names) {
    const fired = recordEvents(editor.element, names.map((name) => `ignumericeditor${name}`));
    return {
        types: () => fired.map((event) => event.type.replace('ignumericeditor', '')),
        ui: (name) => fired.find((event) => event.type === `ignumericeditor${name}`)?.ui,
    };
}

const listOptions = {
    buttonType: 'dropdown,spin,clear',
    width: 200,
    listWidth: 200,
    height: 20,
    listItems: [1, 2, 3],
    dropDownAnimationDuration: 1,
    revertIfNotValid: false,
    isLimitedToListValues: true,
};

describe('igNumericEditor drop-down list', () => {
    it('opens on its button, takes a clicked item as its value and closes, with the events of the change', async () => {
        const editor = createEditor('igNumericEditor', listOptions, { tag: 'div' });
        const events = record(editor, ['dropdownlistopening', 'dropdownlistopened', 'dropdownitemselecting', 'dropdownitemselected',
            'valuechanging', 'valuechanged', 'textchanged', 'dropdownlistclosing', 'dropdownlistclosed']);

        await editor.openDropDown();
        expect(events.types()).toEqual(['dropdownlistopening', 'dropdownlistopened']);
        expect(itemTexts(editor)).toEqual(['1', '2', '3']);

        await editor.chooseItem(0);

        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe('1');
        expect(editor.listItems().eq(0).hasClass('ui-igedit-listitemselected')).toBe(true);
        expect(events.types()).toEqual(expect.arrayContaining(['dropdownitemselecting', 'dropdownitemselected',
            'valuechanging', 'valuechanged', 'textchanged', 'dropdownlistclosing', 'dropdownlistclosed']));
        expect(events.ui('valuechanging').newValue).toBe(1);
        expect(events.ui('valuechanged').newValue).toBe(1);
        expect(events.ui('textchanged').text).toBe('1');
    });

    it('closes when its button is clicked again, and when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', listOptions, { tag: 'div' });
        await editor.openDropDown();
        const events = record(editor, ['dropdownlistclosing', 'dropdownlistclosed']);

        await click(editor.dropDownButton());
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(events.types()).toEqual(['dropdownlistclosing', 'dropdownlistclosed']);

        await editor.openDropDown();
        await editor.blur();
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(events.types()).toEqual(['dropdownlistclosing', 'dropdownlistclosed', 'dropdownlistclosing', 'dropdownlistclosed']);
    });

    it('shows its button hovered and pressed', async () => {
        const editor = createEditor('igNumericEditor', listOptions, { tag: 'div' });
        const button = editor.dropDownButton();

        await hover(button);
        expect(button.hasClass('ui-igedit-buttonhover')).toBe(true);
        await editor.unhover();
        expect(button.hasClass('ui-igedit-buttonhover')).toBe(false);

        await userEvent.pointer({ target: button[0], keys: '[MouseLeft>]' });
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(true);
        await userEvent.pointer('[/MouseLeft]');
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(false);
        await expect.poll(editor.dropDownShown).toBe(true);
    });

    it('takes a value outside its list from the value method, even with isLimitedToListValues', () => {
        const editor = createEditor('igNumericEditor', listOptions, { tag: 'div' });

        editor.value('7');

        expect(editor.value()).toBe(7);
        expect(selectedItems(editor)).toEqual([]);
    });

    it.each([[2, 1], [3, 2], ['3', -1], [7, -1], [undefined, -1]])('finds the number %j at index %i', (number, index) => {
        const editor = createEditor('igNumericEditor', listOptions, { tag: 'div' });

        expect(editor.call('findListItemIndex', number)).toBe(index);
    });

    // #1571: jQuery UI before 1.12.1 moved the list into a div.ui-effects-wrapper for the opening
    // animation and back at its end, and the list lost its scroll position. The editor notes the
    // position when it finds the wrapper and puts it back when the animation ends. The jQuery UI of
    // the tests does not do that, so the test wraps the list and takes the position away itself.
    it('puts the selected item back in view at the end of the opening animation when an effect wrapped the list', async () => {
        const editor = createEditor('igNumericEditor', {
            allowNullValue: true,
            nullValue: null,
            value: 40,
            listItems: [10, 15, 20, 25, 30, 35, 40],
            dropDownAnimationDuration: 1000,
        });
        editor.dropDown().wrap('<div class="ui-effects-wrapper"></div>');

        await click(editor.dropDownButton());
        expect(editor.dropDown().is(':animated'), 'the list finished opening before the test could scroll it').toBe(true);
        editor.dropDown().scrollTop(0);
        await expect.poll(editor.dropDownShown, { timeout: 5000 }).toBe(true);

        expect(editor.value()).toBe(40);
        expect(selectedItems(editor)).toEqual(['40']);
        const list = editor.dropDown()[0];
        const item = editor.listItems().last()[0].getBoundingClientRect();
        expect(list.scrollTop).toBeGreaterThan(0);
        expect(item.bottom).toBeLessThanOrEqual(list.getBoundingClientRect().bottom + 1);
    });
});

describe('igNumericEditor selected list item', () => {
    it('takes the item at the index selectedListIndex sets as its value, and ignores indexes outside the list', () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 0, 3], buttonType: 'dropdown', dropDownAnimationDuration: -1 });

        editor.call('selectedListIndex', 2);
        expect(editor.value()).toBe(3);
        expect(editor.call('getSelectedListItem').text()).toBe('3');

        editor.call('selectedListIndex', -1);
        expect(editor.value()).toBe(3);
        editor.call('selectedListIndex', 4);
        expect(editor.value()).toBe(3);
    });

    it('selects the item of the value, the item a click chooses and the item of typed text', async () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 0, 3], buttonType: 'dropdown', dropDownAnimationDuration: -1 });

        editor.value(1);
        await editor.openDropDown();
        expect(editor.call('getSelectedListItem').hasClass('ui-igedit-listitemselected')).toBe(true);
        expect(editor.call('selectedListIndex')).toBe(0);
        expect(editor.call('getSelectedListItem').text()).toBe('1');

        await editor.chooseItem(1);
        expect(editor.call('getSelectedListItem').text()).toBe('0');
        expect(editor.value()).toBe(0);

        await editor.openDropDown();
        await retype(editor, '3');
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.call('getSelectedListItem').text()).toBe('3');
        expect(editor.value()).toBe(3);
    });

    it('selects the item of its initial value, and none for a value the list does not have', () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 123, 2, 3, 156, 99], buttonType: 'dropdown, clear', value: 2, dropDownAnimationDuration: -1 });
        expect(editor.call('getSelectedListItem').text()).toBe('2');
        expect(editor.call('selectedListIndex')).toBe(2);

        editor.value(999);

        expect(editor.call('getSelectedListItem')).toHaveLength(0);
        expect(selectedItems(editor)).toEqual([]);
    });

    it('follows the arrow keys and the typed text in the open list, and takes typed text on Enter', async () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 123, 2, 3, 156, 99], buttonType: 'dropdown, clear', value: 3, dropDownAnimationDuration: -1 });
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
        expect(activeItems(editor)).toEqual([]);

        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe(8);
        expect(selectedItems(editor)).toEqual([]);

        await editor.openDropDown();
        await retype(editor, '2');
        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(selectedItems(editor)).toEqual(['2']);
    });

    it('loses the selection to the clear button, with the focus in the field and without it', async () => {
        const editor = createEditor('igNumericEditor', { listItems: [1, 123, 2, 3, 156, 99], buttonType: 'dropdown, clear', value: 2, dropDownAnimationDuration: -1 });
        await editor.openDropDown();
        await press('{ArrowDown}');
        await expect.poll(() => highlightedItems(editor)).toEqual(['3']);

        await editor.clear();
        expect(editor.focused()).toBe(true);
        expect(selectedItems(editor)).toEqual([]);
        await expect.poll(() => highlightedItems(editor)).toEqual([]);
        expect(activeItems(editor)).toEqual([]);

        await editor.blur();
        editor.value(99);
        expect(selectedItems(editor)).toEqual(['99']);
        await editor.clear();
        expect(editor.focused()).toBe(false);
        expect(selectedItems(editor)).toEqual([]);
    });

    it('shows the items and takes them with its decimal separator', async () => {
        const editor = createEditor('igNumericEditor', {
            listItems: [10, 0.15, 55.47, 12045, 2413.5],
            buttonType: 'dropdown, spin, clear',
            value: 55.47,
            isLimitedToListValues: true,
            decimalSeparator: ',',
            groupSeparator: '.',
        });
        expect(itemTexts(editor)).toEqual(['10', '0,15', '55,47', '12045', '2413,5']);
        expect(selectedItems(editor)).toEqual(['55,47']);

        editor.value(12045);
        await editor.focus();
        await editor.blur();
        expect(selectedItems(editor)).toEqual(['12045']);

        await editor.openDropDown();
        await editor.chooseItem(1);
        expect(editor.text()).toBe('0,15');
        await editor.blur();
        expect(editor.value()).toBe(0.15);
        expect(selectedItems(editor)).toEqual(['0,15']);

        editor.value(12045);
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
        expect(editor.value()).toBe(2413.5);

        await editor.focus();
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['2413,5']);
    });
});

describe('igNumericEditor spinning through the list items with isLimitedToListValues', () => {
    const listItems = [5, 44.5, 44, 575, 55.4, 243, 10];
    const options = { spinDelta: 1, isLimitedToListValues: true, listItems, buttonType: 'dropdown, spin, clear', dropDownAnimationDuration: -1 };

    it('takes the previous item with spin up, and stops at the first, where spin up is disabled', async () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 44 });
        await editor.focus();
        await press('{ArrowUp}');
        expect(editor.text()).toBe('44.5');
        expect(selectedItems(editor)).toEqual(['44.5']);
        await editor.blur();
        expect(editor.value()).toBe(44.5);

        await editor.spinUp();
        expect(editor.value()).toBe(5);
        expect(disabled(editor.spinUpButton())).toBe(true);
        await editor.spinUp();
        expect(editor.value()).toBe(5);
        expect(selectedItems(editor)).toEqual(['5']);
    });

    it('takes the next and the previous item with the spinDown and spinUp methods', () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 5 });

        editor.call('spinDown');
        expect(editor.value()).toBe(44.5);

        editor.call('spinUp');
        expect(editor.value()).toBe(5);
    });

    it('takes the next item with spin down in the field, which enables spin up again', async () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 5 });
        await editor.focus();

        await press('{ArrowUp}');
        expect(editor.text()).toBe('5');
        await press('{ArrowDown}');

        expect(editor.text()).toBe('44.5');
        expect(selectedItems(editor)).toEqual(['44.5']);
        expect(disabled(editor.spinUpButton())).toBe(false);
    });

    it('goes through the open list down to the last item with spin down, where spin down is disabled', async () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 44.5 });
        await editor.focus();
        await editor.openDropDown();

        for (const item of listItems.slice(2)) {
            await editor.spinDown();
            expect(selectedItems(editor)).toEqual([String(item)]);
        }
        expect(disabled(editor.spinDownButton())).toBe(true);

        editor.call('spinUp');
        expect(selectedItems(editor)).toEqual(['243']);
    });

    it('wraps around the ends of the list with spinWrapAround, also when it is turned on later', async () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 10 });
        await editor.focus();
        editor.option('spinWrapAround', true);
        editor.call('selectedListIndex', 1);
        await editor.openDropDown();

        editor.call('spinUp');
        editor.call('spinUp');
        expect(selectedItems(editor)).toEqual(['10']);
        editor.call('spinDown');
        expect(selectedItems(editor)).toEqual(['5']);

        editor.option('spinWrapAround', false);
        expect(disabled(editor.spinUpButton())).toBe(true);

        await click(editor.dropDownButton());
        await expect.poll(editor.dropDownHidden).toBe(true);
        editor.option('spinWrapAround', true);
        await press('{ArrowUp}');
        expect(selectedItems(editor)).toEqual(['10']);
        await editor.blur();
        expect(editor.value()).toBe(10);
    });

    it('selects an item chosen again after the clear button emptied the field', async () => {
        const editor = createEditor('igNumericEditor', { ...options, value: 10 });
        await editor.openDropDown();

        await editor.clear();
        await editor.chooseItem(6);

        expect(editor.text()).toBe('10');
        expect(selectedItems(editor)).toEqual(['10']);
    });

    it('spins by spinDelta without list items', async () => {
        const editor = createEditor('igNumericEditor', { spinDelta: 10, isLimitedToListValues: true, spinWrapAround: true, buttonType: 'spin, clear' });
        await editor.focus();

        await press('{ArrowUp}');
        await editor.blur();

        expect(editor.value()).toBe(10);
    });

    it('lets the arrow keys and Enter choose from the list when it is read-only with dropDownOnReadOnly', async () => {
        const editor = createEditor('igNumericEditor', { ...options, dropDownOnReadOnly: true });
        editor.option('readOnly', true);
        await editor.openDropDown();

        await press('{ArrowDown}');
        await expect.poll(() => highlightedItems(editor)).toEqual(['5']);
        await press('{ArrowDown}');
        await expect.poll(() => highlightedItems(editor)).toEqual(['44.5']);
        await press('{ArrowUp}');
        await expect.poll(() => highlightedItems(editor)).toEqual(['5']);

        await press('{Enter}');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.value()).toBe(5);

        await editor.openDropDown();
        await press('{ArrowDown}');
        expect(selectedItems(editor)).toEqual(['5']);
        await expect.poll(() => highlightedItems(editor)).toEqual(['44.5']);
    });
});
