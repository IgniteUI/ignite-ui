// The igEditorDisable binding on an igCheckboxEditor, which a check box with Knockout's `checked`
// binding drives as the user clicks it, and the updateMode the igCheckboxEditor binding refuses.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundCheckbox, cleanViews, loadKnockoutCheckbox } from './checkbox-editor.js';

const { $, ko } = await loadKnockoutCheckbox();

afterEach(cleanViews);

/** Expects the checkbox to be disabled (`disabled` true) or enabled: its option, its value input and its box. */
function expectDisabled(cb, disabled) {
    const disabledClass = $.ui.igCheckboxEditor.prototype.css.disabled;
    expect(cb.option('disabled'), 'the disabled option').toBe(disabled);
    if (disabled) {
        expect(cb.valueInput()[0], 'the value input').toBeDisabled();
        expect(cb.box()[0], 'the box').toHaveClass(disabledClass);
    } else {
        expect(cb.valueInput()[0], 'the value input').toBeEnabled();
        expect(cb.box()[0], 'the box').not.toHaveClass(disabledClass);
    }
}

describe('igEditorDisable binding on igCheckboxEditor', () => {
    it('disables and enables the checkbox as its observable changes, and a disabled checkbox ignores clicks', async () => {
        const model = { isDisabled: ko.observable(false), isChecked: ko.observable(false) };
        const { editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const cb = boundCheckbox(editor);
        expectDisabled(cb, false);

        await click(toggle);

        expect(model.isDisabled()).toBe(true);
        expectDisabled(cb, true);
        // Playwright waits for a disabled control to be enabled before it clicks; the box only looks disabled.
        await click(cb.box(), { force: true });
        expect(model.isChecked()).toBe(false);
        expect(cb.state()).toBe('unchecked');

        await click(toggle);
        expectDisabled(cb, false);
        await click(toggle);
        expectDisabled(cb, true);
        await click(toggle);

        expect(model.isDisabled()).toBe(false);
        expectDisabled(cb, false);
        await cb.click();
        expect(model.isChecked()).toBe(true);
    });

    // #1168: the binding takes a plain value as well as an observable.
    it.each([
        { label: 'true', isDisabled: true },
        { label: 'false', isDisabled: false },
    ])('takes a plain $label', ({ isDisabled }) => {
        const model = { isDisabled };

        const { editor } = bindView(model, '<input data-ref="editor" data-bind="igCheckboxEditor: { checked: false }, igEditorDisable: isDisabled">');

        expectDisabled(boundCheckbox(editor), isDisabled);
    });
});

describe('igCheckboxEditor binding: updateMode', () => {
    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { isChecked: ko.observable(false) };

        expect(() => bindView(model, '<input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked, updateMode: \'None\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });
});
