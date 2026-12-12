// igCombo and the mouse: the box and its buttons show the pointer over them, a disabled combo does
// not react, and the mouse wheel over a virtual list moves it an item at a time to its last item,
// without scrolling the page.
import { afterAll, beforeAll, describe, expect, it, onTestFinished } from 'vitest';
import { click, fixture, hover, loadIgnite } from '#harness';
import { clickItem, comboParts, createCombo, dropDownSettled } from './combo.js';
import { codes, products } from './data.js';
import { wheelList, wheelToEnd } from './virtualization.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps the positions exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

describe('igCombo under the pointer', () => {
    /** A combo with Chai selected, so the clear button shows, and an empty block below it to move the pointer to. */
    async function selectedCombo(options = {}) {
        const $combo = await createCombo({ dataSource: products(), textKey: 'ProductName', valueKey: 'ID', initialSelectedItems: [{ index: 0 }], ...options });
        const away = $('<div style="height: 100px;"></div>').appendTo(fixture());
        return { $combo, p: comboParts($combo), away };
    }

    const isHovered = ($element) => $element.hasClass('ui-state-hover');

    it('shows the box hovered while the pointer is over it', async () => {
        const { p, away } = await selectedCombo();
        expect(isHovered(p.box())).toBe(false);

        await hover(p.fieldHolder());
        expect(isHovered(p.box())).toBe(true);

        await hover(away);
        expect(isHovered(p.box())).toBe(false);
    });

    it('shows the drop-down button and the box hovered while the pointer is over the button', async () => {
        const { p, away } = await selectedCombo();

        await hover(p.button());
        expect(isHovered(p.button())).toBe(true);
        expect(isHovered(p.box())).toBe(true);

        await hover(away);
        expect(isHovered(p.button())).toBe(false);
        expect(isHovered(p.box())).toBe(false);
    });

    it('shows the clear button and the box hovered while the pointer is over the clear button', async () => {
        const { p, away } = await selectedCombo();
        expect(p.clearButton().is(':visible')).toBe(true);

        await hover(p.clearButton());
        expect(p.clearButton()[0]).toHaveClass('ui-igcombo-clear-hover', 'ui-state-hover');
        expect(isHovered(p.box())).toBe(true);
        expect(isHovered(p.button())).toBe(false);

        await hover(away);
        expect(p.clearButton()[0]).not.toHaveClass('ui-igcombo-clear-hover');
        expect(isHovered(p.clearButton())).toBe(false);
        expect(isHovered(p.box())).toBe(false);
    });

    it('shows nothing hovered and ignores clicks on its buttons while disabled', async () => {
        const { $combo, p } = await selectedCombo();
        $combo.igCombo('option', 'disabled', true);

        await hover(p.fieldHolder());
        expect(isHovered(p.box())).toBe(false);
        await hover(p.button());
        expect(isHovered(p.button())).toBe(false);
        await hover(p.clearButton());
        expect(isHovered(p.clearButton())).toBe(false);
        expect(isHovered(p.box())).toBe(false);

        await click(p.clearButton());
        await click(p.button());

        expect($combo.igCombo('text')).toBe('Chai');
        expect($combo.igCombo('value')).toBe(1);
        expect($combo.igCombo('dropDownOpened')).toBe(false);
    });
});

describe('igCombo virtual list and the mouse wheel', () => {
    const CODES = codes().map((record) => record.cd);

    /**
     * The 11 codes five rows at a time, with the item template, sizes and options of the old page, at
     * the top of a page that scrolls.
     */
    async function codesCombo() {
        const $combo = await createCombo({
            mode: 'editable', width: '80px', dropDownWidth: '280px',
            itemTemplate: '<div style="display: block;" title="${cdName}"><span style="width: 80px; display: inline-block;">${cd}</span>' +
                '<span style="width: 200px; display: inline-block;">${cdName}</span></div>',
            dataSource: codes(), enableClearButton: false, virtualization: true, placeHolder: ' ', textKey: 'cd', valueKey: 'cd',
            filteringType: 'none', highlightMatchesMode: 'startsWith', visibleItemsCount: 5, dropDownAttachedToBody: false,
        });
        $('<div style="height: 3000px;"></div>').appendTo(fixture());
        onTestFinished(() => window.scrollTo(0, 0));
        return $combo;
    }

    /** The codes the rows show (the first span of the template). */
    function shownCodes($combo) {
        return comboParts($combo).items().map((_, item) => $(item).find('span').first().text()).get();
    }

    async function openDropDown($combo) {
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
    }

    // S.T. June 15th, 2015 Bug 194461: the page moved while the wheel turned over the items.
    it('moves the list one item a notch, and the page not at all', async () => {
        const $combo = await codesCombo();
        await openDropDown($combo);
        expect(document.documentElement.scrollHeight).toBeGreaterThan(window.innerHeight);
        const itemHeight = comboParts($combo).items().first().outerHeight();

        for (let notch = 1; notch <= 3; notch++) {
            await wheelList($combo, 1);

            expect($combo.igCombo('listScrollTop')).toBe(notch * itemHeight);
            await expect.poll(() => shownCodes($combo)).toEqual(CODES.slice(notch, notch + 5));
            expect(window.scrollY).toBe(0);
        }
    });

    it('keeps the page still when the wheel turns on at the end of the list', async () => {
        const $combo = await codesCombo();
        await openDropDown($combo);
        await wheelToEnd($combo);

        await wheelList($combo, 3);

        expect(window.scrollY).toBe(0);
        expect(shownCodes($combo)).toEqual(CODES.slice(-5));
    });

    // The last item was not displayed with virtualization; the old page also changed load on demand
    // after creating the combo, which binds the data again.
    it('shows the last record whole in the last row at the end, also after loadOnDemandSettings changes', async () => {
        const $combo = await codesCombo();
        $combo.igCombo('option', 'loadOnDemandSettings', { enabled: true, pageSize: 3 });
        expect($combo.igCombo('items')).toHaveLength(11);
        await openDropDown($combo);

        await wheelToEnd($combo);

        await expect.poll(() => shownCodes($combo)).toEqual(CODES.slice(-5));
        const p = comboParts($combo);
        const last = p.items().last();
        expect(last.attr('data-value')).toBe('011');
        expect(last.text()).toBe('01100000011');
        expect(last[0].getBoundingClientRect().bottom).toBe(p.list()[0].getBoundingClientRect().bottom);

        await clickItem($combo, '01100000011');
        await dropDownSettled($combo, false);

        expect($combo.igCombo('value')).toBe('011');
    });
});
