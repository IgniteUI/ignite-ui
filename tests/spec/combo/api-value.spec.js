// igCombo: what it holds and shows through its value and text methods: custom values
// (allowCustomValue), the item separator of multiple selection, items with an empty text, text that
// filters, and the records of a remote list that loads on demand.
import { describe, expect, it } from 'vitest';
import { click, fakeRemote, loadIgnite } from '#harness';
import { comboParts, createCombo, dropDownSettled, selectedTexts, typeText } from './combo.js';
import { mixedRecords, people, products } from './data.js';
import { ORDERS_URL, ordersService } from './remote.js';
import { members, outsideButton, submitted } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

// Not planned, #2445: under single selection, value() gives a custom value in an array (["a"]). These
// checks take a single value either way, as the old page's loose comparisons did; nothing, or another
// value, still fails.
function singleValue($combo) {
    const value = $combo.igCombo('value');
    return Array.isArray(value) && value.length <= 1 ? (value[0] ?? '') : value;
}

describe('igCombo allowCustomValue', () => {
    function customCombo() {
        return createCombo({
            dataSource: people(), textKey: 'Name', valueKey: 'ID', inputName: 'person',
            animationShowDuration: 0, animationHideDuration: 0, allowCustomValue: true,
        });
    }

    it('holds typed text that matches no item as its value once refreshValue is called', async () => {
        const $combo = await customCombo();
        const p = comboParts($combo);
        await typeText($combo, 'a');
        expect(p.value()).toBe('');

        $combo.igCombo('refreshValue');

        expect(p.text()).toBe('a');
        expect($combo.igCombo('text')).toBe('a');
        expect(p.value()).toBe('a');
        expect(singleValue($combo)).toBe('a');
        expect(submitted($combo)).toEqual([['person', 'a']]);
    });

    // Not planned, #2445: with single selection value() returns a
    // custom value in an array (["a"]), where it returns the value itself for a selected item.
    it.skip('returns a custom value from value() as it returns the value of a selected item', async () => {
        const $combo = await customCombo();
        $combo.igCombo('value', 2);
        expect($combo.igCombo('value')).toBe(2);

        await typeText($combo, 'a', { replace: true });
        $combo.igCombo('refreshValue');

        expect(comboParts($combo).value()).toBe('a');
        expect($combo.igCombo('value')).toBe('a');
    });

    it('shows and holds a value that matches no item when given one by value()', async () => {
        const $combo = await customCombo();
        const p = comboParts($combo);

        $combo.igCombo('value', 'ab');

        expect(p.text()).toBe('ab');
        expect(p.value()).toBe('ab');
        expect(singleValue($combo)).toBe('ab');
        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.clearButton()[0]).toBeVisible();
        expect(submitted($combo)).toEqual([['person', 'ab']]);
    });

    it('changes only the text, not the value, when given a text by text()', async () => {
        const $combo = await customCombo();
        const p = comboParts($combo);
        $combo.igCombo('value', 'ab');

        $combo.igCombo('text', 'abc');

        expect(p.text()).toBe('abc');
        expect($combo.igCombo('text')).toBe('abc');
        expect(p.value()).toBe('ab');
        expect(singleValue($combo)).toBe('ab');
        expect(submitted($combo)).toEqual([['person', 'ab']]);
    });

    it('empties the text and the value on clearInput', async () => {
        const $combo = await customCombo();
        const p = comboParts($combo);
        $combo.igCombo('value', 'ab');
        $combo.igCombo('text', 'abc');

        $combo.igCombo('clearInput');

        expect(p.text()).toBe('');
        expect($combo.igCombo('text')).toBe('');
        expect(p.value()).toBe('');
        expect(singleValue($combo)).toBe('');
        expect(submitted($combo)).toEqual([['person', '']]);
    });

    it('keeps typed text that matches no item when the field loses the focus', async () => {
        const $combo = await customCombo();
        const outside = outsideButton();
        await typeText($combo, 'custom');

        await click(outside);
        await dropDownSettled($combo, false);

        expect(comboParts($combo).text()).toBe('custom');
        expect(comboParts($combo).value()).toBe('custom');
    });
});

describe('igCombo item separator', () => {
    // The old page filtered remotely; the separator does not depend on the filtering.
    describe.each(['local', 'remote'])('with %s filtering', (filteringType) => {
        async function johnSelected() {
            const $combo = await createCombo({
                dataSource: mixedRecords(), textKey: 'Name', valueKey: 'ID', filteringType,
                multiSelection: { enabled: true, itemSeparator: ', ' },
            });
            $combo.igCombo('select', $combo.igCombo('items')[0].element);
            return $combo;
        }

        it('shows the selection without the separator while the field has no focus', async () => {
            const $combo = await johnSelected();

            expect($combo.igCombo('text')).toBe('John');
            expect(comboParts($combo).value()).toBe('0');
        });

        it('adds the separator after the selection when the field gets the focus, with the caret after it', async () => {
            const $combo = await johnSelected();
            const field = comboParts($combo).input()[0];

            await click(field);

            expect($combo.igCombo('text')).toBe('John, ');
            expect([field.selectionStart, field.selectionEnd]).toEqual([6, 6]);
            expect(comboParts($combo).value()).toBe('0');
        });

        it('adds the separator when openDropDown focuses the field, and removes it when the field loses the focus', async () => {
            const $combo = await johnSelected();
            const outside = outsideButton();
            $combo.igCombo('openDropDown');
            expect($combo.igCombo('text')).toBe('John, ');
            await dropDownSettled($combo, true);

            await click(outside);
            expect($combo.igCombo('text')).toBe('John');
            await dropDownSettled($combo, false);

            expect($combo.igCombo('text')).toBe('John');
            expect(comboParts($combo).value()).toBe('0');
            expect($combo.igCombo('value')).toEqual([0]);
        });
    });
});

