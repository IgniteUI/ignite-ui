// The igEditorDisable binding on an igTextEditor: an observable, which a check box with Knockout's
// `checked` binding drives as the user clicks it, disables and enables the editor; a plain value
// disables it or not once, and clicking a check box bound to that value changes nothing.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews, loadKnockoutTextEditor } from './text-editor.js';

const { $, ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

/** Expects the editor to be disabled (`disabled` true) or enabled: its option, its field and its container. */
function expectDisabled(editor, disabled) {
    const disabledClass = $.ui.igTextEditor.prototype.css.disabled;
    expect(editor.option('disabled'), 'the disabled option').toBe(disabled);
    if (disabled) {
        expect(editor.field()[0], 'the field').toBeDisabled();
        expect(editor.container()[0], 'the container').toHaveClass(disabledClass);
    } else {
        expect(editor.field()[0], 'the field').toBeEnabled();
        expect(editor.container()[0], 'the container').not.toHaveClass(disabledClass);
    }
}

describe('igEditorDisable binding on igTextEditor', () => {
    it('disables and enables the editor as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igTextEditor: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor);
        expectDisabled(editor, false);

        await click(toggle);

        expect(model.isDisabled()).toBe(true);
        expectDisabled(editor, true);

        await click(toggle);
        expectDisabled(editor, false);
        await click(toggle);
        expectDisabled(editor, true);
        await click(toggle);

        expect(model.isDisabled()).toBe(false);
        expectDisabled(editor, false);
        await editor.focus();
        await editor.type('typed');
        expect(editor.text()).toBe('typed');
    });

    // #1168: the binding takes a plain value as well as an observable.
    it.each([
        { label: 'false', isDisabled: false },
        { label: 'true', isDisabled: true },
    ])('takes a plain $label, which a check box bound to it does not change', async ({ isDisabled }) => {
        const model = { isDisabled };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igTextEditor: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor);
        expectDisabled(editor, isDisabled);

        await click(toggle);

        expect(model.isDisabled).toBe(!isDisabled);
        expectDisabled(editor, isDisabled);
    });
});
