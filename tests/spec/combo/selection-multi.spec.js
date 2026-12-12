// igCombo with multiple selection: the keys move an active item and Enter selects it, Shift with the
// arrows or a click selects a range, Ctrl+click deselects, typing selects the items before each item
// separator, and clearInput clears it all. The field shows a separator after the last item while it
// has the focus.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, loadIgnite, press } from '#harness';
import { comboParts, createCombo, dropDownSettled, selectedTexts, typeText } from './combo.js';
import { firstNames, people } from './data.js';
import { activeItems, comboEvents, focusField, outsideButton, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igCombo'] });

const CHANGED = ['selectionChanging', 'selectionChanged'];
const OPENED = ['dropDownOpening', 'dropDownOpened'];
const CLOSED = ['dropDownClosing', 'dropDownClosed'];

/** Six people with multiple selection, by name only: the value is the name too. */
function peopleCombo(options = {}) {
    return createCombo({
        dataSource: people(6), textKey: 'Name', multiSelection: { enabled: true },
        animationShowDuration: 0, animationHideDuration: 0, ...options,
    });
}

/** Focuses the field and opens the list with Alt+ArrowDown, which leaves no item active. */
async function openWithAltArrowDown($combo) {
    await focusField($combo);
    await press('{Alt>}{ArrowDown}{/Alt}');
    await dropDownSettled($combo, true);
}

/**
 * Expects `texts` selected, in that order, and shown as selected; the field, which has the focus,
 * shows them with a separator after the last; the value input has them without it.
 */
function expectSelected($combo, texts) {
    const p = comboParts($combo);
    expect(selectedTexts($combo)).toEqual(texts);
    expect(shownSelection($combo).sort()).toEqual([...texts].sort());
    expect(p.text()).toBe(texts.map((text) => `${text}, `).join(''));
    expect(p.value()).toBe(texts.join(', '));
}

describe('igCombo multiple selection with the keyboard', () => {
    it('opens the list on ArrowDown and makes the first item active on the next, selecting nothing', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        const events = comboEvents($combo);
        await focusField($combo);

        await press('{ArrowDown}');
        await dropDownSettled($combo, true);
        expect(events.take()).toEqual(OPENED);
        expect(activeItems($combo)).toEqual([]);

        await press('{ArrowDown}');
        expect(events.take()).toEqual([]);
        expect(activeItems($combo)).toEqual(['John Smith']);
        expect(selectedTexts($combo)).toEqual([]);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
    });

    it('closes the list on ArrowUp from the first item and forgets the active item', async () => {
        const $combo = await peopleCombo();
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}');
        const events = comboEvents($combo);

        await press('{ArrowUp}');
        await dropDownSettled($combo, false);

        expect(events.take()).toEqual(CLOSED);
        expect(comboParts($combo).dropDown().outerHeight()).toBe(0);
        expect(activeItems($combo)).toEqual([]);
        expect($combo.igCombo('activeIndex')).toBe(-1);
        expect(selectedTexts($combo)).toEqual([]);
    });

    it('opens the list on Alt+ArrowDown with no item active, and moves the active item with the arrows without selecting', async () => {
        const $combo = await peopleCombo();
        const events = comboEvents($combo);
        await openWithAltArrowDown($combo);
        expect(events.take()).toEqual(OPENED);
        expect(activeItems($combo)).toEqual([]);

        await press('{ArrowDown}{ArrowDown}{ArrowDown}');
        expect(activeItems($combo)).toEqual(['Bob Ferguson']);
        expect($combo.igCombo('activeIndex')).toBe(2);

        await press('{ArrowUp}');
        expect(activeItems($combo)).toEqual(['Mary Johnson']);
        expect($combo.igCombo('activeIndex')).toBe(1);

        expect(events.take()).toEqual([]);
        expect(selectedTexts($combo)).toEqual([]);
        expect(shownSelection($combo)).toEqual([]);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });

    it('adds the active item to the selection on Enter and Ctrl+Enter, keeping the list open', async () => {
        const $combo = await peopleCombo();
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}{ArrowDown}');
        const events = comboEvents($combo);

        await press('{Enter}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Mary Johnson']);

        await press('{ArrowDown}{ArrowDown}');
        expect(events.take()).toEqual([]);
        expect(activeItems($combo)).toEqual(['Tom Tomov']);
        expectSelected($combo, ['Mary Johnson']);

        await press('{Control>}{Enter}{/Control}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Mary Johnson', 'Tom Tomov']);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });

    it('removes a selected active item from the selection on Ctrl+Enter', async () => {
        const $combo = await peopleCombo();
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}{ArrowDown}{Enter}{ArrowDown}{ArrowDown}{Enter}');
        expectSelected($combo, ['Mary Johnson', 'Tom Tomov']);
        const events = comboEvents($combo);

        await press('{ArrowUp}{ArrowUp}');
        expect(activeItems($combo)).toEqual(['Mary Johnson']);
        await press('{Control>}{Enter}{/Control}');

        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Tom Tomov']);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });

    it('selects the item made active with activeIndex on Ctrl+Enter, and keeps the selection when closed with Alt+ArrowUp', async () => {
        const $combo = await peopleCombo();
        await openWithAltArrowDown($combo);
        $combo.igCombo('value', ['Tom Tomov']);
        const events = comboEvents($combo);

        $combo.igCombo('activeIndex', 0);
        expect($combo.igCombo('activeIndex')).toBe(0);
        expect(activeItems($combo)).toEqual(['John Smith']);

        await press('{Control>}{Enter}{/Control}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Tom Tomov', 'John Smith']);

        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);
        expect(events.take()).toEqual(CLOSED);
        expectSelected($combo, ['Tom Tomov', 'John Smith']);
    });

    it('shows the item separator after the last item only while the field has the focus', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        const outside = outsideButton();
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}{Enter}{ArrowDown}{Enter}');
        expect(p.text()).toBe('John Smith, Mary Johnson, ');

        // Losing the focus with the list open closes it, and closing rewrites the field.
        await click(outside);
        await dropDownSettled($combo, false);
        expect(document.activeElement).toBe(outside);
        expect(p.text()).toBe('John Smith, Mary Johnson');
        expect(p.value()).toBe('John Smith, Mary Johnson');

        await focusField($combo);
        expect(p.text()).toBe('John Smith, Mary Johnson, ');
        expect(p.value()).toBe('John Smith, Mary Johnson');

        // With the list closed, the blur itself takes the separator away.
        await click(outside);
        expect(document.activeElement).toBe(outside);
        expect($combo.igCombo('dropDownOpened')).toBe(false);
        expect(p.text()).toBe('John Smith, Mary Johnson');
        expect(p.value()).toBe('John Smith, Mary Johnson');
    });
});

