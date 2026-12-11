// igMaskEditor: typing into the mask: what each filter flag lets through, where the caret goes,
// literals, case conversion, Backspace and Delete, and the events typing fires.
import { describe, expect, it } from 'vitest';
import { press, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

/** Focuses the empty editor with the caret at the start (`selectionOnFocus: 'atStart'`). */
async function emptyEditor(inputMask, options = {}) {
    const editor = createEditor('igMaskEditor', { inputMask, selectionOnFocus: 'atStart', ...options });
    await editor.focusWithKeyboard();
    expect(editor.selection()).toEqual({ start: 0, end: 0 });
    return editor;
}

describe('igMaskEditor typing', () => {
    it('fills one position per key and moves the caret past it, then takes the text as its value on blur', async () => {
        const editor = await emptyEditor(undefined, { excludeKeys: '~!@#$%^&*(){}[]\\\'*"' });
        const steps = [];

        for (const key of 'a!b@c') {
            await editor.type(key);
            steps.push([key, editor.text(), editor.selection().start]);
        }

        // The default mask is ten C flags (any character, optional); excludeKeys keeps ! and @ out.
        expect(steps).toEqual([
            ['a', 'a_________', 1],
            ['!', 'a_________', 1],
            ['b', 'ab________', 2],
            ['@', 'ab________', 2],
            ['c', 'abc_______', 3],
        ]);
        expect(editor.value()).toBe('');

        await editor.blur();

        expect(editor.text()).toBe('abc');
        expect(editor.displayValue()).toBe('abc');
        expect(editor.value()).toBe('abc');
    });

    // Each flag lets through only its characters, and the caret stays where it is for a key it
    // rejects. #364: a digit position after > took letters.
    it.each([
        // mask, typed, text, caret, value after blur
        ['CCC', '1a-', '1a-', 3, '1a-'],
        ['&&', 'x1', 'x1', 2, 'x1'],
        ['aaa', 'b-2', 'b2_', 2, 'b2'],
        ['AAA', '-x9', 'x9_', 2, ''],
        ['???', '1q', 'q__', 1, 'q'],
        ['LLL', 'z9y', 'zy_', 2, ''],
        ['999', 'a5', '5__', 1, '5'],
        ['000', 'x7 8', '78_', 2, ''],
        ['###', 'Va+2', '+2_', 2, '+2'],
        ['>00', 'nn', '__', 0, ''],
        ['>00', '12', '12', 2, '12'],
        ['<00', 'nn', '__', 0, ''],
        ['<00', '12', '12', 2, '12'],
    ])('with the mask %s, turns typed %s into %s with the caret at %i', async (mask, typed, text, caret, value) => {
        const editor = await emptyEditor(mask);

        await editor.type(typed);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });

        // An entry that leaves a required position empty is reverted to the last valid value, none.
        await editor.blur();
        expect(editor.value()).toBe(value);
    });

    // A literal is skipped: a key typed in front of one fills the next position after it.
    it.each([
        ['00-00', 0, '1234', '12-34', 5],
        ['CCR00', 2, '2', '__R2_', 4],
        ['(000) 000', 0, '123456', '(123) 456', 9],
        // An escaped flag is a literal: \0 is the character 0.
        ['\\00-0', 0, '12', '01-2', 4],
        ['00-\\0000', 0, '12345', '12-0345', 7],
    ])('with the mask %s and the caret at %i, turns typed %s into %s with the caret at %i', async (mask, from, typed, text, caret) => {
        const editor = await emptyEditor(mask);
        editor.setCaret(from);

        await editor.type(typed);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });

    it('starts over from the empty mask when a key replaces the whole text', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCC00', value: 'abc12' });
        await editor.focus();
        expect(editor.selection()).toEqual({ start: 0, end: 5 });

        await editor.type('x');

        expect(editor.text()).toBe('x____');
        expect(editor.selection()).toEqual({ start: 1, end: 1 });
    });

    it('keeps the whole text selected when the key that would replace it is not allowed', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '000', value: '123' });
        await editor.focus();

        await editor.type('x');

        expect(editor.text()).toBe('123');
        expect(editor.selection()).toEqual({ start: 0, end: 3 });
    });
});

