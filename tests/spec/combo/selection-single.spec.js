// igCombo with single selection: the keys that open, close and move the selection, typing that
// selects, and allowCustomValue. The keys move the selection itself, so each step fires
// selectionChanging and selectionChanged.
import { describe, expect, it, onTestFinished } from 'vitest';
import { clickExactly, fixture, loadIgnite, press } from '#harness';
import { clickItem, closeWithButton, comboParts, createCombo, dropDownSettled, selectedTexts, typeText } from './combo.js';
import { firstNames, mixedRecords, people } from './data.js';
import { comboEvents, focusField, shownSelection } from './selection.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

const CHANGED = ['selectionChanging', 'selectionChanged'];
const OPENED = ['dropDownOpening', 'dropDownOpened'];
const CLOSED = ['dropDownClosing', 'dropDownClosed'];

/** Six people, by name only: the value is the name too. */
function peopleCombo(options = {}) {
    return createCombo({
        dataSource: people(6), textKey: 'Name', animationShowDuration: 0, animationHideDuration: 0, ...options,
    });
}

/** Focuses the field and opens the list with ArrowDown. */
async function openWithArrowDown($combo) {
    await focusField($combo);
    await press('{ArrowDown}');
    await dropDownSettled($combo, true);
}

/** Expects `text` in the field and as the value, and its item alone shown as selected. */
function expectSelected($combo, text) {
    const p = comboParts($combo);
    expect(p.text()).toBe(text);
    expect(p.value()).toBe(text);
    expect(selectedTexts($combo)).toEqual([text]);
    expect(shownSelection($combo)).toEqual([text]);
}

