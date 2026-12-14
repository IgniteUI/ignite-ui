// igEditors: their field for assistive technology and the keyboard. Each kind of editor labels its field
// with a locale string of its own, and the field is in the tab order as tabIndex puts it, or as the
// browser does when it is not set.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { createOldEditor, locale } from './aria-rendering.js';

await loadEditors();

describe('igEditors ARIA field', () => {
    it.each([
        ['igTextEditor', 'ariaTextEditorFieldLabel'],
        ['igCurrencyEditor', 'ariaCurrencyEditorFieldLabel'],
        ['igDateEditor', 'ariaDateEditorFieldLabel'],
        ['igDatePicker', 'ariaDatePickerFieldLabel'],
        ['igMaskEditor', 'ariaMaskEditorFieldLabel'],
        ['igNumericEditor', 'ariaNumericEditorFieldLabel'],
        // igPercentEditor's label is checked in ../percent-editor/rendering.spec.js.
    ])('labels the field of %s with %s of the locale strings', (widget, label) => {
        const editor = createOldEditor(widget);

        expect(editor.field().attr('aria-label')).toBe(locale()[label]);
    });

    // Bug 214846: igGrid Paging dropdown in the header has negative tabindex. The field gets a tab
    // index only when tabIndex is set.
    it('puts no tabindex on the field without tabIndex', () => {
        const editor = createOldEditor('igTextEditor');

        expect(editor.field().attr('tabindex')).toBeUndefined();
    });

    it.each([
        // tabIndex, the editor with it (the old page's currency editor has tabIndex -1)
        [-1, () => createOldEditor('igCurrencyEditor')],
        [0, () => createEditor('igTextEditor', { tabIndex: 0 }, { tag: 'div' })],
    ])('puts tabIndex %i on the field as its tabindex', (tabIndex, create) => {
        const editor = create();

        expect(editor.field().attr('tabindex')).toBe(String(tabIndex));
    });
});
