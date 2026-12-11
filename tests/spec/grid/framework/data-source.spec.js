// igGrid and its data: data source types and settings, column data types detected from the data,
// the data source object, transactions and commit, and rows rendered from new records.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, fakeRemote, http, HttpResponse, loadIgnite, rowTexts, waitForEvent } from '#harness';
import { productsJsonp, productsService } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridUpdating', 'igGridFiltering', 'igGridMultiColumnHeaders'] });

function people() {
    return [
        { ID: 1, Name: 'John Smith', Age: 45 },
        { ID: 2, Name: 'Mary Johnson', Age: 32 },
        { ID: 3, Name: 'Bob Ferguson', Age: 27 },
    ];
}

/** The old page's grid of people: the ID column hidden, under MultiColumnHeaders. */
function peopleGrid(options) {
    return createGrid({
        autoGenerateColumns: false,
        defaultColumnWidth: '150px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', hidden: true },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
            { headerText: 'Age', key: 'Age', dataType: 'number' },
        ],
        features: [{ name: 'MultiColumnHeaders' }],
        dataSource: people(),
        primaryKey: 'ID',
        height: '400px',
        width: '500px',
        ...options,
    });
}

/** The data type each column of the grid ended up with. */
function dataTypes($grid) {
    return Object.fromEntries($grid.igGrid('option', 'columns').map(({ key, dataType }) => [key, dataType]));
}

