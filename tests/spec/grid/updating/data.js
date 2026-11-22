// Records and grids for the igGridUpdating specs. Each function returns fresh objects: igGridUpdating
// writes into the records it is bound to, and igGrid into its column definitions.
import { createGrid } from '#harness';

/**
 * Five products with distinct values in every column. Record 3's price has more decimals than an
 * editor shows (2); record 4 has nothing but its ID. Dates are ISO strings without an offset, as a
 * JSON service sends them, and read as local times.
 */
export function products() {
    return [
        { ID: 1, Units: 100, Description: 'Laptop', Date: '2033-01-01T00:00:00', Price: 1000 },
        { ID: 2, Units: 15, Description: 'Hamburger', Date: '2022-02-02T00:00:00', Price: 5 },
        { ID: 3, Units: 4, Description: 'Beer', Date: '2021-03-03T00:00:00', Price: 3.14159 },
        { ID: 4, Units: null, Description: null, Date: null, Price: null },
        { ID: 5, Units: 65, Description: 'Trainers', Date: '2022-01-01T00:00:00', Price: 80 },
    ];
}

/** The columns of `products()`, 520px in all. */
export function productColumns() {
    return [
        { headerText: 'ID', key: 'ID', width: '80px', dataType: 'number' },
        { headerText: 'Units', key: 'Units', width: '80px', dataType: 'number' },
        { headerText: 'Description', key: 'Description', width: '150px', dataType: 'string' },
        { headerText: 'Date', key: 'Date', width: '120px', dataType: 'date' },
        { headerText: 'Price', key: 'Price', width: '90px', dataType: 'number' },
    ];
}

/** The records of `products()` with Discontinued, a bool shown as a checkbox: the even IDs are discontinued. */
export function discontinuedProducts() {
    return products().map((record) => ({ ...record, Discontinued: record.ID % 2 === 0 }));
}

/** The columns of `discontinuedProducts()`: those of `productColumns()` and Discontinued, 640px in all. */
export function discontinuedColumns() {
    return [...productColumns(), { headerText: 'Discontinued', key: 'Discontinued', width: '120px', dataType: 'bool', format: 'checkbox' }];
}

/**
 * A 600px × 300px grid of `products()` with igGridUpdating (`updating` holds its options) and the
 * other `features`: all records show, without scrollbars.
 */
export function productsGrid(updating = {}, { features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ID',
        columns: productColumns(),
        dataSource: products(),
        width: '600px',
        height: '300px',
        features: [{ name: 'Updating', ...updating }, ...features],
        ...options,
    });
}

/** Seven releases with three status columns, 1050px of columns (see `releaseColumns`). */
export function releases() {
    return [1, 2, 3, 4, 5, 6, 7].map((id) => ({
        ID: id,
        Name: `Name ${id}`,
        Released: new Date(2020, 0, id),
        Number: id * 10,
        Status1: (id % 5) + 1,
        Status2: ((id + 1) % 5) + 1,
        Status3: ((id + 2) % 5) + 1,
    }));
}

/** The columns of `releases()`, 150px each. */
export function releaseColumns() {
    return [
        { headerText: 'ID', key: 'ID', width: '150px', dataType: 'number' },
        { headerText: 'Name', key: 'Name', width: '150px', dataType: 'string' },
        { headerText: 'Released', key: 'Released', width: '150px', dataType: 'date' },
        { headerText: 'Number', key: 'Number', width: '150px', dataType: 'number' },
        { headerText: 'Status 1', key: 'Status1', width: '150px', dataType: 'number' },
        { headerText: 'Status 2', key: 'Status2', width: '150px', dataType: 'number' },
        { headerText: 'Status 3', key: 'Status3', width: '150px', dataType: 'number' },
    ];
}

/** The statuses a release can have, for the combo editors of the status columns. */
export function statuses() {
    return [1, 2, 3, 4, 5].map((status) => ({ Status: status, Text: `Status ${status}` }));
}

/** Four products (IDs 1 to 4) whose Category is an object; a column with a mapper shows its Name. */
export function categorizedProducts() {
    return [
        { ID: 1, Name: 'Bread', Description: 'Whole grain bread', Category: { ID: 0, Name: 'Food' } },
        { ID: 2, Name: 'Milk', Description: 'Low fat milk', Category: { ID: 1, Name: 'Beverages' } },
        { ID: 3, Name: 'Vint Soda', Description: 'Americana Variety - Mix of 6 flavors', Category: { ID: 1, Name: 'Beverages' } },
        { ID: 4, Name: 'DVD Player', Description: '1080P Upconversion DVD Player', Category: { ID: 2, Name: 'Electronics' } },
    ];
}

/** The categories of `categorizedProducts()`, for a combo editor of the Category column. */
export function categories() {
    return [{ ID: 0, Name: 'Food' }, { ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }];
}

/**
 * An 800px × 400px grid of `categorizedProducts()` (or `data`) whose Category column shows what
 * `mapper` returns for a record and is edited with an igCombo of `categories()` (`combo` holds more of
 * its options, `updating` more of igGridUpdating's).
 */
export function categoriesGrid(mapper, combo, { updating = {}, data = categorizedProducts(), ...options } = {}) {
    return createGrid({
        primaryKey: 'ID',
        width: '800px',
        height: '400px',
        autoGenerateColumns: false,
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
            { headerText: 'Name', key: 'Name', dataType: 'string', width: '150px' },
            { headerText: 'Description', key: 'Description', dataType: 'string', width: '250px' },
            { headerText: 'Category', key: 'Category', dataType: 'object', width: '250px', mapper },
        ],
        dataSource: data,
        features: [{
            name: 'Updating',
            columnSettings: [{
                columnKey: 'Category',
                editorType: 'combo',
                editorOptions: { dataSource: categories(), textKey: 'Name', valueKey: 'ID', ...combo },
            }],
            ...updating,
        }],
        ...options,
    });
}

/** Seventeen stock items, IDs 0 to 16; the even ones are in stock. */
export function stockItems() {
    return Array.from({ length: 17 }, (_, id) => ({ ID: id, Name: `Item ${id}`, InStock: id % 2 === 0 }));
}

/**
 * Three products with their suppliers, as the response of a service (`responseDataKey: 'Products'`):
 * product 0 has one supplier, product 4 two and product 5 none. Each supplier names its product in
 * ProductID, the foreign key of the Suppliers layout.
 */
export function productsWithSuppliers() {
    return {
        Products: [
            { ProductID: 0, UnitsInStock: 762, ProductDescription: 'mvoaivcjcww', Suppliers: [{ SupplierID: 1, ProductID: 0, Capacity: 942 }] },
            {
                ProductID: 4,
                UnitsInStock: 339,
                ProductDescription: 'i',
                Suppliers: [{ SupplierID: 1, ProductID: 4, Capacity: 464 }, { SupplierID: 2, ProductID: 4, Capacity: 480 }],
            },
            { ProductID: 5, UnitsInStock: 533, ProductDescription: 'amesbiqv', Suppliers: [] },
        ],
    };
}