describe('igCombo single selection with the keyboard', () => {
    it('opens the list on ArrowDown and selects the first item on the next ArrowDown', async () => {
        const $combo = await peopleCombo();
        const events = comboEvents($combo);

        await openWithArrowDown($combo);
        expect(events.take()).toEqual(OPENED);
        expect(selectedTexts($combo)).toEqual([]);

        await press('{ArrowDown}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'John Smith');
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });

    it('closes the list on ArrowUp from the first item and opens it on Alt+ArrowDown, keeping the selection', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithArrowDown($combo);
        await press('{ArrowDown}');
        const events = comboEvents($combo);

        await press('{ArrowUp}');
        await dropDownSettled($combo, false);
        expect(events.take()).toEqual(CLOSED);
        expect(p.dropDown().outerHeight()).toBe(0);
        expectSelected($combo, 'John Smith');

        await press('{Alt>}{ArrowDown}{/Alt}');
        await dropDownSettled($combo, true);
        expect(events.take()).toEqual(OPENED);
        expect(p.dropDown().outerHeight()).toBeGreaterThan(0);
        expectSelected($combo, 'John Smith');
    });

    it('selects the next and the previous item with ArrowDown and ArrowUp, keeping the list open', async () => {
        const $combo = await peopleCombo();
        await openWithArrowDown($combo);
        await press('{ArrowDown}');
        const events = comboEvents($combo);

        await press('{ArrowDown}{ArrowDown}');
        expect(events.take()).toEqual([...CHANGED, ...CHANGED]);
        expectSelected($combo, 'Bob Ferguson');
        expect($combo.igCombo('activeIndex')).toBe(2);

        await press('{ArrowUp}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'Mary Johnson');
        expect($combo.igCombo('activeIndex')).toBe(1);
        expect($combo.igCombo('dropDownOpened')).toBe(true);
    });

    it('selects the first item on Ctrl+Home and the last on Ctrl+End', async () => {
        const $combo = await peopleCombo();
        await openWithArrowDown($combo);
        await press('{ArrowDown}{ArrowDown}');
        const events = comboEvents($combo);

        await press('{Control>}{Home}{/Control}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'John Smith');

        await press('{Control>}{End}{/Control}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'David Bengalski');
    });

    it('selects a page up on PageUp and a page down on PageDown, without scrolling the page', async () => {
        // Between tall blocks, so the page can scroll both ways: in a plain text field PageUp and
        // PageDown scroll it.
        const spacer = () => $('<div>').css('height', '2000px').appendTo(fixture());
        onTestFinished(() => window.scrollTo(0, 0));
        spacer();
        const $combo = await peopleCombo();
        spacer();
        await openWithArrowDown($combo);
        await press('{Control>}{End}{/Control}');
        const scrolled = window.scrollY;
        expect(scrolled).toBeGreaterThan(0);
        const events = comboEvents($combo);

        // A page is visibleItemsCount (15) items: more than the six there are.
        await press('{PageUp}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'John Smith');
        expect(window.scrollY).toBe(scrolled);

        await press('{PageDown}');
        expect(events.take()).toEqual(CHANGED);
        expectSelected($combo, 'David Bengalski');
        expect(window.scrollY).toBe(scrolled);
    });

    it('closes the list on Escape, keeping the selection', async () => {
        const $combo = await peopleCombo();
        await openWithArrowDown($combo);
        await press('{Control>}{End}{/Control}');
        const events = comboEvents($combo);

        await press('{Escape}');
        await dropDownSettled($combo, false);

        expect(events.take()).toEqual(CLOSED);
        expectSelected($combo, 'David Bengalski');
    });

    it('marks the item set with activeIndex without selecting it, also when the list closes on Alt+ArrowUp', async () => {
        const $combo = await peopleCombo();
        const p = comboParts($combo);
        await openWithArrowDown($combo);
        await press('{Control>}{End}{/Control}');

        $combo.igCombo('deselect', p.item('David Bengalski'));
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(shownSelection($combo)).toEqual([]);

        $combo.igCombo('activeIndex', 1);
        expect($combo.igCombo('activeIndex')).toBe(1);
        expect(p.item('Mary Johnson')[0]).toHaveClass('ui-igcombo-item-in-focus');
        const events = comboEvents($combo);

        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);

        expect(events.take()).toEqual(CLOSED);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(selectedTexts($combo)).toEqual([]);
    });

    // Bug #190262
    it('closes the list on Enter on the item that is already selected', async () => {
        const $combo = await createCombo({ dataSource: mixedRecords(), textKey: 'Name', valueKey: 'ID' });
        await openWithArrowDown($combo);
        await press('{ArrowDown}');
        expect(selectedTexts($combo)).toEqual(['John']);
        const events = comboEvents($combo);

        await press('{Enter}');
        await dropDownSettled($combo, false);

        // dropDownClosing fires twice here (listed in the pull request); only dropDownClosed is counted.
        const fired = events.take();
        expect(fired.filter((name) => name === 'dropDownClosed')).toEqual(['dropDownClosed']);
        expect(fired.filter((name) => name.startsWith('selection'))).toEqual([]);
        expect(selectedTexts($combo)).toEqual(['John']);
        expect(comboParts($combo).text()).toBe('John');
    });
});

describe('igCombo single selection by typing', () => {
    /** John, Mary, Bob, Tom, Stewerd, David, Anna, Hana, Betty; the value is the name. */
    function namesCombo(options = {}) {
        return createCombo({
            dataSource: firstNames(), textKey: 'Name', animationShowDuration: 0, animationHideDuration: 0,
            delayInputChangeProcessing: 0, ...options,
        });
    }

    it('shows the items that contain the text and selects the first that starts with it', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);

        await typeText($combo, 'h');
        await dropDownSettled($combo, true);

        expect(p.itemTexts()).toEqual(['John', 'Hana']);
        expect(shownSelection($combo)).toEqual(['Hana']);
        expect(p.text()).toBe('h');
        expect(p.value()).toBe('Hana');
    });

    it('shows the selected item\'s text and every item once the list closes', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'h');
        await dropDownSettled($combo, true);

        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);

        expect(p.text()).toBe('Hana');
        expect(p.value()).toBe('Hana');
        expect(p.itemTexts()).toEqual(firstNames().map((record) => record.Name));
        expect(shownSelection($combo)).toEqual(['Hana']);
    });

    it('deselects when no item starts with the text, and empties the field when the list closes', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'h');
        await dropDownSettled($combo, true);
        await press('{Alt>}{ArrowUp}{/Alt}');
        await dropDownSettled($combo, false);

        await typeText($combo, 'hn', { replace: true });
        await dropDownSettled($combo, true);

        // "John" contains "hn" but does not start with it.
        expect(p.itemTexts()).toEqual(['John']);
        expect(p.text()).toBe('hn');
        expect(p.value()).toBe('');
        expect(selectedTexts($combo)).toEqual([]);

        await closeWithButton($combo);

        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(shownSelection($combo)).toEqual([]);
    });

    it('closes the list on a click on the item typing selected, and shows its text', async () => {
        const $combo = await namesCombo();
        const p = comboParts($combo);
        await typeText($combo, 'm');
        await dropDownSettled($combo, true);
        expect(p.itemTexts()).toEqual(['Mary', 'Tom']);
        expect(shownSelection($combo)).toEqual(['Mary']);

        await clickItem($combo, 'Mary');
        await dropDownSettled($combo, false);

        expect(p.text()).toBe('Mary');
        expect(p.value()).toBe('Mary');
        expect(p.itemTexts()).toHaveLength(9);
        expect(shownSelection($combo)).toEqual(['Mary']);
    });

    describe('with autoSelectFirstMatch false', () => {
        it('selects nothing while the text only starts an item, and empties the field when the list closes', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });
            const p = comboParts($combo);

            await typeText($combo, 'h');
            await dropDownSettled($combo, true);
            expect(p.itemTexts()).toEqual(['John', 'Hana']);
            expect(selectedTexts($combo)).toEqual([]);
            expect(p.text()).toBe('h');
            expect(p.value()).toBe('');

            await press('{Alt>}{ArrowUp}{/Alt}');
            await dropDownSettled($combo, false);

            expect(p.text()).toBe('');
            expect(p.value()).toBe('');
            expect(shownSelection($combo)).toEqual([]);
        });

        it('selects the item whose whole text is typed, in any case', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });
            const p = comboParts($combo);

            await typeText($combo, 'hana');
            await dropDownSettled($combo, true);
            expect(p.text()).toBe('hana');
            expect(p.value()).toBe('Hana');
            expect(shownSelection($combo)).toEqual(['Hana']);

            await closeWithButton($combo);

            expect(p.text()).toBe('Hana');
            expect(shownSelection($combo)).toEqual(['Hana']);
        });

        it('deselects when the text changes and selects the item clicked then', async () => {
            const $combo = await namesCombo({ autoSelectFirstMatch: false });
            const p = comboParts($combo);
            await typeText($combo, 'hana');
            await dropDownSettled($combo, true);

            await typeText($combo, 'm', { replace: true });
            expect(p.itemTexts()).toEqual(['Mary', 'Tom']);
            expect(selectedTexts($combo)).toEqual([]);
            expect(p.value()).toBe('');

            await clickItem($combo, 'Mary');
            await dropDownSettled($combo, false);

            expect(p.text()).toBe('Mary');
            expect(p.value()).toBe('Mary');
            expect(shownSelection($combo)).toEqual(['Mary']);
        });
    });
});

