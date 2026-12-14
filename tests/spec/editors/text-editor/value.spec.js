// igTextEditor: its value through the value method and options: maxLength, nullValue and
// allowNullValue.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTextEditor value', () => {
    it('replaces its value with the value method and the value option, also with an empty string', () => {
        const editor = createEditor('igTextEditor', { value: 'abc' });

        editor.value('ABC');
        expect(editor.value()).toBe('ABC');
        expect(editor.text()).toBe('ABC');

        editor.option('value', 'read it only!');
        expect(editor.value()).toBe('read it only!');

        editor.option('value', '');
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
    });

    it('cuts an initial value to maxLength and says so', () => {
        const editor = createEditor('igTextEditor', { value: 'MaxLength', maxLength: 3 });

        expect(editor.value()).toBe('Max');
        expect(editor.text()).toBe('Max');
        expect(editor.message()).toBe('Entry is too long and was trimmed to 3 symbols');
    });

    // #1042: a value longer than maxLength was not trimmed by the value method.
    it('cuts a value the value method sets to maxLength and says so', () => {
        const editor = createEditor('igTextEditor', { maxLength: 5, value: 'ade' });

        editor.value('abcdefg');

        expect(editor.value()).toBe('abcde');
        expect(editor.text()).toBe('abcde');
        expect(editor.message()).toBe('Entry is too long and was trimmed to 5 symbols');
    });

    it('starts with nullValue, as text, and takes it for null with allowNullValue', () => {
        const editor = createEditor('igTextEditor', { allowNullValue: true, nullValue: 0 });
        expect(editor.value()).toBe('0');
        expect(editor.text()).toBe('0');

        editor.value('hey');
        editor.value(null);

        expect(editor.value()).toBe('0');
        expect(editor.text()).toBe('0');
    });

    it('takes an empty string instead of a nullValue the list does not allow', async () => {
        const editor = createEditor('igTextEditor', {
            nullValue: '312',
            allowNullValue: true,
            isLimitedToListValues: true,
            listItems: ['a', 'b', 'c'],
            buttonType: 'clear',
        });
        expect(editor.value()).toBe('');

        editor.value('a');
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.value('a');
        await editor.clear();
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
    });

    it('takes null as its value once allowNullValue is turned on later', () => {
        const editor = createEditor('igTextEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');
        editor.value(null);

        expect(editor.value()).toBeNull();
    });
});
