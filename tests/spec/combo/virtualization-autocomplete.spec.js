// igCombo autoComplete: typing completes the text with the rest of the first item that starts with
// it, and selects the completed part, so the next key replaces it. With single and multiple
// selection, and with caseSensitive. Every text is typed with the keyboard into a fresh combo.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { comboParts, createCombo, selectedTexts, typeText } from './combo.js';
import { firstNames } from './data.js';
import { selectionOnKeyUp } from './virtualization.js';

await loadIgnite({ modules: ['igCombo'] });

/** The field's text and its selected part as `[start, end]`. */
function fieldState($combo) {
    const field = comboParts($combo).input()[0];
    return { text: field.value, selection: [field.selectionStart, field.selectionEnd] };
}

describe('igCombo autoComplete with single selection', () => {
    // Three names start with "M", two of them with "Mi".
    const NAMES = ['John', 'Mary', 'Bob', 'Tom', 'Mike', 'Michael', 'Michele'];

    function namesCombo() {
        return createCombo({ dataSource: NAMES.map((Name, index) => ({ ID: index + 1, Name })), textKey: 'Name', valueKey: 'ID', autoComplete: true });
    }

    it('completes the typed text with the rest of the matching item, selected, and keeps the typed letters', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 't');

        expect(fieldState($combo)).toEqual({ text: 'tom', selection: [1, 3] });
        expect(window.getSelection().toString()).toBe('om');
        expect(selectedTexts($combo)).toEqual(['Tom']);
    });

    it('does not complete a text that no item starts with', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 'Tx');

        expect(fieldState($combo)).toEqual({ text: 'Tx', selection: [2, 2] });
        expect(selectedTexts($combo)).toEqual([]);
    });

    it.each([
        ['M', 'Mary', [1, 4]],
        ['Mi', 'Mike', [2, 4]],
    ])('completes "%s" with the first of the items that start with it', async (typed, text, selection) => {
        const $combo = await namesCombo();

        await typeText($combo, typed);

        expect(fieldState($combo)).toEqual({ text, selection });
        expect(selectedTexts($combo)).toEqual([text]);
    });

    it('keeps the completed text and puts the caret at its end on Right Arrow', async () => {
        const $combo = await namesCombo();
        await typeText($combo, 'Mi');

        const caret = selectionOnKeyUp(comboParts($combo).input()[0]);
        await press('{ArrowRight}');

        expect(await caret).toEqual([4, 4]);
        expect(comboParts($combo).text()).toBe('Mike');
        expect(selectedTexts($combo)).toEqual(['Mike']);
    });

    it('keeps the completed text and puts the caret after the typed letters on Left Arrow', async () => {
        const $combo = await namesCombo();
        await typeText($combo, 'M');

        const caret = selectionOnKeyUp(comboParts($combo).input()[0]);
        await press('{ArrowLeft}');

        expect(await caret).toEqual([1, 1]);
        expect(comboParts($combo).text()).toBe('Mary');
        expect(selectedTexts($combo)).toEqual(['Mary']);
    });
});

describe('igCombo autoComplete with multiSelection', () => {
    // John, Mary, Bob, Tom, Stewerd, David, Anna, Hana, Betty; the item separator is ", ".
    function namesCombo() {
        return createCombo({ dataSource: firstNames(), textKey: 'Name', valueKey: 'ID', autoComplete: true, multiSelection: { enabled: true } });
    }

    it('completes the typed text without selecting the item', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 'a');

        expect(fieldState($combo)).toEqual({ text: 'anna', selection: [1, 4] });
        expect(selectedTexts($combo)).toEqual([]);
    });

    // Bug 194604: a text that ends with part of the item separator was completed.
    it.each(['a,', 'Anna,'])('does not complete "%s", which ends with part of the item separator', async (typed) => {
        const $combo = await namesCombo();

        await typeText($combo, typed);

        expect(fieldState($combo)).toEqual({ text: typed, selection: [typed.length, typed.length] });
    });

    it('selects the completed item when the whole item separator is typed after it', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 'a, ');

        expect(fieldState($combo)).toEqual({ text: 'Anna, ', selection: [6, 6] });
        expect(selectedTexts($combo)).toEqual(['Anna']);
    });

    it('completes the text after the item separator', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 'Anna, B');

        expect(fieldState($combo)).toEqual({ text: 'Anna, Bob', selection: [7, 9] });
        expect(selectedTexts($combo)).toEqual(['Anna']);
    });
});

describe('igCombo autoComplete with caseSensitive', () => {
    function namesCombo() {
        return createCombo({ dataSource: firstNames(), textKey: 'Name', valueKey: 'ID', autoComplete: true, caseSensitive: true });
    }

    it.each([
        ['b', 'b', [1, 1], []],
        ['B', 'Bob', [1, 3], ['Bob']],
        ['Bo', 'Bob', [2, 3], ['Bob']],
        ['BO', 'BO', [2, 2], []],
    ])('completes "%s" only with an item that starts with it in the same case', async (typed, text, selection, selected) => {
        const $combo = await namesCombo();

        await typeText($combo, typed);

        expect(fieldState($combo)).toEqual({ text, selection });
        expect(selectedTexts($combo)).toEqual(selected);
    });
});
