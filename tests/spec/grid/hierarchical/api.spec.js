// The methods of igHierarchicalGrid besides expanding: root and rootWidget, dataBind, the
// transaction methods (commit, rollback, saveChanges) over the root and child grids, and destroy.
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { customerSales } from './data.js';
import { customersGrid } from './grids.js';
import { childGrid, createHierarchicalGrid, expandRow, parentRow, parentRows } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridUpdating'] });

/** A customer to add, without child records. */
const newCustomer = (id = 168668) => ({
    CustomerID: id, TerritoryID: 1, AccountNumber: 'AW00000001', ModifiedDate: '1997-10-03T00:00:00Z', GeneratedSales: 7136.92,
});

/** The customers grid of the old page's API tests: rows can be added, edited and deleted. */
function editableCustomersGrid(options = {}) {
    return customersGrid({
        updateUrl: '/api/save',
        features: [{ name: 'Updating', enableAddRow: true, editMode: 'row', enableDeleteRow: true, inherit: true }],
        ...options,
    });
}

/** Answers the posts to /api/save with success and returns the transactions of every post. */
async function saveServer() {
    const posts = [];
    await fakeRemote(http.post('/api/save', async ({ request }) => {
        posts.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
        return HttpResponse.json({ Success: true });
    }));
    return posts;
}

