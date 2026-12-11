// igTextEditor: typing into it: the keys it lets through, case conversion, maxLength, Enter, and
// the events it fires for keys.
import { describe, expect, it } from 'vitest';
import { fill, press, recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

const $ = await loadEditors();

const specials = '~!@#$%^&*(){}[]\\\'"';
const codes = (text) => [...text].map((ch) => ch.charCodeAt(0));

/** Records the editor's keypress events and returns the `ui.key` of each. */
function keypresses(editor) {
    const fired = recordEvents(editor.element, ['igtexteditorkeypress']);
    return () => fired.map((event) => event.ui.key);
}

describe('igTextEditor keys it lets through', () => {
    it.each([
        ['includeKeys', 'abc', 'abcdef', 'abc'],
        ['includeKeys', specials, `def${specials}`, specials],
        ['excludeKeys', 'abc', 'abcdef', 'def'],
        ['excludeKeys', specials, `def${specials}`, 'def'],
    ])('with %s %s, types only what it allows of %s', async (option, keys, typed, expected) => {
        const editor = createEditor('igTextEditor', { [option]: keys });
        const keypressKeys = keypresses(editor);
        await editor.focus();

        await editor.type(typed);

        expect(editor.text()).toBe(expected);
        // The keypress event fires only for the keys it lets through.
        expect(keypressKeys()).toEqual(codes(expected));
    });

    it.each([
        ['toUpper', 'd', 'D'],
        ['toLower', 'D', 'd'],
    ])('with %s, turns a typed %s into %s, in the field and in the keypress event', async (option, typed, expected) => {
        const editor = createEditor('igTextEditor', { [option]: true });
        const keypressKeys = keypresses(editor);
        await editor.focus();

        await editor.type(typed);

        expect(editor.text()).toBe(expected);
        expect(keypressKeys()).toEqual(codes(expected));

        await press('{Enter}');
        expect(editor.value()).toBe(expected);
    });
});

describe('igTextEditor maxLength while typing', () => {
    it('stops taking keys at maxLength and says so', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 3 });
        await editor.focus();

        await editor.type('abc s');

        expect(editor.text()).toBe('abc');
        expect(editor.message()).toBe('Entry reached the maximum length of 3 for this field');
        expect(editor.notifier().options.state).toBe('warning');
    });

    it('stops taking keys at maxLength with a drop-down list too', async () => {
        const editor = createEditor('igTextEditor', {
            maxLength: 5,
            buttonType: 'dropdown',
            selectionOnFocus: 'atStart',
            listItems: ['1', '2', '3'],
            value: '12345',
        });
        await editor.focusWithKeyboard();

        await editor.type('a');

        expect(editor.text()).toBe('12345');
        expect(editor.message()).toBe('Entry reached the maximum length of 5 for this field');
    });

    // #1043: text that comes in without key presses (autofill, an IME, an on-screen keyboard) is not
    // stopped at maxLength, so Enter cuts it.
    it('cuts text that came in without key presses to maxLength when Enter takes it', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 10 });

        await fill(editor.field(), '1234567890987654');
        await press('{Enter}');
        expect(editor.value()).toBe('1234567890');
        expect(editor.message()).toBe('Entry is too long and was trimmed to 10 symbols');

        await fill(editor.field(), 'newNewValue');
        await press('{Enter}');
        expect(editor.value()).toBe('newNewValu');
    });

    // #1590: the keys it stops at maxLength still bubble up the page.
    it('lets the keydown of every key bubble up, also of those it stops at maxLength', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 1 });
        const field = editor.field()[0];
        let bubbled = 0;
        const listener = (event) => {
            if (event.target === field) {
                bubbled += 1;
            }
        };
        $(document.body).on('keydown', listener);
        try {
            await editor.focus();
            await editor.type('test');
        } finally {
            $(document.body).off('keydown', listener);
        }

        expect(editor.text()).toBe('t');
        expect(bubbled).toBe(4);
    });
});

describe('igTextEditor Enter and key events', () => {
    it('takes the typed text as its value on Enter', async () => {
        const editor = createEditor('igTextEditor');
        await editor.focus();

        await editor.type('newValue');
        expect(editor.value()).toBe('');
        await press('{Enter}');

        expect(editor.value()).toBe('newValue');
        expect(editor.focused()).toBe(true);
    });

    it('passes the key codes of the browser events in keydown, keypress and keyup', async () => {
        const editor = createEditor('igTextEditor');
        const fired = recordEvents(editor.element, ['igtexteditorkeydown', 'igtexteditorkeypress', 'igtexteditorkeyup']);
        await editor.focus();

        await editor.type('s');

        // keydown and keyup carry the key's code (S), keypress the character's (s).
        expect(fired.map((event) => [event.type, event.ui.key])).toEqual([
            ['igtexteditorkeydown', 83],
            ['igtexteditorkeypress', 115],
            ['igtexteditorkeyup', 83],
        ]);
    });

    it('fires keydown for Backspace, which deletes as usual', async () => {
        const editor = createEditor('igTextEditor', { value: 'The value of the editor is going to be long.', selectionOnFocus: 'atEnd' });
        const fired = recordEvents(editor.element, ['igtexteditorkeydown']);
        await editor.focusWithKeyboard();

        await press('{Backspace}');

        expect(fired.map((event) => event.ui.key)).toEqual([8]);
        expect(editor.text()).toBe('The value of the editor is going to be long');
    });

    // #1090: Enter in a multiline editor removed the text.
    it('fires keydown for Enter in a multiline editor, which starts a new line', async () => {
        const editor = createEditor('igTextEditor', { textMode: 'multiline' }, { tag: 'textarea' });
        const fired = recordEvents(editor.element, ['igtexteditorkeydown']);
        await editor.focus();

        await editor.type('one');
        await press('{Enter}');
        await editor.type('two');

        expect(fired.map((event) => event.ui.key)).toEqual([...codes('ONE'), 13, ...codes('TWO')]);
        expect(editor.text()).toBe('one\ntwo');
    });

    it('fires textChanged with the new text for every typed character', async () => {
        const editor = createEditor('igTextEditor', {
            visibleItemsCount: 2,
            listItems: ['item1', 'item2', 'item3'],
            dropDownAttachedToBody: true,
            value: 'item1',
            selectionOnFocus: 'atEnd',
        });
        await editor.focusWithKeyboard();
        const fired = recordEvents(editor.element, ['igtexteditortextchanged']);

        await editor.type('test');

        expect(fired.map((event) => [event.ui.oldText, event.ui.text])).toEqual([
            ['item1', 'item1t'],
            ['item1t', 'item1te'],
            ['item1te', 'item1tes'],
            ['item1tes', 'item1test'],
        ]);
    });
});
