// $.ig.DataSource filterByText: a text searched in all fields of the schema (or some), split into
// words and "quoted phrases" that a record must all contain, in its fields' values or in the text the
// field's formatter makes of them, without regard to case; also after records are edited.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { values } from '../datasource.js';
import { PRODUCT_NAMES, productFields, products, productsDataSource } from './filtering.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The product fields with a formatter on Name: "Milk" is searched as "Formatted Milk1". */
const formattedNameFields = () => productFields().map((field) => (field.name === 'Name' ? { ...field, formatter: (value) => `Formatted ${value}1` } : field));

/** Searches `dataSource` for `text` and returns the names of the records it keeps. */
function search(dataSource, text, fields) {
    dataSource.filterByText(text, fields);
    return values(dataSource, 'Name');
}

describe('$.ig.DataSource filterByText', () => {
    it.each([
        ['a word', 'cans', ['Fruit Punch', 'Pink Lemonade']],
        ['two words, in any order and place', 'Plastic pack', ['Cranberry Juice']],
        ['a quoted phrase', '"Plastic Bottles"', ['Cranberry Juice']],
        ['words in another case', 'lcd hdtv', ['LCD HDTV']],
        ['words that overlap', 'Lemon Le Lemonade', ['Pink Lemonade']],
        ['an empty text', '', PRODUCT_NAMES],
        ['a text of spaces', '   ', PRODUCT_NAMES],
    ])('keeps the records that contain %s', (_, text, expected) => {
        expect(search(productsDataSource(), text)).toEqual(expected);
    });

    it('does not search the fields that are not in the schema', () => {
        // The Price of DVD Player.
        expect(search(productsDataSource(), '35.88')).toEqual([]);
    });

    it('tells words in another case apart when filtering.caseSensitive is true', () => {
        const dataSource = productsDataSource({ filtering: { caseSensitive: true } });

        expect(search(dataSource, 'lcd hdtv')).toEqual([]);
        expect(search(dataSource, 'LCD HDTV')).toEqual(['LCD HDTV']);
    });

    it.each([
        ['Description', []],
        ['Name', ['Havina Cola']],
    ])('searches only the fields it is given: %s', (name, expected) => {
        expect(search(productsDataSource(), 'Havina', [{ name, type: 'string' }])).toEqual(expected);
    });

    it('finds nothing when the schema has no fields', () => {
        const dataSource = new $.ig.DataSource({ filtering: { type: 'local' }, dataSource: products(), schema: {} }).dataBind();

        dataSource.filterByText('LCD HDTV');

        expect(dataSource.dataView()).toEqual([]);
    });
});

describe('$.ig.DataSource filterByText with words and quoted phrases', () => {
    const NOTES = [
        'Dog food for a cat and a bird, and something else',
        'Food for a dog, a cat and a bird, and something else',
        'Dog food and water',
        'Cat "Rex" and a dog',
        'Dog, food and water',
        'Dog food and something else',
    ];
    const notes = () => productsDataSource({
        data: NOTES.map((Description, ID) => ({ ID, Name: `Note ${ID}`, Description })),
        fields: [{ name: 'ID', type: 'number' }, { name: 'Description', type: 'string' }],
    });

    it.each([
        ['words and phrases, a phrase last', 'Cat "Dog food" Bird "Something else"', [0]],
        ['only phrases', '"Dog food" "Something else"', [0, 5]],
        ['a phrase first, then a word', '"Dog food" water', [2]],
        ['a double quote without its pair, as a character', 'Cat " dog', [3]],
        ['only words', 'Cat dog', [0, 1, 3]],
    ])('keeps the records that contain all of them: %s', (_, text, expected) => {
        const dataSource = notes();

        dataSource.filterByText(text);

        expect(values(dataSource, 'ID')).toEqual(expected);
    });
});

