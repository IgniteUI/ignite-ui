// igTextEditor: text that comes into the field without key presses, which the editor cannot check key
// by key: a drop, an IME composition, an on-screen keyboard and the browser's auto-fill. It reads the
// field afterwards and applies its options to what it finds.
//
// An IME composition cannot be done with real input, and real input always focuses the field, which
// auto-fill does not: those tests dispatch the events themselves, in the order the browsers in question
// fire them. The tests do not run in those browsers or on those devices.
import { describe, expect, it } from 'vitest';
import { delay, recordEvents, trigger } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { dropText } from '../date-editor/date-editor.js';

await loadEditors();

const maxLengthTrimmed = (length) => `Entry is too long and was trimmed to ${length} symbols`;

describe('igTextEditor dropped text', () => {
    // Bug 216789: includeKeys and excludeKeys were not applied to text that was not typed (the old test
    // inserted it the way a paste does). Unlike typing, where excludeKeys wins over includeKeys
    // (options.spec.js), such text keeps only the characters both let through.
    it.each([
        [{ includeKeys: '12345' }, '12345'],
        [{ excludeKeys: '12345' }, 'abcde6f7g8h9i0'],
        [{ includeKeys: '12345', excludeKeys: '23' }, '145'],
    ])('with %j, keeps %s of the dropped text', async (options, expected) => {
        const editor = createEditor('igTextEditor', options);

        await dropText(editor, '1a2b3c4d5e6f7g8h9i0');
        expect(editor.text()).toBe(expected);

        await editor.blur();
        expect(editor.value()).toBe(expected);
    });
});

describe('igTextEditor IME composition', () => {
    // Bug 1043: on Android the keyboard enters text as a composition, without key presses that maxLength
    // could stop, so the text went past maxLength.
    it('cuts the text of a composition to maxLength when it ends, and says so', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 5 });
        await editor.focus();

        trigger(editor.field(), 'compositionstart');
        editor.field().val('12345678');
        trigger(editor.field(), 'compositionend');

        // The editor handles the end of the composition on a timer.
        await expect.poll(() => editor.text()).toBe('12345');
        expect(editor.message()).toBe(maxLengthTrimmed(5));
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
    });

    // Bug 1043: Chrome on Android fires no compositionstart when the composition replaces the selection,
    // only compositionupdate.
    it('cuts the text of a composition without compositionstart to maxLength when it ends, and says so', async () => {
        const editor = createEditor('igTextEditor', { maxLength: 5 });
        await editor.focus();
        expect(editor.message()).toBeNull();

        editor.setCaret(0, editor.text().length);
        editor.field().val('12');
        editor.setCaret(1);
        trigger(editor.field(), 'compositionupdate', { originalEvent: { data: '2' } });
        editor.field().val('12345678');
        trigger(editor.field(), 'compositionend');

        await expect.poll(() => editor.text()).toBe('12345');
        expect(editor.message()).toBe(maxLengthTrimmed(5));
        expect(editor.container().hasClass('ui-ignotify-warn')).toBe(true);
    });

    // Bug 256852: Safari on macOS fires compositionstart, compositionupdate, input, keydown and keyup, in
    // that order, and the editor fired no textChanged (grid filtering waits for it).
    it('fires textChanged once for text a composition enters in the order of Safari', async () => {
        const editor = createEditor('igTextEditor');
        const fired = recordEvents(editor.element, ['igtexteditortextchanged']);
        await editor.focus();

        trigger(editor.field(), 'compositionstart');
        trigger(editor.field(), 'compositionupdate');
        editor.field().val('d');
        trigger(editor.field(), 'input');
        trigger(editor.field(), 'keydown');
        trigger(editor.field(), 'keyup');

        expect(fired.map((event) => event.ui.text)).toEqual(['d']);
        // The compositionupdate handler reads the field on a 0 ms timer; let it run before the editor goes.
        await delay(0);
    });
});

describe('igTextEditor auto-fill', () => {
    // Bug 1776: the browser's auto-fill changes the field's value without focus or keys, and the editor
    // did not take it.
    it('takes text the browser fills in without focus as its value, with textChanged and valueChanged', () => {
        const editor = createEditor('igTextEditor');
        const fired = recordEvents(editor.element, ['igtexteditortextchanged', 'igtexteditorvaluechanged']);

        editor.field()[0].value = 'username';
        editor.field()[0].dispatchEvent(new Event('input', { bubbles: true }));

        expect(fired.map((event) => [event.type, event.ui.text ?? event.ui.newValue])).toEqual([
            ['igtexteditortextchanged', 'username'],
            ['igtexteditorvaluechanged', 'username'],
        ]);
        expect(editor.value()).toBe('username');
        expect(editor.focused()).toBe(false);
    });
});
