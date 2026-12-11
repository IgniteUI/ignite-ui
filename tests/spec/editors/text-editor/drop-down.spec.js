// igTextEditor: its drop-down list with the mouse and the methods: opening, closing, choosing an
// item, where the list opens and how tall it is, and the options that change how it takes the focus.
import { describe, expect, it, onTestFinished } from 'vitest';
import { fixture, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { itemTexts, selectedItems } from './text-editor.js';

const $ = await loadEditors();
const listItems = ['item1', 'item2', 'item3'];

/** Records the editor's events `names` (without the `igtexteditor` prefix). */
function record(editor, names) {
    const fired = recordEvents(editor.element, names.map((name) => `igtexteditor${name}`));
    return {
        types: () => fired.map((event) => event.type.replace('igtexteditor', '')),
        ui: (name) => fired.find((event) => event.type === `igtexteditor${name}`)?.ui,
    };
}

describe('igTextEditor drop-down list', () => {
    it('opens on its button with the focus in the field, and fires dropDownListOpening and dropDownListOpened', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });
        const events = record(editor, ['dropdownlistopening', 'dropdownlistopened']);

        await editor.openDropDown();

        expect(events.types()).toEqual(['dropdownlistopening', 'dropdownlistopened']);
        expect(editor.call('dropDownVisible')).toBe(true);
        expect(editor.focused()).toBe(true);
        expect(itemTexts(editor)).toEqual(listItems);
    });

    it('takes a clicked item as its value, selects it and closes, with the events of the change', async () => {
        const editor = createEditor('igTextEditor', {
            listItems,
            buttonType: 'dropdown,spin,clear',
            width: 200,
            listWidth: 200,
            height: 20,
            revertIfNotValid: false,
            isLimitedToListValues: true,
        });
        await editor.openDropDown();
        const events = record(editor, ['dropdownitemselecting', 'dropdownitemselected', 'valuechanging', 'valuechanged',
            'textchanged', 'dropdownlistclosing', 'dropdownlistclosed']);

        await editor.chooseItem(0);

        expect(editor.value()).toBe('item1');
        expect(editor.text()).toBe('item1');
        expect(selectedItems(editor)).toEqual(['item1']);
        expect(editor.listItems().eq(0).hasClass('ui-igedit-listitemselected')).toBe(true);
        expect(editor.call('dropDownVisible')).toBe(false);
        expect(events.types()).toEqual(expect.arrayContaining(['dropdownitemselecting', 'dropdownitemselected',
            'valuechanging', 'valuechanged', 'textchanged', 'dropdownlistclosing', 'dropdownlistclosed']));
        expect(events.ui('dropdownitemselecting').item).toBe(editor.listItems()[0]);
        expect(events.ui('dropdownitemselected').item).toBe(editor.listItems()[0]);
        expect(events.ui('valuechanging')).toMatchObject({ oldValue: '', newValue: 'item1' });
        expect(events.ui('valuechanged').newValue).toBe('item1');
        expect(events.ui('textchanged')).toMatchObject({ oldText: '', text: 'item1' });
    });

    it('closes when the focus leaves the editor, with dropDownListClosing and dropDownListClosed', async () => {
        const editor = createEditor('igTextEditor', { listItems, buttonType: 'dropdown' });
        await editor.openDropDown();
        const events = record(editor, ['dropdownlistclosing', 'dropdownlistclosed']);

        await editor.blur();

        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(events.types()).toEqual(['dropdownlistclosing', 'dropdownlistclosed']);
    });

    it('opens and closes with showDropDown and hideDropDown, which dropDownVisible tells', async () => {
        const editor = createEditor('igTextEditor', {
            inputName: 'firstName',
            tabIndex: 2,
            buttonType: 'dropdown',
            placeHolder: 'enter a value',
            listItems: ['item1', 'item2'],
        });
        expect(editor.call('dropDownVisible')).toBe(false);

        editor.call('showDropDown');
        expect(editor.call('dropDownVisible')).toBe(true);
        await expect.poll(editor.dropDownShown).toBe(true);

        editor.call('hideDropDown');
        await expect.poll(editor.dropDownHidden).toBe(true);
        expect(editor.call('dropDownVisible')).toBe(false);
    });

    it('lets the user choose from the list when it is read-only with dropDownOnReadOnly', async () => {
        const editor = createEditor('igTextEditor', {
            dropDownAttachedToBody: true,
            listItems,
            readOnly: true,
            dropDownOnReadOnly: true,
        });

        await editor.openDropDown();
        await editor.chooseItem(0);

        expect(editor.value()).toBe('item1');
    });
});

