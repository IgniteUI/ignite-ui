// The igTextEditor Knockout binding on a plain (not observable) property of the view model: the
// editor shows its value and writes what the user enters back into it, at the time its updateMode
// says. Nothing tells Knockout of such a change, so other bindings of the property keep what they
// showed, and a change the page makes to the property does not reach the editor.
import { afterEach, describe, expect, it } from 'vitest';
import { press } from '#harness';
import { bindView, boundEditor, cleanViews, loadKnockoutTextEditor } from './text-editor.js';

const { ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

/** Two editors bound to the plain property `text`: `editor` with `options`, `other` with none. */
function bindPlain(options = '') {
    const model = { text: 'Just text', textValue: ko.observable('Some Val') };
    const view = bindView(model, `
        <input data-ref="editor" data-bind="igTextEditor: { value: text${options} }">
        <div><input data-ref="other" data-bind="igTextEditor: { value: text }"></div>`);
    return { model, editor: boundEditor(view.editor), other: boundEditor(view.other) };
}

describe('igTextEditor Knockout binding: a plain property', () => {
    it('shows the property and writes the value back into it when the field loses the focus, not while the user types', async () => {
        const { model, editor, other } = bindPlain();
        expect(editor.value()).toBe('Just text');

        await editor.focus();
        await press('{Control>}a{/Control}');
        await editor.type('Peter');

        expect(editor.text()).toBe('Peter');
        expect(model.text).toBe('Just text');

        await editor.blur();

        expect(model.text).toBe('Peter');
        expect(other.value()).toBe('Just text');
    });

    it('writes the text into the property on every key with updateMode "immediate"', async () => {
        const { model, editor, other } = bindPlain(", updateMode: 'immediate'");
        await editor.focus();
        await press('{End}');

        await editor.type('S');

        expect(model.text).toBe('Just textS');
        expect(editor.text()).toBe('Just textS');
        expect(other.value()).toBe('Just text');
    });

    it('writes the drop-down item the user picks into the property with updateMode "immediate"', async () => {
        const { model, editor, other } = bindPlain(", updateMode: 'immediate', listItems: ['item 1', 'item 2', 'item 3'], buttonType: 'dropdown'");

        await editor.openDropDown();
        await editor.chooseItem(0);

        expect(editor.value()).toBe('item 1');
        expect(model.text).toBe('item 1');
        expect(other.value()).toBe('Just text');
    });

    it('keeps its value when the page changes the property', () => {
        const { model, editor } = bindPlain();

        model.text = 'new';
        model.textValue('changes something observable');

        expect(editor.value()).toBe('Just text');
    });
});
