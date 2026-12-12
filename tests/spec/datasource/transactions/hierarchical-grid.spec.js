// igHierarchicalGrid with igGridUpdating: each child grid edits through the transactions of its own
// $.ig.DataSource, without autoCommit. Commit of a record of a child grid writes every pending change
// of it to the record, and with aggregateTransactions a cell set back drops only its own transaction
// from the changes the hierarchical grid's saveChanges posts.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { childGrid, createHierarchicalGrid, expandRow, parentRow } from '../../grid/hierarchical/hierarchy.js';
import { saveService } from '../dates/events.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridUpdating'] });

const UPDATE_URL = '/api/save';

/** Two products, each with two suppliers of their own, in a Suppliers layout. */
function productsWithSuppliers() {
    return {
        Products: [
            { ProductID: 1, Name: 'Chai', Suppliers: [{ SupplierID: 1, ProductID: 1, Capacity: 100, Country: 'UK' }, { SupplierID: 2, ProductID: 1, Capacity: 200, Country: 'USA' }] },
            { ProductID: 2, Name: 'Chang', Suppliers: [{ SupplierID: 3, ProductID: 2, Capacity: 300, Country: 'Japan' }, { SupplierID: 4, ProductID: 2, Capacity: 400, Country: 'Spain' }] },
        ],
    };
}

/**
 * A hierarchical grid of the products with their Suppliers layout, both with igGridUpdating in cell
 * edit mode and without autoCommit, `layout` on top of the layout's options; product 1 is expanded.
 * Resolves with the hierarchical grid and the child grid of product 1's suppliers.
 */
async function suppliersGrid(layout = {}, options = {}) {
    const $grid = await createHierarchicalGrid({
        width: '800px',
        height: '600px',
        primaryKey: 'ProductID',
        dataSource: productsWithSuppliers(),
        responseDataKey: 'Products',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        animationDuration: 100,
        columns: [
            { headerText: 'ID', key: 'ProductID', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
        ],
        features: [{ name: 'Updating', editMode: 'cell', inherit: true }],
        columnLayouts: [{
            key: 'Suppliers',
            primaryKey: 'SupplierID',
            foreignKey: 'ProductID',
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            columns: [
                { headerText: 'ID', key: 'SupplierID', dataType: 'number' },
                { key: 'ProductID', hidden: true, dataType: 'number' },
                { headerText: 'Capacity', key: 'Capacity', dataType: 'number' },
                { headerText: 'Country', key: 'Country', dataType: 'string' },
            ],
            ...layout,
        }],
        ...options,
    });
    await expandRow($grid, parentRow($grid, 1));
    return { $grid, $suppliers: childGrid($grid, 1, 'Suppliers') };
}

/** Supplier `id` in the data source of the child grid `$suppliers`. */
function supplier($suppliers, id) {
    const { SupplierID, Capacity, Country } = $suppliers.data('igGrid').dataSource.findRecordByKey(id);
    return { SupplierID, Capacity, Country };
}

/** The type, record, column and value of each transaction of `log`. */
const brief = (log) => log.map(({ layoutKey, type, rowId, col, value }) => ({ ...(layoutKey ? { layoutKey } : {}), type, rowId, col, value }));

describe('igHierarchicalGrid child grid transactions', () => {
    // #2362: until it was fixed, commit of the record left every second change of it pending.
    it('writes every changed cell of a record of a child grid, and no other, to its records with commit of the record', async () => {
        const { $suppliers } = await suppliersGrid();
        $suppliers.igGridUpdating('setCellValue', 1, 'Capacity', 150);
        $suppliers.igGridUpdating('setCellValue', 1, 'Country', 'Ireland');
        $suppliers.igGridUpdating('setCellValue', 2, 'Capacity', 250);

        $suppliers.igGrid('commit', 1);

        expect(brief($suppliers.igGrid('pendingTransactions'))).toEqual([{ type: 'cell', rowId: 2, col: 'Capacity', value: 250 }]);
        expect(supplier($suppliers, 1)).toEqual({ SupplierID: 1, Capacity: 150, Country: 'Ireland' });
        expect(supplier($suppliers, 2)).toEqual({ SupplierID: 2, Capacity: 200, Country: 'USA' });
    });

    // #2361: until it was fixed, the cell set back removed the change of the other cell from the
    // transactions saveChanges posts, and kept its own.
    it('posts the change of a cell of a child record whose other cell was set back to its value, with aggregateTransactions', async () => {
        const posts = await saveService();
        const { $grid, $suppliers } = await suppliersGrid({ aggregateTransactions: true }, { updateUrl: UPDATE_URL });
        $suppliers.igGridUpdating('setCellValue', 1, 'Capacity', 150);
        $suppliers.igGridUpdating('setCellValue', 1, 'Country', 'Ireland');
        $suppliers.igGridUpdating('setCellValue', 1, 'Country', 'UK');

        await new Promise((resolve, reject) => {
            $grid.igHierarchicalGrid('saveChanges', resolve, (jqXHR, status, error) => reject(new Error(`saveChanges failed: ${status} ${error}`)));
        });

        expect(posts.map(brief)).toEqual([[{ layoutKey: 'Suppliers', type: 'cell', rowId: 1, col: 'Capacity', value: 150 }]]);
        expect(supplier($suppliers, 1)).toEqual({ SupplierID: 1, Capacity: 150, Country: 'UK' });
        expect($suppliers.igGrid('allTransactions')).toEqual([]);
    });
});
