// igTimePicker: the options it takes only at creation.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igTimePicker options', () => {
    it.each([
        ['timeInputFormat', 'hh:mm'],
        ['itemsDelta', { hours: 0, minutes: 0 }],
        ['minValue', '06:00 PM'],
        ['maxValue', '06:00 PM'],
    ])('refuses a change of %s at runtime and keeps what it had', (name, value) => {
        const editor = createEditor('igTimePicker', {}, { tag: 'div' });
        const before = editor.option(name);

        expect(() => editor.option(name, value)).toThrow(`Runtime changes are not allowed for the following option: ${name}`);

        expect(editor.option(name)).toEqual(before);
        expect(editor.listItems()).toHaveLength(48);
    });
});
