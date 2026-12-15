// The igDatePicker Knockout binding on a plain (not observable) property of the view model, here a date
// as text: the picker shows its date and writes the date the user types back into it, a Date, when the
// field loses the focus. Nothing tells Knockout when the page changes such a property, so a date the page
// puts there afterwards does not reach the picker.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { loadKnockoutDateEditors, typeDate } from '../date-editor/date-editor.js';

const { ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

describe('igDatePicker Knockout binding: a plain property', () => {
    it('shows the property and writes the date the user types back into it when the field loses the focus, and does not show a date the page puts there afterwards', async () => {
        const model = { nonObservable: '11/17/2007' };
        const view = bindView(model, '<input data-ref="editor" data-bind="igDatePicker: { value: nonObservable, width: \'160px\' }">');
        const editor = boundEditor(view.editor, 'igDatePicker');
        expect(editor.value()).toEqual(new Date(2007, 10, 17));

        await typeDate(editor, '12/15/2017');

        expect(editor.text()).toBe('12/15/2017');
        expect(model.nonObservable).toBe('11/17/2007');

        await editor.blur();

        expect(editor.value()).toEqual(new Date(2017, 11, 15));
        expect(model.nonObservable).toEqual(new Date(2017, 11, 15));
        expect(ko.isObservable(model.nonObservable)).toBe(false);

        model.nonObservable = new Date('12/31/2017');

        expect(editor.value()).toEqual(new Date(2017, 11, 15));
        expect(editor.text()).toBe('12/15/2017');
    });
});