describe('igCombo item with an empty text', () => {
    function membersCombo() {
        return createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID', dropDownAttachedToBody: false });
    }

    it('shows the item as blank', async () => {
        const $combo = await membersCombo();

        expect(comboParts($combo).items().eq(0).text().trim()).toBe('');
    });

    it('shows the item as blank with format "none", which leaves its text unformatted', async () => {
        const $combo = await createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID', format: 'none' });

        expect(comboParts($combo).items().eq(0).text().trim()).toBe('');
    });

    // Only an empty text is shown blank: other texts are escaped, also 0 and a text that reads "&nbsp;".
    it.each([
        { text: 0, shown: '0' },
        { text: '&nbsp;', shown: '&nbsp;' },
    ])('shows the text $text of an item as it is', async ({ text, shown }) => {
        const $combo = await createCombo({ dataSource: [{ ID: 1, Name: text }, { ID: 2, Name: 'John' }], textKey: 'Name', valueKey: 'ID' });

        expect(comboParts($combo).itemTexts()).toEqual([shown, 'John']);
    });

    it('shows an empty field without the placeholder while the item is selected, and holds its value', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);
        expect(p.input().attr('placeholder')).toBe('select...');

        $combo.igCombo('value', 0);

        expect(p.text()).toBe('');
        expect(p.input().attr('placeholder')).toBeUndefined();
        expect(p.value()).toBe('0');
        expect($combo.igCombo('value')).toBe(0);
    });

    it('shows the placeholder again when the item is deselected', async () => {
        const $combo = await membersCombo();
        const p = comboParts($combo);
        $combo.igCombo('value', 0);

        $combo.igCombo('deselectAll');

        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
        expect(p.input().attr('placeholder')).toBe('select...');
    });
});

describe('igCombo text and the items it filters', () => {
    it('filters the list by the text it is given, and lists all items in items()', async () => {
        const $combo = await createCombo({ dataSource: products(), textKey: 'ProductName', valueKey: 'ID', multiSelection: { enabled: true } });
        const p = comboParts($combo);
        const chProducts = ['Chai', 'Chang', 'Chef Anton\'s Cajun Seasoning', 'Chef Anton\'s Gumbo Mix'];

        $combo.igCombo('text', 'Ch');

        expect(p.itemTexts()).toEqual(chProducts);
        expect($combo.igCombo('filteredItems').map((item) => item.data.ProductName)).toEqual(chProducts);
        expect($combo.igCombo('items').map((item) => item.data.ProductName)).toEqual(products().map((product) => product.ProductName));

        // The same text again changes nothing.
        $combo.igCombo('text', 'Ch');
        expect(p.itemTexts()).toEqual(chProducts);
        expect($combo.igCombo('filteredItems')).toHaveLength(4);
    });
});

describe('igCombo with load on demand', () => {
    // Pages of five of the eleven products, so the last six are not loaded at first.
    async function remoteProducts() {
        await fakeRemote(ordersService({ records: products() }));
        return createCombo({
            dataSource: `${ORDERS_URL}?callback=?`, responseDataKey: 'd.results.Results',
            responseTotalRecCountKey: 'd.results.Count', textKey: 'ProductName', valueKey: 'ID',
            loadOnDemandSettings: { enabled: true, pageSize: 5 }, filteringType: 'remote', autoComplete: true,
        });
    }

    it('selects an item by its element and finds the records of loaded items only', async () => {
        const $combo = await remoteProducts();
        const p = comboParts($combo);
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        expect(p.itemTexts()).toEqual(['Chai', 'Chang', 'Aniseed Syrup', 'Chef Anton\'s Cajun Seasoning', 'Chef Anton\'s Gumbo Mix']);

        $combo.igCombo('select', p.items().eq(1));

        expect(selectedTexts($combo)).toEqual(['Chang']);
        expect(p.text()).toBe('Chang');
        expect(p.value()).toBe('2');
        expect($combo.igCombo('dataForValue', 4)).toEqual(products()[3]);
        // Ikura is on the second page; 44 is no product.
        expect($combo.igCombo('dataForValue', 10)).toBeNull();
        expect($combo.igCombo('dataForValue', 44)).toBeNull();
    });

    it('deselects everything on deselectAll', async () => {
        const $combo = await remoteProducts();
        const p = comboParts($combo);
        $combo.igCombo('openDropDown');
        await dropDownSettled($combo, true);
        $combo.igCombo('select', p.items().eq(0));

        $combo.igCombo('deselectAll');

        expect($combo.igCombo('selectedItems')).toBeNull();
        expect(p.selectedItems()).toHaveLength(0);
        expect(p.text()).toBe('');
        expect(p.value()).toBe('');
    });
});
