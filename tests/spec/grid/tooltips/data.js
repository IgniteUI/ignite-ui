// Test data of the igGridTooltips specs. Every export returns fresh objects: the grid writes into its
// column definitions and records. The values are unique per cell, so a tooltip with the value of
// another row or column shows a different text.

/**
 * Five products. Two descriptions are long enough to be cut off in a 240px cell that does not wrap
 * its text; the others and every number fit their cells.
 */
export function products() {
    return [
        { ProductID: 1, UnitsInStock: 100, ProductDescription: 'Quite a long long long long long long long long content to be tested against' },
        { ProductID: 2, UnitsInStock: 15, ProductDescription: 'Hamburger' },
        { ProductID: 3, UnitsInStock: 4.356, ProductDescription: 'Beer' },
        { ProductID: 4, UnitsInStock: 7, ProductDescription: 'Quite a long content to be tested with' },
        { ProductID: 5, UnitsInStock: 799, ProductDescription: 'Lemon Juice' },
    ];
}

/** The columns of `products()` in a 400px grid: 80px, 80px and 240px. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', width: '20%', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', width: '20%', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', width: '60%', dataType: 'string' },
    ];
}

/**
 * A name of 40 words. In a column of 200px or less it wraps to more lines than a grid 200px high
 * shows, so its cell is taller than the grid's rows area.
 */
export const LONG_NAME = `John ${'Smith '.repeat(38)}Smith`;

/** Three people; the first has `LONG_NAME`. */
export function people() {
    return [
        { No: 1, Name: LONG_NAME, Age: 45 },
        { No: 2, Name: 'Mary Johnson', Age: 32 },
        { No: 3, Name: 'Bob Ferguson', Age: 27 },
    ];
}

/** Three people with ages of seven decimal places, which a column of 45px cuts off. */
export function ages() {
    return [
        { i: 1, Name: 'John Smith', Age: 45.343455 },
        { i: 2, Name: 'Mary Johnson', Age: 32.2353442 },
        { i: 3, Name: 'Bob Ferguson', Age: 27.234345 },
    ];
}

/** 520 characters without a space: `a` to `z` ten times each, then `1`, twice. */
export const LONG_WORD = [1, 2].map((n) => `${'abcdefghijklmnopqrstuvwxyz'.split('').map((c) => c.repeat(10)).join('')}${n}`).join('');

/** Three records; the first holds `LONG_WORD`. */
export function longWords() {
    return [
        { _rowId: 1, col1: LONG_WORD, col2: false },
        { _rowId: 2, col1: 'abc', col2: false },
        { _rowId: 3, col1: 'def', col2: false },
    ];
}

/** Five products whose Category is an object; only its Name is shown, through a mapper. */
export function categorizedProducts() {
    return Array.from({ length: 5 }, (_, i) => ({
        ID: i,
        Name: `Bread ${i}`,
        Description: `Whole grain bread ${i}`,
        Category: { ID: i % 3, Name: `Food ${i}` },
    }));
}

/** The columns of `categorizedProducts()`, 200px each; Category shows the category's name. */
export function categorizedColumns() {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number', width: '200px' },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
        { headerText: 'Description', key: 'Description', dataType: 'string', width: '200px' },
        { headerText: 'Category', key: 'Category', dataType: 'object', width: '200px', mapper: (record) => record.Category.Name },
    ];
}

/** Twenty records of eight text columns; every value names its column and row. */
export function stock() {
    return Array.from({ length: 20 }, (_, i) => ({
        ProductID: `P${i + 1}`,
        UnitsInStock: `${(i + 1) * 7} units`,
        ProductDescription: `Item ${i + 1}`,
        UnitPrice: `$ ${(i + 1) * 10}`,
        DateAdded: `Added ${i + 1}`,
        DateSecond: `Second ${i + 1}`,
        DateSold: `Sold ${i + 1}`,
        DateRemoved: `Removed ${i + 1}`,
    }));
}

/** The columns of `stock()`, without widths (the grid's defaultColumnWidth applies). */
export function stockColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'string' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'string' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'string' },
        { headerText: 'Date Second', key: 'DateSecond', dataType: 'string' },
        { headerText: 'Unit Sold', key: 'DateSold', dataType: 'string' },
        { headerText: 'Unit Removed', key: 'DateRemoved', dataType: 'string' },
    ];
}

/** One product with one feature, for an igHierarchicalGrid with the layout Features. */
export function productFeatures() {
    return [{ ProductID: 1, Name: 'Pr1', Features: [{ FeatureID: 1, Name: 'Feature' }] }];
}
