// The igEditorDisable binding on a date picker bound with the igDatePicker Knockout binding: an observable
// that a check box with Knockout's `checked` binding drives disables and enables the picker.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { enterDate, loadKnockoutDateEditors } from '../date-editor/date-editor.js';

const { $, ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

describe('igEditorDisable binding on igDatePicker', () => {
    it('disables and enables the editor as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igDatePicker: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor, 'igDatePicker');
        const disabledClass = $.ui.igDatePicker.prototype.css.disabled;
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

        await enterDate(editor, '03/04/2019');
        expect(editor.value()).toEqual(new Date(2019, 2, 4));
    });
});
