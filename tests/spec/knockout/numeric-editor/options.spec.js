// Options of an editor bound with the igNumericEditor Knockout binding: regional settings whose decimal
// and group separators are the other way round ("de"), for the number an input with Knockout's value
// binding enters; and the igEditorDisable binding, which an observable that a check box with Knockout's
// `checked` binding drives disables and enables the editor with.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews, enterIntoInput, loadKnockoutNumericEditors } from './numeric-editor.js';

const { $, ko } = await loadKnockoutNumericEditors({ regional: ['de'] });

afterEach(cleanViews);

describe('igNumericEditor Knockout binding: regional settings', () => {
    it('shows the number an input with Knockout\'s value binding enters with the German separators and minDecimals', async () => {
        const model = { numberValue: ko.observable(25), setDefaultNumber: () => model.numberValue(27) };
        const { editor: $editor, koValue, reset } = bindView(model, `
            <input data-ref="editor" data-bind="igNumericEditor: { value: numberValue, width: 160, regional: 'de', minDecimals: 2 }">
            <input data-ref="koValue" data-bind="value: numberValue">
            <button data-ref="reset" type="button" data-bind="click: setDefaultNumber">reset</button>`);
        const editor = boundEditor($editor);

        await enterIntoInput(koValue, '0.123');

        // The value binding writes the text, which the editors' binding takes as a number; the editor
        // keeps maxDecimals (2) of it.
        expect(editor.value()).toBe(0.12);
        expect(editor.displayValue()).toBe('0,12');
        expect(editor.text()).toBe('0,12');

        await click(reset);

        expect(editor.value()).toBe(27);
        expect(editor.displayValue()).toBe('27,00');

        await enterIntoInput(koValue, '1234.5');

        expect(editor.value()).toBe(1234.5);
        expect(editor.displayValue()).toBe('1.234,50');

        await enterIntoInput(koValue, '');

        expect(editor.value()).toBe('');
        expect(editor.displayValue()).toBe('');
        expect(editor.text()).toBe('');
    });
});

describe('igEditorDisable binding on igNumericEditor', () => {
    it('disables and enables the editor as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igNumericEditor: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor);
        const disabledClass = $.ui.igNumericEditor.prototype.css.disabled;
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
        expect(editor.value()).toBe(42);
    });
});
