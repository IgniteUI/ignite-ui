// The igCheckboxEditor Knockout binding and the checked state, in both directions: a click or Space on
// the box writes the new state into the view model (into the observable, or into the plain property
// that `data-bind` names), and the observable's changes check and uncheck the box, also what a form
// submits for it.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, boundCheckbox, cleanViews, loadKnockoutCheckbox } from './checkbox-editor.js';

const { ko } = await loadKnockoutCheckbox();

afterEach(cleanViews);

const TAGS = ['input', 'div', 'span'];

describe('igCheckboxEditor Knockout binding: checked', () => {
    it('registers the igCheckboxEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igCheckboxEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates a checkbox on a <%s> declared with data-bind, checked as the observable is', (tag) => {
        const model = { isChecked: ko.observable(true) };

        const { editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }"></${tag}>`);

        const cb = boundCheckbox(editor);
        expect(editor.igCheckboxEditor('instance')).toBeDefined();
        expect(cb.state()).toBe('checked');
    });

    it.each(TAGS)('writes the state into the observable when the user clicks the box or presses Space (on <%s>)', async (tag) => {
        const model = { isChecked: ko.observable(false) };
        const { editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }"></${tag}>`);
        const cb = boundCheckbox(editor);
        expect(model.isChecked()).toBe(false);

        await cb.click();
        expect(model.isChecked()).toBe(true);

        await cb.click();
        expect(model.isChecked()).toBe(false);

        await cb.pressSpace();
        expect(model.isChecked()).toBe(true);
        expect(cb.state()).toBe('checked');
    });

    it.each(TAGS)('checks and unchecks the box as the observable changes (on <%s>)', (tag) => {
        const model = { isChecked: ko.observable(false) };
        const { editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }"></${tag}>`);
        const cb = boundCheckbox(editor);

        model.isChecked(true);

        expect(cb.option('checked')).toBe(true);
        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe(true);

        model.isChecked(false);

        expect(cb.state()).toBe('unchecked');
        expect(cb.value()).toBe(false);
    });

    it('follows the observable both ways with a value option, and the form submits the value only while it is true', async () => {
        const model = { isChecked: ko.observable(false) };
        const { editor } = bindView(model, `<form><input data-ref="editor"
            data-bind="igCheckboxEditor: { checked: isChecked, value: 'Test', inputName: 'agree' }"></form>`);
        const cb = boundCheckbox(editor);
        expect(cb.formData()).toEqual([]);

        await cb.click();
        expect(model.isChecked()).toBe(true);
        expect(cb.formData()).toEqual([['agree', 'Test']]);

        await cb.click();
        expect(model.isChecked()).toBe(false);
        expect(cb.formData()).toEqual([]);

        model.isChecked(true);

        expect(cb.state()).toBe('checked');
        expect(cb.value()).toBe('Test');
        expect(cb.formData()).toEqual([['agree', 'Test']]);
    });

    it.each([
        { label: 'without', options: '' },
        { label: 'with', options: ", value: 'Test'" },
    ])('writes the state into the plain property of the view model that data-bind names, $label a value option', async ({ options }) => {
        const model = { isChecked: false, other: false };
        const { editor } = bindView(model, `<input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked${options} }">`);
        const cb = boundCheckbox(editor);

        await cb.click();
        expect(model.isChecked).toBe(true);

        await cb.click();
        expect(model.isChecked).toBe(false);
        expect(model.other).toBe(false);
    });

    it.each([
        { updateMode: 'onChange' },
        { updateMode: 'onchange' },
        { updateMode: 'immediate' },
    ])('writes the state into the observable at once with updateMode "$updateMode"', async ({ updateMode }) => {
        const model = { isChecked: ko.observable(false), updateMode };
        const { editor } = bindView(model, '<input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked, updateMode: updateMode }">');

        await boundCheckbox(editor).click();

        expect(model.isChecked()).toBe(true);
    });
});
