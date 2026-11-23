// The igHierarchicalGrid Knockout binding: a grid declared with `data-bind="igHierarchicalGrid: { … }"`
// is created on a Knockout data source over the view model's observable array, and each child grid,
// when its row expands, on a Knockout data source over the nested observable array of its record
// and layout, down to the third level. Changes in the view model reach the child grids: new values
// of nested records' observables, and records added to and removed from nested observable arrays.
import { describe, expect, it } from 'vitest';
import { childGrid } from '../../grid/hierarchical/hierarchy.js';
import { expectRowsToShow } from '../grid/data.js';
import { bindGrid, cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { bindCustomerSales, customerOf, expand, newSalesPerson, salesPeopleOf, salesPersonIds, salesPersonOf } from './data.js';

const { $, ko } = await loadKnockoutGrid(['igHierarchicalGrid', 'igGridUpdating'], { libraries: ['knockout.mapping'] });

/** Expects the grid's data source to be a Knockout data source over `observableArray`, holding its records. */
function expectBoundTo($grid, observableArray) {
    expect($grid.data('igGrid').dataSource).toBeInstanceOf($.ig.KnockoutDataSource);
    expectRowsToShow($grid, observableArray());
    expectDataSourceToMatch($grid, observableArray);
}

describe('igHierarchicalGrid Knockout binding', () => {
    it('creates the root grid and each child grid on a Knockout data source over the observable array of its record and layout', async () => {
        const { model, $grid } = await bindCustomerSales();

        expectBoundTo($grid, model.Records);

        await expand($grid, $grid, 2);
        const $people = childGrid($grid, 2, 'SalesPersons');
        const $addresses = childGrid($grid, 2, 'CustomerAddresses');

        expectBoundTo($people, salesPeopleOf(model, 2));
        expectBoundTo($addresses, customerOf(model, 2).CustomerAddresses.Records);

        await expand($grid, $people, 279);

        expectBoundTo(childGrid($grid, 279, 'SalesPersonQuotaHistories'), salesPersonOf(model, 2, 279).SalesPersonQuotaHistories.Records);
    });

    // Bug 242730: binding to observable arrays nested three levels deep.
    it('expands to the third level of a grid bound to observable arrays nested three levels deep', async () => {
        const tickers = (id, ticker) => ko.observableArray([{ ticker_id: id, ticker }]);
        const model = {
            observableHierarchy: ko.observableArray([
                { reportGroup_id: 1, reportGroup: 'Report Group 1', sectors: ko.observableArray([{ sector_id: 1, sector: 'CORP', tickers: tickers(1, 'APPL') }]) },
                { reportGroup_id: 2, reportGroup: 'Report Group 2', sectors: ko.observableArray([{ sector_id: 2, sector: 'GOVT', tickers: tickers(2, 'JPM') }]) },
            ]),
        };
        const $grid = await bindGrid(model, {
            dataSource: model.observableHierarchy,
            primaryKey: 'reportGroup_id',
            autoGenerateColumns: false,
            expandCollapseAnimations: false,
            features: [{ name: 'Updating', inherit: true }],
            columns: [
                { key: 'reportGroup_id', headerText: 'Report Group ID', dataType: 'number', hidden: true },
                { key: 'reportGroup', headerText: 'Report Group', dataType: 'string', width: '275px' },
            ],
            columnLayouts: [{
                key: 'sectors',
                primaryKey: 'sector_id',
                autoGenerateColumns: false,
                columns: [
                    { key: 'sector_id', headerText: 'Sector ID', dataType: 'number' },
                    { key: 'sector', headerText: 'Sector', dataType: 'string', width: '275px' },
                ],
                columnLayouts: [{
                    key: 'tickers',
                    primaryKey: 'ticker_id',
                    autoGenerateColumns: false,
                    columns: [
                        { key: 'ticker_id', headerText: 'Ticker ID', dataType: 'number' },
                        { key: 'ticker', headerText: 'Ticker', dataType: 'string', width: '275px' },
                    ],
                }],
            }],
        }, { widget: 'igHierarchicalGrid' });
        const [, second] = model.observableHierarchy();

        await expand($grid, $grid, 2);
        const $sectors = childGrid($grid, 2, 'sectors');
        await expand($grid, $sectors, 2);
        const $tickers = childGrid($grid, 2, 'tickers');

        expectBoundTo($tickers, second.sectors()[0].tickers);

        second.sectors()[0].tickers.push({ ticker_id: 3, ticker: 'MSFT' });

        expectBoundTo($tickers, second.sectors()[0].tickers);
    });

    it('shows a new value of a nested record\'s observable in its child grid, also of the primary key', async () => {
        const { model, $grid } = await bindCustomerSales();
        await expand($grid, $grid, 1);
        const $people = childGrid($grid, 1, 'SalesPersons');
        const [first, second] = salesPeopleOf(model, 1)();

        second.Bonus(2222);

        expect(cellText($people, 276, 'Bonus')).toBe('2222');

        first.SalesPersonID(12345678);

        expect(cellText($people, 12345678, 'SalesPersonID')).toBe('12345678');
        expectBoundTo($people, salesPeopleOf(model, 1));

        first.Bonus(1);

        expect(cellText($people, 12345678, 'Bonus')).toBe('1');
        expectBoundTo($people, salesPeopleOf(model, 1));
    });

    it('adds a row to the child grid of the record whose nested observable array a record is pushed to, and only to it', async () => {
        const { model, $grid } = await bindCustomerSales();
        await expand($grid, $grid, 1);
        await expand($grid, $grid, 2);

        salesPeopleOf(model, 1).push(newSalesPerson(8888, 190000, 300));

        expect(salesPersonIds(model, 1)).toEqual([275, 276, 277, 8888]);
        expectBoundTo(childGrid($grid, 1, 'SalesPersons'), salesPeopleOf(model, 1));
        expect(salesPersonIds(model, 2)).toEqual([278, 279]);
        expectBoundTo(childGrid($grid, 2, 'SalesPersons'), salesPeopleOf(model, 2));
    });

    it('removes the row of a record spliced out of a nested observable array from its child grid', async () => {
        const { model, $grid } = await bindCustomerSales();
        await expand($grid, $grid, 1);
        await expand($grid, $grid, 2);

        salesPeopleOf(model, 1).splice(1, 1);

        expect(salesPersonIds(model, 1)).toEqual([275, 277]);
        expectBoundTo(childGrid($grid, 1, 'SalesPersons'), salesPeopleOf(model, 1));
        expectBoundTo(childGrid($grid, 2, 'SalesPersons'), salesPeopleOf(model, 2));
    });
});