describe('igHierarchicalGrid methods', () => {
    it('returns its own element as root and the igGrid on it as rootWidget', async () => {
        const $grid = await customersGrid();

        expect($grid.igHierarchicalGrid('root')[0]).toBe($grid[0]);
        expect($grid.igHierarchicalGrid('rootWidget')).toBe($grid.data('igGrid'));
    });

    it('returns the text of a cell of the root grid with getCellText', async () => {
        const $grid = await customersGrid();

        expect($grid.igGrid('getCellText', 5, 'AccountNumber')).toBe('AW00000005');
    });

    it('renders records added to its data source when dataBind is called', async () => {
        const data = customerSales();
        const $grid = await customersGrid({ dataSource: data });
        expect(parentRow($grid, 16668)).toHaveLength(0);

        data.Records.push({
            ...newCustomer(16668),
            CustomerAddresses: {
                Records: [{ CustomerID: 16668, AddressID: 1832, AddressTypeID: 3, ModifiedDate: '1997-10-03T00:00:00Z', StoreContacts: { Records: [] } }],
            },
            SalesPersons: { Records: [] },
        });
        $grid.igHierarchicalGrid('dataBind');

        expect(parentRow($grid, 16668)).toHaveLength(1);
        expect(parentRows($grid)).toHaveLength(26);
    });

    // Bug 229068: with both data and a dataSourceUrl, dataBind did not ask the dataSourceUrl.
    it('asks the dataSourceUrl for the data when dataBind is called after it rendered its initial data', async () => {
        const company = (id) => ({ CompanyID: id, CompanyName: `Company${id + 1}`, Options: [] });
        let requests = 0;
        await fakeRemote(http.get('/api/companies', () => {
            requests += 1;
            return HttpResponse.json([company(0), company(1)]);
        }));
        const $grid = await createHierarchicalGrid({
            dataSource: [company(0)],
            dataSourceUrl: '/api/companies',
            primaryKey: 'CompanyID',
            height: '600px',
            width: '800px',
            autoGenerateColumns: false,
            autoCommit: true,
            columns: [{ headerText: 'CompanyID', key: 'CompanyID' }, { headerText: 'Company Name', key: 'CompanyName' }],
            columnLayouts: [{
                key: 'Options',
                primaryKey: 'OptionID',
                foreignKey: 'EmployeeID',
                autoGenerateColumns: false,
                columns: [{ key: 'EmployeeID', dataType: 'number' }, { key: 'OptionID', dataType: 'number' }, { key: 'Option', dataType: 'string' }],
            }],
        });
        expect(requests).toBe(0);
        expect($grid.children('tbody').children('tr')).toHaveLength(1);

        const rendered = new Promise((resolve) => $grid.one('iggriddatarendered', resolve));
        $grid.igHierarchicalGrid('dataBind');
        await rendered;

        expect(requests).toBe(1);
        expect($grid.children('tbody').children('tr').map((_, row) => row.getAttribute('data-id')).get()).toEqual(['0', '1']);
    });

    it('commits the pending transactions of the root grid and of the child grids', async () => {
        const $grid = await editableCustomersGrid();
        await expandRow($grid, parentRow($grid, 1));
        const $addresses = childGrid($grid, 1, 'CustomerAddresses');
        $grid.igGridUpdating('addRow', newCustomer());
        $addresses.igGridUpdating('addRow', { CustomerID: 1, AddressID: 1000, AddressTypeID: 3, ModifiedDate: '1997-10-03T00:00:00Z' });
        expect($grid.igGrid('pendingTransactions')).toHaveLength(1);
        expect($addresses.igGrid('pendingTransactions')).toHaveLength(1);

        $grid.igHierarchicalGrid('commit');

        expect($grid.igGrid('pendingTransactions')).toHaveLength(0);
        expect($grid.data('igGrid').dataSource.findRecordByKey(168668)).toMatchObject({ AccountNumber: 'AW00000001' });
        // The root grid renders its rows again, without the child grids; expanding the row again
        // creates its child grids from the committed data.
        expect($grid.igHierarchicalGrid('allChildren')).toHaveLength(0);
        await expandRow($grid, parentRow($grid, 1));
        const $committed = childGrid($grid, 1, 'CustomerAddresses');
        expect(parentRows($committed)).toHaveLength(2);
        expect($committed.data('igGrid').dataSource.dataView().map(({ AddressID }) => AddressID)).toEqual([832, 1000]);
        expect($committed.igGrid('pendingTransactions')).toHaveLength(0);
    });

    it('clears the transactions and removes the added rows when rollback is called with a rebind', async () => {
        const $grid = await editableCustomersGrid();
        $grid.igGridUpdating('addRow', newCustomer());
        expect(parentRow($grid, 168668)).toHaveLength(1);

        $grid.igHierarchicalGrid('rollback', true);

        expect($grid.data('igGrid').dataSource.allTransactions()).toHaveLength(0);
        expect(parentRow($grid, 168668)).toHaveLength(0);
        expect($grid.data('igGrid').dataSource.findRecordByKey(168668)).toBeFalsy();
    });

    it('posts the transactions to updateUrl with saveChanges and clears them when the post succeeds', async () => {
        const posts = await saveServer();
        const $grid = await editableCustomersGrid();
        $grid.igGridUpdating('addRow', newCustomer());

        await new Promise((resolve, reject) => {
            $grid.igHierarchicalGrid('saveChanges', resolve, (xhr, status, error) => reject(new Error(`saveChanges failed: ${status} ${error}`)));
        });

        expect(posts).toHaveLength(1);
        expect(posts[0].map(({ type, rowId }) => [type, rowId])).toEqual([['newrow', 168668]]);
        expect($grid.igGrid('allTransactions')).toHaveLength(0);
        expect($grid.igGrid('pendingTransactions')).toHaveLength(0);
    });

    // Bug 238872: saveChanges posted the transactions in reverse order.
    it('posts the transactions in the order they were made', async () => {
        const posts = await saveServer();
        const $grid = await createHierarchicalGrid({
            width: '800px',
            primaryKey: 'ProductID',
            dataSource: [{ ProductID: 1, UnitsInStock: 762, ProductDescription: 'mvoaivcjcww', Suppliers: [{ SupplierID: 1, ProductID: 1, Capacity: 942 }] }],
            autoCommit: true,
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            updateUrl: '/api/save',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'number' },
                { headerText: 'Description', key: 'ProductDescription', dataType: 'string' },
            ],
            features: [{ name: 'Updating' }],
            columnLayouts: [{
                key: 'Suppliers',
                width: '100%',
                primaryKey: 'SupplierID',
                foreignKey: 'ProductID',
                autoCommit: true,
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'SupplierID', key: 'SupplierID', dataType: 'number', width: '30%' },
                    { key: 'ProductID', hidden: true, dataType: 'number' },
                    { headerText: 'Capacity', key: 'Capacity', dataType: 'number' },
                ],
            }],
        });
        $grid.igGridUpdating('addRow', { ProductID: 2, UnitsInStock: 0, ProductDescription: 'a', Suppliers: [] });
        $grid.igGridUpdating('setCellValue', 2, 'UnitsInStock', 1000);

        await new Promise((resolve) => {
            $grid.igHierarchicalGrid('saveChanges', resolve, resolve);
        });

        expect(posts).toHaveLength(1);
        expect(posts[0].map(({ type }) => type)).toEqual(['newrow', 'cell']);
    });

    // Bug 235314: after a parent row was updated, a row added to its child grid did not reach the
    // parent record's child collection.
    it('adds a child row to the data of a parent row that was updated', async () => {
        const data = [{ CompanyID: 0, CompanyName: 'Company1', CompanyIcon: 'true', Options: [] }];
        const $grid = await createHierarchicalGrid({
            dataSource: data,
            primaryKey: 'CompanyID',
            height: '600px',
            width: '800px',
            renderCheckboxes: true,
            autoCommit: true,
            defaultChildrenDataProperty: 'Employees',
            expandCollapseAnimations: false,
            columns: [{ headerText: 'CompanyID', key: 'CompanyID' }, { headerText: 'Company Name', key: 'CompanyName' }],
            features: [{ name: 'Updating', editMode: 'dialog' }],
            columnLayouts: [{
                autoCommit: true,
                key: 'Options',
                primaryKey: 'OptionID',
                foreignKey: 'EmployeeID',
                autoGenerateColumns: false,
                autoGenerateLayouts: false,
                columns: [
                    { key: 'EmployeeID', dataType: 'number', headerText: 'Employee ID' },
                    { key: 'OptionID', dataType: 'number', headerText: 'Option ID' },
                    { key: 'Option', dataType: 'string', headerText: 'Option' },
                ],
                features: [{ name: 'Updating', editMode: 'dialog' }],
            }],
        });
        // Updating in the child layout gives rows without child records an expander too.
        await expandRow($grid, parentRow($grid, 0));
        const $options = childGrid($grid, 0, 'Options');
        expect($options.data('igGrid')).toBeDefined();

        $grid.igGridUpdating('updateRow', 0, { CompanyID: 0, CompanyName: 'Test', CompanyIcon: 'true' });
        $options.igGridUpdating('addRow', { EmployeeID: 0, OptionID: 0, Option: 'option' });

        expect(data[0].CompanyName).toBe('Test');
        expect(data[0].Options).toEqual([expect.objectContaining({ OptionID: 0, Option: 'option' })]);
    });

    it('destroys the root grid and its child grids with destroy', async () => {
        const $grid = await customersGrid();
        await expandRow($grid, parentRow($grid, 1));
        const $children = childGrid($grid, 1, 'CustomerAddresses').add(childGrid($grid, 1, 'SalesPersons'));
        expect($children.filter((_, table) => window.jQuery(table).data('igGrid') !== undefined)).toHaveLength(2);

        $grid.igHierarchicalGrid('destroy');

        expect($grid.data('igHierarchicalGrid')).toBeUndefined();
        expect($grid.data('igGrid')).toBeUndefined();
        expect($grid.find('[data-id]')).toHaveLength(0);
        expect($children.filter((_, table) => window.jQuery(table).data('igGrid') !== undefined)).toHaveLength(0);
    });
});
