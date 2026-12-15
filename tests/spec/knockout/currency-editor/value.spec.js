// The igCurrencyEditor Knockout binding and the value of an observable: editors declared with
// `data-bind` on an <input>, a <div> and a <span> show it, and the view model, the other editors and
// Knockout's own bindings of the same observable follow the number the user enters in any of them;
// what the view model sets (a number, a number as text, null) shows in the editors. An editor shows
// its value with the currency symbol and two decimal places while it does not have focus.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { enterText } from '../../editors/numeric-editor/numeric-editor.js';
import {
    TAGS, bindSharedNumber, bindView, boundEditor, cleanViews, enterIntoInput, expectAllToHold, loadKnockoutNumericEditors,
} from '../numeric-editor/numeric-editor.js';

const { ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

const WIDGET = 'igCurrencyEditor';

/** The shared view of the numeric editors' specs with igCurrencyEditor, starting at 32 as the old page did. */
const bindShared = (options) => bindSharedNumber({ widget: WIDGET, value: 32, defaultValue: 32, options });

describe('igCurrencyEditor Knockout binding: value', () => {
    it('registers the igCurrencyEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igCurrencyEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the value of the observable', (tag) => {
        const model = { currencyNumber: ko.observable(32) };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igCurrencyEditor: { value: currencyNumber, width: '160px' }"></${tag}>`);

        const editor = boundEditor($editor, WIDGET);
        expect($editor.igCurrencyEditor('instance')).toBeDefined();
        expect(editor.value()).toBe(32);
        expect(editor.text()).toBe('$32.00');
    });

    it.each([
        { tag: 'input', index: 0, text: '52', number: 52, display: '$52.00' },
        { tag: 'div', index: 1, text: '15.3', number: 15.3, display: '$15.30' },
        { tag: 'span', index: 2, text: '369', number: 369, display: '$369.00' },
    ])('writes the number the user enters into the editor on <$tag> into the observable, which the other editors and Knockout bindings of it show', async ({ index, text, number, display }) => {
        const bound = bindShared();
        expectAllToHold(bound, 32, 'initially', { text: '$32.00' });

        await enterText(bound.editors[index], text);

        expect(bound.model.numberValue()).toBe(number);
        expectAllToHold(bound, number, `after entering ${text}`, { text: display });
    });

    it('shows the number the view model sets', async () => {
        const bound = bindShared();
        await enterText(bound.editors[2], '369');
        expect(bound.model.numberValue()).toBe(369);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the click binding set it', { text: '$32.00' });
    });

    it.each([
        { text: '236', number: 236, display: '$236.00' },
        { text: '23.6', number: 23.6, display: '$23.60' },
        { text: '-26', number: -26, display: '-$26.00' },
    ])('takes the number $text the user enters into an input with Knockout\'s value binding', async ({ text, number, display }) => {
        const bound = bindShared();

        await enterIntoInput(bound.view.koValue, text);

        // Knockout's value binding writes the text; the editors' binding takes it as a number.
        expect(bound.model.numberValue()).toBe(text);
        expectAllToHold(bound, number, `after entering ${text} into the value binding`, { text: display });
    });

    // #1078: the binding passes null on to the editor.
    it('holds null with allowNullValue while the observable is null, and the number the view model sets in between', () => {
        const model = { nullValue: ko.observable(null) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igCurrencyEditor: { value: nullValue, allowNullValue: true }">');
        const editor = boundEditor($editor, WIDGET);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');

        model.nullValue(23);

        expect(editor.value()).toBe(23);
        expect(editor.text()).toBe('$23.00');

        model.nullValue(null);

        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});
