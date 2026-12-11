// igMaskEditor: text pasted into it with Ctrl+V. The editor puts the pasted characters into the
// positions from the caret on, skips the literals, takes back a paste that does not fit the mask,
// and converts the case. The tests of this file share the browser's clipboard, so they stay in one
// file, which runs them one after another.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES, copyText, paste } from './mask-editor.js';

await loadEditors();

/**
 * Copies `text`, then creates the editor, focuses it and puts the selection at `start`…`end` (or
 * leaves the whole text selected, as focus does, when `start` is undefined).
 */
async function editorToPasteInto(options, text, start, end = start) {
    await copyText(text);
    const editor = createEditor('igMaskEditor', options);
    await editor.focus();
    if (start !== undefined) {
        editor.setCaret(start, end);
    }
    return editor;
}

describe('igMaskEditor paste', () => {
    // A mask with literals, a letter, letters or digits, and upper case (>).
    const mask = '00-0L/>aa(test)';

    it.each([
        // value, selection, pasted, text, caret after the paste
        ['', [0], '57', '57-__/__(test)', 2],
        ['57', [2], '2ab', '57-2a/B_(test)', 7],
        ['572ab', [7], 'c', '57-2a/BC(test)', 8],
        // Nothing fits after the last position: the text stays, the caret goes to the end.
        ['572abc', [8], 'random', '57-2a/BC(test)', 14],
        // Over the whole text: the literals may be pasted or left out.
        ['572abc', [], '572a/bc', '57-2a/BC(test)', 8],
        ['572abc', [], '572abc(test)', '57-2a/BC(test)', 14],
        ['572abc', [], '572abc(more random string value test)', '57-2a/BC(test)', 14],
    ])('with the value %j and the selection at %j, turns pasted %j into %s', async (value, [start, end], pasted, text, caret) => {
        const editor = await editorToPasteInto({ inputMask: mask, value, revertIfNotValid: false }, pasted, start, end);

        await paste();

        expect(editor.text()).toBe(text);
        expect(editor.selection()).toEqual({ start: caret, end: caret });
    });

    it('pastes into the empty mask after Backspace emptied it', async () => {
        const editor = await editorToPasteInto({ inputMask: mask, value: '572abc' }, '57-2a');
        await press('{Backspace}');
        expect(editor.text()).toBe('__-__/__(test)');

        await paste();

        expect(editor.text()).toBe('57-2a/__(test)');
        expect(editor.selection()).toEqual({ start: 5, end: 5 });
    });

    it('takes a pasted value with its literal as the value', async () => {
        const editor = await editorToPasteInto({ inputMask: 'CCR00' }, 'aaR15');

        await paste();
        expect(editor.text()).toBe('aaR15');
        await press('{Enter}');

        expect(editor.value()).toBe('aaR15');
    });

    it('takes back a paste that does not fit the mask', async () => {
        const editor = await editorToPasteInto({ inputMask: '000', value: '123' }, 'abc', 0);

        await paste();

        expect(editor.text()).toBe('123');
        expect(editor.value()).toBe('123');
    });

    // #1246: with the mask starting with an escaped flag, the pasted digits went into the wrong
    // positions.
    it.each([
        ['\\00-0000-0000', '11111111111', '01-1111-1111'],
        ['00-\\0000-0000', '11111111111', '11-0111-1111'],
        ['LL-LLLL-LL\\LL', 'MMMMMMMMMMMM', 'MM-MMMM-MMLM'],
    ])('with the escaped flag in %s, turns pasted %s into %s', async (inputMask, pasted, text) => {
        const editor = await editorToPasteInto({ inputMask }, pasted);

        await paste();

        expect(editor.text()).toBe(text);
    });

    // #1362: the letter flags take the letters of every script, but not the symbols and the
    // punctuation next to them in Unicode.
    it.each([
        ['Hiragana', 'たかむごひ', 'たかむごひ', true],
        ['Glagolitic', 'ⰁⰂⰃⰄⰅ', 'ⰁⰂⰃⰄⰅ', true],
        ['Hangul Jamo Extended-B', 'ퟻퟺퟯퟮퟭ', 'ퟻퟺퟯퟮퟭ', true],
        ['the first Glagolitic letter', 'Ⰰ', 'Ⰰ____', false],
        ['the symbols just before Glagolitic', 'Ⰰ⯿⯾⯽⯼', '_____', false],
        ['the won sign', '₩₩₩₩₩', '_____', false],
        ['dashes', '‐‑‒–—', '_____', false],
        ['Latin-1 punctuation', '¿¾½¼»', '_____', false],
    ])('with the mask LLLLL, takes pasted %s (%s) as %s', async (_, pasted, text, valid) => {
        const editor = await editorToPasteInto({ inputMask: 'LLLLL' }, pasted);

        await paste();

        expect(editor.text()).toBe(text);
        expect(editor.call('isValid')).toBe(valid);
    });
});