describe('igGrid data', () => {
    describe('data sources', () => {
        // Bug 190451: the grid could not bind to a FunctionDataSource.
        it('binds to a FunctionDataSource with an array schema', async () => {
            const ds = new $.ig.FunctionDataSource({
                dataSource: () => [
                    ['AED', 'Emirati Dirham', 'Jun  1 1998 12:00AM'],
                    ['AFA', 'Afghani', 'Jun  1 1998 12:00AM'],
                    ['ALL', 'Lek', 'Jun  1 1998 12:00AM'],
                ],
                schema: new $.ig.DataSchema('array', {
                    fields: [
                        { name: 'CurrencyCode', type: 'string' },
                        { name: 'Name', type: 'string' },
                        { name: 'ModifiedDate', type: 'string' },
                    ],
                }),
            });
            ds.dataBind();

            const $grid = await createGrid({ dataSource: ds });

            expect(dataRows($grid).map((_, tr) => rowTexts(tr)[0]).get()).toEqual(['AED', 'AFA', 'ALL']);
            expect(rowTexts(dataRows($grid).first())).toEqual(['AED', 'Emirati Dirham', 'Jun  1 1998 12:00AM']);
        });

        // Bug 260151: binding to an igDataSource instance overwrote some of its settings.
        it('keeps the settings of an igDataSource it is bound to', async () => {
            const ds = new $.ig.DataSource({ requestType: 'POST', responseContentType: 'text/plain' });

            await createGrid({ dataSource: ds });

            expect(ds.settings.responseContentType).toBe('text/plain');
            expect(ds.settings.requestType).toBe('POST');
        });

        // Bug 219190: the grid threw when it had no data source.
        it('renders without a data source', async () => {
            const $grid = await createGrid({
                primaryKey: 'id',
                columns: [{ key: 'id' }],
                height: '200px',
                width: '500px',
                responseDataKey: 'Records',
                features: [{ name: 'Filtering' }],
            });

            expect(dataRows($grid)).toHaveLength(0);
            expect($grid.igGrid('container').find('.ui-iggrid-filterrow')).toHaveLength(1);
        });
    });

    // 212862: the data types of the columns that do not set one come from the data.
    describe('column data types', () => {
        const columns = () => [
            { key: 'EmployeeID', width: '50px', dataType: 'string' },
            { key: 'FirstName', width: '200px' },
            { key: 'Country', width: '200px' },
            { key: 'Age', width: '200px' },
            { key: 'RegistererDate', width: '200px' },
            { key: 'IsActive', width: '200px' },
        ];

        it('are detected from the records for the columns that do not set one', async () => {
            const $grid = await createGrid({
                dataSource: [{ EmployeeID: '56250fa57ab1535722e564a6', FirstName: 'Downs', Country: 'Italy', Age: 35, RegistererDate: new Date(2015, 6, 25), IsActive: false }],
                primaryKey: 'EmployeeID',
                columns: columns(),
                height: '200px',
                width: '500px',
            });

            expect(dataTypes($grid)).toEqual({ EmployeeID: 'string', FirstName: 'string', Country: 'string', Age: 'number', RegistererDate: 'date', IsActive: 'bool' });
        });

        it('are string when there are no records to detect them from', async () => {
            const $grid = await createGrid({ dataSource: [], primaryKey: 'EmployeeID', columns: columns(), height: '200px', width: '500px' });

            expect(Object.values(dataTypes($grid))).toEqual(['string', 'string', 'string', 'string', 'string', 'string']);
        });

        it('are detected from the records a server returns', async () => {
            await productsService();

            const $grid = await createGrid({
                dataSource: productsJsonp(),
                primaryKey: 'ID',
                columns: [
                    { key: 'ID', width: '50px' },
                    { key: 'ProductName', width: '200px' },
                    { key: 'UnitsInStock', width: '200px' },
                    { key: 'Discontinued', width: '200px' },
                ],
                height: '200px',
                width: '500px',
            });

            expect(dataTypes($grid)).toEqual({ ID: 'number', ProductName: 'string', UnitsInStock: 'number', Discontinued: 'bool' });
        });

        it('are taken from the defined columns and detected for the generated ones with remote data', async () => {
            await fakeRemote(http.get('/api/remoteData', () => HttpResponse.json([
                { ProductID: 1, UnitsInStock: 0, ProductDescription: 'Laptop', UnitPrice: '1000', Seller: 'Petko' },
                { ProductID: 2, UnitsInStock: 15, ProductDescription: 'Hamburger', UnitPrice: '10', Seller: 'Petko' },
            ])));

            const $grid = await createGrid({
                dataSource: '/api/remoteData',
                autoGenerateColumns: true,
                columns: [
                    { headerText: 'ProductID', key: 'ProductID', dataType: 'number' },
                    { headerText: 'UnitsInStock', key: 'UnitsInStock', dataType: 'number' },
                ],
            });
            const grid = $grid.data('igGrid');
            const cols = grid.options.columns;

            expect(cols.map(({ key }) => key)).toEqual(['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'Seller']);
            expect(grid.dataSource.schema().fields()).toHaveLength(cols.length);
            const record = grid._getDataView()[0];
            expect(cols.map(({ dataType }) => dataType)).toEqual(['number', 'number', 'string', 'string', 'string']);
            for (const col of cols) {
                expect(typeof record[col.key], col.key).toBe(col.dataType);
            }
        });

        // ignite-ui#1664: the dates of a date column were strings again after binding a second time.
        it('turns the values of a date column into dates again when the grid binds again', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: true,
                columns: [{ headerText: 'DateAdded', key: 'DateAdded', dataType: 'date', dateDisplayType: 'local' }],
                primaryKey: 'ProductID',
                autoCommit: true,
                width: '1000px',
                height: '500px',
                dataSource: [{ ProductID: 1, UnitsInStock: 989, DateAdded: '2006-12-25T17:29:46.108Z' }],
            });
            const date = new Date('2006-12-25T17:29:46.108Z');
            const expectDate = () => {
                const value = $grid.igGrid('getCellValue', 1, 'DateAdded');
                expect(value).toBeInstanceOf(Date);
                expect(value.getTime()).toBe(date.getTime());
                expect($grid.igGrid('getCellText', 1, 'DateAdded')).toBe($.ig.formatter(date, 'date'));
            };
            expectDate();

            $grid.igGrid('dataBind');

            expectDate();
        });
    });

    it('dataSourceObject returns the bound array, and binding again shows changes made to it', async () => {
        const data = people();
        const $grid = await peopleGrid({ dataSource: data });
        expect($grid.igGrid('dataSourceObject')).toBe(data);

        $grid.igGrid('dataSourceObject')[0].Name = 'test';
        const rendered = waitForEvent($grid, 'iggriddatarendered');
        $grid.igGrid('dataBind');
        await rendered;

        expect(rowTexts(dataRows($grid).first())).toEqual(['test', '45']);
    });

    it('getDetachedRecord returns the record of a transaction', async () => {
        const $grid = await peopleGrid();
        // The igDataSource the grid binds through.
        const ds = $grid.data('igGrid').dataSource;

        const transaction = ds.addRow(78, { Name: 'test', Age: '40', Married: false }, true);
        const record = $grid.igGrid('getDetachedRecord', transaction);

        expect(record).toMatchObject({ Name: 'test', Age: '40', Married: false });
    });

    it('renderNewRow renders a row for a record', async () => {
        const $grid = await peopleGrid();

        $grid.igGrid('renderNewRow', { ID: 4, Name: 'tsanna', Age: 24 });

        expect($grid.igGrid('allRows')).toHaveLength(4);
        expect(rowTexts($grid.data('igGrid').rows()[3])).toEqual(['tsanna', '24']);
    });

    it('commit with a row id commits that row only', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            height: '500px',
            enableUTCDates: true,
            columns: [
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '160px' },
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '130px' },
                { headerText: 'Birth Date', key: 'BirthDate', dataType: 'date', width: '220px' },
                { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'number', width: '120px' },
            ],
            features: [{ name: 'Updating' }],
            dataSource: [
                { Name: 'Petko', ProductID: 0, BirthDate: '2015-12-04T16:22:44.721Z', UnitsInStock: 50 },
                { Name: 'Dani', ProductID: 1, BirthDate: '2015-12-04T16:22:44.721Z', UnitsInStock: 51 },
                { Name: 'Nadya', ProductID: 2, BirthDate: '2015-12-04T16:22:44.721Z', UnitsInStock: 52 },
            ],
            primaryKey: 'ProductID',
        });
        const modified = (id) => $grid.igGrid('rowById', id).hasClass('ui-iggrid-modifiedrecord');
        $grid.igGridUpdating('addRow', { Name: 'New name', ProductID: 3, BirthDate: new Date(), UnitsInStock: 100 });
        $grid.igGridUpdating('addRow', { Name: 'New name', ProductID: 4, BirthDate: new Date(), UnitsInStock: 100 });
        expect([modified(3), modified(4)]).toEqual([true, true]);

        $grid.igGrid('commit', 3);
        expect([modified(3), modified(4)]).toEqual([false, true]);

        $grid.igGridUpdating('deleteRow', 2);
        $grid.igGrid('commit', 2);
        expect($grid.igGrid('rowById', 2)).toHaveLength(0);
        expect([modified(3), modified(4)]).toEqual([false, true]);
        expect($grid.igGrid('pendingTransactions').map(({ rowId }) => rowId)).toEqual([4]);
    });
});
