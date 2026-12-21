// igBaseEditor: destroy gives the page back the element the editor was created on, as it was.
import { describe, expect, it } from 'vitest';
import { fixture, track } from '#harness';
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

    // #2321: until it was fixed, the mousemove handler the editor binds on its container stayed on a
    // div it was created on, and kept the destroyed editor alive.
    it('leaves no handlers on the div it was created on', () => {
        const editor = createEditor('igTextEditor', { value: 'div value' }, { tag: 'div' });

        editor.call('destroy');

        expect(handlers(editor.element[0])).toEqual({});
        expect(editor.element.children()).toHaveLength(0);
    });

    // #2309: until it was fixed, with jQuery 1.9 destroy threw while an igValidator the page created
    // validated the editor, and the element was left out of the page. The validator shows its message
    // with an igNotifier on the editor's container, right after the container.
    it.each([
        ['input', 'element'], ['input', 'form'], ['span', 'element'], ['span', 'form'],
    ])('gives back the <%s> in its place when an igValidator on the %s validates it', (tag, on) => {
        const $form = $('<form action=""></form>').appendTo(fixture());
        const editor = createEditor('igTextEditor', {}, { tag, parent: $form[0] });
        const next = $('<input type="text">').appendTo($form)[0];
        if (on === 'element') {
            track(editor.element, 'igValidator').igValidator({ required: true });
        } else {
            track($form, 'igValidator').igValidator({ fields: [{ selector: editor.element, required: true }] });
        }
        const element = editor.element[0];
        expect(editor.container().next()[0]).toHaveClass('ui-ignotify');

        expect(() => editor.call('destroy')).not.toThrow();

        expect(element.outerHTML).toBe(`<${tag} id="${element.id}">${tag === 'input' ? '' : `</${tag}>`}`);
        expect([...$form[0].childNodes]).toEqual([element, next]);
    });
});