describe('$.ig.DataSource filterByText in the values of one record', () => {
    const OCTOBER_1 = new Date(2000, 9, 1, 3);
    const BREAKFAST = { ID: 2, Name: 'Cool breakfast', Description: 'Contains milk and cornflakes', ReleaseDate: OCTOBER_1, Available: true };

    /** A data source of one record whose Description, when `formatter` is given, is searched as what it returns. */
    const oneRecord = (record, formatter) => productsDataSource({
        data: [record],
        fields: [
            { name: 'ID', type: 'number' },
            { name: 'Name', type: 'string' },
            { name: 'Description', type: 'string', formatter },
            { name: 'ReleaseDate', type: 'date' },
            { name: 'Available', type: 'bool' },
        ],
    });

    it.each([
        ['empty texts', { ID: 2, Name: '', Description: '', ReleaseDate: null, Available: false }, 'dog'],
        ['other words', { ID: 2, Name: 'Inception', Description: 'A mindblowing movie', ReleaseDate: OCTOBER_1, Available: true }, 'pork'],
        ['neither of two words', BREAKFAST, 'fresh cat'],
        ['a word of a phrase, but not the phrase, nor the other word', BREAKFAST, '"fresh milk" cat'],
        ['the words of a phrase, but not next to each other', { ...BREAKFAST, Description: 'Contains milk and cool cornflakes' }, '"cool milk"'],
    ])('does not keep a record with %s', (_, record, text) => {
        expect(search(oneRecord(record), text)).toEqual([]);
    });

    it.each([
        ['true in a boolean field', BREAKFAST, 'true'],
        ['a number', { ...BREAKFAST, ID: 18 }, '18'],
        ['the text of a date', { ...BREAKFAST, ReleaseDate: new Date(2000, 9, 8, 3) }, '"Oct 08 2000"'],
        ['a word in another case', { ...BREAKFAST, Name: 'COOL breakfast' }, 'cool'],
        ['a word more than once', { ...BREAKFAST, Description: 'Contains cool milk and cool cornflakes' }, 'cool'],
        ['a phrase', { ...BREAKFAST, Description: 'Contains cool milk and cornflakes' }, '"cool milk"'],
    ])('keeps a record with %s', (_, record, text) => {
        expect(search(oneRecord(record), text)).toEqual([record.Name]);
    });

    it('searches the text the formatter makes of a value instead of the value', () => {
        const record = { ...BREAKFAST, Description: 'cornflakes' };
        expect(search(oneRecord(record, (value) => `Contains cool milk and ${value}`), '"cool milk"')).toEqual([record.Name]);

        const formatted = { ...BREAKFAST, Description: 'Contains cool milk and cornflakes' };
        expect(search(oneRecord(formatted, () => 'cornflakes'), '"cool milk"')).toEqual([]);
    });
});

describe('$.ig.DataSource filterByText with formatters', () => {
    it.each([
        ['a word', 'milk1', ['Milk']],
        ['two words', 'milk1 Formatted', ['Milk']],
        ['a quoted phrase', '"Formatted milk1"', ['Milk']],
    ])('keeps the records whose formatted text contains %s', (_, text, expected) => {
        expect(search(productsDataSource({ fields: formattedNameFields() }), text)).toEqual(expected);
    });

    it('does not search the formatted text of a field it is not given', () => {
        const dataSource = productsDataSource({ fields: formattedNameFields() });

        expect(search(dataSource, 'milk1', [{ name: 'Description', type: 'string' }])).toEqual([]);
        expect(search(dataSource, 'milk1', [{ name: 'Name', type: 'string' }])).toEqual(['Milk']);
    });

    it.each([
        ['of the first field with a formatter', '"Funky Milk :)"', ['Milk']],
        ['of the second field with a formatter', '"Formatted Low fat milk !"', ['Milk']],
        ['of both', '"Funky LCD HDTV :)" "Formatted 42 inch"', ['LCD HDTV']],
        ['of a field without a formatter, its value', '7', ['DVD Player']],
    ])('searches the text %s', (_, text, expected) => {
        const dataSource = productsDataSource({
            fields: [
                { name: 'ID', type: 'number' },
                { name: 'Name', type: 'string', formatter: (value) => `Funky ${value} :)` },
                { name: 'Description', type: 'string', formatter: (value) => `Formatted ${value} !` },
            ],
        });

        expect(search(dataSource, text)).toEqual(expected);
    });
});

// Bug 231214: after a record was edited, filterByText searched the formatted texts the records had
// before the edit.
describe('$.ig.DataSource filterByText after editing', () => {
    const editable = () => productsDataSource({ primaryKey: 'ID', fields: formattedNameFields() });

    it('finds an updated record by the formatted text of its new value', () => {
        const dataSource = editable();

        dataSource.setCellValue(1, 'Name', 'Oat milk', true);

        expect(search(dataSource, '"Formatted Oat milk1"')).toEqual(['Oat milk']);
        expect(search(dataSource, '"Formatted Milk1"')).toEqual([]);
    });

    it('finds the records after a deleted one by their own formatted texts', () => {
        const dataSource = editable();

        dataSource.deleteRow(1, true);

        expect(search(dataSource, '"Formatted Vint Soda1"')).toEqual(['Vint Soda']);
        expect(search(dataSource, '"Formatted Milk1"')).toEqual([]);
    });

    it('finds an added record by its formatted text', () => {
        const dataSource = editable();

        dataSource.addRow(9, { ID: 9, Name: 'MyTest', Description: 'Description1' }, true);

        expect(search(dataSource, '"Formatted MyTest1"')).toEqual(['MyTest']);
    });

    it('finds an updated record by its new value when no field has a formatter', () => {
        const dataSource = productsDataSource({ primaryKey: 'ID' });

        dataSource.setCellValue(1, 'Name', 'Oat milk', true);

        expect(search(dataSource, '"oat milk"')).toEqual(['Oat milk']);
    });

    it('updates a record of a data source without a schema, which has no formatted texts', () => {
        const dataSource = new $.ig.DataSource({ primaryKey: 'ID', dataSource: products() }).dataBind();

        dataSource.setCellValue(1, 'Name', 'Oat milk', true);

        expect(values(dataSource, 'Name')).toEqual(PRODUCT_NAMES.map((name) => (name === 'Milk' ? 'Oat milk' : name)));
    });
});
