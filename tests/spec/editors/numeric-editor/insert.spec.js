// igNumericEditor: the insert method without focus, which takes the text as the value.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igNumericEditor insert', () => {
    // Bug 217214: insert put nothing into an empty editor without focus.
    it('takes the text as its value in an empty editor without focus', () => {
        const editor = createEditor('igNumericEditor');

        editor.call('insert', '69');

        expect(editor.text()).toBe('69');
        expect(editor.value()).toBe(69);
    });
});
