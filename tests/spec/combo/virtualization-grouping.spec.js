// igCombo grouping: the items sorted into groups under a header each, the direction of the groups,
// selecting by index, value and click with group headers in the list, and grouping together with
// virtualization, with more records than rows and with fewer.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, press } from '#harness';
import { clickItem, comboParts, createCombo, dropDownSettled, selectedTexts, typeText } from './combo.js';
import { products } from './data.js';
import { listRows, wheelList, wheelToEnd } from './virtualization.js';

await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps the scroll positions exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

const CARS = [
    ['1', 'Saab', 'Swedish car'], ['2', 'Volvo', 'Swedish car'], ['3', 'Mercedes', 'German car'],
    ['4', 'Moscvitch', 'Russian car'], ['5', 'Audi', 'German car'], ['6', 'Lada', 'Russian car'],
    ['7', 'VW', 'German car'], ['8', 'Kamaz', 'Russian car'], ['9', 'Porsche', 'German car'],
    ['10', 'Zil', 'Russian car'],
];

/** Ten cars `{ ID, Name, Type }` of three types, the types not in order. */
function cars() {
    return CARS.map(([ID, Name, Type]) => ({ ID, Name, Type }));
}

// The groups in ascending order, each with its cars in the order of the data.
const GERMAN = ['[German car]', 'Mercedes', 'Audi', 'VW', 'Porsche'];
const RUSSIAN = ['[Russian car]', 'Moscvitch', 'Lada', 'Kamaz', 'Zil'];
const SWEDISH = ['[Swedish car]', 'Saab', 'Volvo'];

async function openDropDown($combo) {
    $combo.igCombo('openDropDown');
    await dropDownSettled($combo, true);
}

describe('igCombo grouping', () => {
    function carsCombo(options = {}, data = cars()) {
        return createCombo({ dataSource: data, textKey: 'Name', valueKey: 'ID', grouping: { key: 'Type', dir: 'asc' }, ...options });
    }

    it('renders the items under a header for each group, before and after the drop-down opens', async () => {
        const $combo = await carsCombo();
        const p = comboParts($combo);

        expect(listRows($combo)).toEqual([...GERMAN, ...RUSSIAN, ...SWEDISH]);

        await openDropDown($combo);

        expect(listRows($combo)).toEqual([...GERMAN, ...RUSSIAN, ...SWEDISH]);
        // Only the items carry a value.
        expect(p.groupHeaders().map((_, header) => header.hasAttribute('data-value')).get()).toEqual([false, false, false]);
        expect(p.items().map((_, item) => item.getAttribute('data-value')).get()).toEqual(['3', '5', '7', '9', '4', '6', '8', '10', '1', '2']);
    });

    it('turns the order of the groups when grouping.dir changes, open or closed', async () => {
        const $combo = await carsCombo();
        await openDropDown($combo);

        $combo.igCombo('option', 'grouping', { key: 'Type', dir: 'desc' });

        expect(listRows($combo)).toEqual([...SWEDISH, ...RUSSIAN, ...GERMAN]);

        $combo.igCombo('closeDropDown');
        await dropDownSettled($combo, false);

        expect(listRows($combo)).toEqual([...SWEDISH, ...RUSSIAN, ...GERMAN]);
    });

    describe('selection', () => {
        it('selects by index in the grouped order, headers not counted', async () => {
            const $combo = await carsCombo({ initialSelectedItems: [{ index: 0 }] });
            expect($combo.igCombo('text')).toBe('Mercedes');

            $combo.igCombo('index', 1);
            expect($combo.igCombo('text')).toBe('Audi');

            $combo.igCombo('index', 9);
            expect($combo.igCombo('text')).toBe('Volvo');
        });

        it('selects by value', async () => {
            const $combo = await carsCombo();

            $combo.igCombo('value', 1);

            expect($combo.igCombo('text')).toBe('Saab');
            expect(selectedTexts($combo)).toEqual(['Saab']);
        });

        it.each([
            ['an index past the last item', 'index', 10],
            ['a value no item has', 'value', 11],
        ])('selects nothing for %s', async (_, method, argument) => {
            const $combo = await carsCombo({ initialSelectedItems: [{ index: 0 }] });

            $combo.igCombo(method, argument);

            expect($combo.igCombo('text')).toBe('');
            expect($combo.igCombo('selectedItems')).toBeNull();
        });

        it('keeps the selection and stays open when a group header is clicked', async () => {
            const $combo = await carsCombo({ closeDropDownOnBlur: false, initialSelectedItems: [{ index: 1 }] });
            await openDropDown($combo);

            await clickExactly(comboParts($combo).groupHeaders().first());

            expect(selectedTexts($combo)).toEqual(['Audi']);
            expect($combo.igCombo('dropDownOpened')).toBe(true);
        });

        it('selects the record of the item clicked under a group header', async () => {
            const data = cars();
            const $combo = await carsCombo({ closeDropDownOnBlur: false }, data);
            await openDropDown($combo);

            await clickItem($combo, 'Porsche');
            await dropDownSettled($combo, false);

            const selected = $combo.igCombo('selectedItems');
            expect(selected).toHaveLength(1);
            expect(selected[0].data).toBe(data.find((record) => record.ID === '9'));
            expect($combo.igCombo('text')).toBe('Porsche');
        });
    });
});

