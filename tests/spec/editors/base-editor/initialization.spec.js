// igBaseEditor: what every editor does when it is created: the elements it accepts, the attributes
// it takes over as options, and the parts it renders.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

const $ = await loadEditors();

/** A new `<tag>` in the fixture, without an editor (the fixture removes it after the test). */
function element(tag) {
    return $(`<${tag}></${tag}>`).appendTo(fixture());
}

describe('igBaseEditor initialization', () => {
    it('makes an input the field of the editor, inside a container', () => {
        const editor = createEditor('igTextEditor', { value: 'input value', maxLength: 15 });

        expect(editor.element.data('igTextEditor')).toBeDefined();
        expect(editor.field()[0]).toBe(editor.element[0]);
        expect(editor.container().hasClass('ui-igedit-container')).toBe(true);
        expect(editor.container().find(editor.field())).toHaveLength(1);
        expect(editor.value()).toBe('input value');
        expect(editor.text()).toBe('input value');
    });

    it('makes a div the container of the editor and adds the field to it', () => {
        const editor = createEditor('igTextEditor', { value: 'div value' }, { tag: 'div' });

        expect(editor.element.data('igTextEditor')).toBeDefined();
        expect(editor.container()[0]).toBe(editor.element[0]);
        expect(editor.field().is('input')).toBe(true);
        expect(editor.element.find(editor.field())).toHaveLength(1);
        expect(editor.value()).toBe('div value');
        expect(editor.text()).toBe('div value');
    });

    it.each(['input', 'div'])('cannot be created as igBaseEditor itself (on <%s>)', (tag) => {
        expect(() => element(tag).igBaseEditor())
            .toThrow('A base editor cannot be instantiated directly. Try with a text, numeric, date, or other editor.');
    });

    it('takes a textarea only with textMode "multiline"', () => {
        expect(() => element('textarea').igTextEditor())
            .toThrow('textArea requires a different configuration. The textMode should be set to "multiline".');

        const editor = createEditor('igTextEditor', { textMode: 'multiline', value: 'two\nlines' }, { tag: 'textarea' });
        expect(editor.field()[0]).toBe(editor.element[0]);
        expect(editor.value()).toBe('two\nlines');
    });

    it('takes its value, input name, read-only and disabled state from the input', () => {
        const editor = createEditor('igTextEditor', { maxLength: 15 }, {
            attributes: { name: 'inputname', value: 'inputElemValue', readonly: 'readonly', disabled: 'disabled' },
        });

        expect(editor.value()).toBe('inputElemValue');
        expect(editor.option('inputName')).toBe('inputname');
        expect(editor.option('readOnly')).toBe(true);
        expect(editor.option('disabled')).toBe(true);
        // The name moves to the hidden input, which is what a form submits.
        expect(editor.hiddenInput().attr('name')).toBe('inputname');
        expect(editor.field().attr('name')).toBeUndefined();
    });

    it('titles its buttons, in whatever order buttonType lists them', () => {
        const editor = createEditor('igNumericEditor', {
            listItems: [1, 2, 3],
            buttonType: ' clear , dropdown ,spin',
        }, { tag: 'div' });

        expect(editor.spinUpButton().attr('title')).toBe('Increment');
        expect(editor.spinDownButton().attr('title')).toBe('Decrement');
        expect(editor.dropDownButton().attr('title')).toBe('Show list');
        expect(editor.clearButton().attr('title')).toBe('Clear value');
    });
});
