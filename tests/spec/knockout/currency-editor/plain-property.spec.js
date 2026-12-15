// The igCurrencyEditor Knockout binding on a plain (not observable) property of the view model: the
// editor shows its value and writes the number the user enters back into it, at the time its
// updateMode says. Nothing tells Knockout of such a change, so another editor bound to the property
// keeps what it showed, and a value the page sets the property to does not reach the editor.
import { afterEach, describe, expect, it } from 'vitest';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindView, boundEditor, cleanViews, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';

await loadKnockoutNumericEditors();

afterEach(cleanViews);

/** Two editors bound to the plain property `nonObservable` (244): `editor` with `options`, `other` with none. */
function bindPlain(options = '') {
    const model = { nonObservable: 244 };
    const view = bindView(model, `
        <input data-ref="editor" data-bind="igCurrencyEditor: { value: nonObservable, width: 160${options} }">
        <div><input data-ref="other" data-bind="igCurrencyEditor: { value: nonObservable }"></div>`);
    return { model, editor: boundEditor(view.editor, 'igCurrencyEditor'), other: boundEditor(view.other, 'igCurrencyEditor') };
}

describe('igCurrencyEditor Knockout binding: a plain property', () => {
    it('shows the property and writes the number back into it when the field loses the focus, not while the user types', async () => {
        const { model, editor, other } = bindPlain();
        expect(editor.value()).toBe(244);
        expect(editor.text()).toBe('$244.00');

        await editor.focus();
        await retype(editor, '1');

        expect(editor.text()).toBe('1');
        expect(model.nonObservable).toBe(244);

        await editor.blur();

        expect(model.nonObservable).toBe(1);
        expect(editor.value()).toBe(1);
        expect(other.value()).toBe(244);
    });

    it('writes the number into the property on every key with updateMode "immediate"', async () => {
        const { model, editor, other } = bindPlain(", updateMode: 'immediate'");
        expect(editor.value()).toBe(244);
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        for (const [key, number] of [['1', 1], ['5', 15]]) {
            await editor.type(key);

            expect(model.nonObservable, `after typing ${key}`).toBe(number);
            expect(editor.value(), `after typing ${key}`).toBe(number);
        }

        await editor.blur();

        expect(model.nonObservable).toBe(15);
        expect(editor.value()).toBe(15);
        expect(other.value()).toBe(244);
    });

    it.each([
        { updateMode: 'onchange', options: '' },
        { updateMode: 'immediate', options: ", updateMode: 'immediate'" },
    ])('keeps the number it shows when the page sets the property, with updateMode "$updateMode"', async ({ options }) => {
        const { model, editor, other } = bindPlain(options);
        await editor.focus();
        await retype(editor, '1');
        await editor.blur();
        expect(model.nonObservable).toBe(1);

        model.nonObservable = 42;

        expect(editor.value()).toBe(1);
        expect(other.value()).toBe(244);

        // The binding's handlers run when the user enters and leaves the field; the editor still has
        // its number.
        await editor.focus();
        await editor.blur();

        expect(editor.value()).toBe(1);
        expect(editor.text()).toBe('$1.00');
        expect(other.value()).toBe(244);
    });
});
