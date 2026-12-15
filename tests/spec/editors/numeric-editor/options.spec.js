// igNumericEditor: the read-only and disabled states, selectionOnFocus, and the options it does not
// take, or takes only on creation.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES } from './numeric-editor.js';

await loadEditors();

/** Whether the field and the hidden input (what a form submits) have the property `name`. */
function both(editor, name) {
    return [editor.field().prop(name), editor.hiddenInput().prop(name)];
}

describe('igNumericEditor readOnly and disabled', () => {
    it('makes the field and the hidden input read-only and disabled, and editable again', () => {
        const editor = createEditor('igNumericEditor', { value: 5, buttonType: 'spin', readOnly: true });
        expect(both(editor, 'readOnly')).toEqual([true, true]);

        editor.option('disabled', true);
        expect(both(editor, 'disabled')).toEqual([true, true]);

        editor.option('disabled', false);
        editor.option('readOnly', false);
        expect(both(editor, 'disabled')).toEqual([false, false]);
        expect(both(editor, 'readOnly')).toEqual([false, false]);
    });

    it('takes disabled from the input, and is enabled when the option turns it off', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear,spin', dataMode: 'int', width: 300, height: 70 }, {
            attributes: { type: 'text', name: 'disabledEditor', tabindex: '1', disabled: 'disabled', readonly: 'readonly', value: '3' },
        });
        expect(both(editor, 'disabled')).toEqual([true, true]);

        editor.option('disabled', false);

        expect(both(editor, 'disabled')).toEqual([false, false]);
    });

    it('disables the field of an enabled editor, and enables it again', () => {
        const editor = createEditor('igNumericEditor', { value: 10, numericMaxDecimals: 5, numericMinDecimals: 4 });

        editor.option('disabled', true);
        expect(editor.field().prop('disabled')).toBe(true);

        editor.option('disabled', false);
        expect(editor.field().prop('disabled')).toBe(false);
    });
});

describe('igNumericEditor selectionOnFocus', () => {
    it('keeps its value through focus and blur with browserDefault, which selects all on keyboard focus', async () => {
        const editor = createEditor('igNumericEditor', { selectionOnFocus: 'browserDefault' }, { tag: 'div' });
        expect(editor.option('selectionOnFocus')).toBe('browserDefault');
        editor.option('value', '905');

        await editor.focusWithKeyboard();
        expect(editor.selection()).toEqual({ start: 0, end: 3 });
        await editor.blur();

        expect(editor.value()).toBe(905);
    });
});

describe('igNumericEditor options it refuses', () => {
    it.each(['visibleItemsCount', 'buttonType', 'dropDownAttachedToBody'])('refuses to change %s at runtime', (option) => {
        const editor = createEditor('igNumericEditor', { value: 5, buttonType: 'spin' });
        const values = { visibleItemsCount: 3, buttonType: 'clear', dropDownAttachedToBody: true };

        expect(() => editor.option(option, values[option])).toThrow(MESSAGES.runtimeOption(option));
    });

    it.each([
        ['excludeKeys', '2'],
        ['excludeKeys', 'asds'],
        ['includeKeys', '1, 3, 5, 7, 9'],
    ])('does not take %s (%j) at runtime', (option, value) => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E', buttonType: 'spin' }, { tag: 'div' });
        const before = editor.option(option);

        expect(() => editor.option(option, value)).toThrow(MESSAGES.noSuchOption);

        expect(editor.option(option)).toBe(before);
    });
});
