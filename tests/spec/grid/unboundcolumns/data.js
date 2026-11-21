// Test data of the unbound column specs. Every export returns fresh objects: the grid writes the
// unbound values into its records, its column definitions and their unboundValues arrays.

const PRODUCTS = [
    // ProductID, Name, Color, Size, ReorderPoint, ListPrice
    [1, 'Adjustable Race', null, null, 750, 0.5],
    [680, 'HL Road Frame - Black, 58', 'Black', '58', 375, 1431.5],
    [709, 'Mountain Bike Socks, M', 'White', 'M', 3, 9.5],
    [707, 'Sport-100 Helmet - Red', 'Red', null, 4, 35],
    [713, 'Long-Sleeve Logo Jersey - Multi, S', 'Multi', 'S', 5, 50],
    [749, 'Road-150 - Red, 44', 'Red', '44', 6, 3578.25],
    [771, 'Mountain-100 - Silver, 38', 'Silver', '38', 8, 3399.5],
];

/** Seven AdventureWorks products, after the old page's data, with prices that make every total different. */
export function products() {
    return PRODUCTS.map(([ProductID, Name, Color, Size, ReorderPoint, ListPrice]) => ({
        ProductID, Name, Color, Size, ReorderPoint, ListPrice,
    }));
}

/** `ListPrice * ReorderPoint` of each of `products()`, in order. */
export const TOTALS = [375, 536812.5, 28.5, 140, 250, 21469.5, 27196];

/** The names of `products()` without their color and size, in order. */
export const SIMPLE_NAMES = ['Adjustable Race', 'HL Road Frame', 'Mountain Bike Socks', 'Sport-100 Helmet',
    'Long-Sleeve Logo Jersey', 'Road-150', 'Mountain-100'];

/** `count` products with the ids 1 to `count`, named `Product <id> - Black, 58`. */
export function manyProducts(count) {
    return Array.from({ length: count }, (_, index) => ({
        ProductID: index + 1, Name: `Product ${index + 1} - Black, 58`, Color: 'Black', Size: '58',
        ReorderPoint: index + 1, ListPrice: 2,
    }));
}

/** The values of the Unbound Date column: six dates for the first six records. */
export function unboundDates() {
    return [
        new Date(2013, 2, 24), new Date(2012, 3, 24), new Date(2012, 7, 24),
        new Date(2012, 5, 24), new Date(2012, 9, 24), new Date(2012, 10, 24),
    ];
}

/** `unboundDates()` in the column's format, dd/MM/yyyy. */
export const DATE_TEXTS = ['24/03/2013', '24/04/2012', '24/08/2012', '24/06/2012', '24/10/2012', '24/11/2012'];

/** The values of the Is Promotion column: four for the first four records. */
export const PROMOTIONS = [true, false, false, true];

/**
 * The old page's columns of `products()`: four bound columns and four unbound ones.
 * - Unbound Date: dates from unboundValues, in the format dd/MM/yyyy;
 * - Total Price: `ListPrice * ReorderPoint` from the formula CalculateTotal, which the grid looks up
 *   on `window` by its name (see `productsGrid`), rendered through a template;
 * - Is Promotion: bools from unboundValues, as checkboxes;
 * - Name without Color and Size: no values of its own; a dataBound handler writes them into the
 *   records (see `setSimpleNames`).
 */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '100px' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number', width: '100px' },
        { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '100px' },
        {
            headerText: 'Unbound Date', key: 'UnboundDate', dataType: 'date', width: '100px',
            unbound: true, format: 'dd/MM/yyyy', unboundValues: unboundDates(),
        },
        {
            headerText: 'Total Price', key: 'Total', dataType: 'number', width: '100px',
            unbound: true, formula: 'CalculateTotal', template: 'Total: ${Total}',
        },
        {
            headerText: 'Is Promotion', key: 'IsPromotion', dataType: 'bool', width: '100px',
            unbound: true, unboundValues: [...PROMOTIONS], format: 'checkbox',
        },
        { headerText: 'Name without Color and Size', key: 'SimpleName', dataType: 'string', width: '100px', unbound: true },
    ];
}

/** The keys of `productColumns()`, in order. */
export const PRODUCT_KEYS = ['ProductID', 'Name', 'ReorderPoint', 'ListPrice', 'UnboundDate', 'Total', 'IsPromotion', 'SimpleName'];

const REMOTE_PRODUCTS = [
    // ID, ProductName, SupplierName, Discontinued, UnitPrice
    [1, 'Chai', 'Exotic Liquids', false, 18],
    [2, 'Chang', 'Exotic Liquids', false, 19],
    [3, 'Aniseed Syrup', 'Exotic Liquids', false, 10],
    [4, "Chef Anton's Cajun Seasoning", 'New Orleans Cajun Delights', false, 22],
    [5, "Chef Anton's Gumbo Mix", 'New Orleans Cajun Delights', true, 21.35],
    [6, "Grandma's Boysenberry Spread", "Grandma Kelly's Homestead", false, 25],
    [7, "Uncle Bob's Organic Dried Pears", "Grandma Kelly's Homestead", false, 30],
    [8, 'Northwoods Cranberry Sauce', "Grandma Kelly's Homestead", false, 40],
];

/** Eight Northwind products with the fields of http://igniteui.com/api/products, ids 1 to 8. */
export function remoteProducts() {
    return REMOTE_PRODUCTS.map(([ID, ProductName, SupplierName, Discontinued, UnitPrice]) => ({
        ID, ProductName, SupplierName, Discontinued, UnitPrice,
    }));
}
