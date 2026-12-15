// The igTextEditor Knockout binding's updateMode: "onChange" (the default) writes the value into the
// observable when the field loses the focus, "immediate" writes the text as the user types; both write
// a drop-down item the user picks. Any other updateMode is refused.
import { afterEach, describe, expect, it } from 'vitest';
import { click, press } from '#harness';
import { bindView, boundEditor, cleanViews, loadKnockoutTextEditor } from './text-editor.js';

const { $, ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

describe('igTextEditor Knockout binding: updateMode', () => {
    it.each([
        { label: 'no updateMode', options: '' },
        { label: 'updateMode "onChange"', options: ", updateMode: 'onChange'" },
        { label: 'updateMode "onchange"', options: ", updateMode: 'onchange'" },
    ])('with $label, writes the value into the observable when the field loses the focus, not while the user types', async ({ options }) => {
        const model = { textValue: ko.observable('Some Val') };
        const { editor: $editor, koText } = bindView(model, `
            <input data-ref="editor" data-bind="igTextEditor: { value: textValue, width: '160px'${options} }">
            <span data-ref="koText" data-bind="text: textValue"></span>`);
        const editor = boundEditor($editor);

        await editor.focus();
        await press('{Control>}a{/Control}');
        await editor.type('E6X');

        expect(editor.text()).toBe('E6X');
        expect(model.textValue()).toBe('Some Val');

        await editor.blur();

        expect(model.textValue()).toBe('E6X');
        expect(koText.text()).toBe('E6X');
        expect(editor.value()).toBe('E6X');
    });

    // #577: the binding does not set the editor's value from the observable while the user types.
    it('with updateMode "immediate", writes the text into the observable on every key and leaves the editor\'s value until the field loses the focus', async () => {
        const model = { textValue: ko.observable('Some Val') };
        const { editor: $editor, koText } = bindView(model, `
            <input data-ref="editor" data-bind="igTextEditor: { value: textValue, width: '160px', updateMode: 'immediate' }">
            <span data-ref="koText" data-bind="text: textValue"></span>`);
        const editor = boundEditor($editor);
        await editor.focus();
        await press('{Control>}a{/Control}{Backspace}');
        expect(model.textValue()).toBe('');

        for (const text of ['E', 'E6', 'E6X']) {
            await editor.type(text.at(-1));

            expect(model.textValue(), text).toBe(text);
            expect(koText.text(), text).toBe(text);
            expect(editor.text(), text).toBe(text);
            // The binding does not give the editor the value it wrote: the editor takes it on blur.
            expect(editor.value(), text).toBe('Some Val');
        }

        await editor.blur();

        expect(editor.value()).toBe('E6X');
        expect(model.textValue()).toBe('E6X');
    });

    it('with updateMode "immediate", shows a value the view model sets after the user typed', async () => {
        const model = { textValue: ko.observable('Some Val') };
        const { editor: $editor } = bindView(model, `<input data-ref="editor"
            data-bind="igTextEditor: { value: textValue, updateMode: 'immediate' }">`);
        const editor = boundEditor($editor);
        await editor.focus();
        await press('{End}');
        await editor.type('!');
        await editor.blur();
        expect(model.textValue()).toBe('Some Val!');

        model.textValue('Default Text');

        expect(editor.value()).toBe('Default Text');
        expect(editor.text()).toBe('Default Text');
    });

    it.each([
        { updateMode: 'immediate' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the drop-down item the user picks into the observable', async ({ updateMode }) => {
        const model = {
            textValue: ko.observable('Some Val'),
            updateMode,
            setDefaultText: () => model.textValue('Default Text'),
        };
        const { editor: $editor, reset } = bindView(model, `
            <input data-ref="editor" data-bind="igTextEditor: { value: textValue, width: 160, updateMode: updateMode,
                listItems: ['red', 'blue', 'yellow'], buttonType: 'dropdown' }">
            <button data-ref="reset" type="button" data-bind="click: setDefaultText">reset</button>`);
        const editor = boundEditor($editor);

        await editor.openDropDown();
        await editor.chooseItem(2);

        expect(model.textValue()).toBe('yellow');
        expect(editor.value()).toBe('yellow');

        await editor.openDropDown();
        await editor.chooseItem(0);

        expect(model.textValue()).toBe('red');
        expect(editor.value()).toBe('red');

        await click(reset);

        expect(editor.value()).toBe('Default Text');
        expect(editor.text()).toBe('Default Text');
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { textValue: ko.observable('Some Val') };

        expect(() => bindView(model, '<input data-ref="editor" data-bind="igTextEditor: { value: textValue, updateMode: \'none\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });
});
