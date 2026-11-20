// Column layouts: generating them and their columns from the data, the features child grids inherit,
// and the child grids a layout gets for data that is missing.
import { describe, expect, it } from 'vitest';
import { clickExactly, fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { customersGrid } from './grids.js';
import { childGrid, createHierarchicalGrid, expandRow, parentRow } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridSorting'] });

describe('igHierarchicalGrid column layouts', () => {
    it('generates the layouts of every level from the data with autoGenerateLayouts', async () => {
        const $grid = await customersGrid();

        const layouts = $grid.igHierarchicalGrid('option', 'columnLayouts');
        expect(Array.isArray(layouts)).toBe(true);
        const tree = (list) => list.map(({ key, columnLayouts }) => [key, tree(columnLayouts ?? [])]);
        expect(tree(layouts)).toEqual([
            ['CustomerAddresses', [['StoreContacts', [['ContactCreditCards', []]]]]],
            ['SalesPersons', [['SalesPersonQuotaHistories', []]]],
        ]);
    });

    it('generates the columns of a child grid from its data, without the child collections', async () => {
        const $grid = await customersGrid();

        await expandRow($grid, parentRow($grid, 1));

        const columns = childGrid($grid, 1, 'CustomerAddresses').igGrid('option', 'columns');
        expect(columns.map(({ key, dataType }) => [key, dataType])).toEqual([
            ['CustomerID', 'number'], ['AddressID', 'number'], ['AddressTypeID', 'number'], ['ModifiedDate', 'string'],
        ]);
        expect(columns[0].headerText).toBe('CustomerID');
    });

    it('gives child grids the features marked with inherit', async () => {
        const $grid = await customersGrid({ features: [{ name: 'Sorting', type: 'local', inherit: true }] });
        await expandRow($grid, parentRow($grid, 1));
        const $salesPersons = childGrid($grid, 1, 'SalesPersons');
        const header = () => $salesPersons.igGrid('container').find(`#${$salesPersons.attr('id')}_SalesPersonID`);

        // Ascending, then descending: sales people 287, 283, 280.
        await clickExactly(header());
        await clickExactly(header());

        // The first cell holds the expander for SalesPersonQuotaHistories.
        expect($salesPersons.children('tbody').children('tr[data-id]').map((_, row) => row.children[1].textContent).get())
            .toEqual(['287', '283', '280']);
    });

    it('generates the columns a child layout does not declare, typed like the declared ones', async () => {
        const requests = [];
        await fakeRemote(http.get('/api/children', ({ request }) => {
            requests.push(new URL(request.url).searchParams);
            return HttpResponse.json([{ ID: 1, Name: 'Name', Price: '100', Date: '2017-09-19T13:02:46.827Z' }]);
        }));
        const $grid = await createHierarchicalGrid({
            dataSource: [{ ProductID: 1, UnitsInStock: 0, ProductDescription: 'Laptop', UnitPrice: '1000', Seller: 'Petko', childData: [] }],
            autoGenerateColumns: true,
            primaryKey: 'ProductID',
            responseDataType: 'jsonp',
            initialDataBindDepth: 0,
            columns: [
                { headerText: 'ProductID', key: 'ProductID', dataType: 'number' },
                { headerText: 'UnitsInStock', key: 'UnitsInStock', dataType: 'number' },
            ],
            columnLayouts: [{
                key: 'childData',
                dataSource: '/api/children',
                responseDataType: 'jsonp',
                childrenDataProperty: 'childData',
                autoGenerateColumns: true,
                defaultColumnWidth: 200,
                primaryKey: 'ID',
                columns: [
                    { key: 'ID', headerText: 'ID', dataType: 'number' },
                    { key: 'Name', headerText: 'Product Name', dataType: 'string' },
                    { key: 'Date', headerText: 'Date', dataType: 'date' },
                ],
            }],
        });

        const rendered = new Promise((resolve) => $grid.one('ighierarchicalgridchildgridrendered', (event, ui) => resolve(ui)));
        await expandRow($grid, parentRow($grid, 1));
        await rendered;

        expect(requests).toHaveLength(1);
        expect(requests[0].get('path')).toBe('ProductID:1');
        expect(requests[0].get('layout')).toBe('childData');
        const child = childGrid($grid, 1, 'childData').data('igGrid');
        const columns = child.options.columns;
        expect(columns.map(({ key, dataType }) => [key, dataType])).toEqual([
            ['ID', 'number'], ['Name', 'string'], ['Date', 'date'], ['Price', 'string'],
        ]);
        expect(child.dataSource.schema().fields()).toHaveLength(4);
        const [record] = child.dataSource.dataView();
        expect(typeof record.ID).toBe('number');
        expect(typeof record.Name).toBe('string');
        expect(record.Date).toBeInstanceOf(Date);
        expect(record.Price).toBe('100');
    });

    // Bug 232317: a child collection that was null or undefined in the data threw instead of
    // giving an empty child grid.
    it('creates an empty child grid for a child collection that is null or undefined', async () => {
        const $grid = await createHierarchicalGrid({
            dataSource: [{
                ID: 0, Name: 'Name', Child1: [
                    { ID: 1, Name: 'Name', Child2: [{ ID: 2, Name: 'Name1' }], Child3: null },
                    { ID: 3, Name: 'Name1', Child2: [{ ID: 4, Name: 'Name2' }], Child3: undefined },
                ],
            }],
            autoGenerateColumns: false,
            dataSourceType: 'json',
            primaryKey: 'ID',
            initialDataBindDepth: -1,
            autoGenerateLayouts: true,
            expandCollapseAnimations: false,
            columns: [{ key: 'ID', headerText: 'ID', width: 200 }, { key: 'Name', headerText: 'Name', width: 200 }],
            columnLayouts: [{
                key: 'Child1',
                autoGenerateColumns: false,
                primaryKey: 'ID',
                foreignKey: 'ID',
                columns: [{ key: 'ID', headerText: 'ID', dataType: 'number' }, { key: 'Name', headerText: 'Member Name' }],
                columnLayouts: [
                    {
                        key: 'Child2',
                        autoGenerateColumns: false,
                        primaryKey: 'ID',
                        columns: [{ key: 'ID', headerText: 'ID', dataType: 'number' }, { key: 'Name', headerText: 'Member Name', dataType: 'string' }],
                    },
                    {
                        key: 'Child3',
                        autoGenerateColumns: false,
                        primaryKey: 'ID',
                        columns: [{ key: 'ID', headerText: 'ID', dataType: 'string', hidden: true }, { key: 'Name', headerText: 'Name', dataType: 'string' }],
                    },
                ],
            }],
        });

        await expandRow($grid, parentRow($grid, 0));
        const $child1 = childGrid($grid, 0, 'Child1');
        await expandRow($grid, parentRow($child1, 1));
        await expandRow($grid, parentRow($child1, 3));

        const widgets = $grid.igHierarchicalGrid('allChildrenWidgets').get();
        expect(widgets.map((grid) => [grid.element.attr('id'), grid.dataSource.data().length])).toEqual([
            [$child1.attr('id'), 2],
            [childGrid($grid, 1, 'Child2').attr('id'), 1],
            [childGrid($grid, 1, 'Child3').attr('id'), 0],
            [childGrid($grid, 3, 'Child2').attr('id'), 1],
            [childGrid($grid, 3, 'Child3').attr('id'), 0],
        ]);
        expect(childGrid($grid, 1, 'Child3').children('tbody').children('tr')).toHaveLength(0);
    });
});