// Not planned, #2445: under single selection, value() gives a custom value in an array (["w"]). This
// takes a single value either way, as the old page's loose comparison did; nothing, or another value,
// still fails.
function singleValue($combo) {
    const value = $combo.igCombo('value');
    return Array.isArray(value) && value.length <= 1 ? (value[0] ?? '') : value;
}

// Bug #236423 (#986): the field took the clicked item's text even when selectionChanging canceled the selection.
describe('igCombo allowCustomValue', () => {
    it('keeps typed text as the value, also when selectionChanging cancels a click on an item', async () => {
        const changing = [];
        const $combo = await createCombo({
            dataSource: ['test', 'test1', 'test2'], itemTemplate: '<span>${value}</span>',
            autoSelectFirstMatch: false, allowCustomValue: true, filteringType: 'none',
            animationShowDuration: 0, animationHideDuration: 0,
            // Lets only "test" (and deselection) through.
            selectionChanging: (event, ui) => {
                const text = ui.items.length ? ui.items[0].data.text : null;
                changing.push(text);
                return text === null || text === 'test';
            },
        });
        const p = comboParts($combo);

        await typeText($combo, 'w');
        await dropDownSettled($combo, true);
        // The value input takes custom text when the combo refreshes its value.
        $combo.igCombo('refreshValue');
        expect(p.value()).toBe('w');

        await clickExactly(p.item('test1'));
        expect(changing).toEqual(['test1']);
        expect(p.text()).toBe('w');
        expect(p.value()).toBe('w');
        expect(singleValue($combo)).toBe('w');
        expect(selectedTexts($combo)).toEqual([]);

        await clickItem($combo, 'test');
        await dropDownSettled($combo, false);

        expect(changing).toEqual(['test1', 'test']);
        expect(p.text()).toBe('test');
        expect($combo.igCombo('value')).toBe('test');
    });
});
