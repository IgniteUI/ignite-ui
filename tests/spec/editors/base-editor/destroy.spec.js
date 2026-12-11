// igBaseEditor: destroy gives the page back the element the editor was created on, as it was.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

const $ = await loadEditors();

/** The namespaces of the jQuery event handlers on `element`, by event type. */
function handlers(element) {
    const events = $._data(element, 'events') ?? {};
    return Object.fromEntries(Object.entries(events).map(([type, list]) => [type, list.map((handler) => handler.namespace)]));
}

describe('igBaseEditor destroy', () => {
    // #487: the value property of the input was not restored.
    it('gives the input back its attributes, its value and its place', () => {
        const editor = createEditor('igTextEditor', {
            inputName: 'newInputName',
            value: 'newInputValue',
            readOnly: false,
        }, { attributes: { name: 'myInputName', value: 'myInputValue', readonly: 'readonly' } });
        const input = editor.element[0];

        editor.call('destroy');

        expect(input.readOnly).toBe(true);
        expect(input.getAttribute('readonly')).toBe('readonly');
        expect(input.name).toBe('myInputName');
        expect(input.value).toBe('myInputValue');
        expect(input.getAttribute('value')).toBe('myInputValue');
        expect(input.parentNode).toBe(fixture());
        expect(fixture().querySelector('.ui-igedit-container, input[type="hidden"]')).toBeNull();
    });

    // Known bug EDITOR-DIV-HANDLER-LEAK, #2321 (tests/README.md): the mousemove handler the editor
    // binds on its container stays on a div it was created on, and keeps the destroyed editor alive.
    it('leaves no handlers on the div it was created on', () => {
        const editor = createEditor('igTextEditor', { value: 'div value' }, { tag: 'div' });

        editor.call('destroy');

        expect(handlers(editor.element[0])).toEqual({});
        expect(editor.element.children()).toHaveLength(0);
    });
});
