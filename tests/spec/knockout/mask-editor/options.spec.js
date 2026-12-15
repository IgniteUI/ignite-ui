// The igEditorDisable binding on an igMaskEditor: an observable, which a check box with Knockout's
// `checked` binding drives as the user clicks it, disables and enables the editor.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { WIDGET, loadKnockoutMaskEditor } from './mask-editor.js';

const { $, ko } = await loadKnockoutMaskEditor();

afterEach(cleanViews);

describe('igEditorDisable binding on igMaskEditor', () => {
    it('disables and enables the editor as its observable changes', async () => {
        const model = { isDisabled: ko.observable(false) };
        const { editor: $editor, toggle } = bindView(model, `
            <input data-ref="editor" data-bind="igMaskEditor: { width: '200' }, igEditorDisable: isDisabled">
            <input data-ref="toggle" type="checkbox" data-bind="checked: isDisabled">`);
        const editor = boundEditor($editor, WIDGET);
        const disabledClass = $.ui.igMaskEditor.prototype.css.disabled;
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
        expect(editor.value()).toBe('42');
        expect(editor.text()).toBe('42');
    });
});
