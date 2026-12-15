// igCheckboxEditor: the elements it is created on, the parts it renders, and how big the box is.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createCheckbox, loadCheckboxEditor } from './checkbox-editor.js';

const $ = await loadCheckboxEditor();

describe('igCheckboxEditor rendering', () => {
    it.each([
        { tag: 'input', part: 'value input', of: (cb) => cb.valueInput() },
        { tag: 'div', part: 'box', of: (cb) => cb.box() },
        { tag: 'span', part: 'check mark', of: (cb) => cb.checkMark() },
    ])('makes an <$tag> its $part and adds the other parts', ({ tag, of }) => {
        const cb = createCheckbox({}, { tag });

        expect(cb.element.igCheckboxEditor('instance')).toBeDefined();
        expect(of(cb)[0]).toBe(cb.element[0]);
        expect(cb.box().is('div')).toBe(true);
        expect(cb.box().attr('role')).toBe('checkbox');
        expect(cb.box().attr('tabindex')).toBe('0');
        expect(cb.box().hasClass('ui-widget')).toBe(true);
        expect(cb.box().hasClass('ui-corner-all')).toBe(true);
        expect(cb.states()).toEqual(['default']);
        expect(cb.checkMark().is('span')).toBe(true);
        expect(cb.box().find(cb.checkMark())).toHaveLength(1);
        expect(cb.valueInput()).toHaveLength(1);
        expect(cb.valueInput().attr('type')).toBe('checkbox');
        expect(cb.valueInput()[0]).not.toBeVisible();
        expect(cb.state()).toBe('unchecked');
    });

    it.each(['label', 'p'])('cannot be created on a <%s>', (tag) => {
        // Not through createCheckbox: the harness would destroy the half-created editor.
        const $element = $(`<${tag}></${tag}>`).appendTo(fixture());

        expect(() => $element.igCheckboxEditor())
            .toThrow('igCheckboxEditor requires a different element. Use INPUT, SPAN or DIV element.');
    });

    it('takes its state, input name, value, read-only and disabled state and label from the attributes of the element', () => {
        const cb = createCheckbox({}, {
            tag: 'span',
            attributes: {
                name: 'name1', value: 'value1', checked: 'checked', readonly: 'readonly', disabled: 'disabled',
                'aria-labelledby': 'label1',
            },
        });

        expect(cb.state()).toBe('checked');
        expect(cb.option('inputName')).toBe('name1');
        expect(cb.valueInput().attr('name')).toBe('name1');
        expect(cb.value()).toBe('value1');
        expect(cb.option('readOnly')).toBe(true);
        expect(cb.option('disabled')).toBe(true);
        expect(cb.box().attr('aria-labelledby')).toBe('label1');
        expect(cb.element.attr('aria-labelledby')).toBeUndefined();
    });

    it('shows the icon iconClass names as its check mark, and another one when the option changes', () => {
        const cb = createCheckbox({ iconClass: 'ui-icon-close', checked: true }, { tag: 'span' });
        expect(cb.checkMark().hasClass('ui-icon-close')).toBe(true);

        cb.option('iconClass', 'ui-icon-plus');

        expect(cb.checkMark().hasClass('ui-icon-plus')).toBe(true);
        expect(cb.checkMark().hasClass('ui-icon-close')).toBe(false);
        expect(cb.state()).toBe('checked');
    });
});

describe('igCheckboxEditor size', () => {
    it.each([
        { size: 'verysmall', pixels: 10 },
        { size: 'small', pixels: 13 },
        { size: 'normal', pixels: 16 },
        { size: 'large', pixels: 20 },
    ])('draws a box of $pixels px with size "$size"', ({ size, pixels }) => {
        const cb = createCheckbox({ size, checked: true }, { tag: 'div' });

        expect(cb.size()).toEqual({ width: pixels, height: pixels });
        expect(cb.state()).toBe('checked');
    });

    it('draws a box of 16 px by default', () => {
        const cb = createCheckbox({}, { tag: 'div' });

        expect(cb.option('size')).toBe('normal');
        expect(cb.size()).toEqual({ width: 16, height: 16 });
    });

    it('redraws the box in the size the size option changes to', () => {
        const cb = createCheckbox({}, { tag: 'span' });

        cb.option('checked', false);
        cb.option('size', 'large');
        cb.option('checked', true);

        expect(cb.size()).toEqual({ width: 20, height: 20 });
        expect(cb.value()).toBe(true);
        expect(cb.state()).toBe('checked');
    });

    it('takes the size of the box from width and height, with the check mark in the middle', () => {
        const cb = createCheckbox({ width: 64, height: 48, checked: true });

        expect(cb.size()).toEqual({ width: 64, height: 48 });
        expect(cb.markCentred()).toBe(true);
    });

    it('resizes the box when width and height change, with the check mark in the middle', () => {
        const cb = createCheckbox({ checked: true }, { tag: 'div' });

        cb.option('width', 32);
        cb.option('height', 32);

        expect(cb.size()).toEqual({ width: 32, height: 32 });
        expect(cb.markCentred()).toBe(true);
    });
});
