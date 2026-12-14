// igDatePicker: a digit typed with an IME, as Japanese users do: the IME puts a full-width digit into the
// field in a composition, and the picker turns it into a digit of its mask when the composition ends.
//
// An IME composition cannot be done with real input: the test dispatches the events the old test did,
// with the key code of the digit 2 on keydown and keyup.
import { describe, expect, it } from 'vitest';
import { recordEvents, trigger } from '#harness';
import { createEditor } from '../editors.js';
import { loadDatePickers } from './date-picker.js';

await loadDatePickers({ regional: ['ja'] });

describe('igDatePicker IME composition', () => {
    // Bug 1695: a TypeError was thrown when a digit was typed with the IME on.
    it('fires textChanged for the full-width digit, and takes it as a digit of its mask when the composition ends', async () => {
        const editor = createEditor('igDatePicker', { regional: 'ja', dataMode: 'editModeText' });
        await editor.focus();
        expect(editor.text()).toBe('____/__/__');
        const fired = recordEvents(editor.element, ['igdatepickertextchanged']);
        editor.setCaret(0);

        trigger(editor.field(), 'keydown', { keyCode: 50, which: 50 });
        trigger(editor.field(), 'compositionstart');
        trigger(editor.field(), 'compositionupdate');
        editor.field().val(`２${editor.text()}`);
        trigger(editor.field(), 'keyup', { keyCode: 50, which: 50 });

        expect(fired.map((event) => event.ui.text)).toEqual(['２____/__/__']);

        editor.setCaret(1);
        trigger(editor.field(), 'compositionend');

        // The editor handles the end of the composition on a timer.
        await expect.poll(() => editor.text()).toBe('2___/__/__');
    });
});
