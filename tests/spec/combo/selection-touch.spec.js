// igCombo suppressKeyboard: on a touch device, opening the list and selecting in it leave the field
// without the focus, so no on-screen keyboard pops up. The test browser is a desktop Chromium; each
// test stubs $.ig.util.isTouchDevice (stubTouchDevice) before it creates its combo.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite } from '#harness';
import { closeWithButton, comboParts, createCombo, openWithButton, selectedTexts } from './combo.js';
import { stubTouchDevice } from './selection.js';

await loadIgnite({ modules: ['igCombo'] });

/** Whether the combo's field has the focus. */
function fieldFocused($combo) {
    return document.activeElement === comboParts($combo).input()[0];
}

/** Three heroes with multiple selection and suppressKeyboard. */
function heroesCombo() {
    return createCombo({
        dataSource: [{ ID: 1, Name: 'Captain America' }, { ID: 2, Name: 'Hawkeye' }, { ID: 3, Name: 'Quicksilver' }],
        valueKey: 'ID', textKey: 'Name', width: '270px', multiSelection: { enabled: true },
        suppressKeyboard: true, virtualization: true, animationShowDuration: 0, animationHideDuration: 0,
    });
}

describe('igCombo suppressKeyboard on a touch device', () => {
    it('opens and closes the list from the button without focusing the field, until the option is turned off', async () => {
        stubTouchDevice();
        const $combo = await createCombo({
            dataSource: [{ ID: 1 }, { ID: 2 }, { ID: 3 }], width: '270px', suppressKeyboard: true, virtualization: true,
            animationShowDuration: 0, animationHideDuration: 0,
        });

        await openWithButton($combo);
        expect(fieldFocused($combo)).toBe(false);
        await closeWithButton($combo);
        expect(fieldFocused($combo)).toBe(false);

        $combo.igCombo('option', 'suppressKeyboard', false);
        expect($combo.igCombo('option', 'suppressKeyboard')).toBe(false);

        await openWithButton($combo);
        expect(fieldFocused($combo)).toBe(true);
        await closeWithButton($combo);
        expect(fieldFocused($combo)).toBe(true);
    });

    it('selects and deselects items with multiple selection without focusing the field', async () => {
        stubTouchDevice();
        const $combo = await heroesCombo();
        const p = comboParts($combo);

        await openWithButton($combo);
        expect(fieldFocused($combo)).toBe(false);

        await clickExactly(p.item('Captain America'));
        expect(selectedTexts($combo)).toEqual(['Captain America']);
        expect($combo.igCombo('activeIndex')).toBe(0);
        expect(fieldFocused($combo)).toBe(false);

        await clickExactly(p.item('Hawkeye'));
        expect(selectedTexts($combo)).toEqual(['Captain America', 'Hawkeye']);
        expect($combo.igCombo('activeIndex')).toBe(1);
        expect(fieldFocused($combo)).toBe(false);

        await clickExactly(p.item('Captain America'));
        await clickExactly(p.item('Hawkeye'));
        expect(selectedTexts($combo)).toEqual([]);
        expect($combo.igCombo('activeIndex')).toBe(-1);
        expect(fieldFocused($combo)).toBe(false);
        expect($combo.igCombo('dropDownOpened')).toBe(true);

        // A tap in the field still focuses it.
        await click(p.input());
        expect(fieldFocused($combo)).toBe(true);
    });

    it('focuses the field on a click on an item once suppressKeyboard is off', async () => {
        stubTouchDevice();
        const $combo = await heroesCombo();
        await openWithButton($combo);
        expect(fieldFocused($combo)).toBe(false);

        $combo.igCombo('option', 'suppressKeyboard', false);
        await clickExactly(comboParts($combo).item('Captain America'));

        expect(selectedTexts($combo)).toEqual(['Captain America']);
        expect($combo.igCombo('activeIndex')).toBe(0);
        expect(fieldFocused($combo)).toBe(true);
    });
});
