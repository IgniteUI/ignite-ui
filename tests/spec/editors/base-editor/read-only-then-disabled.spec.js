// igBaseEditor: a read-only editor does not look disabled, and once it is disabled as well it looks
// disabled, unless dropDownOnReadOnly keeps its drop-down button working, when only its field is
// disabled.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igBaseEditor read-only and then disabled', () => {
    // Bug 211010: a read-only editor got the disabled class.
    it.each([
        ['igTextEditor', {}, true],
        ['igTextEditor', { dropDownOnReadOnly: true, listItems: [1, 2, 3] }, false],
        ['igNumericEditor', { buttonType: 'clear,spin' }, true],
    ])('%s with %j looks disabled only once it is disabled: %s', (widget, options, containerDisabled) => {
        const editor = createEditor(widget, { placeHolder: 'Company name', readOnly: true, ...options });

        // The attributes are checked for presence: jQuery 4 writes them without a value.
        expect(editor.container().hasClass('ui-state-disabled')).toBe(false);
        expect(editor.field().is('[readonly]')).toBe(true);
        expect(editor.field().is('[disabled]')).toBe(false);

        editor.option('disabled', true);

        expect(editor.container().hasClass('ui-state-disabled')).toBe(containerDisabled);
        expect(editor.field().is('[disabled]')).toBe(true);
        expect(editor.field().prop('disabled')).toBe(true);
    });
});
