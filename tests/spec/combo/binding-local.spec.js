// igCombo: binding to local data (an array of records, a function that returns one, an igDataSource of
// XML, the options of a <select>, arrays of numbers, strings and dates) and items whose texts are HTML
// entity references. Remote data is in binding-remote.spec.js.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { clickItem, comboParts, createCombo, dropDownSettled, openWithButton, selectedValues } from './combo.js';
import { people } from './data.js';
import { boundRecords, itemValues, schemaFields } from './binding.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

const PEOPLE_TEXTS = ['John Smith', 'Mary Johnson', 'Bob Ferguson'];

function peopleOptions() {
    return { dataSource: people(), textKey: 'Name', valueKey: 'ID' };
}

describe('igCombo bound to an array of records', () => {
    it('binds to the records, with a schema of their fields and the types of the first record', async () => {
        const $combo = await createCombo(peopleOptions());

        expect(boundRecords($combo)).toEqual(people());
        expect(schemaFields($combo)).toEqual([
            { name: 'ID', type: 'number' },
            { name: 'Name', type: 'string' },
            { name: 'Age', type: 'number' },
        ]);
        expect(comboParts($combo).itemTexts()).toEqual(PEOPLE_TEXTS);
        expect(itemValues($combo)).toEqual(['1', '2', '3']);
    });

    it('wraps itself in the <div> it was created on and gives the div\'s name to the value input', async () => {
        const $div = await createCombo(peopleOptions(), { html: '<div name="combo-json"></div>' });
        const p = comboParts($div);

        expect(p.wrapper()[0]).toBe($div[0]);
        expect(p.valueInput().attr('name')).toBe('combo-json');
    });

    it('empties the <div> it was created on and takes its classes off when destroyed', async () => {
        const $div = await createCombo(peopleOptions(), { html: '<div name="combo-json"></div>' });
        const $dropDown = comboParts($div).dropDown();
        expect($div[0]).toHaveClass('ui-igcombo-wrapper');
        expect($div.children().length).toBeGreaterThan(0);

        $div.igCombo('destroy');

        expect($div[0].isConnected).toBe(true);
        expect($div.attr('class') || '').not.toContain('ui-igcombo');
        expect($div.children()).toHaveLength(0);
        // The drop-down is in <body>, not in the div.
        expect($dropDown[0].isConnected).toBe(false);
    });
});

describe('igCombo bound to a function', () => {
    it('binds to the records the function returns', async () => {
        const records = () => people().map(({ ID, Name }) => ({ ID, Name }));

        const $combo = await createCombo({ dataSource: records, textKey: 'Name', valueKey: 'ID' });

        expect(boundRecords($combo)).toEqual(records());
        expect(schemaFields($combo)).toEqual([{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }]);
        expect(comboParts($combo).itemTexts()).toEqual(PEOPLE_TEXTS);
        expect(itemValues($combo)).toEqual(['1', '2', '3']);
    });
});

describe('igCombo bound to an igDataSource of XML', () => {
    it('binds to the records its schema reads from the XML, as strings', async () => {
        const fields = [{ name: 'ID', xpath: './@ID' }, { name: 'Name', xpath: './@Name' }];
        const dataSource = new $.ig.DataSource({
            type: 'xml',
            dataSource: '<People><Person ID="1" Name="Gustavo Achong" /><Person ID="2" Name="Catherine Abel" />' +
                '<Person ID="3" Name="Kim Abercrombie" /></People>',
            schema: new $.ig.DataSchema('xml', { searchField: '//Person', fields }),
        });

        const $combo = await createCombo({ dataSource, textKey: 'Name', valueKey: 'ID' });

        expect($combo.igCombo('option', 'dataSource')).toBe(dataSource);
        expect(boundRecords($combo)).toEqual([
            { ID: '1', Name: 'Gustavo Achong' },
            { ID: '2', Name: 'Catherine Abel' },
            { ID: '3', Name: 'Kim Abercrombie' },
        ]);
        expect(schemaFields($combo)).toEqual([{ name: 'ID', xpath: './@ID' }, { name: 'Name', xpath: './@Name' }]);
        expect(comboParts($combo).itemTexts()).toEqual(['Gustavo Achong', 'Catherine Abel', 'Kim Abercrombie']);
        expect(itemValues($combo)).toEqual(['1', '2', '3']);
    });
});

