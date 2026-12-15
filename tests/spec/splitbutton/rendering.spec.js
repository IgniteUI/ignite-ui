// igSplitButton: what it renders. The default item becomes a button, and an arrow next to it opens a
// hidden list of the other items.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createSplitButton, icon, label, splitButton } from './splitbutton.js';

await loadIgnite({ modules: ['igSplitButton'] });

// The classes igToolbarButton gives each button of the split button.
const BUTTON_CLASSES = [
    'ui-button', 'ui-igbutton', 'ui-igtoolbarbutton', 'ui-button-icon-only', 'ui-widget',
    'ui-widget-content', 'ui-state-default', 'ui-splitbutton-cleargaps',
];

/** What a button is made of, apart from its classes. */
function anatomy($button) {
    const tag = ($el) => $el.prop('tagName')?.toLowerCase();
    return {
        tag: tag($button),
        id: $button.attr('id'),
        title: $button.attr('title'),
        ariaDisabled: $button.attr('aria-disabled'),
        tabindex: $button.attr('tabindex'),
        icon: { tag: tag(icon($button)), id: icon($button).attr('id') },
        label: { tag: tag(label($button)), id: label($button).attr('id') },
    };
}

describe('igSplitButton rendering', () => {
    it('makes its element a focusable split button that holds the default button, the arrow and the list', () => {
        const $button = createSplitButton();
        const sb = splitButton($button);

        expect($button[0]).toHaveClass('ui-splitbutton', 'ui-widget', 'ui-state-default');
        expect($button.attr('tabindex')).toBe('0');
        const children = $button.children().get();
        expect(children).toHaveLength(3);
        expect(children[0]).toBe(sb.defaultButton()[0]);
        expect(children[1]).toBe(sb.arrow()[0]);
        expect(children[2]).toBe(sb.list()[0]);
    });

    it('renders the default item as a button with its icon, and its label as the title', () => {
        const $button = createSplitButton();
        const id = $button.attr('id');
        const button = splitButton($button).defaultButton();

        expect(anatomy(button)).toEqual({
            tag: 'div', id: `${id}_bold`, title: 'Bold', ariaDisabled: 'false', tabindex: '1',
            icon: { tag: 'span', id: `${id}_bold_picn` },
            label: { tag: 'span', id: `${id}_bold_lbl` },
        });
        expect(button[0]).toHaveClass(...BUTTON_CLASSES, 'ui-corner-left');
        expect(button[0]).not.toHaveClass('ui-corner-all');
        expect(icon(button)[0]).toHaveClass('ui-button-icon-primary', 'ui-icon', 'ui-icon-gear');
        expect(label(button)[0]).toHaveClass('ui-button-text');
    });

    it('renders the arrow as a button with a triangle pointing down', () => {
        const $button = createSplitButton();
        const id = $button.attr('id');
        const arrow = splitButton($button).arrow();

        expect(anatomy(arrow)).toMatchObject({
            tag: 'div', id: `${id}_arrow`, ariaDisabled: 'false', tabindex: '1',
            icon: { tag: 'span', id: `${id}_arrow_picn` },
            label: { tag: 'span', id: `${id}_arrow_lbl` },
        });
        expect(arrow[0]).toHaveClass(...BUTTON_CLASSES, 'ui-splitbutton-arrow', 'ui-corner-right');
        expect(arrow[0]).not.toHaveClass('ui-corner-all');
        expect(icon(arrow)[0]).toHaveClass('ui-button-icon-primary', 'ui-icon', 'ui-icon-triangle-1-s');
        expect(label(arrow)[0]).toHaveClass('ui-button-text');
    });

    it('renders the other items, in order, as buttons in a hidden list', () => {
        const $button = createSplitButton();
        const id = $button.attr('id');
        const sb = splitButton($button);

        expect(sb.list()[0]).toHaveClass('ui-splitbutton-list', 'ui-menu', 'ui-widget', 'ui-widget-content', 'ui-corner-all');
        expect(sb.list().is(':visible')).toBe(false);
        expect(sb.itemNames()).toEqual(['italic', 'underline']);
        for (const entry of sb.entries().get()) {
            expect(entry).toHaveClass('ui-menu-item');
            expect(entry.getAttribute('role')).toBe('menuitem');
        }
        for (const [name, title, iconClass] of [['italic', 'Italic', 'ui-icon-pencil'], ['underline', 'Underline', 'ui-icon-tag']]) {
            const item = sb.item(name);
            expect(anatomy(item)).toEqual({
                tag: 'a', id: `${id}_${name}`, title, ariaDisabled: 'false', tabindex: '1',
                icon: { tag: 'span', id: `${id}_${name}_picn` },
                label: { tag: 'span', id: `${id}_${name}_lbl` },
            });
            expect(item[0]).toHaveClass(...BUTTON_CLASSES, 'ui-corner-all');
            expect(icon(item)[0]).toHaveClass('ui-button-icon-primary', 'ui-icon', iconClass);
            expect(label(item)[0]).toHaveClass('ui-button-text');
        }
    });
});
