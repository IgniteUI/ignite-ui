// Options of an editor bound with the igPercentEditor Knockout binding: regional settings whose decimal
// and group separators are the other way round ("de"), for the number an input with Knockout's value
// binding enters; and the igEditorDisable binding, which an observable that a check box with
// Knockout's `checked` binding drives disables and enables the editor with. The editors have the
// default displayFactor, 100.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews, enterIntoInput, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';
import { WIDGET } from './percent-editor.js';

const { $, ko } = await loadKnockoutNumericEditors({ regional: ['de'] });

afterEach(cleanViews);

describe('igPercentEditor Knockout binding: regional settings', () => {
    it('shows the number an input with Knockout\'s value binding enters with the German separators and minDecimals', async () => {
        // 6.84: what the old page's first test had left in the observable.
        const model = { percentNumber: ko.observable(6.84), setDefaultPercentNumber: () => model.percentNumber(32) };
        const { editor: $editor, koValue, reset } = bindView(model, `
            <input data-ref="editor" data-bind="igPercentEditor: { value: percentNumber, width: 160, regional: 'de', minDecimals: 2 }">
            <input data-ref="koValue" data-bind="value: percentNumber">
            <button data-ref="reset" type="button" data-bind="click: setDefaultPercentNumber">reset</button>`);
        const editor = boundEditor($editor, WIDGET);
        expect(editor.displayValue()).toBe('684,00%');

        await enterIntoInput(koValue, '0.123');

        // The value binding writes the text, which the editors' binding takes as a number.
        expect(editor.value()).toBe(0.123);
        expect(editor.displayValue()).toBe('12,30%');
        expect(editor.text()).toBe('12,30%');

        await click(reset);

        expect(editor.value()).toBe(32);
        expect(editor.displayValue()).toBe('3.200,00%');
        expect(editor.text()).toBe('3.200,00%');

        await enterIntoInput(koValue, '');

        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
        expect(editor.text()).toBe('');
    });
});

describe('igEditorDisable binding on igPercentEditor', () => {
    it('disables and enables the editor as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igPercentEditor: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor, WIDGET);
        const disabledClass = $.ui.igPercentEditor.prototype.css.disabled;
        const expectDisabled = (disabled, message) => {
            expect(editor.option('disabled'), `${message}: the disabled option`).toBe(disabled);
            expect(editor.field().prop('disabled'), `${message}: the field`).toBe(disabled);
            expect(editor.field()[0].hasAttribute('disabled'), `${message}: the field's attribute`).toBe(disabled);
            expect(editor.container().hasClass(disabledClass), `${message}: the container`).toBe(disabled);
        };
        expectDisabled(false, 'initially');

        for (const [clicks, disabled] of [[1, true], [2, false], [3, true], [4, false]]) {
            await click(toggle);

            expect(model.isDisabled(), `after ${clicks} clicks`).toBe(disabled);
            expectDisabled(disabled, `after ${clicks} clicks`);
        }

        await editor.focus();
        await editor.type('42');
        await editor.blur();
        expect(editor.value()).toBe(0.42);
        expect(editor.text()).toBe('42.00%');
    });
});
