// The igTextEditor Knockout binding and the value of an observable: editors declared with `data-bind`
// on an <input>, a <div> and a <span> show it, and the view model, other editors and Knockout's own
// bindings of the same observable follow what the user enters in any of them, and what the view model
// sets (a text, nothing) shows in the editors.
import { afterEach, describe, expect, it } from 'vitest';
import { click, press } from '#harness';
import { clickOutside } from '../../editors/editors.js';
import { bindView, boundEditor, cleanViews, loadKnockoutTextEditor } from './text-editor.js';

const { ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

const TAGS = ['input', 'div', 'span'];

/**
 * A view model with the observable `textValue` and `setDefaultText`, which sets it to "Default Text",
 * bound to an editor on each of an <input>, a <div> and a <span>, an <input> with Knockout's `value`
 * binding, a <span> with its `text` binding and a button with its `click` binding.
 */
function bindSharedValue() {
    const model = {
        textValue: ko.observable('Some Val'),
        setDefaultText: () => model.textValue('Default Text'),
    };
    const view = bindView(model, `
        <input data-ref="input" data-bind="igTextEditor: { value: textValue, width: '160px' }">
        <div data-ref="div" data-bind="igTextEditor: { value: textValue, width: '160px' }"></div>
        <span data-ref="span" data-bind="igTextEditor: { value: textValue, width: '160px' }"></span>
        <input data-ref="koValue" data-bind="value: textValue">
        <span data-ref="koText" data-bind="text: textValue"></span>
        <button data-ref="reset" type="button" data-bind="click: setDefaultText">reset</button>`);
    const editors = TAGS.map((tag) => boundEditor(view[tag]));
    return { model, view, editors };
}

/** Expects the three editors and Knockout's `value` and `text` bindings to hold `value`. */
function expectAllToHold({ view, editors }, value, message) {
    editors.forEach((editor, index) => {
        expect(editor.value(), `${message}: the editor on <${TAGS[index]}>`).toBe(value);
        expect(editor.text(), `${message}: the field on <${TAGS[index]}>`).toBe(value);
    });
    expect(view.koValue.val(), `${message}: the value binding`).toBe(value);
    expect(view.koText.text(), `${message}: the text binding`).toBe(value);
}

describe('igTextEditor Knockout binding: value', () => {
    it('registers the igTextEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igTextEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the value of the observable', (tag) => {
        const model = { textValue: ko.observable('Some Val') };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igTextEditor: { value: textValue }"></${tag}>`);

        const editor = boundEditor($editor);
        expect($editor.igTextEditor('instance')).toBeDefined();
        expect(editor.value()).toBe('Some Val');
        expect(editor.text()).toBe('Some Val');
    });

    it('writes what the user enters into the observable, which the other editors and Knockout bindings of it show', async () => {
        const bound = bindSharedValue();
        expectAllToHold(bound, 'Some Val', 'initially');

        for (const [index, text] of ['New IV', 'New Div Value', 'New span Value'].entries()) {
            const editor = bound.editors[index];
            await editor.focus();
            await press('{Control>}a{/Control}');
            await editor.type(text);
            await editor.blur();

            expect(bound.model.textValue(), `after typing into the editor on <${TAGS[index]}>`).toBe(text);
            expectAllToHold(bound, text, `after typing into the editor on <${TAGS[index]}>`);
        }
    });

    it('shows the value the view model sets', async () => {
        const bound = bindSharedValue();

        await click(bound.view.reset);

        expect(bound.model.textValue()).toBe('Default Text');
        expectAllToHold(bound, 'Default Text', 'after the click binding set it');
    });

    it.each([
        { label: 'null', value: null },
        { label: 'an empty string', value: '' },
    ])('clears the editor when the view model sets $label', ({ value }) => {
        const model = { textValue: ko.observable('Some Val') };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igTextEditor: { value: textValue }">');
        const editor = boundEditor($editor);

        model.textValue(value);

        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });

    // Known bug KO-TEXT-UNDEFINED-VALUE, #2479 (tests/README.md): the binding calls value(undefined) on
    // the editor, which is the getter, so the editor keeps its value.
    it('clears the editor when the view model sets undefined', () => {
        const model = { textValue: ko.observable('Some Val') };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igTextEditor: { value: textValue }">');
        const editor = boundEditor($editor);

        model.textValue(undefined);

        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');
        expect(editor.hiddenInput().val()).toBe('');
    });

    it('takes the value the user enters into an input with Knockout\'s value binding', async () => {
        const bound = bindSharedValue();

        await click(bound.view.koValue);
        await press('{Control>}a{/Control}New Pesho');
        await clickOutside();

        expect(bound.model.textValue()).toBe('New Pesho');
        expectAllToHold(bound, 'New Pesho', 'after the value binding changed it');
    });
});
