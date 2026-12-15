// An event handler of the view model given in the igPercentEditor binding (`valueChanged: handler`) is
// called as the editor's own event handler, next to the binding's handler that writes the value. The
// editor has the default displayFactor, 100: the user types the percentage, 120 for 1.2.
import { afterEach, describe, expect, it } from 'vitest';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindView, boundEditor, cleanViews, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';
import { WIDGET } from './percent-editor.js';

const { ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

/** An editor bound to the observable `customerTax` (100) with `valueChanged: onValueChanged` and `options`. */
function bindTax(options = '') {
    const changes = [];
    const model = { customerTax: ko.observable(100), onValueChanged: (event, ui) => changes.push(ui.newValue) };
    const { editor } = bindView(model, `<input data-ref="editor" data-bind="igPercentEditor: {
        value: customerTax, tabIndex: 1, buttonType: 'clear', valueChanged: onValueChanged${options} }">`);
    return { model, changes, editor: boundEditor(editor, WIDGET) };
}

describe('igPercentEditor Knockout binding: event handlers of the view model', () => {
    it.each([
        // In immediate mode the editor's value follows the text, so it changes with every key.
        { label: 'updateMode "immediate"', options: ", updateMode: 'immediate'", calls: [0.01, 0.12, 1.2] },
        { label: 'updateMode "onchange" (the default)', options: '', calls: [1.2] },
    ])('calls valueChanged when the user types and leaves the field, with $label', async ({ options, calls }) => {
        const { model, changes, editor } = bindTax(options);
        expect(editor.text()).toBe('10,000.00%');

        await editor.focus();
        await retype(editor, '120');
        await editor.blur();

        expect(changes).toEqual(calls);
        expect(model.customerTax()).toBe(1.2);
        expect(editor.text()).toBe('120.00%');
    });

    it('calls valueChanged when the user clears the field with the clear button and leaves it', async () => {
        const { model, changes, editor } = bindTax();

        await editor.focus();
        await editor.clear();
        await editor.blur();

        // Without allowNullValue, the cleared editor's value is 0.
        expect(changes).toEqual([0]);
        expect(model.customerTax()).toBe(0);
        expect(editor.text()).toBe('0.00%');
    });
});
