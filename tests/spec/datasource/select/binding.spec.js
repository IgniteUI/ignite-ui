// $.ig.DataSource bound to a <select> element: each option becomes a record of its value and its
// text, and each option group a record with the group's label and the records of its options.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Schema fields: a select data source fills them by position, the value first, then the text. */
const VALUE_AND_TEXT = [{ name: 'value', type: 'string' }, { name: 'text', type: 'string' }];

/** A data source with the `fields` given, bound to a new `<select>` in the fixture with `content`. */
function selectDataSource(content, fields = VALUE_AND_TEXT) {
    const select = $(`<select>${content}</select>`).appendTo(fixture())[0];
    return new $.ig.DataSource({ dataSource: select, schema: { fields } }).dataBind();
}

const PEOPLE = '<option value="1">John Smith</option><option value="2">Mary Johnson</option>' +
    '<option value="3">Bob Ferguson</option>';

const PEOPLE_RECORDS = [
    { value: '1', text: 'John Smith' },
    { value: '2', text: 'Mary Johnson' },
    { value: '3', text: 'Bob Ferguson' },
];

describe('$.ig.DataSource bound to a <select>', () => {
    it('reads each option into a record of its value and its text', () => {
        const dataSource = selectDataSource(PEOPLE);

        expect(dataSource.type()).toBe('htmlSelectDom');
        expect(dataSource.data()).toEqual(PEOPLE_RECORDS);
    });

    it('puts the value into the first field of the schema and the text into the second, whatever their names', () => {
        const dataSource = selectDataSource(PEOPLE, [{ name: 'id' }, { name: 'name' }]);

        expect(dataSource.data()).toEqual(PEOPLE_RECORDS.map(({ value, text }) => ({ id: value, name: text })));
    });

    it.each([
        ['without a value attribute, whose value is its text', '<option>Mary Johnson</option>', 'Mary Johnson'],
        ['with an empty value attribute, whose value is empty', '<option value="">Mary Johnson</option>', ''],
    ])('reads an option %s', (_, option, value) => {
        expect(selectDataSource(option).data()).toEqual([{ value, text: 'Mary Johnson' }]);
    });

    it('reads every option, not only the selected one', () => {
        const dataSource = selectDataSource('<option value="1">John Smith</option>' +
            '<option value="2" selected>Mary Johnson</option><option value="3">Bob Ferguson</option>');

        expect(dataSource.data()).toEqual(PEOPLE_RECORDS);
    });

    it('has no records for a select without options', () => {
        const dataSource = selectDataSource('');

        expect(dataSource.type()).toBe('htmlSelectDom');
        expect(dataSource.data()).toEqual([]);
    });

    it('reads each option group into a Group record with its label and the records of its options', () => {
        const dataSource = selectDataSource(
            '<optgroup label="German cars"><option value="mercedes">Mercedes</option><option value="audi">Audi</option></optgroup>' +
            '<optgroup label="Swedish cars"><option value="volvo">Volvo</option><option value="saab">Saab</option></optgroup>');

        expect(dataSource.type()).toBe('htmlSelectDom');
        expect(dataSource.data()).toEqual([
            { Group: { groupName: 'German cars', groupItems: [{ value: 'mercedes', text: 'Mercedes' }, { value: 'audi', text: 'Audi' }] } },
            { Group: { groupName: 'Swedish cars', groupItems: [{ value: 'volvo', text: 'Volvo' }, { value: 'saab', text: 'Saab' }] } },
        ]);
    });
});
