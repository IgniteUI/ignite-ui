// The igGrid Knockout binding: a grid declared with `data-bind="igGrid: { … }"` is created on a
// Knockout data source over the view model's observable array and shows its records, also when only
// some of their properties are observables and when a column template reads another column; and a
// grid bound to an expression (`selectedItem().Lines`) shows the new array when the expression
// changes, as in a master-detail page.
import { describe, expect, it } from 'vitest';
import { clickExactly } from '#harness';
import { bindGrid, cellOf, cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { ddMMyyyy, expectRowsToShow, peopleBinding, peopleColumns, peopleViewModel } from './data.js';

const { $, ko } = await loadKnockoutGrid(['igGridUpdating', 'igGridSelection', 'infragistics.templating.advanced']);

describe('igGrid Knockout binding', () => {
    it('creates a grid declared with data-bind on a Knockout data source that holds and shows the records', async () => {
        const model = { ...peopleViewModel(), columns: peopleColumns() };

        const $grid = await bindGrid(model, `{
            dataSource: data, primaryKey: 'ID', autoCommit: true, autoGenerateColumns: false, width: '500px',
            columns: columns, features: [{ name: 'Updating' }]
        }`);

        expect($grid.data('igGrid')).toBeDefined();
        expect($grid.data('igGrid').dataSource).toBeInstanceOf($.ig.KnockoutDataSource);
        expectRowsToShow($grid, model.data());
        expectDataSourceToMatch($grid, model.data);

        model.data()[0].Name('Changed');

        expect(cellText($grid, 1, 'Name')).toBe('Changed');
        expectDataSourceToMatch($grid, model.data);
    });

    // Bug 224186: binding to records with both observable and plain properties.
    it('shows records with both plain and observable properties and follows the observables', async () => {
        const record = (ID, Name, date) => ({ ID, Name, Age: ko.observable(date) });
        const model = {
            data: ko.observableArray([
                record(1, 'One Name', new Date(1983, 6, 24)),
                record(2, 'Two Name', new Date(1982, 4, 14)),
                record(3, 'Three Name', new Date(1987, 10, 2)),
            ]),
        };

        const $grid = await bindGrid(model, peopleBinding(model, {
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number' },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Age', key: 'Age', dataType: 'date', format: 'dd/MM/yyyy' },
            ],
        }));

        expectRowsToShow($grid, model.data());
        expectDataSourceToMatch($grid, model.data);

        model.data()[1].Age(new Date(2000, 0, 31));

        expect(cellText($grid, 2, 'Age')).toBe(ddMMyyyy(model.data()[1].Age()));
        expectRowsToShow($grid, model.data());
        expectDataSourceToMatch($grid, model.data);
    });

    // Bug 212345: a column template whose text depends on another column.
    it('renders a column template that reads another column without changing the observables', async () => {
        const model = peopleViewModel();
        const columns = peopleColumns().filter(({ key }) => key !== 'Lines');
        columns.find(({ key }) => key === 'Title').template = '{{if ${Age} > 6}}Old{{else}}Young{{/if}}';
        const titles = model.data().map((record) => record.Title());

        const $grid = await bindGrid(model, peopleBinding(model, { columns }));

        expect(model.data().map((record) => record.Title())).toEqual(titles);
        expect(model.data().map((record) => cellOf($grid, record.ID(), 'Title').html()))
            .toEqual(model.data().map((record) => (record.Age() > 6 ? 'Old' : 'Young')));
    });

    // Bug 217471: a grid whose data source becomes another observable array with the same primary keys.
    it('shows the records of the array a binding expression returns when the expression changes (master-detail)', async () => {
        const model = peopleViewModel();
        const $master = await bindGrid(model, peopleBinding(model, {
            features: [{ name: 'Updating' }, { name: 'Selection', rowSelectionChanged: model.selectItem }],
        }));
        const $detail = await bindGrid(model, `{
            dataSource: selectedItem().Lines, primaryKey: 'ID', width: '500px', autoCommit: true,
            features: [{ name: 'Updating', editMode: 'row' }], autoGenerateColumns: true
        }`);
        expectRowsToShow($detail, model.data()[0].Lines(), ['ID', 'Test']);

        await clickExactly(cellOf($master, 2, 'Name'));

        expect(model.selectedItem()).toBe(model.data()[1]);
        expectRowsToShow($detail, model.selectedItem().Lines(), ['ID', 'Test']);
        expectDataSourceToMatch($detail, model.selectedItem().Lines);

        model.selectedItem().Lines()[0].Test('Changed');

        expect(cellText($detail, 1, 'Test')).toBe('Changed');
        expectDataSourceToMatch($detail, model.selectedItem().Lines);
    });
});
