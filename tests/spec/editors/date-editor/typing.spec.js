// igDateEditor: typing into its edit text. The mask takes digits only where they make a date (a
// month's first digit above 1 moves on to its second position) and A or P for AM and PM; what the
// format leaves out comes from the value, or from today when it is empty; Backspace and Delete clear
// positions, and AM or PM as a whole.
import { describe, expect, it } from 'vitest';
import { fill, press, trigger } from '#harness';
import { createEditor } from '../editors.js';
import { loadDateEditors, localISOString, TODAY } from './date-editor.js';

await loadDateEditors({ today: TODAY });

/** Focuses the editor, puts the caret at the start of its field and types `text`. */
async function typeFromStart(editor, text) {
    await editor.focus();
    editor.setCaret(0);
    await editor.type(text);
}

describe('igDateEditor typing', () => {
    it('takes a typed date over the one it shows', async () => {
        const editor = createEditor('igDateEditor', {
            value: new Date(Date.UTC(2017, 0, 10, 15, 18, 56, 1)),
            dateInputFormat: 'MM/dd/yyyy HH:mm:ss:fff',
            displayTimeOffset: 0,
        });
        expect(editor.displayValue()).toBe('01/10/2017 15:18:56:001');

        await typeFromStart(editor, '12/09/2006 14:25:44:112');
        await editor.blur();

        expect(editor.displayValue()).toBe('12/09/2006 14:25:44:112');
        expect(editor.value()).toEqual(new Date(Date.UTC(2006, 11, 9, 14, 25, 44, 112)));
    });

    // Each text is typed from the start of the field, and the editor loses focus after each.
    it.each([
        ['HH', ['9', 'a', '12'], ['09', '09', '12']],
        ['hh', ['9', 'a', '01'], ['09', '09', '01']],
        // A format with AM or PM and no hours: the date is today at midnight, which is AM.
        ['tt', ['1', 'P', 'A'], ['', 'AM', 'AM']],
        ['mm', ['9', 'a', '12'], ['09', '09', '12']],
        ['ss', ['9', 'a', '12'], ['09', '09', '12']],
        ['ff', ['r', '9', '12'], ['', '90', '12']],
        // A digit that cannot start a month or a day goes into the field's second position.
        ['MM/dd/yyyy', ['999'], ['09/09/2009']],
        ['MM/dd/yyyy HH:mm:ss:fff', ['999999999999'], ['09/09/9999 09:09:09:999']],
        // Typing that stops before AM or PM leaves it as it was.
        ['dd,MM,yyyy hh:m:ss ff tt', ['30,10,2016 10:25:56 12 PM', '30,10,2016 10:25:56 10'], ['30,10,2016 10:25:56 12 PM', '30,10,2016 10:25:56 10 PM']],
        ['dd,MM,yyyy hh:mm:ss fff tt', ['30,10,2016 10:25:56 12', '30,10,2016 10:25:56 112 PM'], ['30,10,2016 10:25:56 120 AM', '30,10,2016 10:25:56 112 PM']],
        // An hour past 12 keeps its second digit, and a letter other than A or P leaves AM or PM empty.
        ['dd,MM,yyyy hh:mm:ss fff tt', ['432016 17:17:17 999 S'], ['04,03,2016 07:17:17 999 AM']],
    ])('in the format %s, shows %j typed into an empty editor as %j', async (dateInputFormat, typed, shown) => {
        const editor = createEditor('igDateEditor', { dateInputFormat });

        const texts = [];
        for (const text of typed) {
            await typeFromStart(editor, text);
            await editor.blur();
            texts.push(editor.displayValue());
        }

        expect(texts).toEqual(shown);
    });

    // What the format leaves out comes from the value; in an empty editor, the date is today and the
    // time midnight. With enableUTCDates the editor submits the date in UTC.
    const value = new Date(2016, 9, 30, 1, 59, 56, 599);
    it.each([
        // options, its value (set: the value above), typed, value after; TODAY is 12 April 2017
        [{ dateInputFormat: 'MM/dd/yyyy' }, 'empty', '0615', new Date(2017, 5, 15)],
        [{ dateInputFormat: 'MM/dd/yyyy', enableUTCDates: true }, 'set', '0615', new Date(2016, 5, 15, 1, 59, 56, 599)],
        [{ dateInputFormat: 'time' }, 'empty', '0615', new Date(2017, 3, 12, 6, 15)],
        [{ dateInputFormat: 'time' }, 'set', '0615', new Date(2016, 9, 30, 6, 15, 56, 599)],
        [{ dateInputFormat: 'timeLong' }, 'empty', '0615', new Date(2017, 3, 12, 6, 15)],
        [{ dateInputFormat: 'timeLong' }, 'set', '0615', new Date(2016, 9, 30, 6, 15, 56, 599)],
        [{ dateDisplayFormat: 'MM/dd/yyyy h:m' }, 'empty', '0615', new Date(2017, 5, 15)],
        [{ dateDisplayFormat: 'MM/dd/yyyy h:m', enableUTCDates: true }, 'set', '0615', new Date(2016, 5, 15, 1, 59, 56, 599)],
        [{ dateInputFormat: 'MM/dd' }, 'empty', '06', new Date(2017, 5, 12)],
        [{ dateInputFormat: 'MM/dd', enableUTCDates: true }, 'set', '06', new Date(2016, 5, 30, 1, 59, 56, 599)],
        [{ dateInputFormat: 'H' }, 'empty', '07', new Date(2017, 3, 12, 7)],
        [{ dateInputFormat: 'H' }, 'set', '07', new Date(2016, 9, 30, 7, 59, 56, 599)],
        [{ dateInputFormat: 'hh:mm' }, 'empty', '07', new Date(2017, 3, 12, 7)],
        [{ dateInputFormat: 'hh:mm' }, 'set', '07', new Date(2016, 9, 30, 7, 59, 56, 599)],
        [{ dateInputFormat: 'yyyy/MM/dd HH:mm:ss:fff' }, 'empty', '2010', new Date(2010, 3, 12)],
        [{ dateInputFormat: 'yyyy/MM/dd HH:mm:ss:fff', enableUTCDates: true }, 'set', '2010', new Date(2010, 9, 30, 1, 59, 56, 599)],
    ])('with %j and its value %s, takes %s typed from the start', async (options, initial, typed, after) => {
        const editor = createEditor('igDateEditor', { ...options, value: initial === 'set' ? value : null });

        await typeFromStart(editor, typed);
        await editor.blur();

        expect(editor.value()).toEqual(after);
        expect(editor.hiddenInput().val()).toBe(options.enableUTCDates ? after.toISOString() : localISOString(after));
    });

    // #1853: on Android the keyboard puts text into the field without key events, unmasked.
    it('takes digits put into the field without key events as the positions of its mask', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'dateTime', value: new Date(2017, 7, 18, 18, 6) });

        await fill(editor.field(), '010120180000');
        await editor.blur();

        expect(editor.displayValue()).toBe('1/1/2018 12:00 AM');
        expect(editor.value()).toEqual(new Date(2018, 0, 1));
    });

    it('keeps its text and value when an IME composition gives it text that is not a date', async () => {
        const value = new Date(2015, 4, 1);
        const editor = createEditor('igDateEditor', { value });
        await editor.focus();
        editor.setCaret(0, 5);

        // Composition events come only from an IME, which real input cannot drive; they are synthetic.
        trigger(editor.field(), 'compositionstart');
        editor.field().val('あいうえお');
        editor.setCaret(5);
        trigger(editor.field(), 'compositionupdate');
        trigger(editor.field(), 'compositionend');

        // The editor handles the end of the composition on a timer.
        await expect.poll(() => editor.text()).toBe('05/01/2015');
        expect(editor.selection()).toEqual({ start: 0, end: 10 });
        await editor.blur();
        expect(editor.value()).toEqual(value);
    });
});

