// igGridUpdating in an igHierarchicalGrid: a record added to a child grid, with addRow or through
// "Add new row", gets the key of its parent record in the layout's foreign key, and saveChanges of a
// grid created on a <div> posts each transaction once. The server is a fake endpoint (the old page
// posted to http://someurl).
import { describe, expect, it } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { childGrid, createHierarchicalGrid, expandRow, parentRow } from '../hierarchical/hierarchy.js';
import { productsWithSuppliers } from './data.js';
import { addRow } from './updating.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridUpdating'] });

const UPDATE_URL = '/api/updating/products';

/**
 * The products of `productsWithSuppliers()` with their Suppliers layout, whose foreign key is
 * ProductID (a hidden column), both with igGridUpdating and autoCommit. `createOptions` go to
 * `createHierarchicalGrid` (`{ tag: 'div' }`).
 */
function suppliersGrid(options = {}, createOptions = {}) {
    return createHierarchicalGrid({
        width: '800px',
        height: '600px',
        primaryKey: 'ProductID',
        dataSource: productsWithSuppliers(),
        responseDataKey: 'Products',
        autoCommit: true,
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        animationDuration: 100,
        columns: [
            { headerText: 'ID', key: 'ProductID', dataType: 'number' },
            { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'number' },
            { headerText: 'Description', key: 'ProductDescription', dataType: 'string' },
        ],
        features: [{ name: 'Updating', inherit: true }],
        columnLayouts: [{
            key: 'Suppliers',
            primaryKey: 'SupplierID',
            foreignKey: 'ProductID',
            autoCommit: true,
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            columns: [
                { headerText: 'SupplierID', key: 'SupplierID', dataType: 'number', width: '30%' },
                { key: 'ProductID', hidden: true, dataType: 'number' },
                { headerText: 'Capacity', key: 'Capacity', dataType: 'number' },
            ],
        }],
        ...options,
    }, createOptions);
}

/** Answers the posts to UPDATE_URL with success and returns the transactions of every post. */
async function saveServer() {
    const posts = [];
    await fakeRemote(http.post(UPDATE_URL, async ({ request }) => {
        posts.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
        return HttpResponse.json({ Success: true });
    }));
    return posts;
}

describe('igGridUpdating in an igHierarchicalGrid', () => {
    // Bug 228032: records added to a child grid had no foreign key.
    it('gives a record added with addRow to a child grid the key of its parent record in the foreign key', async () => {
        const $grid = await suppliersGrid();
        await expandRow($grid, parentRow($grid, 0));
        const $suppliers = childGrid($grid, 0, 'Suppliers');

        $suppliers.igGridUpdating('addRow', { SupplierID: 5, Capacity: 123 });

        const record = { SupplierID: 5, Capacity: 123, ProductID: 0 };
        expect($suppliers.igGrid('allTransactions')).toMatchObject([{ type: 'newrow', rowId: 5, row: record }]);
        expect($suppliers.igGrid('allTransactions')[0].row).toEqual(record);
        expect($grid.data('igGrid').dataSource.findRecordByKey(0).Suppliers).toEqual([{ SupplierID: 1, ProductID: 0, Capacity: 942 }, record]);
    });

    it('gives a record added through "Add new row" of a child grid without records the key of its parent record', async () => {
        const $grid = await suppliersGrid();
        await expandRow($grid, parentRow($grid, 5));
        const $suppliers = childGrid($grid, 5, 'Suppliers');

        await addRow($suppliers, { SupplierID: '7', Capacity: '99' });

        const record = { SupplierID: 7, Capacity: 99, ProductID: 5 };
        expect($suppliers.igGrid('allTransactions')).toMatchObject([{ type: 'newrow', rowId: 7, row: record }]);
        expect($suppliers.igGrid('allTransactions')[0].row).toEqual(record);
        expect($grid.data('igGrid').dataSource.findRecordByKey(5).Suppliers).toEqual([record]);
    });

    // Bug 229409: saveChanges of an igHierarchicalGrid created on a <div> posted the transactions of
    // the root grid twice.
    it('posts each transaction once with saveChanges when it is created on a <div>', async () => {
        const posts = await saveServer();
        const $grid = await suppliersGrid({ updateUrl: UPDATE_URL }, { tag: 'div' });
        const $root = $grid.igHierarchicalGrid('rootWidget').element;
        expect($root.is('table')).toBe(true);
        $root.igGridUpdating('addRow', { ProductID: 100, UnitsInStock: 1, ProductDescription: 'new' });
        await expandRow($grid, parentRow($root, 4));
        childGrid($grid, 4, 'Suppliers').igGridUpdating('addRow', { SupplierID: 3, Capacity: 10 });

        await new Promise((resolve, reject) => {
            $grid.igHierarchicalGrid('saveChanges', resolve, (xhr, status, error) => reject(new Error(`saveChanges failed: ${status} ${error}`)));
        });

        expect(posts).toHaveLength(1);
        expect(posts[0].map(({ type, rowId, layoutKey }) => [type, rowId, layoutKey])).toEqual([
            ['newrow', 100, undefined],
            ['newrow', 3, 'Suppliers'],
        ]);
    });
});
