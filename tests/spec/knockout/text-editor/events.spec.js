// An event handler of the view model given in the igTextEditor binding (`valueChanged: handler`) is
// called as the editor's own event handler, next to the binding's handler that writes the value.
import { afterEach, describe, expect, it } from 'vitest';
import { press } from '#harness';
import { bindView, boundEditor, cleanViews, loadKnockoutTextEditor } from './text-editor.js';

const { ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

describe('igTextEditor Knockout binding: event handlers of the view model', () => {
    it.each([
        { label: 'an observable, updateMode "immediate"', value: () => ko.observable('Peter Sanders'), options: ", updateMode: 'immediate'" },
        { label: 'an observable, updateMode "onChange"', value: () => ko.observable('Peter Sanders'), options: '' },
        { label: 'a plain property', value: () => 'Peter Sanders', options: '' },
    ])('calls valueChanged when the user types and leaves the field, bound to $label', async ({ value, options }) => {
        const changes = [];
        const model = { customerName: value(), onValueChanged: (event, ui) => changes.push(ui.newValue) };
        const { editor: $editor } = bindView(model, `<input data-ref="editor" data-bind="igTextEditor: {
            value: customerName, tabIndex: 1, buttonType: 'clear', valueChanged: onValueChanged${options} }">`);
        const editor = boundEditor($editor);

        await editor.focus();
        await press('{End}');
        await editor.type('120');
        await editor.blur();

        expect(changes).toEqual(['Peter Sanders120']);
        expect(ko.unwrap(model.customerName)).toBe('Peter Sanders120');
    });

    it('calls valueChanged when the user clears the field with the clear button', async () => {
        const changes = [];
        const model = { customerName: ko.observable('Peter Sanders'), onValueChanged: (event, ui) => changes.push(ui.newValue) };
        const { editor: $editor } = bindView(model, `<input data-ref="editor" data-bind="igTextEditor: {
            value: customerName, buttonType: 'clear', valueChanged: onValueChanged }">`);
        const editor = boundEditor($editor);

        await editor.focus();
        await editor.clear();
        await editor.blur();

        expect(changes).toEqual(['']);
        expect(model.customerName()).toBe('');
    });
});
