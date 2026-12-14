// igEditors: their drop-down list for assistive technology. The list is a listbox with an id made from
// the id of the editor's element, which the field owns, and its items are options with their positions.
import { describe, expect, it } from 'vitest';
import { loadEditors } from '../editors.js';
import { TEXT_EDITOR_ITEMS, createOldEditor } from './aria-rendering.js';

await loadEditors();

/** The ARIA attributes and the title of a list item, and its text. */
function itemOf(item) {
    return {
        text: item.textContent,
        role: item.getAttribute('role'),
        'aria-selected': item.getAttribute('aria-selected'),
        'aria-posinset': item.getAttribute('aria-posinset'),
        title: item.getAttribute('title'),
    };
}

describe('igEditors ARIA drop-down list', () => {
    it('renders the list of a text editor as a listbox with an id after its element, owned by the field', () => {
        const editor = createOldEditor('igTextEditor');
        const list = editor.dropDown();

        expect(list.attr('role')).toBe('listbox');
        expect(list.attr('id')).toBe('#igTextEditor_list');
        expect(editor.field().attr('aria-owns')).toBe('#igTextEditor_list');
        // As the old test expected: the field, by the id the editor gives it.
        expect(editor.field().attr('id')).toBe('#igTextEditorEditingInput');
        expect(list.attr('aria-activedescendant')).toBe('#igTextEditorEditingInput');
    });

    it('renders each item of the list as an option that is not selected, with its position and its text as its title', () => {
        const editor = createOldEditor('igTextEditor');

        expect(editor.listItems().toArray().map(itemOf)).toEqual(TEXT_EDITOR_ITEMS.map((text, index) => ({
            text,
            role: 'option',
            'aria-selected': 'false',
            'aria-posinset': String(index + 1),
            title: text,
        })));
    });
});