describe('igCombo created on a <select> without a data source', () => {
    it('binds to the options: their values and texts, as strings', async () => {
        const $select = await createCombo({}, {
            html: '<select><option value="1">John Smith</option><option value="2">Mary Johnson</option>' +
                '<option value="3">Bob Ferguson</option></select>',
        });

        expect(boundRecords($select)).toEqual([
            { value: '1', text: 'John Smith' },
            { value: '2', text: 'Mary Johnson' },
            { value: '3', text: 'Bob Ferguson' },
        ]);
        expect(schemaFields($select)).toEqual([{ name: 'value', type: 'string' }, { name: 'text', type: 'string' }]);
        expect(comboParts($select).itemTexts()).toEqual(PEOPLE_TEXTS);
        expect(itemValues($select)).toEqual(['1', '2', '3']);
    });
});

// The combo turns an array of numbers, strings or dates into records { text, value } with the same
// value in both, and shows numbers and dates formatted (format "auto").
describe.each([
    {
        kind: 'numbers', type: 'number',
        values: () => [1, 2, 3, 4, 5],
        texts: ['1', '2', '3', '4', '5'],
    },
    {
        kind: 'strings', type: 'string',
        values: () => ['Tom', 'Jerry', 'Spiky'],
        texts: ['Tom', 'Jerry', 'Spiky'],
    },
    {
        kind: 'dates', type: 'date',
        // Built in the page's time zone, and shown in it.
        values: () => [new Date(2015, 0, 1), new Date(2000, 0, 10), new Date(2008, 1, 6), new Date(2012, 7, 22), new Date(1962, 11, 31)],
        texts: ['1/1/2015', '1/10/2000', '2/6/2008', '8/22/2012', '12/31/1962'],
    },
])('igCombo bound to an array of $kind', ({ type, values, texts }) => {
    it('binds a record { text, value } for each, with the value in both', async () => {
        const $combo = await createCombo({ dataSource: values() });

        expect(boundRecords($combo)).toEqual(values().map((value) => ({ text: value, value })));
        expect(schemaFields($combo)).toEqual([{ name: 'text', type }, { name: 'value', type }]);
    });

    it('shows each in an item, formatted', async () => {
        const $combo = await createCombo({ dataSource: values() });

        expect(comboParts($combo).itemTexts()).toEqual(texts);
    });
});

// Bug #543: an item whose value was an HTML entity reference could not be selected, because the
// browser decoded the reference in the item's data-value attribute.
describe('igCombo with HTML entity references as texts and values', () => {
    const ENTITIES = ['&yen;', '&pound;', '&dollar;', '&euro;'];

    function entitiesCombo() {
        return createCombo({ dataSource: ENTITIES.map((value) => ({ value })) });
    }

    it('shows them as they are, in the items and their values', async () => {
        const $combo = await entitiesCombo();

        expect(comboParts($combo).itemTexts()).toEqual(ENTITIES);
        expect(itemValues($combo)).toEqual(ENTITIES);
    });

    it.each(ENTITIES.map((entity, index) => [entity, index]))('selects %s with a click and shows it as it is in the field', async (entity, index) => {
        const $combo = await entitiesCombo();
        const p = comboParts($combo);

        await openWithButton($combo);
        await clickItem($combo, entity);
        await dropDownSettled($combo, false);

        expect($combo.igCombo('activeIndex')).toBe(index);
        expect(selectedValues($combo)).toEqual([entity]);
        expect(p.text()).toBe(entity);
        expect(p.value()).toBe(entity);
    });

    it('selects another one after the first', async () => {
        const $combo = await entitiesCombo();
        const p = comboParts($combo);
        await openWithButton($combo);
        await clickItem($combo, '&yen;');
        await dropDownSettled($combo, false);

        await openWithButton($combo);
        await clickItem($combo, '&pound;');
        await dropDownSettled($combo, false);

        expect($combo.igCombo('activeIndex')).toBe(1);
        expect(selectedValues($combo)).toEqual(['&pound;']);
        expect(p.text()).toBe('&pound;');
    });
});