describe('igMaskEditor case conversion', () => {
    // > converts the letters after it to upper case, < to lower case, until the flag comes again or
    // the other one does. Digit flags are not converted.
    it.each([
        ['<CC00CC', 'NNnn', 'nn____', 2],
        ['<CC00CC', 'NN12NN', 'nn12nn', 6],
        ['>CC00CC', 'nnnn', 'NN____', 2],
        ['>CC00CC', 'nn12nn', 'NN12NN', 6],
        ['>LLL00', 'asd15', 'ASD15', 5],
        ['C>CC>C<C<C', 'aaaaaA', 'aAAaaA', 6],
    ])('with the mask %s, turns typed %s into %s', async (mask, typed, text, caret) => {
        const editor = await emptyEditor(mask);

        await editor.type(typed);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });

    it('takes the converted text as its value on blur', async () => {
        const editor = await emptyEditor('>CC00CC');

        await editor.type('nn12nn');
        await editor.blur();

        expect(editor.value()).toBe('NN12NN');
        expect(editor.displayValue()).toBe('NN12NN');
    });

    // #2370: until it was fixed, the editor converted a key typed at a position with > or < on
    // keydown, from its key code and without the mask's filter, so punctuation turned into other
    // characters (- into ½), digits went into letter positions, and a selection was not replaced.
    it.each([
        ['>CCCC', '', 'a-b', 'A-B_', 3],
        ['>LLL', '', '1a', 'A__', 1],
        ['<AA', '', '-1', '1_', 1],
        ['>CCC', 'abc', 'x', 'X__', 1],
    ])('with the mask %s and the value "%s", turns typed %s into %s like any other mask', async (mask, value, typed, text, caret) => {
        const editor = createEditor('igMaskEditor', { inputMask: mask, value });
        await editor.focus();

        await editor.type(typed);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });

    // #2370: the conversion looked at the caret before the key skipped a literal, so a letter typed
    // in front of a literal was not converted.
    it('converts a letter typed in front of a literal', async () => {
        const editor = await emptyEditor('>CC-CC');

        await editor.type('abcd');

        expect(editor.text()).toBe('AB-CD');
        expect(editor.selection()).toEqual({ start: 5, end: 5 });
    });

    // #2370: excludeKeys was not checked for a key typed at a position with > or <.
    it('keeps out the excluded keys at the positions it converts', async () => {
        const editor = await emptyEditor('>CCC', { excludeKeys: 'x' });

        await editor.type('axb');

        expect(editor.text()).toBe('AB_');
    });

    // The flags of the mask win over the toUpper and toLower options, as they do for pasted text.
    it.each([
        [{ inputMask: '<CC>CC', toUpper: true }, 'aBcD', 'abCD'],
        [{ inputMask: '>CC<CC', toLower: true }, 'aBcD', 'ABcd'],
    ])('with %j, turns typed %s into %s', async (options, typed, text) => {
        const editor = await emptyEditor(options.inputMask, options);

        await editor.type(typed);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: 4, end: 4 });
    });

    // The upper case of ß is SS, two characters, which would not fit the position. Playwright types
    // a character that is not on the US layout without key events, so the test sends the key press
    // itself; the browser types nothing for it, as it is not trusted, so what counts is that the
    // editor leaves the key to the browser and puts nothing into the field.
    it('leaves a character whose other case is two characters to the browser, as it is', async () => {
        const editor = await emptyEditor('>CCC');
        const keypress = new KeyboardEvent('keypress', { key: 'ß', charCode: 223, keyCode: 223, which: 223, bubbles: true, cancelable: true });

        editor.field()[0].dispatchEvent(keypress);

        expect(keypress.defaultPrevented).toBe(false);
        expect(editor.text()).toBe('___');
        expect(editor.selection()).toEqual({ start: 0, end: 1 });
    });
});