describe('igTextEditor drop-down list position and size', () => {
    it('opens below the editor when there is room below', async () => {
        const editor = createEditor('igTextEditor', { listItems, dropDownAttachedToBody: true });

        await editor.openDropDown();

        expect(editor.dropDown().hasClass('ui-igedit-dropdown-orientation-bottom')).toBe(true);
        expect(editor.dropDown()[0].getBoundingClientRect().top)
            .toBeCloseTo(editor.container()[0].getBoundingClientRect().bottom, 0);
    });

    it('opens above the editor when there is no room below', async () => {
        const editor = createEditor('igTextEditor', { dropDownAttachedToBody: true, listItems }, { tag: 'div' });
        editor.container().css({ position: 'fixed', bottom: '30px', left: '30px', width: '400px' });

        await editor.openDropDown();

        expect(editor.dropDown().hasClass('ui-igedit-dropdown-orientation-top')).toBe(true);
        expect(editor.dropDown()[0].getBoundingClientRect().bottom)
            .toBeCloseTo(editor.container()[0].getBoundingClientRect().top, 0);
    });

    /** Adds `css` to the page for this test, for the elements inside a new parent of the editor. */
    function styledParent(css) {
        const style = $(`<style>${css}</style>`).appendTo('head');
        onTestFinished(() => style.remove());
        return $('<div id="scroll-test"></div>').appendTo(fixture())[0];
    }

    const numbers = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    it.each([
        ['1 item', 1, {}, '', false],
        ['3 items', 3, {}, '', false],
        ['7 items, 7 visible', 7, { visibleItemsCount: 7 }, '', false],
        ['10 items, 7 visible', 10, { visibleItemsCount: 7 }, '', true],
        ['3 items in a list with a 30px border', 3, { visibleItemsCount: 7 }, '#scroll-test .ui-igedit-dropdown { border-width: 30px; }', false],
        ['3 items with borders', 3, {}, '#scroll-test .ui-igedit-listitem { border-width: 20px 20px 5px 10px; }', false],
        ['5 items with borders, 3 visible', 5, { visibleItemsCount: 3 }, '#scroll-test .ui-igedit-listitem { border-width: 20px 20px 5px 10px; }', true],
    ])('scrolls its list only when the items do not fit: %s', async (_, count, options, css, scrolls) => {
        const editor = createEditor('igTextEditor', { listItems: numbers.slice(0, count), width: 98, height: 58, ...options },
            { parent: css ? styledParent(css) : fixture() });

        await editor.openDropDown();

        const list = editor.dropDown()[0];
        expect(list.clientHeight < list.scrollHeight).toBe(scrolls);
    });

    it('leaves no empty space below the last item when all items fit', async () => {
        const editor = createEditor('igTextEditor', { listItems: numbers.slice(0, 6), width: 98, height: 58, visibleItemsCount: 7 });

        await editor.openDropDown();

        const list = editor.dropDown()[0];
        const lastItem = editor.listItems().last()[0];
        const gap = list.getBoundingClientRect().bottom - list.clientTop - lastItem.getBoundingClientRect().bottom;
        expect(gap).toBeGreaterThanOrEqual(0);
        expect(gap).toBeLessThanOrEqual(3);
    });
});

describe('igTextEditor suppressKeyboard', () => {
    it('keeps the focus out of the field when the list opens and an item is chosen', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['a', 'b', 'c'], suppressKeyboard: true });

        await editor.openDropDown();
        expect(editor.focused()).toBe(false);

        await editor.chooseItem(0);
        expect(editor.focused()).toBe(false);
        expect(editor.value()).toBe('a');
    });

    it('takes the focus out of the field when the list opens', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['a', 'b', 'c'], suppressKeyboard: true });
        editor.call('setFocus');
        expect(editor.focused()).toBe(true);

        await editor.openDropDown();

        expect(editor.focused()).toBe(false);
    });

    it('without it, keeps the focus in the field while the list opens and an item is chosen', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['a', 'b', 'c'], suppressKeyboard: false });
        expect(editor.focused()).toBe(false);

        await editor.openDropDown();
        expect(editor.focused()).toBe(true);
        await editor.chooseItem(0);
        expect(editor.focused()).toBe(true);
        await editor.openDropDown();
        expect(editor.focused()).toBe(true);

        await editor.blur();
        expect(editor.focused()).toBe(false);
    });
});
