// The records and columns the regional specs show. Every export returns fresh objects: the grids
// write into their columns and data.
//
// The values are chosen so that each regional setting the specs switch between formats them
// differently: prices of a thousand and more show the group separator, prices with three or more
// decimals are rounded, and days after the 12th tell day-first from month-first date patterns.

/**
 * Five products, the old page's columns. Their prices and dates also make distinct summaries:
 *
 *   UnitPrice  min 61.9016 (product 3), max 4785.99308 (product 4), sum 7341.28984, avg 1468.257968
 *   DateAdded  min 9 June 1995 (product 5), max 30 October 2009 (product 4)
 */
export function products() {
    return [
        [1, 385, 'Bread', 1358.74353, new Date(2004, 5, 20)],
        [2, 1602, 'Milk', 140.28942, new Date(2000, 1, 21)],
        [3, 608, 'Pizza', 61.9016, new Date(2006, 7, 2)],
        [4, 402, 'Cheese', 4785.99308, new Date(2009, 9, 30)],
        [5, 338, 'Tea', 994.36221, new Date(1995, 5, 9)],
    ].map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded]) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded,
    }));
}

/**
 * The columns of `products()`: `UnitPrice` is a currency and `DateAdded` a date. `changes` adds
 * options to columns by key: `productColumns({ DateAdded: { regional: 'bg' } })`.
 */
export function productColumns(changes = {}) {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '60px' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '140px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '160px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: 'currency', width: '160px' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '260px' },
    ].map((column) => ({ ...column, ...changes[column.key] }));
}

/** The product of `products()` with the given id. */
export function product(id) {
    return products().find(({ ProductID }) => ProductID === id);
}

/**
 * Two categories with two products each, for an igHierarchicalGrid: the products are the child
 * layout `Products`, with a currency and a date column.
 */
export function categories() {
    return [
        { ID: 1, Name: 'Food', Products: [
            { ID: 10, Name: 'Bread', Price: 1233.891, Made: new Date(2017, 7, 21) },
            { ID: 11, Name: 'Pizza', Price: 4.45, Made: new Date(2017, 7, 18) },
        ] },
        { ID: 2, Name: 'Beverages', Products: [
            { ID: 20, Name: 'Milk', Price: 1189.456, Made: new Date(2017, 7, 14) },
            { ID: 21, Name: 'Fruit punch', Price: 479, Made: new Date(2017, 7, 28) },
        ] },
    ];
}

/**
 * The options of an igHierarchicalGrid of `categories()`. `products` adds options to the columns of
 * the `Products` layout by key, as `productColumns` does.
 */
export function categoriesGridOptions({ products: changes = {}, ...options } = {}) {
    return {
        dataSource: categories(),
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        primaryKey: 'ID',
        width: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
        ],
        columnLayouts: [{
            key: 'Products',
            autoGenerateColumns: false,
            primaryKey: 'ID',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', hidden: true },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Price', key: 'Price', dataType: 'number', format: 'currency' },
                { headerText: 'Made', key: 'Made', dataType: 'date' },
            ].map((column) => ({ ...column, ...changes[column.key] })),
        }],
        ...options,
    };
}

/**
 * Three employees with two reports each, flat with `PID` pointing to the manager, for an
 * igTreeGrid. Each employee has a different date: managers in August 2017, reports in May 2018.
 */
export function employees() {
    const records = [];
    for (let manager = 1; manager <= 3; manager++) {
        records.push({ ID: manager, PID: -1, Name: `Manager ${manager}`, Date: new Date(2017, 7, 20 + manager) });
        for (let report = 1; report <= 2; report++) {
            records.push({ ID: manager * 10 + report, PID: manager, Name: `Report ${manager}.${report}`, Date: new Date(2018, 4, 12 + manager * 2 + report) });
        }
    }
    return records;
}

/** The columns of `employees()`; `changes` adds options to columns by key. */
export function employeeColumns(changes = {}) {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number', width: '30%' },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: '30%' },
        { headerText: 'Date', key: 'Date', dataType: 'date', width: '40%' },
    ].map((column) => ({ ...column, ...changes[column.key] }));
}
