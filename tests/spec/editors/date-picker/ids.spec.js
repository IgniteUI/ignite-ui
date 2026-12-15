// igDatePicker: the ids of its parts. The field gets an id made from the id of the element the picker is
// created on, which keeps its own.
import { describe, expect, it } from 'vitest';
import { uniqueId } from '#harness';
import { createEditor } from '../editors.js';
import { loadDatePickers } from './date-picker.js';

await loadDatePickers();

describe('igDatePicker ids', () => {
    // Bug 213900: the ids of the field and of the element the picker is created on.
    it.each([
        // the element the picker is created on, what it becomes, and how to find it from the field
        ['div', 'its container', (editor) => editor.container()],
        ['span', 'the parent of its field', (editor) => editor.field().parent()],
    ])('created on a %s, gives its field the id of the element with "EditingInput", and the element, %s, keeps its id', (tag, _, part) => {
        const id = uniqueId(tag);

        const editor = createEditor('igDatePicker', {}, { tag, id });

        expect(editor.field().attr('id')).toBe(`${id}EditingInput`);
        expect(part(editor)[0]).toBe(editor.element[0]);
        expect(part(editor).attr('id')).toBe(id);
    });
});
