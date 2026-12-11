// igTextEditor: its clear button, and how its buttons show the pointer over them and pressing them.
import { describe, expect, it } from 'vitest';
import { hover } from '#harness';
import { createEditor, loadEditors, outside } from '../editors.js';
import { movePointer, pressMouse, releaseMouse } from './text-editor.js';

await loadEditors();

describe('igTextEditor clear button', () => {
    it('shows only while the field has text: not empty, not on focus, while typing and after', async () => {
        const editor = createEditor('igTextEditor', { buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.focus();
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.type('someVal');
        expect(editor.clearButton().is(':visible')).toBe(true);

        await editor.blur();
        expect(editor.clearButton().is(':visible')).toBe(true);
    });

    // #665: the clear button stayed hidden when the value method set a value.
    it('shows when the value method sets a value', () => {
        const editor = createEditor('igTextEditor', { buttonType: 'clear' });

        editor.value('someVal');

        expect(editor.clearButton().is(':visible')).toBe(true);
    });

    it.each([
        [true, null],
        [false, ''],
    ])('with allowNullValue %s, sets the value to %j', async (allowNullValue, cleared) => {
        const editor = createEditor('igTextEditor', {
            value: 'has value',
            buttonType: 'clear, spin',
            visibleItemsCount: 2,
            listItems: ['item1', 'item2', 'item3'],
            dropDownAttachedToBody: true,
            allowNullValue,
            tabIndex: 2,
        });
        expect(editor.value()).toBe('has value');

        await editor.clear();

        expect(editor.value()).toBe(cleared);
        expect(editor.text()).toBe('');
        expect(editor.clearButton().is(':visible')).toBe(false);
    });

    it('clears to an empty string once allowNullValue is turned off later', async () => {
        const editor = createEditor('igTextEditor', { value: 'has value', buttonType: 'clear', allowNullValue: true });
        await editor.clear();
        expect(editor.value()).toBeNull();

        editor.option('allowNullValue', false);
        editor.value('again');
        await editor.clear();

        expect(editor.value()).toBe('');
    });
});

describe('igTextEditor button states', () => {
    it('shows the pointer over a button and a pressed button', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['item1', 'item2', 'item3'], buttonType: 'dropdown' });
        const button = editor.dropDownButton();

        await hover(button);
        expect(button.hasClass('ui-igedit-buttonhover')).toBe(true);
        await hover(outside());
        expect(button.hasClass('ui-igedit-buttonhover')).toBe(false);

        await pressMouse(button);
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(true);
        await releaseMouse();
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(false);
    });

    it('stops showing a button pressed when the pointer leaves it with the mouse button down', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['item1', 'item2', 'item3'], buttonType: 'dropdown' });
        const button = editor.dropDownButton();

        await pressMouse(button);
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(true);
        await movePointer(outside());
        expect(button.hasClass('ui-igedit-buttonpressed')).toBe(false);
        expect(button.hasClass('ui-igedit-buttonhover')).toBe(false);

        await releaseMouse();
    });
});