describe('igCombo grouping with virtualization', () => {
    // products() grouped by supplier, in ascending order:
    const GROUPED = [
        "[Cooperativa de Quesos 'Las Cabras']", 'Queso Cabrales',
        '[Exotic Liquids]', 'Chai', 'Chang', 'Aniseed Syrup',
        "[Grandma Kelly's Homestead]", "Grandma's Boysenberry Spread", "Uncle Bob's Organic Dried Pears", 'Northwoods Cranberry Sauce',
        '[New Orleans Cajun Delights]', "Chef Anton's Cajun Seasoning", "Chef Anton's Gumbo Mix",
        '[Tokyo Traders]', 'Mishi Kobe Niku', 'Ikura',
    ];

    /** The 11 products grouped by supplier, four rows at a time, with multiple selection. */
    async function productsCombo() {
        const $combo = await createCombo({
            virtualization: true, dataSource: products(), valueKey: 'ID', textKey: 'ProductName', width: 200, height: 30,
            // Load on demand pages remote data only; with local data it changes nothing.
            loadOnDemandSettings: { enabled: true, pageSize: 2 },
            visibleItemsCount: 4, grouping: { key: 'SupplierName' }, multiSelection: { enabled: true },
            dropDownAttachedToBody: false,
        });
        await openDropDown($combo);
        return $combo;
    }

    /** The products in the grouped order, without the headers: the order of index and itemsFromIndex. */
    const RECORDS = GROUPED.filter((row) => !row.startsWith('['));

    /**
     * Expects `rows` to be four consecutive rows of the grouped list, past its start. Where exactly they
     * start is left open: the scroll range counts the records and not the headers (#2441), and a fix
     * may count both.
     */
    function expectRowsFurtherDown(rows) {
        const start = GROUPED.indexOf(rows[0]);
        expect(start).toBeGreaterThan(0);
        expect(rows).toEqual(GROUPED.slice(start, start + 4));
    }

    it('renders visibleItemsCount rows, group headers included', async () => {
        const $combo = await productsCombo();

        expect(listRows($combo)).toEqual(GROUPED.slice(0, 4));
        expect(comboParts($combo).items()).toHaveLength(2);
        // Every record is there to scroll to.
        expect($combo.igCombo('items')).toHaveLength(11);
    });

    it('shows the records further down in the same rows when the wheel turns', async () => {
        const $combo = await productsCombo();
        const rows = comboParts($combo).itemHolder().children().get();

        await wheelList($combo, 1);

        await expect.poll(() => listRows($combo)[0]).not.toBe(GROUPED[0]);
        const shown = listRows($combo);
        // A notch scrolls one item height: one row further, or one record and the header before it.
        expect([1, 2]).toContain(GROUPED.indexOf(shown[0]));
        expectRowsFurtherDown(shown);
        expect(comboParts($combo).itemHolder().children().get()).toEqual(rows);
    });

    it('finds the rows of the records shown by index, value and element, and selects the record of a row', async () => {
        const $combo = await productsCombo();
        const p = comboParts($combo);
        const [queso, chai] = p.items().get();
        expect($combo.igCombo('itemsFromIndex', [0, 1]).map((item) => item.element[0])).toEqual([queso, chai]);
        expect($combo.igCombo('itemsFromValue', 11).element[0]).toBe(queso);

        // Two notches take Queso Cabrales, the first record, out of the rows.
        await wheelList($combo, 2);
        await expect.poll(() => p.itemTexts()).not.toContain('Queso Cabrales');
        expectRowsFurtherDown(listRows($combo));

        const shown = p.items().get();
        const texts = p.itemTexts();
        expect($combo.igCombo('itemsFromIndex', RECORDS.indexOf(texts[0])).element[0]).toBe(shown[0]);
        expect($combo.igCombo('itemsFromElement', p.items()).map((item) => item.data.ProductName)).toEqual(texts);
        const scrolledOut = $combo.igCombo('itemsFromValue', 11);
        expect(scrolledOut.data.ProductName).toBe('Queso Cabrales');
        expect(scrolledOut.element).toHaveLength(0);

        $combo.igCombo('select', p.items().eq(1));

        expect(selectedTexts($combo)).toEqual([texts[1]]);
        expect(p.selectedItems().get()).toEqual([shown[1]]);
    });

    // Known bug COMBO-VIRTUAL-GROUPS-END, #2441 (tests/README.md): the scroll range counts the records
    // only, so the group headers in the last rows push the last records out, and they never show.
    it('shows the last records, under their group header, when scrolled to the end', async () => {
        const $combo = await productsCombo();

        await wheelToEnd($combo);

        await expect.poll(() => listRows($combo).slice(-3)).toEqual(['[Tokyo Traders]', 'Mishi Kobe Niku', 'Ikura']);
    });

    // Bug 247163: with fewer records than visibleItemsCount, items were missing.
    describe('with fewer records than visibleItemsCount', () => {
        const CITIES = [
            ['FRANCE', 'Paris', 100000003], ['FRANCE', 'Leone', 100000002], ['INDIA', 'PUNE', 100000005],
            ['RUSSIA', 'Moscow', 100000004], ['RUSSIA', 'Vladivostok', 100000001],
        ];
        const ALL = ['[FRANCE]', 'Paris, FRANCE', 'Leone, FRANCE', '[INDIA]', 'PUNE, INDIA', '[RUSSIA]', 'Moscow, RUSSIA', 'Vladivostok, RUSSIA'];

        /** Five cities in three countries, ten rows, filtered locally by contains, with autoComplete. */
        function citiesCombo() {
            return createCombo({
                dataSource: CITIES.map(([country, city, id]) => ({ country, city, id, description: `${city}, ${country}` })),
                animationShowDuration: 0, animationHideDuration: 0, width: '300px', textKey: 'description', valueKey: 'id',
                filteringType: 'local', filteringCondition: 'contains', highlightMatchesMode: 'contains', selectItemBySpaceKey: false,
                grouping: { key: 'country' }, autoComplete: true, visibleItemsCount: 10, virtualization: true,
            });
        }

        it('renders every item under its group header, without a scrollbar', async () => {
            const $combo = await citiesCombo();
            const p = comboParts($combo);

            await openDropDown($combo);

            expect(listRows($combo)).toEqual(ALL);
            expect(p.scrollHolder().is(':visible')).toBe(false);
        });

        it('renders them all again after a filtered item is selected and the selection cleared', async () => {
            const $combo = await citiesCombo();
            await typeText($combo, 'par');
            expect(listRows($combo)).toEqual(['[FRANCE]', 'Paris, FRANCE']);
            await press('{Enter}');
            await dropDownSettled($combo, false);
            expect(selectedTexts($combo)).toEqual(['Paris, FRANCE']);

            $combo.igCombo('deselectAll');
            await openDropDown($combo);

            expect(listRows($combo)).toEqual(ALL);
            expect(comboParts($combo).scrollHolder().is(':visible')).toBe(false);
        });
    });
});
