// The igMaskEditor Knockout binding and the value of an observable: editors declared with `data-bind`
// on an <input>, a <div> and a <span> show it, and the view model, the other editors and Knockout's own
// bindings of the same observable follow the text the user enters in any of them; what the view model
// sets, and what the user types into an input with Knockout's value binding, shows in the editors.
// The editors have the mask "9&9&" and the default dataMode ("allText"), so their value is the text
// the user typed.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { TAGS, bindView, boundEditor, cleanViews, enterIntoInput, expectAllToHold } from '../numeric-editor/numeric-editor.js';
import { MASK, WIDGET, bindSharedMask, enterMask, loadKnockoutMaskEditor } from './mask-editor.js';

const { ko } = await loadKnockoutMaskEditor();

afterEach(cleanViews);

describe('igMaskEditor Knockout binding: value', () => {
    it('registers the igMaskEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igMaskEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the value of the observable', (tag) => {
        const model = { maskValue: ko.observable('8a6d') };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor"
            data-bind="igMaskEditor: { value: maskValue, inputMask: '${MASK}', width: '160px' }"></${tag}>`);

        const editor = boundEditor($editor, WIDGET);
        expect($editor.igMaskEditor('instance')).toBeDefined();
        expect(editor.option('inputMask')).toBe(MASK);
        expect(editor.value()).toBe('8a6d');
        expect(editor.text()).toBe('8a6d');
    });

    it('writes the text the user enters into the observable, which the other editors and Knockout bindings of it show', async () => {
        const bound = bindSharedMask();
        expectAllToHold(bound, '8a6d', 'initially', { text: '8a6d' });

        for (const [index, text] of [[0, '5g7s'], [1, '5s6d'], [2, '6a7b']]) {
            await enterMask(bound.editors[index], text);

            const message = `after entering ${text} into the editor on <${TAGS[index]}>`;
            expect(bound.model.numberValue(), message).toBe(text);
            expectAllToHold(bound, text, message, { text });
        }
    });

    it('shows the text the view model sets', async () => {
        const bound = bindSharedMask();
        await enterMask(bound.editors[2], '6a7b');

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe('9f2s');
        expectAllToHold(bound, '9f2s', 'after the click binding set it', { text: '9f2s' });
    });

    it('takes the text the user enters into an input with Knockout\'s value binding', async () => {
        const bound = bindSharedMask();

        await enterIntoInput(bound.view.koValue, '4x1z');

        expect(bound.model.numberValue()).toBe('4x1z');
        expectAllToHold(bound, '4x1z', 'after entering 4x1z into the value binding', { text: '4x1z' });
    });
});
