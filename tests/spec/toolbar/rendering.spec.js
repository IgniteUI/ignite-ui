// igToolbar's markup: its collapse button, and its items made into the widgets of their types.
import { describe, expect, it } from 'vitest';
import { mount } from '#harness';
import { toolbarButton } from '../toolbarbutton/toolbarbutton.js';
import { buttonItem, comboItem, loadToolbar, toolbar, widgetOf } from './toolbar.js';

const $ = await loadToolbar();

/** One item of each kind the old page had: buttons, a combo and an item without a type. */
function mixedItems() {
    return [buttonItem('Bold'), comboItem('fontSize', ['8pt', '10pt', '12pt']), buttonItem('Italic'), { name: 'custom' }];
}

describe('igToolbar rendering', () => {
    it('renders an expanded toolbar with its collapse button and no items', () => {
        const $toolbar = mount('igToolbar', { displayName: 'Text' });
        const t = toolbar($toolbar);

        expect($toolbar.hasClass('ui-igtoolbar')).toBe(true);
        expect(t.collapseButton()).toHaveLength(1);
        expect(widgetOf(t.collapseButton())).toBe('igToolbarButton');
        expect(t.collapseButton().attr('title')).toBe('Collapse Text');
        expect(t.iconClasses()).toEqual(['ui-igbutton-collapsed']);
        expect(t.holder()).toHaveLength(1);
        expect(t.items()).toHaveLength(0);
        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(true);
        expect(t.expanded()).toBe(true);
    });

    it.each([
        ['when it is created', (items) => mount('igToolbar', { items })],
        ['through the items option', (items) => mount('igToolbar').igToolbar('option', 'items', items)],
    ])('renders each item as the widget of its type, in order, %s', (_, create) => {
        const t = toolbar(create(mixedItems()));

        expect(t.itemNames()).toEqual(['Bold', 'fontSize', 'Italic', 'custom']);
        expect(t.items().get().map((item) => widgetOf($(item)))).toEqual(['igToolbarButton', 'igCombo', 'igToolbarButton', null]);
        // The combo lists the item's data, by the keys its properties name.
        expect(t.item('fontSize').igCombo('items').map((item) => item.data.text)).toEqual(['8pt', '10pt', '12pt']);
        expect(t.item('fontSize').igCombo('option', 'valueKey')).toBe('id');
    });

    it('gives a button item the tooltip, icon and selection its properties name', () => {
        const t = toolbar(mount('igToolbar', { items: [buttonItem('Bold', { selected: true }), buttonItem('Italic')] }));
        const bold = t.item('Bold');
        const italic = t.item('Italic');

        expect(bold.attr('title')).toBe('Bold');
        expect(toolbarButton(bold).icon().hasClass('ui-igbutton-bold')).toBe(true);
        expect(toolbarButton(bold).active()).toBe(true);
        expect(italic.attr('title')).toBe('Italic');
        expect(toolbarButton(italic).icon().hasClass('ui-igbutton-italic')).toBe(true);
        expect(toolbarButton(italic).active()).toBe(false);
    });

    it('renders an item with the element its callbackRenderer returns, each time it renders the items', () => {
        let calls = 0;
        const rendered = { ...buttonItem('Bold'), callbackRenderer: () => { calls += 1; return $('<div class="rendered-by-callback"></div>'); } };
        const $toolbar = mount('igToolbar');

        $toolbar.igToolbar('option', 'items', [rendered, buttonItem('Italic')]);
        expect(calls).toBe(1);
        expect(toolbar($toolbar).item('Bold').hasClass('rendered-by-callback')).toBe(true);

        // Adding an item renders all of them again.
        $toolbar.igToolbar('addItem', buttonItem('Underline'));
        expect(calls).toBe(2);
        expect(toolbar($toolbar).item('Bold').hasClass('rendered-by-callback')).toBe(true);
    });
});