describe('igDateEditor isValid while it has focus', () => {
    it('is valid with a part of a date typed, and not with none', async () => {
        const editor = createEditor('igDateEditor', { dateInputFormat: 'yyyy/MM/dd' });
        await editor.focus();
        expect(editor.text()).toBe('____/__/__');
        expect(editor.call('isValid')).toBe(false);

        await editor.type('2012');
        expect(editor.text()).toBe('2012/__/__');
        expect(editor.call('isValid')).toBe(true);

        editor.setCaret(0, 10);
        await press('{Backspace}');
        expect(editor.text()).toBe('____/__/__');
        expect(editor.call('isValid')).toBe(false);

        await editor.type('20121010');
        await editor.blur();
        expect(editor.call('isValid')).toBe(true);
        expect(editor.value()).toEqual(new Date(2012, 9, 10));
    });
});

describe('igDateEditor Backspace and Delete', () => {
    // The format M/d/yyyy tt has the edit text "__/__/____ __".
    it.each([
        // text, selection, key, text after, caret after
        ['11/12/1112 AM', [0, 13], '{Backspace}', '__/__/____ __', 0],
        ['11/12/1112 AM', [5], '{Backspace}', '11/1_/1112 AM', 4],
        ['11/12/1112 AM', [5], '{Backspace}{Backspace}', '11/__/1112 AM', 3],
        // Backspace after or inside AM or PM clears it as a whole.
        ['11/12/1112 AM', [13], '{Backspace}', '11/12/1112 __', 11],
        ['11/12/2345 AM', [12], '{Backspace}', '11/12/2345 __', 11],
        ['10/10/1010 PM', [0, 13], '{Delete}', '__/__/____ __', 13],
        ['11/12/1112 AM', [3], '{Delete}', '11/_2/1112 AM', 4],
        ['11/12/1112 AM', [3], '{Delete}{Delete}', '11/__/1112 AM', 5],
        // Delete does nothing at the end.
        ['11/12/1112 AM', [13], '{Delete}', '11/12/1112 AM', 13],
        // Delete before or inside AM or PM clears it as a whole.
        ['11/12/1112 AM', [11], '{Delete}', '11/12/1112 __', 13],
        ['11/12/2345 AM', [12], '{Delete}', '11/12/2345 __', 13],
    ])('turns %s with the selection %j into %s with %s', async (text, [start, end = start], keys, after, caret) => {
        const editor = createEditor('igDateEditor', { value: new Date(), dateInputFormat: 'M/d/yyyy tt' });
        await editor.focus();
        // Backspace with all the text selected empties the field; then the text is typed.
        await press('{Backspace}');
        await editor.type(text.replace(/\D/g, '') + text.slice(-2, -1));
        expect(editor.text()).toBe(text);

        editor.setCaret(start, end);
        await press(keys);

        expect(editor.text()).toBe(after);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });
});
