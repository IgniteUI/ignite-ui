// igToolbar's items through its API: adding, finding, selecting and removing them, and the item
// descriptors the toolbar makes of them.
import { describe, expect, it } from 'vitest';
import { mount } from '#harness';
import { toolbarButton } from '../toolbarbutton/toolbarbutton.js';
import { buttonItem, loadToolbar, toolbar, widgetOf } from './toolbar.js';

await loadToolbar();

/** A toolbar with the buttons Bold, Italic and Underline. */
function threeButtons() {
    return mount('igToolbar', { items: [buttonItem('Bold'), buttonItem('Italic'), buttonItem('Underline')] });
}

describe('igToolbar items', () => {
    it('adds an item at the end with addItem', () => {
        const $toolbar = threeButtons();
        const t = toolbar($toolbar);

        $toolbar.igToolbar('addItem', buttonItem('Strikethrough'));

        expect(t.itemNames()).toEqual(['Bold', 'Italic', 'Underline', 'Strikethrough']);
        expect(widgetOf(t.item('Strikethrough'))).toBe('igToolbarButton');
        expect(t.item('Strikethrough').attr('title')).toBe('Strikethrough');
        expect(t.descriptors().map((item) => item.name)).toEqual(['Bold', 'Italic', 'Underline', 'Strikethrough']);
    });

    it('finds an item by its index or its name with getItem', () => {
        const $toolbar = threeButtons();
        const t = toolbar($toolbar);

        expect($toolbar.igToolbar('getItem', 0)[0]).toBe(t.item('Bold')[0]);
        expect($toolbar.igToolbar('getItem', 2)[0]).toBe(t.item('Underline')[0]);
        expect($toolbar.igToolbar('getItem', 'Italic')[0]).toBe(t.item('Italic')[0]);
    });

    it('selects a button item with activateItem', () => {
        const $toolbar = threeButtons();
        const bold = toolbarButton(toolbar($toolbar).item('Bold'));

        $toolbar.igToolbar('activateItem', 0, true);

        expect(bold.selected()).toBe(true);
        expect(bold.active()).toBe(true);
    });

    it('removes the item at an index with removeItem', () => {
        const $toolbar = threeButtons();

        $toolbar.igToolbar('removeItem', 0);

        expect(toolbar($toolbar).itemNames()).toEqual(['Italic', 'Underline']);
    });

    it('records the properties updated on an item descriptor', () => {
        const $toolbar = threeButtons();
        const [bold] = toolbar($toolbar).descriptors();

        bold.updateProperty('isBold', true);

        expect(bold.getProperty('isBold').value).toBe(true);
        expect(bold.getUpdatedProperties()).toContain(bold.getProperty('isBold'));
    });

    // Known bug TOOLBAR-UPDATED-PROPERTIES, #2340 (tests/README.md): every item descriptor of every
    // toolbar shares one list of updated properties, on the prototype, and nothing ever empties it.
    it('lists on an item descriptor only the properties updated on it, also after another toolbar was destroyed', () => {
        const $first = threeButtons();
        toolbar($first).descriptors()[0].updateProperty('isBold', true);
        $first.igToolbar('destroy');

        const [bold, italic] = toolbar(threeButtons()).descriptors();
        italic.updateProperty('isItalic', true);

        expect(bold.getUpdatedProperties()).toEqual([]);
        expect(italic.getUpdatedProperties()).toEqual([italic.getProperty('isItalic')]);
    });
});