describe('igCombo multiple selection with Shift', () => {
    it('marks the items Shift+ArrowDown passes and selects them when Shift is released', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithAltArrowDown($combo);
        const events = comboEvents($combo);

        // A key held with {Shift>} stays down across press calls until {/Shift}.
        await press('{Shift>}');
        await press('{ArrowDown}{ArrowDown}{ArrowDown}');
        expect(activeItems($combo)).toEqual(['John Smith', 'Mary Johnson', 'Bob Ferguson']);
        expect(shownSelection($combo)).toEqual([]);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(events.take()).toEqual([]);

        await press('{/Shift}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['John Smith', 'Mary Johnson', 'Bob Ferguson']);
        expect(activeItems($combo)).toEqual([]);
    });

    it('starts the range at the active item, and a second range adds to the first and shrinks when Shift+ArrowUp goes back', async () => {
        const $combo = await peopleCombo();
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}{ArrowDown}{ArrowDown}');
        expect(activeItems($combo)).toEqual(['Bob Ferguson']);

        await press('{Shift>}{ArrowUp}');
        expect(activeItems($combo)).toEqual(['Mary Johnson', 'Bob Ferguson']);
        await press('{/Shift}');
        expectSelected($combo, ['Mary Johnson', 'Bob Ferguson']);

        // The range starts again at Mary Johnson, where the last one ended.
        await press('{Shift>}{ArrowDown}{ArrowDown}{ArrowDown}');
        expect(activeItems($combo)).toEqual(['Mary Johnson', 'Bob Ferguson', 'Tom Tomov', 'Stewerd Matewson']);
        await press('{ArrowUp}');
        expect(activeItems($combo)).toEqual(['Mary Johnson', 'Bob Ferguson', 'Tom Tomov']);
        await press('{/Shift}');

        expectSelected($combo, ['Mary Johnson', 'Bob Ferguson', 'Tom Tomov']);
    });

    it('adds the items from the active item to a Shift+clicked one, and removes a Ctrl+clicked selected item', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithAltArrowDown($combo);
        $combo.igCombo('value', ['Mary Johnson', 'Bob Ferguson', 'Tom Tomov']);
        $combo.igCombo('activeIndex', 3);
        const events = comboEvents($combo);

        await clickExactly(p.item('David Bengalski'), { modifiers: ['Shift'] });
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Mary Johnson', 'Bob Ferguson', 'Tom Tomov', 'Stewerd Matewson', 'David Bengalski']);
        // Keyboard navigation goes on from the clicked item.
        expect($combo.igCombo('activeIndex')).toBe(5);

        await clickExactly(p.item('Stewerd Matewson'), { modifiers: ['Control'] });
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, ['Mary Johnson', 'Bob Ferguson', 'Tom Tomov', 'David Bengalski']);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });
});

