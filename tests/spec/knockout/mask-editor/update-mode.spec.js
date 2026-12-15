// The igMaskEditor Knockout binding's updateMode: "onchange" (the default) writes the value into the
// observable when the field loses the focus. It is the only one the binding supports: "immediate" and
// any other updateMode are refused, each with an error of the editors' locale strings.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, cleanViews, expectAllToHold } from '../numeric-editor/numeric-editor.js';
import { bindSharedMask, loadKnockoutMaskEditor, retypeMask } from './mask-editor.js';

const { $, ko } = await loadKnockoutMaskEditor();

afterEach(cleanViews);

/**
 * The locale string `name` of the editors, checked to be a text that the other refusal's error,
 * `other`, does not contain: `toThrow` with a text passes for any error whose message contains it.
 */
function localeError(name, other) {
    const text = $.ig.Editor.locale[name];
    expect(text, name).toMatch(/\w/);
    expect($.ig.Editor.locale[other], `the text of ${other}`).not.toContain(text);
    return text;
}

describe('igMaskEditor Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onchange' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the value into the observable when the field loses the focus, not while the user types', async ({ updateMode }) => {
        // As on the old page, the editor with the updateMode has no inputMask: the default mask, ten
        // optional positions for any character. The other two have the mask "9&9&".
        const bound = bindSharedMask({ input: `, updateMode: '${updateMode}'` });
        const [editor] = bound.editors;
        expectAllToHold(bound, '8a6d', 'initially', { text: '8a6d' });
        await editor.focus();
        expect(editor.text()).toBe('8a6d______');

        await retypeMask(editor, '3k8m');

        expect(editor.text()).toBe('3k8m______');
        expect(bound.model.numberValue()).toBe('8a6d');
        expectAllToHold(bound, '8a6d', 'while the user types');

        await editor.blur();

        expect(bound.model.numberValue()).toBe('3k8m');
        expectAllToHold(bound, '3k8m', 'after the field lost the focus', { text: '3k8m' });
    });

    it.each([
        { label: 'an observable', property: 'maskValue' },
        { label: 'a plain property', property: 'nonObservable' },
    ])('throws the locale error for updateMode "immediate", which it does not support, bound to $label', ({ property }) => {
        const model = { maskValue: ko.observable('8a6d'), nonObservable: '8a6d' };
        const error = localeError('updateModeNotSupported', 'updateModeUnsupportedValue');

        expect(() => bindView(model, `<input data-ref="editor"
            data-bind="igMaskEditor: { value: ${property}, width: 160, updateMode: 'immediate' }">`)).toThrow(error);
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { maskValue: ko.observable('8a6d') };
        const error = localeError('updateModeUnsupportedValue', 'updateModeNotSupported');

        expect(() => bindView(model, `<input data-ref="editor"
            data-bind="igMaskEditor: { value: maskValue, width: '160px', updateMode: 'none' }">`)).toThrow(error);
    });
});
