// The records and columns the igGridSummaries specs show. Every export returns fresh objects: the
// grid writes into its columns and data.

/**
 * Five products. Every summary of every column differs from the others, so a wrong summary or a
 * wrong column shows a different number:
 *
 *   ProductID      count 5, min 11, max 21, sum 76, avg 15.2
 *   ReorderPoint   count 5, min 3, max 750, sum 1200, avg 240
 *   ListPrice      count 5, min 0.99, max 3578.27, sum 5192.28, avg 1038.456
 *   SellStartDate  count 5, min 1 June 1998, max 1 July 2003 (local dates: the same everywhere)
 *   Name           count 5
 */
export function products() {
    return [
        [14, 'Chainring', 750, 3578.27, new Date(2001, 0, 15)],
        [11, 'Bearing Ball', 3, 1250.5, new Date(1998, 5, 1)],
        [21, 'Fork End', 60, 0.99, new Date(2003, 6, 1)],
        [18, 'Seat Lug', 375, 24.99, new Date(2002, 10, 30)],
        [12, 'Blade', 12, 337.53, new Date(1999, 2, 4)],
    ].map(([ProductID, Name, ReorderPoint, ListPrice, SellStartDate]) => ({
        ProductID, Name, ReorderPoint, ListPrice, SellStartDate,
    }));
}

/** The columns of `products()`, 770px together (the old page's `columns`). */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '150px' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number', width: '150px' },
        { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '150px' },
        { headerText: 'Sell Start Date', key: 'SellStartDate', dataType: 'date', width: '170px' },
    ];
}

/** The keys of `productColumns()`, in order. */
export const PRODUCT_KEYS = ['ProductID', 'Name', 'ReorderPoint', 'ListPrice', 'SellStartDate'];

/** What each summary of `products()` shows with the default settings, by column and summary. */
export const SUMMARIES = {
    ProductID: { count: 'Count = 5', min: 'Min = 11', max: 'Max = 21', sum: 'Sum = 76', avg: 'Avg = 15.2' },
    Name: { count: 'Count = 5' },
    ReorderPoint: { count: 'Count = 5', min: 'Min = 3', max: 'Max = 750', sum: 'Sum = 1200', avg: 'Avg = 240' },
    ListPrice: { count: 'Count = 5', min: 'Min = 0.99', max: 'Max = 3578.27', sum: 'Sum = 5192.28', avg: 'Avg = 1038.456' },
    SellStartDate: { count: 'Count = 5', min: 'Min = 6/1/1998', max: 'Max = 7/1/2003' },
};

/**
 * The texts the cells of a column show for the given summaries, top down, with `''` for an empty
 * cell: `textsOf('Name', 'count', '', '')` is `['Count = 5', '', '']`.
 */
export function textsOf(key, ...summaries) {
    return summaries.map((summary) => (summary ? SUMMARIES[key][summary] : ''));
}

/** The texts of every column of `products()` with every summary shown, in five rows. */
export function allTexts() {
    return {
        ProductID: textsOf('ProductID', 'count', 'min', 'max', 'sum', 'avg'),
        Name: textsOf('Name', 'count', '', '', '', ''),
        ReorderPoint: textsOf('ReorderPoint', 'count', 'min', 'max', 'sum', 'avg'),
        ListPrice: textsOf('ListPrice', 'count', 'min', 'max', 'sum', 'avg'),
        SellStartDate: textsOf('SellStartDate', 'count', 'min', 'max', '', ''),
    };
}

/**
 * Ten products with their category as an object. A column mapper shows the category's ID: 0, 1, 2,
 * 0, 1, 2, …, so count 10, min 0, max 2, sum 9, avg 0.9, and three 1s.
 */
export function categorizedProducts() {
    return Array.from({ length: 10 }, (_, i) => ({
        ID: i, Name: `Bread ${i}`, Category: { ID: i % 3, Name: `Food ${i}` },
    }));
}

/** The columns of `categorizedProducts()`; Category is an object column with a mapper to its ID. */
export function categorizedColumns() {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number', width: '200px' },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
        { headerText: 'Category', key: 'Category', dataType: 'object', width: '200px', mapper: (record) => record.Category.ID },
    ];
}

/**
 * Four products added at different times of different days. The earliest time (12:01) is on the
 * latest day and the latest time (13:07) on the earliest day: time summaries compare the times only.
 */
export function timedProducts() {
    return [
        [1, 'Laptop', 1000, new Date(2011, 1, 15, 12, 1)],
        [2, 'Hamburger', 10, new Date(2010, 1, 15, 12, 5)],
        [3, 'Beer', 25, new Date(2009, 5, 15, 13, 7)],
        [4, 'Mouse', 100, new Date(2010, 7, 15, 12, 30)],
    ].map(([ProductID, ProductDescription, UnitPrice, TimeAdded]) => ({ ProductID, ProductDescription, UnitPrice, TimeAdded }));
}

/**
 * The columns of `timedProducts()`. TimeAdded is a time column with the format `timeFormat`, or none
 * (the regional settings' time pattern) when it is `null`.
 */
export function timedColumns(timeFormat = 'HH:mm') {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '150px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '150px', format: 'currency' },
        { headerText: 'Time Added', key: 'TimeAdded', dataType: 'time', width: '170px', ...(timeFormat && { format: timeFormat }) },
    ];
}
