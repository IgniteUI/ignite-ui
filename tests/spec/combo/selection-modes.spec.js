// igCombo selection in the modes other than "editable": "dropdown" (a read-only field that opens the
// list on a click and selects by the first letters typed), "readonly" (no list at all) and
// "readonlylist" (a list to look at). All three select the first item when nothing else is.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { click, clickExactly, delay, hoverExactly, loadIgnite, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, selectedTexts } from './combo.js';
import { people, products } from './data.js';
import { activeItems, focusField, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps "three items tall" exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

/** Three people in the given mode, the drop-down inside the combo, 200 × 30. */
function modeCombo(mode, options = {}) {
    return createCombo({
        dataSource: people(), textKey: 'Name', valueKey: 'ID', mode, width: 200, height: 30,
        dropDownAttachedToBody: false, animationShowDuration: 0, animationHideDuration: 0, ...options,
    });
}

/** Expects the field to be read-only and not to let its text be selected. */
function expectReadOnlyField($combo) {
    const p = comboParts($combo);
    // The attribute's value differs by jQuery line ("readonly", or "true" on jQuery 4); its presence counts.
    expect(p.input().prop('readOnly')).toBe(true);
    expect(p.input()[0]).toHaveClass('ui-unselectable');
}

/** Expects the drop-down open below the box, as tall as its three items. */
function expectOpenWithThreeItems($combo) {
    const p = comboParts($combo);
    expect($combo.igCombo('dropDownOpened')).toBe(true);
    expect(p.dropDown().outerHeight()).toBe(3 * p.items().first().outerHeight() + 1);
}

describe('igCombo mode "dropdown"', () => {
    it('has a read-only field that opens and closes the list on a click', async () => {
        const $combo = await modeCombo('dropdown');
        const p = comboParts($combo);
        expectReadOnlyField($combo);
        expect(selectedTexts($combo)).toEqual(['John Smith']);

        await click(p.input());
        await dropDownSettled($combo, true);
        expectOpenWithThreeItems($combo);

        await click(p.input());
        await dropDownSettled($combo, false);
        expect(p.dropDown().outerHeight()).toBe(0);
    });

    it('shows the item under the pointer as hovered', async () => {
        const $combo = await modeCombo('dropdown');
        const p = comboParts($combo);
        await click(p.input());
        await dropDownSettled($combo, true);

        await hoverExactly(p.item('Mary Johnson'));
        expect(p.item('Mary Johnson')[0]).toHaveClass('ui-state-hover');

        await hoverExactly(p.item('Bob Ferguson'));
        expect(p.item('Mary Johnson')[0]).not.toHaveClass('ui-state-hover');
        expect(p.item('Bob Ferguson')[0]).toHaveClass('ui-state-hover');
    });

    // #709: a letter typed with nothing selected threw.
    it('selects the next item that starts with a typed letter, starting from no selection', async () => {
        const $combo = await createCombo({
            dataSource: [
                { ID: 1, Name: 'John Smith' }, { ID: 6, Name: 'John Ricks' }, { ID: 2, Name: 'Mary Johnson' },
                { ID: 3, Name: 'Bob Ferguson' }, { ID: 4, Name: 'Jane Smith' }, { ID: 5, Name: 'Johnatan Doe' },
            ],
            valueKey: 'ID', textKey: 'Name', mode: 'dropdown',
        });
        $combo.igCombo('deselectByIndex', 0);
        expect($combo.igCombo('selectedItems')).toBeNull();
        await focusField($combo);

        // The same letter again searches for it again, from the item after the selected one.
        const selected = [];
        for (let i = 0; i < 4; i += 1) {
            await press('j');
            selected.push(...selectedTexts($combo));
        }

        expect(selected).toEqual(['John Smith', 'John Ricks', 'Jane Smith', 'Johnatan Doe']);
        expect(comboParts($combo).text()).toBe('Johnatan Doe');
    });

    it('selects the item that starts with a typed letter, and with multiple selection makes it active instead', async () => {
        const $combo = await createCombo({
            dataSource: products(), valueKey: 'ID', textKey: 'ProductName', mode: 'dropdown', width: 200, height: 30,
            initialSelectedItems: [],
        });
        await focusField($combo);
        expect(selectedTexts($combo)).toEqual(['Chai']);

        await press('m');
        expect(selectedTexts($combo)).toEqual(['Mishi Kobe Niku']);
        expect(comboParts($combo).text()).toBe('Mishi Kobe Niku');

        // Switching multiple selection on clears the selection.
        $combo.igCombo('option', 'multiSelection', { enabled: true });
        expect(selectedTexts($combo)).toEqual([]);
        // The combo forgets the letters typed 1000 ms after the last one; until then "c" would
        // search for "mc".
        await delay(1100);

        await press('c');

        expect(activeItems($combo)).toEqual(['Chai']);
        expect(selectedTexts($combo)).toEqual([]);
        expect(comboParts($combo).text()).toBe('');
    });
});

describe('igCombo mode "readonly"', () => {
    it('selects the first item and opens no list on a click in the field or on the button', async () => {
        const $combo = await modeCombo('readonly');
        const p = comboParts($combo);
        expectReadOnlyField($combo);
        expect(p.text()).toBe('John Smith');
        expect(p.value()).toBe('1');

        await click(p.input());
        expect($combo.igCombo('dropDownOpened')).toBe(false);

        await clickExactly(p.button());
        expect($combo.igCombo('dropDownOpened')).toBe(false);
        expect(p.dropDown().outerHeight()).toBe(0);
        expect(selectedTexts($combo)).toEqual(['John Smith']);
    });
});

describe('igCombo mode "readonlylist"', () => {
    it('selects the first item and shows it selected in the list a click in the field opens', async () => {
        const $combo = await modeCombo('readonlylist', { dropDownOrientation: 'bottom' });
        const p = comboParts($combo);
        expectReadOnlyField($combo);
        expect(p.text()).toBe('John Smith');
        expect(p.value()).toBe('1');

        await click(p.input());
        await dropDownSettled($combo, true);

        expectOpenWithThreeItems($combo);
        expect(shownSelection($combo)).toEqual(['John Smith']);
    });

    it('keeps the selection when another item is clicked, and shows no item as hovered', async () => {
        const $combo = await modeCombo('readonlylist', { dropDownOrientation: 'bottom' });
        const p = comboParts($combo);
        await click(p.input());
        await dropDownSettled($combo, true);

        await hoverExactly(p.item('Mary Johnson'));
        expect(p.item('Mary Johnson')[0]).not.toHaveClass('ui-state-hover');

        await clickExactly(p.item('Mary Johnson'));

        expect(shownSelection($combo)).toEqual(['John Smith']);
        expect(selectedTexts($combo)).toEqual(['John Smith']);
        expect(p.text()).toBe('John Smith');
        expect(p.value()).toBe('1');
    });
});
