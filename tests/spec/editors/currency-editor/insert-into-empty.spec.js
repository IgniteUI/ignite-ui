// igCurrencyEditor: the insert method on an empty editor while it has focus. Without focus, and with a
// value, it is in value.spec.js.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igCurrencyEditor insert into an empty editor', () => {
    // Bug 220479: insert did not work for the percent and currency editors.
    it('puts the text into the empty field while it has focus, and takes it as the value when the focus leaves', async () => {
        const editor = createEditor('igCurrencyEditor');
        await editor.focus();
        expect(editor.text()).toBe('');

        editor.call('insert', '20');
        expect(editor.text()).toBe('20');

        await editor.blur();
        expect(editor.text()).toBe('$20.00');
        expect(editor.value()).toBe(20);
    });
});
