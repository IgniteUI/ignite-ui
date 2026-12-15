// The igPercentEditor Knockout binding and the value of an observable: editors declared with `data-bind`
// on an <input>, a <div> and a <span> show it, and the view model, the other editors and Knockout's own
// bindings of the same observable follow the number the user enters in any of them; what the view model
// sets (a number, a number as text, null) shows in the editors. An editor shows its value multiplied by
// its displayFactor, with the percent sign, while it does not have focus: the old page's editors on
// <input> and <span> have displayFactor 1 and minDecimals 3 ("32.000%" for 32), the one on <div> the
// default displayFactor 100 ("3,200.00%").
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { enterText } from '../../editors/numeric-editor/numeric-editor.js';
import { bindView, boundEditor, cleanViews, enterIntoInput, expectAllToHold, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';
import { SHARED_OPTIONS, SHARED_TEXTS_OF_32, WIDGET, bindSharedPercent, expectTexts } from './percent-editor.js';

const { ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

describe('igPercentEditor Knockout binding: value', () => {
    it('registers the igPercentEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igPercentEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each([
        { tag: 'input', text: '32.000%' },
        { tag: 'div', text: '3,200.00%' },
        { tag: 'span', text: '32.000%' },
    ])('creates an editor declared with data-bind on a <$tag>, with the value of the observable', ({ tag, text }) => {
        const model = { percentNumber: ko.observable(32) };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor"
            data-bind="igPercentEditor: { value: percentNumber, width: '160px'${SHARED_OPTIONS[tag]} }"></${tag}>`);

        const editor = boundEditor($editor, WIDGET);
        expect($editor.igPercentEditor('instance')).toBeDefined();
        expect(editor.value()).toBe(32);
        expect(editor.text()).toBe(text);
    });

    it.each([
        { tag: 'input', index: 0, text: '52', number: 52, texts: ['52.000%', '5,200.00%', '52.000%'] },
        // The editor on <div> has displayFactor 100: the user types the percentage, 15.3 for 0.153.
        { tag: 'div', index: 1, text: '15.3', number: 0.153, texts: ['0.153%', '15.30%', '0.153%'] },
        { tag: 'span', index: 2, text: '369', number: 369, texts: ['369.000%', '36,900.00%', '369.000%'] },
    ])('writes the number the user enters into the editor on <$tag> into the observable, which the other editors and Knockout bindings of it show', async ({ index, text, number, texts }) => {
        const bound = bindSharedPercent();
        expectAllToHold(bound, 32, 'initially');
        expectTexts(bound, SHARED_TEXTS_OF_32, 'initially');

        await enterText(bound.editors[index], text);

        expect(bound.model.numberValue()).toBe(number);
        expectAllToHold(bound, number, `after entering ${text}`);
        expectTexts(bound, texts, `after entering ${text}`);
    });

    it('shows the number the view model sets', async () => {
        const bound = bindSharedPercent();
        await enterText(bound.editors[2], '369');
        expect(bound.model.numberValue()).toBe(369);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the click binding set it');
        expectTexts(bound, SHARED_TEXTS_OF_32, 'after the click binding set it');
    });

    it.each([
        { text: '236', number: 236, texts: ['236.000%', '23,600.00%', '236.000%'] },
        { text: '23.6', number: 23.6, texts: ['23.600%', '2,360.00%', '23.600%'] },
        { text: '-26', number: -26, texts: ['-26.000%', '-2,600.00%', '-26.000%'] },
    ])('takes the number $text the user enters into an input with Knockout\'s value binding', async ({ text, number, texts }) => {
        const bound = bindSharedPercent();

        await enterIntoInput(bound.view.koValue, text);

        // Knockout's value binding writes the text; the editors' binding takes it as a number.
        expect(bound.model.numberValue()).toBe(text);
        expectAllToHold(bound, number, `after entering ${text} into the value binding`);
        expectTexts(bound, texts, `after entering ${text} into the value binding`);
    });

    // #1078: the binding passes null on to the editor.
    it('holds null with allowNullValue while the observable is null, and the number the view model sets in between', () => {
        const model = { nullValue: ko.observable(null) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igPercentEditor: { value: nullValue, allowNullValue: true }">');
        const editor = boundEditor($editor, WIDGET);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');

        model.nullValue(23);

        expect(editor.value()).toBe(23);
        expect(editor.text()).toBe('2,300.00%');

        model.nullValue(null);

        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});
