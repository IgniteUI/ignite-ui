// igCombo: filtering the items it holds (filteringType "local", the default) through the API (filter,
// filterByExpressions, clearFiltering) and by typing, the filtering events, and filteringType "none".
// Filtering on the server and with load on demand is in filtering-remote.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { comboParts, createCombo } from './combo.js';
import { loremItems, people, products } from './data.js';
import { TURKISH_DOTLESS_I, typeKey } from './filtering.js';

await loadIgnite({ modules: ['igCombo'] });

/** 40 Latin words: "magna" and "dolor" twice, "duis" once. */
function loremCombo(options = {}) {
    return createCombo({ valueKey: 'id', textKey: 'name', dataSource: loremItems(), ...options });
}

/** The names in loremItems() that contain any of `texts`, in their order. */
function loremNamesContaining(...texts) {
    return loremItems().map((record) => record.name).filter((name) => texts.some((text) => name.includes(text)));
}

/** The texts of the records filteredItems() returns. */
function filteredTexts($combo) {
    const textKey = $combo.igCombo('option', 'textKey');
    return $combo.igCombo('filteredItems').map((item) => item.data[textKey]);
}

describe('igCombo filter', () => {
    it('shows only the items that contain the text', async () => {
        const $combo = await loremCombo();

        $combo.igCombo('filter', 'magna');

        expect(comboParts($combo).itemTexts()).toEqual(loremNamesContaining('magna'));
        expect(filteredTexts($combo)).toEqual(['magna', 'magna']);
    });

    it('shows the items that contain any of several texts', async () => {
        const $combo = await loremCombo();

        $combo.igCombo('filter', ['duis', 'dolor']);

        expect(comboParts($combo).itemTexts()).toEqual(loremNamesContaining('duis', 'dolor'));
        expect(filteredTexts($combo)).toEqual(['dolor', 'dolor', 'duis']);
    });

    it('shows every item again when the filter is cleared', async () => {
        const $combo = await loremCombo();
        $combo.igCombo('filter', 'magna');

        $combo.igCombo('clearFiltering');

        expect(comboParts($combo).itemTexts()).toEqual(loremItems().map((record) => record.name));
        expect(filteredTexts($combo)).toHaveLength(loremItems().length);
    });

    it('filters with a "contains" expression on textKey for a text, and joins several with filteringLogic', async () => {
        const $combo = await loremCombo();
        const fired = recordEvents($combo, ['igcombofiltering']);

        $combo.igCombo('filter', 'Bob', true);
        $combo.igCombo('filter', ['Bob', 'Mary'], true);

        expect(fired.map((event) => event.ui.expression)).toEqual([
            [{ fieldName: 'name', expr: 'Bob', cond: 'contains' }],
            [
                { fieldName: 'name', expr: 'Bob', cond: 'contains', logic: 'OR' },
                { fieldName: 'name', expr: 'Mary', cond: 'contains', logic: 'OR' },
            ],
        ]);
    });

    it.each([
        ['an object', {}],
        ['null', null],
        ['undefined', undefined],
    ])('throws for %s instead of a text', async (_, texts) => {
        const $combo = await loremCombo();

        expect(() => $combo.igCombo('filter', texts)).toThrow(
            'A different filtering text is required. Provide a value that is either a string or an array of strings.');
    });

    it('throws for an array that holds anything but texts', async () => {
        const $combo = await loremCombo();

        // The message comes from errorNoSupportedTextType, which no locale file has: not checked.
        expect(() => $combo.igCombo('filter', ['Bob', 1])).toThrow(Error);
    });

    it('fires filtering with the expression and then filtered with the shown items, for each call that passes an event', async () => {
        const $combo = await createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID' });
        const fired = recordEvents($combo, ['igcombofiltering', 'igcombofiltered']);

        $combo.igCombo('filter', 'mary', true);
        $combo.igCombo('filter', 'sue', true);

        expect(fired.map(({ type, ui }) => (type === 'igcombofiltering' ?
            `${type} ${ui.expression[0].expr}` :
            `${type} ${ui.elements.get().map((element) => element.textContent).join(', ')}`))).toEqual([
            'igcombofiltering mary',
            'igcombofiltered Mary Johnson',
            'igcombofiltering sue',
            'igcombofiltered ',
        ]);
    });

    it('fires no events without an event argument', async () => {
        const $combo = await createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID' });
        const fired = recordEvents($combo, ['igcombofiltering', 'igcombofiltered']);

        $combo.igCombo('filter', 'mary');

        expect(comboParts($combo).itemTexts()).toEqual(['Mary Johnson']);
        expect(fired).toHaveLength(0);
    });
});

describe('igCombo filterByExpressions', () => {
    /** The first 11 Northwind products: Chai, Chang, Aniseed Syrup, Chef Anton's Cajun Seasoning, … */
    function productsCombo() {
        return createCombo({ dataSource: products(), textKey: 'ProductName', valueKey: 'ID' });
    }

    // Each expression's logic joins it to the next one.
    it.each([
        {
            joined: 'and',
            expressions: [{ cond: 'startsWith', expr: 'c', logic: 'and' }, { cond: 'endsWith', expr: 'i', logic: 'or' }],
            shown: ['Chai'],
        },
        {
            joined: 'or',
            expressions: [{ cond: 'startsWith', expr: 'chef', logic: 'or' }, { cond: 'contains', expr: 'spread', logic: 'or' }],
            shown: ['Chef Anton\'s Cajun Seasoning', 'Chef Anton\'s Gumbo Mix', 'Grandma\'s Boysenberry Spread'],
        },
    ])('shows the items that match expressions joined with "$joined"', async ({ expressions, shown }) => {
        const $combo = await productsCombo();

        $combo.igCombo('filterByExpressions', expressions);

        expect(comboParts($combo).itemTexts()).toEqual(shown);
        expect(filteredTexts($combo)).toEqual(shown);
    });
});

describe('igCombo filteringType', () => {
    it('leaves the items as they are and fires no events with "none"', async () => {
        const $combo = await loremCombo({ filteringType: 'none' });
        const fired = recordEvents($combo, ['igcombofiltering', 'igcombofiltered']);

        $combo.igCombo('filter', 'magna', true);

        expect(comboParts($combo).itemTexts()).toHaveLength(loremItems().length);
        expect(fired).toHaveLength(0);
    });

    it('falls back to "none" for a type it does not know', async () => {
        const $combo = await createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID', filteringType: 'nonExistentType' });

        expect($combo.igCombo('option', 'filteringType')).toBe('none');
        $combo.igCombo('filter', 'Bob');
        expect(comboParts($combo).itemTexts()).toEqual(['John Smith', 'Mary Johnson', 'Bob Ferguson']);
    });
});

describe('igCombo filtering by typing', () => {
    // GitHub issue #260: typing the Turkish dotless ı showed only the items with a lower case ı. Not
    // case sensitive, it also matches the upper case I (ADAPAZARI).
    it('shows the items with an upper case I or a lower case ı for a typed ı', async () => {
        const $combo = await createCombo({
            valueKey: 'Id', textKey: 'Description', caseSensitive: false,
            dataSource: [{ Id: 1, Description: 'Test' }, { Id: 11, Description: 'ADAPAZARI' }, { Id: 22, Description: 'Adapazarı' }],
        });

        await typeKey($combo, TURKISH_DOTLESS_I);

        expect(comboParts($combo).text()).toBe('ı');
        expect(comboParts($combo).itemTexts()).toEqual(['ADAPAZARI', 'Adapazarı']);
    });
});
