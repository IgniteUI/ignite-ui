// igCheckboxEditor destroy: the page gets back the element the checkbox was created on, as it was.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

const $ = await loadCheckboxEditor();

/**
 * The types of the jQuery event handlers on `element`. jQuery 3.4 and later keep a focus and a blur
 * handler of their own (namespace false) on an element that once had focus or blur handlers; anything
 * else would be the editor's.
 */
function handlers(element) {
    return Object.values($._data(element, 'events') ?? {}).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => handler.type);
}

const attributesOf = (element) => Object.fromEntries([...element.attributes].map((attribute) => [attribute.name, attribute.value]));

describe('igCheckboxEditor destroy', () => {
    it.each(['input', 'div', 'span'])('gives back the <%s> as it was, where it was', (tag) => {
        const cb = createCheckbox({ checked: true, size: 'large', inputName: 'agree' }, { tag });
        const element = cb.element[0];

        cb.call('destroy');

        expect(cb.element.igCheckboxEditor('instance')).toBeUndefined();
        expect(element.outerHTML).toBe(`<${tag} id="${element.id}">${tag === 'input' ? '' : `</${tag}>`}`);
        expect([...fixture().children]).toEqual([element]);
    });

    it('gives the element back the attributes it took over', () => {
        const attributes = {
            name: 'name1', value: 'value1', checked: 'checked', readonly: 'readonly', disabled: 'disabled',
            'aria-labelledby': 'label1',
        };
        const cb = createCheckbox({}, { tag: 'span', attributes });

        cb.call('destroy');

        expect(attributesOf(cb.element[0])).toEqual({ id: cb.element.attr('id'), ...attributes });
    });

    it.each(['input', 'span'])('leaves no handlers on the <%s> it was created on', async (tag) => {
        const cb = createCheckbox({}, { tag });
        await cb.click();
        await cb.pressSpace();

        cb.call('destroy');

        expect(handlers(cb.element[0])).toEqual([]);
    });

    // Known bug EDITOR-DIV-HANDLER-LEAK, #2321 (tests/README.md): the mousemove handler of every editor
    // and the keyup and keypress handlers of the checkbox stay on a div it was created on, and keep the
    // destroyed editor alive.
    it('leaves no handlers on the div it was created on', async () => {
        const cb = createCheckbox({}, { tag: 'div' });
        await cb.click();
        await cb.pressSpace();

        cb.call('destroy');

        expect(handlers(cb.element[0])).toEqual([]);
        expect(cb.element.children()).toHaveLength(0);
    });
});
