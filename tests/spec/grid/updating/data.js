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

/**
 * Five products for the multi-row layout specs, IDs 1 to 5, all in stock. Dates are ISO strings
 * without an offset, read as local times.
 */
export function layoutProducts() {
    return [
        { ProductID: 1, UnitsInStock: 385, ProductDescription: 'hcupquwaf oh', UnitPrice: 358.74353459046387, DateAdded: '2004-06-20T20:18:20.469', InStock: true },
        { ProductID: 2, UnitsInStock: 602, ProductDescription: 'eliyoqfqfei', UnitPrice: 140.2894189303226, DateAdded: '2000-02-21T16:56:16.331', InStock: true },
        { ProductID: 3, UnitsInStock: 608, ProductDescription: 'vduejuievck', UnitPrice: 567.43131092164253, DateAdded: '2002-04-21T09:06:07.142', InStock: true },
        { ProductID: 4, UnitsInStock: 402, ProductDescription: 'kdargy', UnitPrice: 785.99307722691128, DateAdded: '2001-03-27T03:57:27.373', InStock: true },
        { ProductID: 5, UnitsInStock: 338, ProductDescription: 'wdilltsp', UnitPrice: 157.42114473014192, DateAdded: '2006-02-28T21:22:04.059', InStock: true },
    ];
}

const layoutColumn = (headerText, key, dataType, layout) => ({ headerText, key, dataType, ...layout });

/**
 * Three multi-row layouts of `layoutProducts()`: each record takes `rows` `<tr>`s, and its cells span
 * `breadth` columns of the layout. `columns()` returns fresh column definitions (UnitPrice formatted
 * `#.##`), `readOnly` names the columns igGridUpdating does not edit, `options` holds the other grid
 * options and `cells` what each `<tr>` of a record holds, as `layoutOf` (updating.js) reads it.
 */
export const multiRowLayouts = [
    {
        name: 'two rows',
        rows: 2,
        breadth: 4,
        // Tab order: ProductDescription, DateAdded, then the others.
        columns: () => [
            layoutColumn('ID', 'ProductID', 'number', { rowIndex: 0, columnIndex: 0, navigationIndex: 4 }),
            layoutColumn('Units in Stock', 'UnitsInStock', 'number', { rowIndex: 1, columnIndex: 0 }),
            layoutColumn('Product Description', 'ProductDescription', 'string', { rowIndex: 1, columnIndex: 1, colSpan: 2, navigationIndex: 0 }),
            layoutColumn('Unit Price', 'UnitPrice', 'number', { format: '#.##', rowIndex: 0, columnIndex: 1 }),
            layoutColumn('Date Added', 'DateAdded', 'date', { rowIndex: 0, columnIndex: 2, navigationIndex: 1 }),
            layoutColumn('In Stock', 'InStock', 'bool', { rowIndex: 0, columnIndex: 3, rowSpan: 2 }),
        ],
        readOnly: ['ProductID'],
        options: { height: '250px' },
        cells: [
            ['ProductID read-only', 'UnitPrice', 'DateAdded', 'InStock rowspan=2'],
            ['UnitsInStock', 'ProductDescription colspan=2'],
        ],
    },
    {
        name: 'three rows',
        rows: 3,
        breadth: 4,
        columns: () => [
            layoutColumn('ID', 'ProductID', 'number', { rowIndex: 0, columnIndex: 0, navigationIndex: 5 }),
            layoutColumn('Units in Stock', 'UnitsInStock', 'number', { rowIndex: 1, columnIndex: 0, colSpan: 2, navigationIndex: 4 }),
            layoutColumn('Product Description', 'ProductDescription', 'string', { rowIndex: 2, columnIndex: 0, colSpan: 3, navigationIndex: 3 }),
            layoutColumn('Unit Price', 'UnitPrice', 'number', { format: '#.##', rowIndex: 0, columnIndex: 1, colSpan: 3, navigationIndex: 2 }),
            layoutColumn('Date Added', 'DateAdded', 'date', { rowIndex: 1, columnIndex: 2, colSpan: 2, navigationIndex: 1 }),
            layoutColumn('In Stock', 'InStock', 'bool', { rowIndex: 2, columnIndex: 3, navigationIndex: 0 }),
        ],
        readOnly: ['DateAdded', 'ProductDescription'],
        options: { height: '250px' },
        cells: [
            ['ProductID', 'UnitPrice colspan=3'],
            ['UnitsInStock colspan=2', 'DateAdded colspan=2 read-only'],
            ['ProductDescription colspan=3 read-only', 'InStock'],
        ],
    },
    {
        name: 'five rows, with checkboxes',
        rows: 5,
        breadth: 2,
        columns: () => [
            layoutColumn('ID', 'ProductID', 'number', { rowIndex: 0, columnIndex: 0, navigationIndex: 2 }),
            layoutColumn('Units in Stock', 'UnitsInStock', 'number', { rowIndex: 1, columnIndex: 0, navigationIndex: 4 }),
            layoutColumn('Product Description', 'ProductDescription', 'string', { rowIndex: 2, columnIndex: 0, navigationIndex: 0 }),
            layoutColumn('Unit Price', 'UnitPrice', 'number', { format: '#.##', rowIndex: 3, columnIndex: 0 }),
            layoutColumn('Date Added', 'DateAdded', 'date', { rowIndex: 4, columnIndex: 0 }),
            layoutColumn('In Stock', 'InStock', 'bool', { rowIndex: 0, columnIndex: 1, rowSpan: 5 }),
        ],
        readOnly: [],
        options: { height: '500px', renderCheckboxes: true },
        cells: [
            ['ProductID', 'InStock rowspan=5'],
            ['UnitsInStock'],
            ['ProductDescription'],
            ['UnitPrice'],
            ['DateAdded'],
        ],
    },
];

