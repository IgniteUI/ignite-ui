// igMaskEditor: an initial value or a nullValue that does not fit the mask does not keep the user from
// typing into it.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igMaskEditor value and nullValue that do not fit the mask', () => {
    // Bug 1027: typing threw an exception when the initial value or nullValue did not fit the mask. An
    // exception in the editor's key handlers fails the run as an unhandled error.
    it.each([
        ['a value of letters for a mask of digits', { inputMask: '9900', value: 'abc' }, '', '123', '123_'],
        ['a nullValue that starts with a character the mask does not take', { inputMask: 'AA??', allowNullValue: true, nullValue: '#5a' }, '', 'abc', 'abc_'],
        ['a nullValue that is a number', { allowNullValue: true, nullValue: 0 }, '0', '123', '123_______'],
    ])('takes typed text with %s', async (_, options, shown, typed, text) => {
        const editor = createEditor('igMaskEditor', options);
        expect(editor.text()).toBe(shown);

        // A click selects the whole text with the default selectionOnFocus "selectAll".
        await editor.focus();
        await editor.type(typed);

        expect(editor.text()).toBe(text);
    });
});
