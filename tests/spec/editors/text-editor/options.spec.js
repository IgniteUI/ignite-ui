// igTextEditor: read-only and disabled states, and the options that change at runtime (or refuse to).
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { itemTexts } from './text-editor.js';

const $ = await loadEditors();

describe('igTextEditor read-only and disabled', () => {
    it('makes the field and the hidden input read-only with readOnly, and editable without it', () => {
        const editor = createEditor('igTextEditor', { value: 'readOnly', readOnly: true });
        expect(editor.field().prop('readonly')).toBe(true);
        expect(editor.hiddenInput().prop('readonly')).toBe(true);

        editor.option('readOnly', false);

        expect(editor.field().prop('readonly')).toBe(false);
        expect(editor.hiddenInput().prop('readonly')).toBe(false);
    });

    it('disables the field, the hidden input and the drop-down with disabled, and enables them again', async () => {
        const editor = createEditor('igTextEditor', { listItems: ['item1', 'item2', 'item3'], buttonType: 'dropdown,clear' });

        editor.option('disabled', true);

        expect(editor.field().prop('disabled')).toBe(true);
        expect(editor.hiddenInput().prop('disabled')).toBe(true);
        expect(editor.container().hasClass('ui-state-disabled')).toBe(true);
        expect(editor.dropDownButton().hasClass('ui-state-disabled')).toBe(true);
        expect(editor.dropDown().hasClass('ui-state-disabled')).toBe(true);

        editor.option('disabled', false);

        expect(editor.field().prop('disabled')).toBe(false);
        expect(editor.hiddenInput().prop('disabled')).toBe(false);
        expect(editor.container().hasClass('ui-state-disabled')).toBe(false);
        expect(editor.dropDownButton().hasClass('ui-state-disabled')).toBe(false);
        expect(editor.dropDown().hasClass('ui-state-disabled')).toBe(false);
        // Its button works again.
        await editor.openDropDown();
    });

    it('is disabled and read-only when its input is, and the disabled option enables it', () => {
        const editor = createEditor('igTextEditor', { buttonType: 'clear', width: 300, height: 70 }, {
            attributes: { tabindex: 1, disabled: 'disabled', readonly: 'readonly', value: 'disabled' },
        });
        expect(editor.field().prop('disabled')).toBe(true);
        expect(editor.hiddenInput().prop('disabled')).toBe(true);

        editor.option('disabled', false);

        expect(editor.field().prop('disabled')).toBe(false);
        expect(editor.hiddenInput().prop('disabled')).toBe(false);
        // It stays read-only.
        expect(editor.field().prop('readonly')).toBe(true);
        expect(editor.value()).toBe('disabled');
    });

    it('greys out only its field when it is disabled and read-only with dropDownOnReadOnly', () => {
        const editor = createEditor('igTextEditor', {
            listItems: ['item1', 'item2', 'item3'],
            readOnly: true,
            disabled: true,
            dropDownOnReadOnly: true,
        });

        expect(editor.field().prop('disabled')).toBe(true);
        expect(editor.field().hasClass('ui-state-disabled')).toBe(true);
        expect(editor.container().hasClass('ui-state-disabled')).toBe(false);
    });
});

describe('igTextEditor options at runtime', () => {
    it.each([
        ['visibleItemsCount', 3],
        ['buttonType', 'spin'],
        ['dropDownAttachedToBody', true],
        ['dropDownOnReadOnly', true],
    ])('refuses to change %s', (option, value) => {
        const editor = createEditor('igTextEditor', { value: 'readOnly', listItems: ['a', 'b'] });
        const before = editor.option(option);

        expect(() => editor.option(option, value)).toThrow($.ig.Editor.locale.setOptionError + option);
        expect(editor.option(option)).toBe(before);
    });

    it('aligns the text with textAlign', () => {
        const editor = createEditor('igTextEditor', { value: 'centred' });

        editor.option('textAlign', 'center');

        expect(editor.field().css('text-align')).toBe('center');
    });

    it('makes its list as wide as listWidth', async () => {
        const editor = createEditor('igTextEditor', { dropDownAttachedToBody: true, listItems: ['item1', 'item2', 'item3'] });

        editor.option('listWidth', 400);

        await editor.openDropDown();
        expect(editor.dropDown().outerWidth()).toBe(400);
        expect(itemTexts(editor)).toEqual(['item1', 'item2', 'item3']);
    });

    it('takes the keys it lets the user type from includeKeys and excludeKeys set later', async () => {
        const editor = createEditor('igTextEditor');

        editor.option('includeKeys', 'abc');
        await editor.focus();
        await editor.type('abcdef');
        expect(editor.text()).toBe('abc');

        editor.option('excludeKeys', 'ABC');
        await editor.type('ABCdef');
        // excludeKeys wins over includeKeys.
        expect(editor.text()).toBe('abcdef');
    });

    it.each(['includeKeys', 'excludeKeys'])('lets the user type any key once %s is set to an empty string', async (option) => {
        const editor = createEditor('igTextEditor', { [option]: 'abc' });

        editor.option(option, '');
        await editor.focus();
        await editor.type('abcdef');

        expect(editor.text()).toBe('abcdef');
    });
});
