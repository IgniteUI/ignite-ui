// igTextEditor: destroy removes everything the editor added, its buttons and its drop-down list too,
// and gives the page back the input it was created on.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

const $ = await loadEditors();

/**
 * The namespaces of the jQuery event handlers on `element`, by event type. jQuery 3.4 and later keep
 * focus and blur handlers of their own (without a namespace) on an element once it had any; they
 * are not the editor's.
 */
function handlers(element) {
    const events = $._data(element, 'events') ?? {};
    return Object.fromEntries(Object.entries(events)
        .map(([type, list]) => [type, list.map((handler) => handler.namespace).filter((namespace) => namespace !== false)])
        .filter(([, namespaces]) => namespaces.length));
}

describe('igTextEditor destroy', () => {
    it.each([
        ['an input with buttons and a list on the body', {
            value: 'has value',
            buttonType: 'clear, spin',
            visibleItemsCount: 2,
            listItems: ['item1', 'item2', 'item3'],
            dropDownAttachedToBody: true,
            allowNullValue: true,
            tabIndex: 2,
        }, {}],
        ['a disabled, read-only input with a value', { buttonType: 'clear', width: 300, height: 70 },
            { tabindex: '1', disabled: 'disabled', readonly: 'readonly', value: 'disabled' }],
    ])('gives back %s as it was', (_, options, attributes) => {
        const editor = createEditor('igTextEditor', options, { attributes });
        const input = editor.element[0];
        const id = input.id;

        editor.call('destroy');

        expect(editor.element.data('igTextEditor')).toBeUndefined();
        expect(input.parentNode).toBe(fixture());
        expect(document.querySelectorAll('.ui-igedit-container, .ui-igedit-dropdown, input[type="hidden"]')).toHaveLength(0);
        expect(Object.fromEntries([...input.attributes].map((attribute) => [attribute.name, attribute.value])))
            .toEqual({ id, ...attributes });
        expect(handlers(input)).toEqual({});
    });
});
