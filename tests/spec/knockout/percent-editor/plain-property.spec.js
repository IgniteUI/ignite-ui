// The igPercentEditor Knockout binding on a plain (not observable) property of the view model: the
// editor shows its value and writes the number the user enters back into it, at the time its
// updateMode says. Nothing tells Knockout of such a change, so another editor bound to the property
// keeps what it showed, and a value the page sets the property to does not reach the editor. With the
// default displayFactor (100) the user types the percentage, "1" for 0.01.
import { afterEach, describe, expect, it } from 'vitest';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindView, boundEditor, cleanViews, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';
import { WIDGET } from './percent-editor.js';

await loadKnockoutNumericEditors();

afterEach(cleanViews);

/** Two editors bound to the plain property `property` (`start`): `editor` with `options`, `other` with none. */
function bindPlain({ property, start, options = '' }) {
    const model = { [property]: start };
    const view = bindView(model, `
        <input data-ref="editor" data-bind="igPercentEditor: { value: ${property}, width: 160${options} }">
        <div><input data-ref="other" data-bind="igPercentEditor: { value: ${property} }"></div>`);
    return { model, editor: boundEditor(view.editor, WIDGET), other: boundEditor(view.other, WIDGET) };
}

// The old page's plain properties and their editors: `nonObservable`, which its first test had set to
// 263, with the default displayFactor; `nonObservable2` (245) with displayFactor 1.
const DEFAULT_FACTOR = { label: 'the default displayFactor (100)', property: 'nonObservable', start: 263, options: '', startText: '26,300.00%' };
const FACTOR_1 = { label: 'displayFactor 1', property: 'nonObservable2', start: 245, options: ', displayFactor: 1', startText: '245.00%' };

describe('igPercentEditor Knockout binding: a plain property', () => {
    it.each([
        { ...DEFAULT_FACTOR, typed: '1', number: 0.01, text: '1.00%' },
        { ...FACTOR_1, typed: '255', number: 255, text: '255.00%' },
    ])('shows the property and writes the number back into it when the field loses the focus, not while the user types, with $label', async ({ property, start, options, startText, typed, number, text }) => {
        const { model, editor, other } = bindPlain({ property, start, options });
        expect(editor.value()).toBe(start);
        expect(editor.text()).toBe(startText);

        await editor.focus();
        await retype(editor, typed);

        expect(editor.text()).toBe(typed);
        expect(model[property]).toBe(start);

        await editor.blur();

        expect(model[property]).toBe(number);
        expect(editor.value()).toBe(number);
        expect(editor.text()).toBe(text);
        expect(other.value()).toBe(start);
    });

    it.each([
        { ...DEFAULT_FACTOR, keys: [['1', 0.01], ['5', 0.15]], text: '15.00%' },
        { ...FACTOR_1, keys: [['2', 2], ['5', 25], ['6', 256]], text: '256.00%' },
    ])('writes the number into the property on every key with updateMode "immediate", with $label', async ({ property, start, options, startText, keys, text }) => {
        const { model, editor, other } = bindPlain({ property, start, options: `${options}, updateMode: 'immediate'` });
        expect(editor.value()).toBe(start);
        expect(editor.text()).toBe(startText);
        await editor.focus();
        editor.setCaret(0, editor.text().length);

        for (const [key, number] of keys) {
            await editor.type(key);

            expect(model[property], `after typing ${key}`).toBe(number);
            expect(editor.value(), `after typing ${key}`).toBe(number);
        }

        await editor.blur();

        const [, number] = keys.at(-1);
        expect(model[property]).toBe(number);
        expect(editor.value()).toBe(number);
        expect(editor.text()).toBe(text);
        expect(other.value()).toBe(start);
    });

    it.each([
        { updateMode: 'onchange', options: '' },
        { updateMode: 'immediate', options: ", updateMode: 'immediate'" },
    ])('keeps the number it shows when the page sets the property, with updateMode "$updateMode"', async ({ options }) => {
        const { model, editor, other } = bindPlain({ ...DEFAULT_FACTOR, options });
        await editor.focus();
        await retype(editor, '1');
        await editor.blur();
        expect(model.nonObservable).toBe(0.01);

        model.nonObservable = 42;

        expect(editor.value()).toBe(0.01);
        expect(other.value()).toBe(263);

        // The binding's handlers run when the user enters and leaves the field; the editor still has
        // its number.
        await editor.focus();
        await editor.blur();

        expect(editor.value()).toBe(0.01);
        expect(editor.text()).toBe('1.00%');
        expect(other.value()).toBe(263);
    });
});