describe('igMaskEditor pasted text in its value, and case conversion', () => {
    // A mask that converts some positions to upper case (>), some to lower case (<) and leaves some
    // as they are, with the literals C and ? (escaped flags).
    const mask = '\\C>CC>CC<CC<\\?>C<C>C&';

    // #2375: until it was fixed, a paste into a mask with C or & positions (the default mask is ten
    // C) recorded every empty position as a typed "_", which then went into the value and the
    // display text.
    it.each([
        // options, pasted, edit text, value, display text
        [{}, 'ab', 'ab________', 'ab', 'ab'],
        [{ toUpper: true }, 'nnAA', 'NNAA______', 'NNAA', 'NNAA'],
        [{ toLower: true }, 'nnAA', 'nnaa______', 'nnaa', 'nnaa'],
    ])('with %j, turns pasted %s into %s, without the prompts in its value', async (options, pasted, text, value, display) => {
        const editor = await editorToPasteInto(options, pasted);

        await paste();
        expect(editor.text()).toBe(text);
        await press('{Enter}');
        expect(editor.value()).toBe(value);
        await editor.blur();

        expect(editor.displayValue()).toBe(display);
        expect(editor.text()).toBe(display);
    });

    // #2375: a prompt character that the pasted text puts into a position fills it, as a typed one
    // does, and so does one typed before the paste; the positions the paste leaves empty stay empty.
    // Any flag that takes the prompt character had the bug: # takes "_", and the digit flags take a
    // digit prompt.
    it.each([
        // options, typed before the paste, pasted, edit text, value
        [{}, '', 'a_b', 'a_b_______', 'a_b'],
        [{}, '_', 'ab', '_ab_______', '_ab'],
        [{ inputMask: 'CC-CC' }, '', 'ab_', 'ab-__', 'ab-_'],
        [{ inputMask: '###' }, '', '+2', '+2_', '+2'],
        [{ inputMask: '099-999-99', unfilledCharsPrompt: '0' }, '', '012', '012-000-00', '012--'],
    ])('with %j, after typing %j, turns pasted %j into %s and the value %j', async (options, typed, pasted, text, value) => {
        const editor = await editorToPasteInto(options, pasted, 0);
        if (typed) {
            await editor.type(typed);
        }

        await paste();
        expect(editor.text()).toBe(text);
        await press('{Enter}');

        expect(editor.value()).toBe(value);
    });

    // #2375: the positions the paste left empty held a typed "_" in the value, whatever was typed
    // into them afterwards.
    it('takes a character typed after the paste into a position the paste left empty', async () => {
        const editor = await editorToPasteInto({}, 'ab', 0);

        await paste();
        await editor.type('z');
        expect(editor.text()).toBe('abz_______');
        await editor.blur();

        expect(editor.value()).toBe('abz');
    });

    // #2375: the typed "_" a paste put into the positions it left empty also filled the required
    // ones (&), so the editor took an incomplete paste with the underscores as its value. Such a
    // paste is incomplete, as typed text is: the editor reverts it and says why.
    it('reverts a paste that leaves required positions empty, as it does typed text', async () => {
        const editor = await editorToPasteInto({ inputMask: '&&&&' }, 'ab');

        await paste();
        expect(editor.text()).toBe('ab__');
        await press('{Enter}');

        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('____');
        expect(editor.message()).toBe(MESSAGES.reverted);
    });

    it.each([
        // options, pasted, edit text, value, display text
        [{ inputMask: mask }, 'nnAAMMfRuu', 'CNNAAmm?FrUU', 'CNNAAmm?FrUU', 'CNNAAmm?FrUU'],
        [{ inputMask: mask, dataMode: 'rawTextWithRequiredPrompts' }, 'fnAAMMfRuu', 'CFNAAmm?FrUU', 'FNAAmmFrUU', 'CFNAAmm?FrUU'],
        [{ inputMask: mask, dataMode: 'rawTextWithRequiredPromptsAndLiterals', padChar: '*' }, 'hnAAMMfRuu', 'CHNAAmm?FrUU', 'CHNAAmm?FrUU', 'CHNAAmm?FrUU'],
        // An unknown dataMode is taken as allText.
        [{ inputMask: mask, dataMode: 'nonExisting' }, 'nnAAMMfRuu', 'CNNAAmm?FrUU', 'CNNAAmm?FrUU', 'CNNAAmm?FrUU'],
        [{ inputMask: '>LLL00' }, 'asd15', 'ASD15', 'ASD15', 'ASD15'],
    ])('with %j, turns pasted %s into %s', async (options, pasted, text, value, display) => {
        const editor = await editorToPasteInto(options, pasted);

        await paste();
        expect(editor.text()).toBe(text);
        await press('{Enter}');
        expect(editor.value()).toBe(value);
        await editor.blur();

        expect(editor.displayValue()).toBe(display);
        expect(editor.text()).toBe(display);
    });
});