/**
 * A 700px wide grid of `layoutProducts()` in one of `multiRowLayouts`, with autoCommit and
 * igGridUpdating (`updating` holds its options; dialog edit mode unless it says otherwise) and the
 * layout's read-only columns.
 */
export function multiRowGrid(layout, updating = {}, options = {}) {
    return createGrid({
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        autoCommit: true,
        width: '700px',
        columns: layout.columns(),
        dataSource: layoutProducts(),
        ...layout.options,
        ...options,
        features: [{
            name: 'Updating',
            editMode: 'dialog',
            columnSettings: layout.readOnly.map((columnKey) => ({ columnKey, readOnly: true })),
            ...updating,
        }],
    });
}

/**
 * `count` companies with their address, sales and assets, "Company 1" to "Company <count>": the name
 * is the primary key of the grids of `companyColumns()`.
 */
export function companies(count) {
    return Array.from({ length: count }, (_, index) => ({
        company: `Company ${index + 1}`,
        address: `${index + 1} Main Street`,
        city: `City ${index + 1}`,
        country: ['BG', 'JP', 'US'][index % 3],
        sales_lifetimeSales: 20000000 + index * 100000,
        sales_quarterlySales: 200000 + index * 1000,
        sales_yearlySales: 1000000 + index * 10000,
        sales_marketPotential: 2000000000 + index * 1000000,
        assets_cash: 300000 + index * 1000,
        assets_accRec: 60000 + index * 100,
        assets_books: 10000 + index * 10,
    }));
}

/**
 * The columns of `companies()` in a multi-row layout of three rows and seven columns, some of them
 * with a width:
 * - row 0: company ×2 | sales_lifetimeSales ×2 (two rows high) | sales_marketPotential (three rows high) | assets_cash | assets_accRec
 * - row 1: country | city | assets_books ×2 (two rows high)
 * - row 2: address ×2 | sales_quarterlySales | sales_yearlySales
 */
export function companyColumns() {
    return [
        { headerText: 'company', key: 'company', dataType: 'string', rowIndex: 0, columnIndex: 0, colSpan: 2, navigationIndex: 0 },
        { headerText: 'sales_lifetimeSales', key: 'sales_lifetimeSales', dataType: 'number', rowIndex: 0, columnIndex: 2, colSpan: 2, rowSpan: 2, navigationIndex: 4 },
        { headerText: 'sales_marketPotential', key: 'sales_marketPotential', dataType: 'number', rowIndex: 0, columnIndex: 4, rowSpan: 3, width: '100px', navigationIndex: 7 },
        { headerText: 'assets_cash', key: 'assets_cash', dataType: 'number', rowIndex: 0, columnIndex: 5, width: '100px', navigationIndex: 8 },
        { headerText: 'assets_accRec', key: 'assets_accRec', dataType: 'number', rowIndex: 0, columnIndex: 6, width: '200px', navigationIndex: 9 },
        { headerText: 'country', key: 'country', dataType: 'string', rowIndex: 1, columnIndex: 0, width: '100px', navigationIndex: 1 },
        { headerText: 'city', key: 'city', dataType: 'string', rowIndex: 1, columnIndex: 1, width: '100px', navigationIndex: 2 },
        { headerText: 'assets_books', key: 'assets_books', dataType: 'number', rowIndex: 1, columnIndex: 5, colSpan: 2, rowSpan: 2, navigationIndex: 10 },
        { headerText: 'address', key: 'address', dataType: 'string', rowIndex: 2, columnIndex: 0, colSpan: 2, navigationIndex: 3 },
        { headerText: 'sales_quarterlySales', key: 'sales_quarterlySales', dataType: 'number', rowIndex: 2, columnIndex: 2, width: '100px', navigationIndex: 5 },
        { headerText: 'sales_yearlySales', key: 'sales_yearlySales', dataType: 'number', rowIndex: 2, columnIndex: 3, width: '100px', navigationIndex: -1 },
    ];
}
