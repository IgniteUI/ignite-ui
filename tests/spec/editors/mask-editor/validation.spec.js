// igMaskEditor: whether its text fits the mask (isValid), and what it does with an entry that does
// not: an entry that leaves required positions empty, or text that came in without key presses.
import { describe, expect, it } from 'vitest';
import { fill, press, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES } from './mask-editor.js';

await loadEditors();

describe('igMaskEditor isValid', () => {
    it('is valid in edit mode only once every required position is filled', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '&&00', selectionOnFocus: 'atStart' });
        await editor.focusWithKeyboard();
        expect(editor.call('isValid')).toBe(false);

        await editor.type('zz');
        expect(editor.call('isValid')).toBe(false);

        await editor.type('99');
        expect(editor.call('isValid')).toBe(true);

        await editor.blur();
        expect(editor.call('isValid')).toBe(true);
        expect(editor.value()).toBe('zz99');
    });

    it('is valid when left empty, and shows no warning', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '&&00' });
        await editor.focus();

        await editor.blur();

        expect(editor.call('isValid')).toBe(true);
        expect(editor.value()).toBe('');
        expect(editor.message()).toBeNull();
    });

    it('is not valid when its value leaves a required position empty', () => {
        const editor = createEditor('igMaskEditor', { inputMask: '990', padChar: '~', emptyChar: '?', value: 34 });

        expect(editor.call('isValid')).toBe(false);
        // isValid shows no warning of its own.
        expect(editor.message()).toBeNull();
    });
});

describe('igMaskEditor revertIfNotValid', () => {
    // #48: the value was not reverted, only the warning was shown.
    it('reverts an entry that leaves a required position empty to the last valid value', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '9900', revertIfNotValid: true });
        const changed = recordEvents(editor.element, ['igmaskeditorvaluechanged']);
        await editor.focus();
        await editor.type('1234');
        await editor.blur();
        expect(editor.text()).toBe('1234');
        expect(editor.displayValue()).toBe('1234');
        expect(editor.value()).toBe('1234');
        expect(changed.map((event) => event.ui.newValue)).toEqual(['1234']);

        await editor.focus();
        editor.setCaret(4);
        await press('{Backspace}');
        expect(editor.text()).toBe('123_');
        await editor.blur();

        expect(editor.text()).toBe('1234');
        expect(editor.displayValue()).toBe('1234');
        expect(editor.value()).toBe('1234');
        expect(editor.message()).toBe(MESSAGES.reverted);
        // The value did not change, so valueChanged did not fire again.
        expect(changed).toHaveLength(1);
    });

    it('reverts to its value with padChar and emptyChar, not to the entry', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCC00', padChar: '+', emptyChar: '/', value: 'aaa' });
        await editor.focus();

        await editor.type('sss');
        expect(editor.text()).toBe('sss__');
        await editor.blur();

        expect(editor.text()).toBe('aaa++');
        expect(editor.value()).toBe('aaa//');
        expect(editor.message()).toBe(MESSAGES.reverted);
    });

    it('reverts an incomplete first entry to empty', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCC000' });
        await editor.focus();

        await editor.type('123');
        await editor.blur();

        expect(editor.text()).toBe('');
        expect(editor.value()).toBe('');
        expect(editor.message()).toBe(MESSAGES.reverted);

        await editor.focus();
        expect(editor.text()).toBe('______');
    });

    it('keeps an incomplete entry without revertIfNotValid, and warns', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCC000', revertIfNotValid: false });
        await editor.focus();

        await editor.type('123');
        await editor.blur();

        expect(editor.value()).toBe('123   ');
        expect(editor.message()).toBe(MESSAGES.required);
    });

    // #1673: after a revert the mask was gone, and typing went on past its end.
    it('keeps the mask after a revert, so typing stops at its end', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '(000) 000-000', dataMode: 'rawText', selectionOnFocus: 'atStart' });
        await editor.focusWithKeyboard();
        await editor.type('111111111');
        await editor.blur();
        expect(editor.value()).toBe('111111111');

        await editor.focus();
        editor.setCaret(13);
        await press('{Backspace}');
        expect(editor.text()).toBe('(111) 111-11_');
        await editor.blur();
        expect(editor.text()).toBe('(111) 111-111');
        expect(editor.value()).toBe('111111111');

        await editor.focus();
        editor.setCaret(12, 13);
        await editor.type('2222');
        expect(editor.text()).toBe('(111) 111-112');
        expect(editor.selection()).toEqual({ start: 13, end: 13 });
        await editor.blur();

        expect(editor.text()).toBe('(111) 111-112');
        expect(editor.value()).toBe('111111112');
    });
});

// Text can come into the field without key presses (autofill, an IME, the keypad of an Android
// device), so the editor checks it against the mask when it takes it, on Enter or blur.
describe('igMaskEditor text that came in without key presses', () => {
    it.each([
        // revertIfNotValid, text, edit text after Enter, value
        [true, 'as;dlfkasdfl;kjasf', 'aaR15', 'aaR15'],
        [false, 'as;dlfkasdfl;kjasf', '__R__', ''],
        [false, '23Rsd', '__R__', ''],
        [false, 'ffdd', '__R__', ''],
        // The literal may be left out.
        [false, 'zz23', 'zzR23', 'zzR23'],
        [true, 'bbR23', 'bbR23', 'bbR23'],
        [true, '', '__R__', ''],
    ])('with revertIfNotValid %s, turns %j into %s on Enter', async (revertIfNotValid, text, edit, value) => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCR00', value: 'aaR15', revertIfNotValid });
        await editor.focus();

        await fill(editor.field(), text);
        await press('{Enter}');

        expect(editor.text()).toBe(edit);
        expect(editor.value()).toBe(value);
        expect(editor.focused()).toBe(true);
    });

    // #1853: a value without its literals, as an Android keypad enters it, was not put into the mask.
    it('puts text without the literals into the mask on blur', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '00/00/0000 00:00' });
        await editor.focus();

        await fill(editor.field(), '010120181200');
        await editor.blur();

        expect(editor.displayValue()).toBe('01/01/2018 12:00');
        expect(editor.text()).toBe('01/01/2018 12:00');
        expect(editor.value()).toBe('01/01/2018 12:00');
    });
});
