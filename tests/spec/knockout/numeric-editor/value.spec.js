// The igNumericEditor Knockout binding and the value of an observable: editors declared with `data-bind`
// on an <input>, a <div> and a <span> show it, and the view model, the other editors and Knockout's own
// bindings of the same observable follow the number the user enters in any of them; what the view model
// sets (a number, a number as text, null) shows in the editors.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { enterText } from '../../editors/numeric-editor/numeric-editor.js';
import {
    TAGS, bindSharedNumber, bindView, boundEditor, cleanViews, enterIntoInput, expectAllToHold, loadKnockoutNumericEditors,
} from './numeric-editor.js';

const { ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

describe('igNumericEditor Knockout binding: value', () => {
    it('registers the igNumericEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igNumericEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the value of the observable', (tag) => {
        const model = { numberValue: ko.observable(25) };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igNumericEditor: { value: numberValue, width: '160px' }"></${tag}>`);

        const editor = boundEditor($editor);
        expect($editor.igNumericEditor('instance')).toBeDefined();
        expect(editor.value()).toBe(25);
        expect(editor.text()).toBe('25');
    });

    it('writes the number the user enters into the observable, which the other editors and Knockout bindings of it show', async () => {
        const bound = bindSharedNumber({ value: 25, defaultValue: 27 });
        expectAllToHold(bound, 25, 'initially', { text: '25' });

        for (const [index, text, number] of [[0, '52', 52], [1, '15.3', 15.3], [2, '369', 369]]) {
            await enterText(bound.editors[index], text);

            const message = `after entering ${text} into the editor on <${TAGS[index]}>`;
            expect(bound.model.numberValue(), message).toBe(number);
            expectAllToHold(bound, number, message, { text });
        }
    });

    it('shows the number the view model sets', async () => {
        const bound = bindSharedNumber({ value: 25, defaultValue: 27 });
        await enterText(bound.editors[2], '369');

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(27);
        expectAllToHold(bound, 27, 'after the click binding set it', { text: '27' });
    });

    it('takes the number the user enters into an input with Knockout\'s value binding', async () => {
        const bound = bindSharedNumber({ value: 25, defaultValue: 27 });

        for (const [text, number] of [['236', 236], ['23.6', 23.6]]) {
            await enterIntoInput(bound.view.koValue, text);

            // Knockout's value binding writes the text; the editors' binding takes it as a number.
            expect(bound.model.numberValue(), `after entering ${text}`).toBe(text);
            expectAllToHold(bound, number, `after entering ${text} into the value binding`, { text });
        }
    });

    // #1078: the binding passes null on to the editor.
    it('holds null with allowNullValue while the observable is null, and the number the view model sets in between', () => {
        const model = { nullValue: ko.observable(null) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igNumericEditor: { value: nullValue, allowNullValue: true }">');
        const editor = boundEditor($editor);
        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');

        model.nullValue(23);

        expect(editor.value()).toBe(23);
        expect(editor.text()).toBe('23');

        model.nullValue(null);

        expect(editor.value()).toBeNull();
        expect(editor.text()).toBe('');
    });
});
