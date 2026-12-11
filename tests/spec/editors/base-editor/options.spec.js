// igBaseEditor: the value, the input name and the tab index, through the methods and options every
// editor has.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igBaseEditor value', () => {
    it('takes a new value from the value method', () => {
        const editor = createEditor('igTextEditor');

        editor.value('MyVal');

        expect(editor.value()).toBe('MyVal');
        expect(editor.text()).toBe('MyVal');
        expect(editor.hiddenInput().val()).toBe('MyVal');
    });

    it('takes a new value from the value option', () => {
        const editor = createEditor('igTextEditor');

        editor.option('value', 'newVal');

        expect(editor.value()).toBe('newVal');
        expect(editor.text()).toBe('newVal');
    });

    it.each([
        ['the value method', (editor) => editor.value(null)],
        ['the value option', (editor) => editor.option('value', null)],
    ])('clears the value when %s sets null without allowNullValue', (_, setNull) => {
        const editor = createEditor('igTextEditor', { value: 'abc' });

        setNull(editor);

        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
    });

    it('keeps null as the value with allowNullValue', () => {
        const editor = createEditor('igTextEditor', { value: 'abc', allowNullValue: true });

        editor.value(null);

        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});

describe('igBaseEditor input name and tab index', () => {
    it('names the hidden input after inputName, and renames it when the option changes', () => {
        const editor = createEditor('igTextEditor', { inputName: 'myInputName' });
        expect(editor.hiddenInput().attr('name')).toBe('myInputName');

        editor.option('inputName', 'myInputNameNew');

        expect(editor.hiddenInput().attr('name')).toBe('myInputNameNew');
    });

    it('renames the hidden input with the inputName method, which also returns the name', () => {
        const editor = createEditor('igTextEditor', { value: 'div value' }, { tag: 'div' });

        editor.call('inputName', 'nameattr');

        expect(editor.call('inputName')).toBe('nameattr');
        expect(editor.hiddenInput().attr('name')).toBe('nameattr');
    });

    it('puts tabIndex on the field, and changes it when the option changes', () => {
        const editor = createEditor('igTextEditor', { tabIndex: 2 });
        expect(editor.field().attr('tabindex')).toBe('2');

        editor.option('tabIndex', 5);

        expect(editor.field().attr('tabindex')).toBe('5');
    });
});
