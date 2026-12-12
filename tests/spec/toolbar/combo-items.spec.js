// igToolbar with a combo item: a selection in the combo fires the toolbar's toolbarComboSelected. A
// click on a list item fires it at once; a selection made with the arrow keys while the drop-down is
// open fires it when the drop-down closes.
import { describe, expect, it } from 'vitest';
import { clickExactly, mount, press, recordEvents } from '#harness';
import { buttonItem, comboItem, comboParts, loadToolbar, toolbar } from './toolbar.js';

await loadToolbar();

const SELECTED = 'igtoolbartoolbarcomboselected';

/** The handler the combo item names; the toolbar passes it on with the event. */
function onFontSize() {}

/** A toolbar named "text" with a button and a combo item that lists font sizes. */
function fontToolbar() {
    const $toolbar = mount('igToolbar', {
        name: 'text',
        items: [buttonItem('Bold'), { ...comboItem('fontSize', ['8pt', '10pt', '12pt']), handler: onFontSize }],
    });
    const $combo = toolbar($toolbar).item('fontSize');
    return { $toolbar, $combo, combo: comboParts($combo) };
}

/** What toolbarComboSelected says about a selection of `value` in the combo item of `fontToolbar`. */
function selectedFontSize($toolbar, $combo, value) {
    return {
        name: 'fontSize',
        value,
        handler: onFontSize,
        itemProperties: toolbar($toolbar).descriptors()[1].getProperties(),
        toolbarItem: $combo.igCombo('instance'),
        toolbarName: 'text',
    };
}

/** The parts of each fired event's `ui` that `selectedFontSize` describes. */
function described(fired) {
    return fired.map(({ ui }) => ({
        name: ui.name, value: ui.value, handler: ui.handler, itemProperties: ui.itemProperties,
        toolbarItem: ui.toolbarItem, toolbarName: ui.toolbarName,
    }));
}

describe('igToolbar with a combo item', () => {
    it('fires toolbarComboSelected with the item and the value when an item of the drop-down is clicked', async () => {
        const { $toolbar, $combo, combo } = fontToolbar();
        const fired = recordEvents($toolbar, [SELECTED]);

        await clickExactly(combo.field());
        await expect.poll(() => combo.opened()).toBe(true);
        await clickExactly(combo.listItems().eq(1));

        expect($combo.igCombo('value')).toBe(2);
        expect(described(fired)).toEqual([selectedFontSize($toolbar, $combo, '10pt')]);
        expect(fired[0].ui.toolbarItem).toBe($combo.igCombo('instance'));
    });

    it('fires toolbarComboSelected once, when the drop-down closes, for a selection made with the arrow keys', async () => {
        const { $toolbar, $combo, combo } = fontToolbar();
        const fired = recordEvents($toolbar, [SELECTED]);
        await clickExactly(combo.field());
        await expect.poll(() => combo.opened()).toBe(true);

        // The combo starts with its first item selected; each arrow key selects the next one while the
        // drop-down stays open.
        expect($combo.igCombo('value')).toBe(1);
        await press('{ArrowDown}{ArrowDown}');
        expect($combo.igCombo('value')).toBe(3);
        expect(fired).toHaveLength(0);

        await press('{Escape}');
        await expect.poll(() => combo.opened()).toBe(false);

        expect(described(fired)).toEqual([selectedFontSize($toolbar, $combo, '12pt')]);
    });
});
