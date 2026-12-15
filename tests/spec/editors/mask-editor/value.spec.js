// igMaskEditor: its value: what dataMode puts into it from the text the user typed, how padChar and
// emptyChar show empty required positions, prompt characters in a value, and null.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { DATA_MODES, MESSAGES } from './mask-editor.js';

await loadEditors();

/** Creates the editor, focuses it with the caret at the start and types `typed`. */
async function typeInto(options, typed) {
    const editor = createEditor('igMaskEditor', { selectionOnFocus: 'atStart', ...options });
    await editor.focusWithKeyboard();
    await editor.type(typed);
    return editor;
}

// One row per mask and input: the edit text while the editor has focus, the display text after
// blur, and the value (also what the hidden input submits) in each data mode.
describe.each([
    {
        // Optional positions only (C: any character).
        mask: 'CCCCCCCCCC',
        options: {},
        typed: 'abcd',
        edit: 'abcd______',
        display: 'abcd',
        message: null,
        values: {
            allText: 'abcd',
            rawText: 'abcd',
            rawTextWithRequiredPrompts: 'abcd',
            rawTextWithAllPrompts: 'abcd      ',
            rawTextWithLiterals: 'abcd',
            rawTextWithRequiredPromptsAndLiterals: 'abcd',
        },
    },
    {
        // Literals, required positions (0) all filled, optional ones (9) partly.
        mask: '(000) 000-9999',
        options: {},
        typed: '1234567',
        edit: '(123) 456-7___',
        display: '(123) 456-7',
        message: null,
        values: {
            allText: '(123) 456-7',
            rawText: '1234567',
            rawTextWithRequiredPrompts: '1234567',
            rawTextWithAllPrompts: '1234567   ',
            rawTextWithLiterals: '(123) 456-7',
            rawTextWithRequiredPromptsAndLiterals: '(123) 456-7',
        },
    },
    {
        // A required position (0) left empty, kept because revertIfNotValid is off: emptyChar stands
        // for it in the value, padChar in the display text.
        mask: 'LL-0099',
        options: { revertIfNotValid: false, emptyChar: '*', padChar: '+' },
        typed: 'ab1',
        edit: 'ab-1___',
        display: 'ab-1+',
        message: MESSAGES.required,
        values: {
            allText: 'ab-1*',
            rawText: 'ab1',
            rawTextWithRequiredPrompts: 'ab1*',
            rawTextWithAllPrompts: 'ab1***',
            rawTextWithLiterals: 'ab-1',
            rawTextWithRequiredPromptsAndLiterals: 'ab-1*',
        },
    },
])('igMaskEditor dataMode, with the mask $mask and $typed typed', ({ mask, options, typed, edit, display, message, values }) => {
    it.each(DATA_MODES)('%s', async (dataMode) => {
        const editor = await typeInto({ inputMask: mask, dataMode, ...options }, typed);
        expect(editor.text()).toBe(edit);

        await editor.blur();

        expect(editor.text()).toBe(display);
        expect(editor.displayValue()).toBe(display);
        expect(editor.value()).toBe(values[dataMode]);
        expect(editor.hiddenInput().val()).toBe(values[dataMode]);
        expect(editor.message()).toBe(message);
    });
});

describe('igMaskEditor dataMode at runtime', () => {
    it('applies a dataMode set at runtime to the next entry', async () => {
        const editor = await typeInto({}, 'ab');
        await editor.blur();
        expect(editor.value()).toBe('ab');

        editor.option('dataMode', 'rawTextWithAllPrompts');
        await editor.focusWithKeyboard();
        editor.setCaret(2);
        await editor.type('cd');
        await editor.blur();

        expect(editor.value()).toBe('abcd      ');
        expect(editor.text()).toBe('abcd');
    });
});

describe('igMaskEditor padChar and emptyChar', () => {
    it('shows padChar for an empty required position without focus, and puts emptyChar into the value', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '990', padChar: '~', emptyChar: '?', value: 34 });

        expect(editor.text()).toBe('34~');
        expect(editor.value()).toBe('34?');

        await editor.focus();

        expect(editor.text()).toBe('34_');
    });
});

describe('igMaskEditor prompt characters in a value', () => {
    // With 0 as unfilledCharsPrompt, a 0 in the value is a filled position, not an empty one.
    it('keeps the prompt characters of a value as filled positions', () => {
        const editor = createEditor('igMaskEditor', { inputMask: '099-999-99', unfilledCharsPrompt: '0', value: '45000403' });

        expect(editor.text()).toBe('450-004-03');
        expect(editor.value()).toBe('450-004-03');

        editor.value('053-400-03');

        expect(editor.text()).toBe('053-400-03');
        expect(editor.value()).toBe('053-400-03');
    });
});

describe('igMaskEditor null', () => {
    it.each([
        ['nullValue with allowNullValue', { allowNullValue: true, nullValue: 'Zero', inputMask: 'CCCC' }, 'Zero', 'Zero'],
        ['null with allowNullValue', { allowNullValue: true, inputMask: 'CCCC' }, null, ''],
        ['an empty value without allowNullValue', { allowNullValue: false, inputMask: 'CC&&' }, '', ''],
    ])('takes %s when the value method sets null', (_, options, value, text) => {
        const editor = createEditor('igMaskEditor', { value: 'ab12', ...options });

        editor.value(null);

        expect(editor.value()).toBe(value);
        expect(editor.hiddenInput().val()).toBe(text);
        expect(editor.displayValue()).toBe(text);
        expect(editor.text()).toBe(text);
    });

    it('takes null once allowNullValue is set at runtime', () => {
        const editor = createEditor('igMaskEditor', { allowNullValue: false });
        expect(editor.value()).toBe('');
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.option('allowNullValue', true);
        expect(editor.value()).toBe('');
        editor.value(null);

        expect(editor.value()).toBeNull();
    });

    // A nullValue the mask does not take is ignored: at creation, on clear and when null is set.
    it('ignores a nullValue that does not fit the mask', async () => {
        const editor = createEditor('igMaskEditor', {
            inputMask: '9990',
            dataMode: 'rawText',
            nullValue: 'abc',
            allowNullValue: true,
            buttonType: 'clear',
        });
        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');

        editor.value('555');
        await editor.clear();
        expect(editor.value()).toBe('');
        expect(editor.text()).toBe('');

        editor.value('123');
        editor.value(null);
        expect(editor.value()).toBe('');

        editor.value('');
        expect(editor.value()).toBe('');
    });
});
