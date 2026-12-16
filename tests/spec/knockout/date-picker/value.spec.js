// The igDatePicker Knockout binding and the date in an observable: date pickers declared with `data-bind`
// on an <input>, a <div> and a <span> show it, and the view model, the other pickers and Knockout's own
// bindings of the same observable follow the date the user types into any of them; the dates the view
// model sets show in all of them, and so does the date of the text the user enters into an input with
// Knockout's value binding of the observable; "/Date(-1)" and NaN leave a picker's value as it was.
//
// The binding is a copy of the igDateEditor binding, and these tests are those of its specs
// (../date-editor/value.spec.js) where the old pages of the two bindings did the same. Every expected
// date is built in the page, as a local date or an instant: the tests run in UTC on CI and in local time
// elsewhere.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { formatDate, localISOString } from '../../editors/date-editor/date-editor.js';
import { TAGS, bindView, boundEditor, cleanViews, enterIntoInput } from '../numeric-editor/numeric-editor.js';
import { bindSharedDate, enterDate, expectAllToHold, loadKnockoutDateEditors } from '../date-editor/date-editor.js';

const { ko } = await loadKnockoutDateEditors();

afterEach(cleanViews);

const WIDGET = 'igDatePicker';

/** The pickers' display format, en-US "date". */
const shown = (date) => formatDate(date, 'M/d/yyyy');

/** The date the old page's typing had left last, which none of its buttons sets: the shared view starts at it. */
const TYPED_LAST = new Date(2012, 3, 21);

/** `date` without its milliseconds: the date its text, `toString()`, reads as. */
const withoutMilliseconds = (date) => new Date(date.getTime() - date.getMilliseconds());

describe('igDatePicker Knockout binding: value', () => {
    it('registers the igDatePicker and igEditorDisable binding handlers', () => {
        expect(typeof ko.bindingHandlers.igDatePicker).toBe('object');
        expect(typeof ko.bindingHandlers.igEditorDisable).toBe('object');
    });

    it.each(TAGS)('creates an editor declared with data-bind on a <%s>, with the date of the observable', (tag) => {
        const model = { dateValue: ko.observable(new Date(2012, 11, 12)) };

        const { editor: $editor } = bindView(model, `<${tag} data-ref="editor" data-bind="igDatePicker: { value: dateValue, width: '160px' }"></${tag}>`);

        const editor = boundEditor($editor, WIDGET);
        expect($editor.igDatePicker('instance')).toBeDefined();
        expect(editor.value()).toEqual(new Date(2012, 11, 12));
        expect(editor.text()).toBe('12/12/2012');
    });

    it('writes the date the user types into the observable, which the other editors and Knockout bindings of it show', async () => {
        const bound = bindSharedDate({ widget: WIDGET, value: new Date(2012, 11, 12) });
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
    // "/Date(1224043200000)/", was never clicked.
    it.each([
        {
            label: 'a date made from its year, month and day',
            make: () => {
                const day = new Date('10/15/2008');
                return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 0, 0, 0, 0);
            },
            date: new Date(2008, 9, 15),
        },
        { label: 'a date made with Date.parse', make: () => new Date(Date.parse(new Date('10/10/2014'))), date: new Date(2014, 9, 10) },
        { label: 'a date made from a long string', make: () => new Date('Wed Dec 12 2012 00:00:00'), date: new Date(2012, 11, 12) },
        { label: 'a date made from a short string', make: () => new Date('11/11/2011'), date: new Date(2011, 10, 11) },
    ])('shows $label that the view model sets in every editor and Knockout binding of the observable', async ({ make, date }) => {
        const bound = bindSharedDate({ widget: WIDGET, value: TYPED_LAST, buttons: { setDate: make } });

        await click(bound.view.setDate);

        expect(bound.model.dateValue()).toEqual(date);
        expectAllToHold(bound, date, 'after the click binding set it', { text: shown(date) });
    });

    it('shows the current date and time that the view model sets in every editor and Knockout binding of the observable', async () => {
        const bound = bindSharedDate({ widget: WIDGET, value: TYPED_LAST, buttons: { setNow: () => new Date() } });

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

    // Knockout's value binding writes the text into the observable as it is, and the binding gives the
    // pickers the date the text reads as: a date's text, toString(), has no milliseconds.
    it.each([
        {
            label: 'a date with a time of day and milliseconds',
            make: () => {
                const day = new Date('05/15/2008');
                return new Date(day.getFullYear(), day.getMonth(), day.getDate(), 13, 45, 29, 10);
            },
            date: new Date(2008, 4, 15, 13, 45, 29),
        },
        { label: 'a date made with Date.parse', make: () => new Date(Date.parse(new Date('10/10/2014'))), date: new Date(2014, 9, 10) },
        { label: 'a date made from a short string', make: () => new Date('11/11/2011'), date: new Date(2011, 10, 11) },
    ])('shows the text of $label that the user enters into an input with Knockout\'s value binding of the observable in every editor and Knockout binding of it', async ({ make, date }) => {
        const bound = bindSharedDate({ widget: WIDGET, value: TYPED_LAST });
        const text = String(make());

        await enterIntoInput(bound.view.koValue, text);

        expect(bound.model.dateValue()).toBe(text);
        expectAllToHold(bound, date, `after the user entered ${text}`, { text: shown(date) });
    });

    it('shows the text of the current date and time that the user enters into an input with Knockout\'s value binding of the observable in every editor and Knockout binding of it', async () => {
        const bound = bindSharedDate({ widget: WIDGET, value: TYPED_LAST });
        const now = new Date();
        const text = String(now);

        await enterIntoInput(bound.view.koValue, text);

        expect(bound.model.dateValue()).toBe(text);
        expectAllToHold(bound, withoutMilliseconds(now), `after the user entered ${text}`, { text: shown(now) });
    });

    // "/Date(-1)" lacks the closing slash of the JSON date format ("/Date(ticks)/"), so the binding does not
    // read it as one; the Date constructor reads neither it nor NaN as a date. For either, the binding calls
    // value(undefined), which is the picker's getter, so the picker keeps its value.
    // The old test started from "", which the picker's value then is: the empty string, not null.
    it.each([
        { label: 'empty', value: '', expected: '', text: '', submitted: '' },
        {
            label: 'a date',
            value: new Date(2012, 11, 12),
            expected: new Date(2012, 11, 12),
            text: '12/12/2012',
            submitted: localISOString(new Date(2012, 11, 12)),
        },
    ])('keeps its value ($label) when the view model sets "/Date(-1)" or NaN', ({ value, expected, text, submitted }) => {
        const model = { invalidDate: ko.observable(value) };
        const { editor: $editor } = bindView(model, '<input data-ref="editor" data-bind="igDatePicker: { value: invalidDate, width: \'160px\' }">');
        const editor = boundEditor($editor, WIDGET);
        expect(editor.value(), 'initially').toStrictEqual(expected);

        for (const invalid of ['/Date(-1)', NaN]) {
            model.invalidDate(invalid);

            expect(editor.value(), `after ${invalid}`).toStrictEqual(expected);
            expect(editor.text(), `after ${invalid}: the field`).toBe(text);
            expect(editor.hiddenInput().val(), `after ${invalid}: the hidden input`).toBe(submitted);
        }
    });
});