describe('igCombo deselectAll and clearInput with multiple selection', () => {
    it('deselectAll deselects every item and forgets the active item, firing no events', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithAltArrowDown($combo);
        await press('{Shift>}{ArrowDown}{ArrowDown}{ArrowDown}{/Shift}');
        expectSelected($combo, ['John Smith', 'Mary Johnson', 'Bob Ferguson']);
        const events = comboEvents($combo);

        $combo.igCombo('deselectAll');

        expect(events.take()).toEqual([]);
        expect(selectedTexts($combo)).toEqual([]);
        expect(shownSelection($combo)).toEqual([]);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        // Keyboard navigation starts again from the first item.
        await press('{ArrowDown}');
        expect(activeItems($combo)).toEqual(['John Smith']);
    });

    it('clearInput empties the field and deselects every item', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithAltArrowDown($combo);
        await press('{ArrowDown}{Enter}{ArrowDown}{Enter}');
        expectSelected($combo, ['John Smith', 'Mary Johnson']);

        $combo.igCombo('clearInput');

        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(selectedTexts($combo)).toEqual([]);
        expect(shownSelection($combo)).toEqual([]);
        expect(activeItems($combo)).toEqual([]);

        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);
        expect(p.text()).toBe('');
    });
});

describe('igCombo multiple selection by typing', () => {
    /** John, Mary, Bob, Tom, Stewerd, David, Anna, Hana, Betty; the value is the name. */
    function namesCombo(options = {}) {
        return createCombo({
            dataSource: firstNames(), textKey: 'Name', multiSelection: { enabled: true },
            animationShowDuration: 0, animationHideDuration: 0, delayInputChangeProcessing: 0, ...options,
        });
    }

    it('makes the first item that starts with the text active, without selecting it', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);

        await typeText($combo, 'a');
        await dropDownSettled($combo, true);

        expect(p.itemTexts()).toEqual(['Mary', 'David', 'Anna', 'Hana']);
        expect(activeItems($combo)).toEqual(['Anna']);
        expect(selectedTexts($combo)).toEqual([]);
        expect(p.text()).toBe('a');
        expect(p.value()).toBe('');
    });

    it('selects the item that starts with the text before a separator and completes its text', async () => {
        const $combo = await namesCombo();

        await typeText($combo, 'a, ');
        await dropDownSettled($combo, true);

        expectSelected($combo, ['Anna']);
        expect(comboParts($combo).itemTexts()).toHaveLength(9);
    });

    it('makes the match of the text after the last separator active, and selects it on Enter', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'a, ');
        await dropDownSettled($combo, true);

        await typeText($combo, 'Anna, h', { replace: true });
        expect(p.itemTexts()).toEqual(['John', 'Hana']);
        expect(activeItems($combo)).toEqual(['Hana']);
        expect(selectedTexts($combo)).toEqual(['Anna']);
        expect(p.text()).toBe('Anna, h');
        expect(p.value()).toBe('Anna');

        await press('{Enter}');
        expectSelected($combo, ['Anna', 'Hana']);
        expect($combo.igCombo('dropDownOpened')).toBe(true);

        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);
        expectSelected($combo, ['Anna', 'Hana']);
    });

    describe('with autoSelectFirstMatch false', () => {
        it('makes an item active only when its whole text is typed', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });
            const p = comboParts($combo);

            await typeText($combo, 'a');
            await dropDownSettled($combo, true);
            expect(p.itemTexts()).toEqual(['Mary', 'David', 'Anna', 'Hana']);
            expect(activeItems($combo)).toEqual([]);
            expect(selectedTexts($combo)).toEqual([]);

            await typeText($combo, 'anna', { replace: true });
            expect(activeItems($combo)).toEqual(['Anna']);
            expect(selectedTexts($combo)).toEqual([]);
            expect(p.text()).toBe('anna');
            expect(p.value()).toBe('');
        });

        it('selects an item whose whole text is typed before a separator', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });

            await typeText($combo, 'anna, ');
            await dropDownSettled($combo, true);

            expectSelected($combo, ['Anna']);
        });

        it('selects nothing for text that only starts an item, and removes it when the list closes', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });
            const p = comboParts($combo);
            await typeText($combo, 'anna, ');
            await dropDownSettled($combo, true);

            await typeText($combo, 'Anna, h', { replace: true });
            expect(p.itemTexts()).toEqual(['John', 'Hana']);
            expect(selectedTexts($combo)).toEqual(['Anna']);
            expect(p.text()).toBe('Anna, h');
            expect(p.value()).toBe('Anna');

            await press('{Alt>}{ArrowUp}{/Alt}');
            await dropDownSettled($combo, false);
            expectSelected($combo, ['Anna']);
        });
    });
});
