// The igDateEditor Knockout binding on a plain (not observable) property of the view model, here a date
// as text: the editor shows its date and writes the date the user types back into it, a Date, when the
// field loses the focus. Nothing tells Knockout of such a change, so another editor bound to the property
// keeps what it showed; and an editor on the property and an editor on an observable stay apart.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { loadKnockoutDateEditors, typeDate } from './date-editor.js';

const { ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

describe('igDateEditor Knockout binding: a plain property', () => {
    it('shows the property and writes the date the user types back into it when the field loses the focus, not while the user types', async () => {
        const model = { nonObservable: '11/17/2007' };
        const view = bindView(model, `
            <input data-ref="editor" data-bind="igDateEditor: { value: nonObservable, width: 160 }">
            <div><input data-ref="other" data-bind="igDateEditor: { value: nonObservable }"></div>`);
        const editor = boundEditor(view.editor, 'igDateEditor');
        const other = boundEditor(view.other, 'igDateEditor');
        expect(editor.value()).toEqual(new Date(2007, 10, 17));

        await typeDate(editor, '01/01/2009');

        expect(editor.text()).toBe('01/01/2009');
        expect(model.nonObservable).toBe('11/17/2007');

        await editor.blur();

        expect(editor.value()).toEqual(new Date(2009, 0, 1));
        expect(model.nonObservable).toEqual(new Date(2009, 0, 1));
        expect(ko.isObservable(model.nonObservable)).toBe(false);
        expect(other.value()).toEqual(new Date(2007, 10, 17));
    });

    it('stays apart from an editor bound to an observable when the value method or the view model sets a date', async () => {
        const model = {
            nonObservable: '11/17/2007',
            dateValue: ko.observable(new Date(2012, 11, 12)),
            setDefaultDate: () => model.dateValue(new Date('11/11/2011')),
        };
        const view = bindView(model, `
            <input data-ref="editor" data-bind="igDateEditor: { value: nonObservable, width: '160px' }">
            <input data-ref="observed" data-bind="igDateEditor: { value: dateValue, width: '160px' }">
            <button data-ref="reset" type="button" data-bind="click: setDefaultDate">reset</button>`);
        const editor = boundEditor(view.editor, 'igDateEditor');
        const observed = boundEditor(view.observed, 'igDateEditor');
        expect(editor.value()).toEqual(new Date(2007, 10, 17));

        editor.value('10/10/2010');

        expect(editor.value()).toEqual(new Date(2010, 9, 10));
        expect(observed.value()).toEqual(new Date(2012, 11, 12));
        expect(model.dateValue()).toEqual(new Date(2012, 11, 12));

        await click(view.reset);

        expect(observed.value()).toEqual(new Date(2011, 10, 11));
        expect(editor.value()).toEqual(new Date(2010, 9, 10));
        expect(model.nonObservable).toBe('11/17/2007');
    });
});
