// igTextEditor: its methods for showing and validating it, and for the text and the selection in
// its field.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTextEditor methods', () => {
    it('hides and shows itself with hide and show', () => {
        const editor = createEditor('igTextEditor', { value: 'abc' });

        editor.call('hide');
        expect(editor.container().is(':visible')).toBe(false);
        expect(editor.field().is(':visible')).toBe(false);

        editor.call('show');
        expect(editor.container().is(':visible')).toBe(true);
        expect(editor.field().is(':visible')).toBe(true);
    });

    it.each([
        ['a value', { value: 'abc' }, true],
        ['a value within maxLength', { value: 'abc', maxLength: 3 }, true],
        ['a value from the list', { value: 'b', listItems: ['a', 'b'], isLimitedToListValues: true }, true],
        ['an empty value', {}, true],
        ['no value from the list with isLimitedToListValues', { listItems: ['a', 'b'], isLimitedToListValues: true }, false],
    ])('tells with validate and isValid whether it has a valid value: %s', (_, options, valid) => {
        const editor = createEditor('igTextEditor', options);

        expect(editor.call('validate')).toBe(valid);
        expect(editor.call('isValid')).toBe(valid);
    });

    it('tells the selection in its field, and selects with select', async () => {
        const editor = createEditor('igTextEditor', { selectionOnFocus: 'atStart' });
        await editor.focusWithKeyboard();

        // Setting the field's text puts the caret at its end.
        editor.value('abcdefg');
        expect(editor.call('getSelectedText')).toBe('');
        expect(editor.call('getSelectionStart')).toBe(7);
        expect(editor.call('getSelectionEnd')).toBe(7);

        editor.call('select', 1, 3);
        expect(editor.selection()).toEqual({ start: 1, end: 3 });
        expect(editor.call('getSelectionStart')).toBe(1);
        expect(editor.call('getSelectionEnd')).toBe(3);
        expect(editor.call('getSelectedText')).toBe('bc');
    });

    // #287: insert replaces the value when the editor does not have the focus.
    it('takes what insert gets as its value when it does not have the focus', () => {
        const editor = createEditor('igTextEditor', { value: 'old' });

        editor.call('insert', 'ab');

        expect(editor.value()).toBe('ab');
        expect(editor.text()).toBe('ab');
    });

    it('inserts at the caret with insert when it has the focus, and keeps it for its value', async () => {
        const editor = createEditor('igTextEditor', { selectionOnFocus: 'atStart', value: 'ab' });
        await editor.focusWithKeyboard();

        editor.call('insert', 'ba');
        expect(editor.text()).toBe('baab');
        editor.call('insert', undefined);
        expect(editor.text()).toBe('baab');

        await editor.blur();
        expect(editor.value()).toBe('baab');
    });

    it('leaves out the excluded keys of what insert gets, also in a blur handler', async () => {
        const editor = createEditor('igTextEditor', {
            blur: (event, ui) => {
                ui.owner.insert('test');
            },
            excludeKeys: 't',
        });
        await editor.focus();

        await editor.blur();

        expect(editor.value()).toBe('es');
        expect(editor.text()).toBe('es');
    });
});
