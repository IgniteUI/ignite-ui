// igTimePicker: what it renders when it is created: the elements it takes and its buttons.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTimePicker rendering', () => {
    it.each(['div', 'input', 'span'])('is created on a <%s>, with an input to type into in its container', (tag) => {
        const editor = createEditor('igTimePicker', { width: 150 }, { tag });

        expect(editor.element.igTimePicker('instance')).toBeDefined();
        expect(editor.field().is('input')).toBe(true);
        expect(editor.container().hasClass('ui-igedit-container')).toBe(true);
        expect(editor.container().find(editor.field())).toHaveLength(1);
        expect(editor.container().outerWidth()).toBe(150);
        expect(editor.text()).toBe('');
    });

    it('has a drop-down button by default, titled "Show list", with a down arrow', () => {
        const editor = createEditor('igTimePicker', {}, { tag: 'div' });

        expect(editor.option('buttonType')).toBe('dropdown');
        expect(editor.dropDownButton()).toHaveLength(1);
        expect(editor.dropDownButton().attr('title')).toBe('Show list');
        expect(editor.dropDownButton().children().first().hasClass('ui-icon-triangle-1-s')).toBe(true);
        expect(editor.call('dropDownVisible')).toBe(false);
    });

    it('shows titled spin and clear buttons with their icons, and no drop-down list, for buttonType "spin, clear"', () => {
        // The clear button shows when there is a value to clear.
        const editor = createEditor('igTimePicker', { buttonType: 'spin, clear', value: new Date(2018, 7, 2, 23, 30) }, { tag: 'div' });

        expect(editor.spinUpButton().is(':visible')).toBe(true);
        expect(editor.spinDownButton().is(':visible')).toBe(true);
        expect(editor.clearButton().is(':visible')).toBe(true);
        expect(editor.spinUpButton().attr('title')).toBe('Increment');
        expect(editor.spinDownButton().attr('title')).toBe('Decrement');
        expect(editor.clearButton().attr('title')).toBe('Clear value');
        expect(editor.spinUpButton().children().first().hasClass('ui-igedit-spinupperimage')).toBe(true);
        expect(editor.spinDownButton().children().first().hasClass('ui-igedit-spinlowerimage')).toBe(true);
        expect(editor.clearButton().children().first().hasClass('ui-icon-circle-close')).toBe(true);
        expect(editor.container().find('.ui-igedit-dropdown, .ui-igedit-dropdown-button')).toHaveLength(0);
    });
});