describe('igMaskEditor period key', () => {
    // #2371: until it was fixed, the editor took the char code of the key press of ".", 46, for the
    // key code of Delete, so it never typed a period.
    it('types a period where the mask takes any character', async () => {
        const editor = await emptyEditor('CCCC');

        await editor.type('a.b');

        expect(editor.text()).toBe('a.b_');
        expect(editor.selection()).toEqual({ start: 3, end: 3 });
    });

    // Playwright's numeric keypad works as with NumLock off, where its decimal key is Delete; with
    // Shift it is the decimal key, as with NumLock on: key code 110 on keydown, char code 46 on
    // keypress.
    it('types a period with the decimal key of the numeric keypad', async () => {
        const editor = await emptyEditor('CCCC');

        await editor.type('a');
        await press('{Shift>}{NumpadDecimal}{/Shift}');
        await editor.type('b');

        expect(editor.text()).toBe('a.b_');
    });

    // With NumLock off, the same key is Delete: key code 46 on keydown, and no keypress.
    it('empties a position with the Delete key of the numeric keypad', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '00-00', value: '1234' });
        await editor.focus();
        editor.setCaret(1);

        await press('{NumpadDecimal}');

        expect(editor.text()).toBe('1_-34');
        expect(editor.selection()).toEqual({ start: 2, end: 2 });
    });

    // A period is refused where the mask takes no period, so the digits of a date typed with its
    // periods skip the literals as they do without them.
    it('refuses a period at a digit position', async () => {
        const editor = await emptyEditor('00.00.0000');

        await editor.type('12.11.2026');

        expect(editor.text()).toBe('12.11.2026');
        expect(editor.selection()).toEqual({ start: 10, end: 10 });
    });

    // #2371: the key press of a period after a typed prompt was also taken for Delete, so a typed
    // period that is the prompt did not count as a filled position.
    it('keeps typed periods as filled positions when the prompt is a period', async () => {
        const editor = await emptyEditor('CCCC', { unfilledCharsPrompt: '.' });

        await editor.type('..');
        expect(editor.text()).toBe('....');
        expect(editor.selection()).toEqual({ start: 2, end: 2 });
        await editor.blur();

        expect(editor.value()).toBe('..');
    });
});

describe('igMaskEditor Backspace and Delete', () => {
    it('empties the whole text with Backspace when it is selected, and then the caret stays at the start', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '>?CC', value: 'VAL' });
        await editor.focus();
        expect(editor.selection()).toEqual({ start: 0, end: 3 });

        await press('{Backspace}');
        expect(editor.text()).toBe('___');
        expect(editor.selection()).toEqual({ start: 0, end: 0 });

        await press('{Backspace}');
        expect(editor.text()).toBe('___');
        expect(editor.selection()).toEqual({ start: 0, end: 0 });

        await editor.type('ver');
        expect(editor.text()).toBe('VER');
    });

    it('empties the whole text with Delete when it is selected, and the caret moves past it', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '<ACC', value: 'val' });
        await editor.focus();

        await press('{Delete}');
        expect(editor.text()).toBe('___');
        expect(editor.selection()).toEqual({ start: 3, end: 3 });

        await press('{Delete}');
        expect(editor.text()).toBe('___');

        editor.setCaret(0);
        await editor.type('VER');
        expect(editor.text()).toBe('ver');
    });

    // Backspace empties the position before the caret and moves the caret back to it, Delete the one
    // after it and moves the caret past it; both skip literals.
    it.each([
        ['{Backspace}', 2, '1_-34', 1],
        ['{Backspace}', 3, '1_-34', 1],
        ['{Backspace}', 5, '12-3_', 4],
        ['{Backspace}', 0, '12-34', 0],
        ['{Delete}', 1, '1_-34', 2],
        ['{Delete}', 2, '12-_4', 4],
        ['{Delete}', 5, '12-34', 5],
    ])('with the mask 00-00, %s at %i gives %s with the caret at %i', async (key, from, text, caret) => {
        const editor = createEditor('igMaskEditor', { inputMask: '00-00', value: '1234' });
        await editor.focus();
        editor.setCaret(from);

        await press(key);

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });

    it('takes no letter into a digit position after Backspace emptied it', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '###' });
        await editor.focus();

        await press('{Backspace}');
        await editor.type('V');
        expect(editor.text()).toBe('___');

        await editor.type('2');
        expect(editor.text()).toBe('2__');
    });
});

describe('igMaskEditor unfilledCharsPrompt', () => {
    // The prompt can be a character the mask takes; typed, it counts as a filled position.
    it('keeps a typed prompt character as a filled position', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '099-999-99', unfilledCharsPrompt: '0' });
        await editor.focus();
        expect(editor.text()).toBe('000-000-00');

        await editor.type('0');

        expect(editor.text()).toBe('000-000-00');
        expect(editor.selection()).toEqual({ start: 1, end: 1 });

        await editor.blur();

        // The typed 0 stays; the optional 9 positions are empty and left out.
        expect(editor.text()).toBe('0--');
        expect(editor.value()).toBe('0--');
    });
});

describe('igMaskEditor events while typing', () => {
    it('fires textChanged with the old and the new text for every key that changes it', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '990', padChar: '~', emptyChar: '?', value: 34 });
        await editor.focus();
        editor.setCaret(0);
        const fired = recordEvents(editor.element, ['igmaskeditortextchanged']);

        await editor.type('1');
        await editor.type('2');
        await editor.type('x');

        expect(fired.map((event) => [event.ui.oldText, event.ui.text])).toEqual([
            ['34_', '14_'],
            ['14_', '12_'],
        ]);
    });
});
