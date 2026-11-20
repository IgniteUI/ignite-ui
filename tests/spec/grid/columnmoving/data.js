// Test data for the igGridColumnMoving specs, taken from the old QUnit page. Every export returns
// fresh objects.

const PRODUCTS = [
    [1, 'Adjustable Race', 'AR-5381', null, 1000, 750, false],
    [2, 'Bearing Ball', 'BA-8327', null, 1000, 750, false],
    [3, 'BB Ball Bearing', 'BE-2349', null, 800, 600, true],
    [4, 'Headset Ball Bearings', 'BE-2908', null, 800, 600, false],
    [316, 'Blade', 'BL-2036', null, 800, 600, true],
    [317, 'LL Crankarm', 'CA-5965', 'Black', 500, 375, false],
    [318, 'ML Crankarm', 'CA-6738', 'Black', 500, 375, false],
    [319, 'HL Crankarm', 'CA-7457', 'Black', 500, 375, false],
    [320, 'Chainring Bolts', 'CB-2903', 'Silver', 1000, 750, false],
    [321, 'Chainring Nut', 'CN-6137', 'Silver', 1000, 750, false],
];

/** Ten AdventureWorks products. */
export function products() {
    return PRODUCTS.map(([ProductID, Name, ProductNumber, Color, SafetyStockLevel, ReorderPoint, MakeFlag]) => ({
        ProductID, Name, ProductNumber, Color, SafetyStockLevel, ReorderPoint, MakeFlag,
        SellStartDate: '1998-06-01T00:00:00', ListPrice: '0.0000',
    }));
}

/** `count` products with ids 1…count: the ten above over and over. */
export function manyProducts(count) {
    const base = products();
    return Array.from({ length: count }, (_, index) => ({ ...base[index % base.length], ProductID: index + 1 }));
}

const PRODUCT_COLUMNS = [
    { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
    { headerText: 'Product Name', key: 'Name', dataType: 'string' },
    { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number' },
    { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string' },
    { headerText: 'Color', key: 'Color', dataType: 'string' },
    { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'string' },
];

/** The keys of the six columns most grids of the old page had, in their order. */
export const PRODUCT_KEYS = PRODUCT_COLUMNS.map(({ key }) => key);

/** Those six columns, or the ones with the given keys, with `extra` settings (a `width`, …). */
export function productColumns(keys = PRODUCT_KEYS, extra = {}) {
    return keys.map((key) => ({ ...PRODUCT_COLUMNS.find((column) => column.key === key), ...extra }));
}

/**
 * The same columns under multi-column headers: Product ID, then group `X` (Name, Reorder Point) and
 * group `Y` (Product Number, Color, Safety Level).
 */
export function groupedProductColumns() {
    const [id, name, reorderPoint, productNumber, color, safetyLevel] = productColumns();
    return [
        id,
        { headerText: 'Info 1', key: 'X', group: [name, reorderPoint] },
        { headerText: 'Info 2', key: 'Y', group: [productNumber, color, safetyLevel] },
    ];
}

const INVENTORIES = [
    [[1, 'A', 1, 408], [6, 'B', 5, 324], [50, 'A', 5, 353]],
    [[1, 'A', 2, 427], [6, 'B', 1, 318], [50, 'A', 6, 364]],
    [[1, 'A', 7, 585], [6, 'B', 9, 443], [50, 'A', 10, 324]],
    [[1, 'A', 6, 512], [6, 'B', 10, 422], [50, 'A', 11, 388]],
];

/** The first four products, each with the inventories in three locations (`ProductInventories`). */
export function productsWithInventories() {
    return products().slice(0, INVENTORIES.length).map(({ ProductID, Name, ProductNumber, Color }, index) => ({
        ProductID, Name, ProductNumber, Color,
        ProductInventories: INVENTORIES[index].map(([LocationID, Shelf, Bin, Quantity]) => ({
            ProductID, LocationID, Shelf, Bin, Quantity,
        })),
    }));
}

const STOCK = [
    [1, 385, 'hcupquwaf oh', 358.74, '2004-06-20T20:18:20.469'],
    [2, 602, 'eliyoqfqfei', 140.28, '2000-02-21T22:56:16.331'],
    [3, 608, 'vduejuievck', 567.43, '2002-04-21T09:06:07.142'],
    [4, 402, 'kdargy', 785.99, '2001-03-27T03:57:27.373'],
    [5, 338, 'wdilltsp', 157.42, '2006-02-28T21:22:04.059'],
    [6, 163, 'je uflu', 178.17, '1996-10-24T06:51:53.93'],
    [7, 754, 'stda', 641.5, '1999-11-19T06:10:35.984'],
    [8, 876, 's', 482.64, '2003-09-08T02:56:00.786'],
];

/** Eight products with their stock, for the grids with fixed columns. */
export function stock() {
    return STOCK.map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded]) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded,
    }));
}
