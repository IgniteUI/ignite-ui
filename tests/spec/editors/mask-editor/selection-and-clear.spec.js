// igMaskEditor: the selection in its field (selectionOnFocus and the selection methods), the insert
// method, and the clear button.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor selection', () => {
    it('selects the whole edit text on focus with selectionOnFocus "selectAll", and reports it', async () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC', selectionOnFocus: 'selectAll' });

        await editor.focus();

        expect(editor.selection()).toEqual({ start: 0, end: 10 });
        expect(editor.call('getSelectedText')).toBe('CCC_______');
        expect(editor.call('getSelectionStart')).toBe(0);
        expect(editor.call('getSelectionEnd')).toBe(10);
    });

    it('reports no selected text without focus', async () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC' });
        await editor.focus();

        await editor.blur();

        expect(editor.call('getSelectedText')).toBe('');
    });

    it('inserts text over the selection with insert, and selects with select', async () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC' });
        await editor.focus();

        editor.call('insert', 'abc');
        expect(editor.text()).toBe('abc_______');

        editor.call('select', 0, 3);

        expect(editor.selection()).toEqual({ start: 0, end: 3 });
        expect(editor.call('getSelectedText')).toBe('abc');
    });
});

describe('igMaskEditor clear button', () => {
    it('empties the field with focus, and the value on blur', async () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC', buttonType: 'clear' });
        await editor.focus();

        await editor.clear();

        expect(editor.text()).toBe('__________');
        expect(editor.focused()).toBe(true);
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.blur();

        expect(editor.text()).toBe('');
        expect(editor.displayValue()).toBe('');
        expect(editor.value()).toBe('');
    });

    it('shows only while the field holds more than the empty mask', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCCCCCC', buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.focus();
        expect(editor.text()).toBe('_______');
        expect(editor.clearButton().is(':visible')).toBe(false);

        await editor.type('s');
        expect(editor.clearButton().is(':visible')).toBe(true);
        await editor.type('omeVal');
        await editor.blur();

        expect(editor.text()).toBe('someVal');
        expect(editor.clearButton().is(':visible')).toBe(true);
    });

    it('shows once the value method sets a value', () => {
        const editor = createEditor('igMaskEditor', { buttonType: 'clear' });
        expect(editor.clearButton().is(':visible')).toBe(false);

        editor.value('someVal');

        expect(editor.clearButton().is(':visible')).toBe(true);
    });
});
