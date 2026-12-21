// igCheckboxEditor destroy: the page gets back the element the checkbox was created on, as it was.
import { describe, expect, it } from 'vitest';
import { fixture, track } from '#harness';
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

    // While it is read-only, the checkbox has a click handler on its value input (#2364), which is the
    // <input> it was created on.
    it('leaves no handlers on the <input> it was created on when it is destroyed while read-only', () => {
        const cb = createCheckbox({ readOnly: true });

        cb.call('destroy');

        expect(handlers(cb.element[0])).toEqual([]);
    });

    // #2321: until it was fixed, the mousemove handler of every editor and the keyup and keypress
    // handlers of the checkbox stayed on a div it was created on, and kept the destroyed editor alive.
    it('leaves no handlers on the div it was created on', async () => {
        const cb = createCheckbox({}, { tag: 'div' });
        await cb.click();
        await cb.pressSpace();

        cb.call('destroy');

        expect(handlers(cb.element[0])).toEqual([]);
        expect(cb.element.children()).toHaveLength(0);
    });

    // #2309: until it was fixed, with jQuery 1.9 destroy threw while an igValidator the page created
    // validated the checkbox, and the element was left out of the page. The validator shows its message
    // with an igNotifier on the box, right after the box.
    it.each([
        ['input', 'element'], ['input', 'form'], ['span', 'element'], ['span', 'form'],
    ])('gives back the <%s> in its place when an igValidator on the %s validates it', (tag, on) => {
        const cb = createCheckbox({}, { tag, form: true });
        const $form = cb.box().parent();
        const next = $('<input type="text">').appendTo($form)[0];
        if (on === 'element') {
            track(cb.element, 'igValidator').igValidator({ required: true });
        } else {
            track($form, 'igValidator').igValidator({ fields: [{ selector: cb.element, required: true }] });
        }
        const element = cb.element[0];
        expect(cb.box().next()[0]).toHaveClass('ui-ignotify');

        expect(() => cb.call('destroy')).not.toThrow();

        expect(element.outerHTML).toBe(`<${tag} id="${element.id}">${tag === 'input' ? '' : `</${tag}>`}`);
        expect([...$form[0].childNodes]).toEqual([element, next]);
    });
});
