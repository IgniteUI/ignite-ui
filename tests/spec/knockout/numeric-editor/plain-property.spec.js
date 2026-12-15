// The igNumericEditor Knockout binding on a plain (not observable) property of the view model: the
// editor shows its value and writes the number the user enters back into it, at the time its updateMode
// says. Nothing tells Knockout of such a change, so another editor bound to the property keeps what it
// showed.
import { afterEach, describe, expect, it } from 'vitest';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindView, boundEditor, cleanViews, loadKnockoutNumericEditors } from './numeric-editor.js';

await loadKnockoutNumericEditors();

afterEach(cleanViews);

/** Two editors bound to the plain property `nonObservable` (245): `editor` with `options`, `other` with none. */
function bindPlain(options = '') {
    const model = { nonObservable: 245 };
    const view = bindView(model, `
        <input data-ref="editor" data-bind="igNumericEditor: { value: nonObservable, width: 160${options} }">
        <div><input data-ref="other" data-bind="igNumericEditor: { value: nonObservable }"></div>`);
    return { model, editor: boundEditor(view.editor), other: boundEditor(view.other) };
}

describe('igNumericEditor Knockout binding: a plain property', () => {
    it('shows the property and writes the number back into it when the field loses the focus, not while the user types', async () => {
        const { model, editor, other } = bindPlain();
        expect(editor.value()).toBe(245);

        await editor.focus();
        await retype(editor, '255');

        expect(editor.text()).toBe('255');
        expect(model.nonObservable).toBe(245);

        await editor.blur();

        expect(model.nonObservable).toBe(255);
        expect(editor.value()).toBe(255);
        expect(other.value()).toBe(245);
    });

    it('writes the number into the property on every key with updateMode "immediate"', async () => {
        const { model, editor, other } = bindPlain(", updateMode: 'immediate'");
        expect(editor.value()).toBe(245);
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        for (const [key, number] of [['2', 2], ['5', 25], ['6', 256]]) {
            await editor.type(key);

            expect(model.nonObservable, `after typing ${key}`).toBe(number);
            expect(editor.value(), `after typing ${key}`).toBe(number);
        }

        await editor.blur();

        expect(model.nonObservable).toBe(256);
        expect(editor.value()).toBe(256);
        expect(other.value()).toBe(245);
    });
});
