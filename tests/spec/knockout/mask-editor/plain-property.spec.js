// The igMaskEditor Knockout binding on a plain (not observable) property of the view model: the editor
// shows its value and writes the text the user enters back into it when the field loses the focus.
// Nothing tells Knockout of such a change, so another editor bound to the property keeps what it
// showed, and a value the page sets the property to does not reach the editor. The editors have the
// default mask, ten optional positions for any character.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { WIDGET, enterMask, loadKnockoutMaskEditor, retypeMask } from './mask-editor.js';

await loadKnockoutMaskEditor();

afterEach(cleanViews);

/** Two editors bound to the plain property `nonObservable` ("8a6d"): `editor`, as on the old page, and `other`. */
function bindPlain() {
    const model = { nonObservable: '8a6d' };
    const view = bindView(model, `
        <input data-ref="editor" data-bind="igMaskEditor: { value: nonObservable, width: 160 }">
        <div><input data-ref="other" data-bind="igMaskEditor: { value: nonObservable }"></div>`);
    return { model, editor: boundEditor(view.editor, WIDGET), other: boundEditor(view.other, WIDGET) };
}

describe('igMaskEditor Knockout binding: a plain property', () => {
    it('shows the property and writes the text back into it when the field loses the focus, not while the user types', async () => {
        const { model, editor, other } = bindPlain();
        expect(editor.value()).toBe('8a6d');
        expect(editor.text()).toBe('8a6d');

        await editor.focus();
        await retypeMask(editor, '1');

        expect(editor.text()).toBe('1_________');
        expect(model.nonObservable).toBe('8a6d');

        await editor.blur();

        expect(model.nonObservable).toBe('1');
        expect(editor.value()).toBe('1');
        expect(editor.text()).toBe('1');
        expect(other.value()).toBe('8a6d');
    });

    it('keeps its value when the page sets the property', async () => {
        const { model, editor, other } = bindPlain();
        await enterMask(editor, '1');
        expect(model.nonObservable).toBe('1');

        model.nonObservable = 42;

        expect(editor.value()).toBe('1');
        expect(other.value()).toBe('8a6d');

        // Entering and leaving the field changes no value, so the binding writes nothing over the page's.
        await editor.focus();
        await editor.blur();

        expect(editor.value()).toBe('1');
        expect(editor.text()).toBe('1');
        expect(model.nonObservable).toBe(42);
    });
});
