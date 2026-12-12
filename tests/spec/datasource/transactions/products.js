// Data and data sources of the $.ig.DataSource transaction specs: the first four AdventureWorks
// products, which the old QUnit page used, with the fields its tests changed. The data sources call
// `window.jQuery`, so a spec loads the data source with loadIgnite (see ../datasource.js) before it
// uses them.

// [ProductID, Name, ProductNumber, MakeFlag]
const PRODUCTS = [
    [1, 'Adjustable Race', 'AR-5381', false],
    [2, 'Bearing Ball', 'BA-8327', false],
    [3, 'BB Ball Bearing', 'BE-2349', true],
    [4, 'Headset Ball Bearings', 'BE-2908', false],
];

/** Four products with `ProductID` (1 to 4, the primary key), `Name`, `ProductNumber` and `MakeFlag`. */
export function products() {
    return PRODUCTS.map(([ProductID, Name, ProductNumber, MakeFlag]) => ({ ProductID, Name, ProductNumber, MakeFlag }));
}

/** The product of products() with the ProductID `id`. */
export function product(id) {
    return products().find((record) => record.ProductID === id);
}

/** A product that is not in products(), with the ProductID `id`. */
export function newProduct(id = 5) {
    return { ProductID: id, Name: `New product ${id}`, ProductNumber: `NP-000${id}`, MakeFlag: true };
}

/** Schema fields that type the products: `ProductID` a number, `Name` and `ProductNumber` strings, `MakeFlag` a boolean. */
export function productFields() {
    return [
        { name: 'ProductID', type: 'number' },
        { name: 'Name', type: 'string' },
        { name: 'ProductNumber', type: 'string' },
        { name: 'MakeFlag', type: 'bool' },
    ];
}

/** A bound data source of products() with `ProductID` as its primary key and the other `options`. */
export function productsDataSource(options = {}) {
    return new window.jQuery.ig.DataSource({ dataSource: products(), primaryKey: 'ProductID', ...options }).dataBind();
}

/** The ProductIDs of `records`, in their order. */
export function ids(records) {
    return records.map((record) => record.ProductID);
}

/** The transactions of a log without their random ids (`tid`), to compare with toEqual. */
export function withoutIds(log) {
    return log.map(({ tid, ...transaction }) => transaction);
}

/**
 * Both transaction logs of `dataSource`, without the ids of the transactions: `pending`, the changes
 * not committed to the records yet (pendingTransactions), and `all`, the changes since the last save,
 * committed or not (allTransactions), which saveChanges posts.
 */
export function logs(dataSource) {
    return { pending: withoutIds(dataSource.pendingTransactions()), all: withoutIds(dataSource.allTransactions()) };
}
