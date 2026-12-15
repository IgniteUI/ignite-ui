// The igDateEditor Knockout binding and the date in an observable: editors declared with `data-bind` on
// an <input>, a <div> and a <span> show it, and the view model, the other editors and Knockout's own
// bindings of the same observable follow the date the user types into any of them; the dates the view
// model sets show in all of them, an instant in the JSON date format ("/Date(ticks)/") too, and text
// that is not a date leaves the editor's date as it was.
//
// Every expected date is built in the page, as a local date or an instant: the tests run in UTC on CI
// and in local time elsewhere.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { formatDate, localISOString } from '../../editors/date-editor/date-editor.js';
import { TAGS, bindView, boundEditor, cleanViews } from '../numeric-editor/numeric-editor.js';
import { bindSharedDate, enterDate, expectAllToHold, loadKnockoutDateEditors } from './date-editor.js';

const { ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

/** The editors' display format, en-US "date". */
const shown = (date) => formatDate(date, 'M/d/yyyy');

/** The date the old page's typing had left last, which none of its buttons sets: the shared view starts at it. */
const TYPED_LAST = new Date(2012, 3, 21);

describe('igDateEditor Knockout binding: value', () => {
    it('registers the igDateEditor and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igDateEditor).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the date of the observable', (tag) => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igDateEditor: { value: dateValue, width: '160px' }"></${tag}>`);

        const editor = boundEditor($editor, 'igDateEditor');
        expect($editor.igDateEditor('instance')).toBeDefined();
        expect(editor.value()).toEqual(new Date(2012, 11, 12));
        expect(editor.text()).toBe('12/12/2012');
    });

    it('writes the date the user types into the observable, which the other editors and Knockout bindings of it show', async () => {
        const bound = bindSharedDate({ value: new Date(2012, 11, 12) });
        expectAllToHold(bound, new Date(2012, 11, 12), 'initially', { text: '12/12/2012' });

        for (const [index, text, date] of [
            [0, '11/11/2012', new Date(2012, 10, 11)],
            [1, '09/25/2012', new Date(2012, 8, 25)],
            [2, '04/21/2012', new Date(2012, 3, 21)],
        ]) {
            await enterDate(bound.editors[index], text);

            const message = `after typing ${text} into the editor on <${TAGS[index]}>`;
            expect(bound.model.dateValue(), message).toEqual(date);
            expectAllToHold(bound, date, message, { text: shown(date) });
        }
    });

    // The click bindings of the old page, in the order it clicked them; the one that set the current date
    // and time, which it clicked last, has the test after this one. Its sixth, which set the JSON date
    // "/Date(1224043200000)/", was never clicked; that value has a test of its own below.
    it.each([
        {
            label: 'a date with a time of day and milliseconds',
            make: () => {
                const day = new Date('05/15/2008');
                return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 13, 45, 29, 10);
            },
            date: new Date(2008, 4, 15, 13, 45, 29, 10),
            toTheSecond: true,
        },
        { label: 'a date made with Date.parse', make: () => new Date(Date.parse(new Date('10/10/2014'))), date: new Date(2014, 9, 10) },
        { label: 'a date made from a long string', make: () => new Date('Wed Dec 12 2012 00:00:00'), date: new Date(2012, 11, 12) },
        { label: 'a date made from a short string', make: () => new Date('11/11/2011'), date: new Date(2011, 10, 11) },
    ])('shows $label that the view model sets in every editor and Knockout binding of the observable', async ({ make, date, toTheSecond }) => {
        const bound = bindSharedDate({ value: TYPED_LAST, buttons: { setDate: make } });

        await click(bound.view.setDate);

        expect(bound.model.dateValue()).toEqual(date);
        expectAllToHold(bound, date, 'after the click binding set it', { text: shown(date), toTheSecond });
    });

    it('shows the current date and time that the view model sets in every editor and Knockout binding of the observable', async () => {
        const bound = bindSharedDate({ value: TYPED_LAST, buttons: { setNow: () => new Date() } });

        const before = Date.now();
        await click(bound.view.setNow);
        const after = Date.now();

        // The page's clock cannot be stopped for a real click: while Vitest runs a browser action, it moves a
        // fake clock on. So the date is the one the click binding made, which must lie between the moments
        // before and after the click, and every editor and binding must show that date.
        const now = bound.model.dateValue();
        expect(now).toBeInstanceOf(Date);
        expect(now.getTime()).toBeGreaterThanOrEqual(before);
        expect(now.getTime()).toBeLessThanOrEqual(after);
        expectAllToHold(bound, now, 'after the click binding set it', { text: shown(now), toTheSecond: true });
    });

    // The binding reads the text with the Date constructor, gets an invalid date and calls value(undefined),
    // the editor's getter.
    it('keeps its date when the view model sets text that is not a date', () => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igDateEditor: { value: dateValue, width: 160 }">');
        const editor = boundEditor($editor, 'igDateEditor');

        model.dateValue('invaliddate');

        expect(editor.value()).toEqual(new Date(2012, 11, 12));
        expect(editor.text()).toBe('12/12/2012');
        expect(editor.hiddenInput().val()).toBe(localISOString(new Date(2012, 11, 12)));
    });

    it('shows the instant the view model sets in the JSON date format, and keeps it for one whose ticks are not a number', () => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igDateEditor: { value: dateValue }">');
        const editor = boundEditor($editor, 'igDateEditor');
        const instant = new Date(1224043200000);

        model.dateValue('/Date(1224043200000)/');

        expect(editor.value()).toEqual(instant);
        expect(editor.text()).toBe(shown(instant));

        model.dateValue('/Date("abc")/');

        expect(editor.value()).toEqual(instant);
        expect(editor.text()).toBe(shown(instant));
        expect(editor.hiddenInput().val()).toBe(localISOString(instant));
    });
});
