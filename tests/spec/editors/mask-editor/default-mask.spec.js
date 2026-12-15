// igMaskEditor without inputMask: its default mask, ten optional positions for any character.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor with the default mask', () => {
    // Bug 207321: Delete on a value shorter than the mask left the caret in the wrong place.
    it('empties a shorter value with Delete when it is selected, and puts the caret at the end of the mask', async () => {
        const editor = createEditor('igMaskEditor', { value: 'value1' });
        // A click selects the whole text with the default selectionOnFocus "selectAll".
        await editor.focus();
        expect(editor.text()).toBe('value1____');
        expect(editor.selection()).toEqual({ start: 0, end: 10 });

        await press('{Delete}');

        expect(editor.text()).toBe('__________');
        expect(editor.selection()).toEqual({ start: 10, end: 10 });
    });
});
