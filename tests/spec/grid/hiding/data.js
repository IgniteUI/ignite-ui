// Test data for the igGridHiding specs, taken from the old QUnit page. Every export returns fresh
// objects: the grid writes into its column definitions.

const PRODUCTS = [
    [1, 'Adjustable Race', 'AR-5381', null, 1000, 750],
    [2, 'Bearing Ball', 'BA-8327', null, 1000, 750],
    [3, 'BB Ball Bearing', 'BE-2349', null, 800, 600],
    [4, 'Headset Ball Bearings', 'BE-2908', null, 800, 600],
    [316, 'Blade', 'BL-2036', null, 800, 600],
    [317, 'LL Crankarm', 'CA-5965', 'Black', 500, 375],
    [318, 'ML Crankarm', 'CA-6738', 'Black', 500, 375],
    [319, 'HL Crankarm', 'CA-7457', 'Black', 500, 375],
    [320, 'Chainring Bolts', 'CB-2903', 'Silver', 1000, 750],
    [321, 'Chainring Nut', 'CN-6137', 'Silver', 1000, 750],
    [322, 'Chainring', 'CR-7833', 'Black', 1000, 750],
    [323, 'Crown Race', 'CR-9981', null, 1000, 750],
    [324, 'Chain Stays', 'CS-2812', null, 1000, 750],
    [325, 'Decal 1', 'DC-8732', null, 1000, 750],
    [326, 'Decal 2', 'DC-9824', null, 1000, 750],
    [327, 'Down Tube', 'DT-2377', null, 800, 600],
    [328, 'Mountain End Caps', 'EC-M092', null, 1000, 750],
    [329, 'Road End Caps', 'EC-R098', null, 1000, 750],
    [330, 'Touring End Caps', 'EC-T209', null, 1000, 750],
    [331, 'Fork End', 'FE-3760', null, 800, 600],
];

/** Twenty AdventureWorks products: more rows than a 400px high grid shows. */
export function products(count = PRODUCTS.length) {
    return PRODUCTS.slice(0, count).map(([ProductID, Name, ProductNumber, Color, SafetyStockLevel, ReorderPoint]) => ({
        ProductID, Name, ProductNumber, Color, SafetyStockLevel, ReorderPoint, ListPrice: '0.0000', StandardCost: '0.0000',
    }));
}

/** The eight product columns of the old page, 50px each. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '50px' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '50px' },
        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '50px' },
        { headerText: 'Color', key: 'Color', dataType: 'string', width: '50px' },
        { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'string', width: '50px' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number', width: '50px' },
        { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '50px' },
        { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number', width: '50px' },
    ];
}

/** Three people. */
export function people() {
    return [
        { id: 1, Name: 'John Smith', Age: 45 },
        { id: 2, Name: 'Mary Johnson', Age: 32 },
        { id: 3, Name: 'Bob Ferguson', Age: 27 },
    ];
}

/** The id, Name and Age columns, 200px each. */
export function peopleColumns() {
    return [
        { headerText: 'id', key: 'id', dataType: 'number', width: 200 },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
        { headerText: 'Age', key: 'Age', dataType: 'number', width: 200 },
    ];
}
