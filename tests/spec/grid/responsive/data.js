// Test data for the igGridResponsive specs, taken from the old QUnit page. Every export returns fresh
// objects: the grid writes into its data and column definitions.

const PRODUCTS = [
    [1, 'Adjustable Race', 750, 'AR-5381', null, 1000],
    [2, 'Bearing Ball', 750, 'BA-8327', null, 1000],
    [3, 'BB Ball Bearing', 600, 'BE-2349', null, 800],
    [4, 'Headset Ball Bearings', 600, 'BE-2908', null, 800],
    [718, 'HL Road Frame - Red, 44', 375, 'FR-R92R-44', 'Red', 500],
    [755, 'Road-450 Red, 60', 75, 'BK-R68R-60', 'Red', 100],
    [792, 'Road-250 Red, 58', 75, 'BK-R89R-58', 'Red', 100],
    [829, 'Touring Rear Wheel', 375, 'RW-T905', 'Black', 500],
    [866, 'Classic Vest, L', 3, 'VE-C304-L', 'Blue', 4],
    [903, 'LL Touring Frame - Blue, 44', 375, 'FR-T67U-44', 'Blue', 500],
    [940, 'HL Road Pedal', 375, 'PD-R853', 'Silver/Black', 500],
    [977, 'Road-750 Black, 58', 75, 'BK-R19B-58', 'Black', 100],
];

/** Twelve AdventureWorks products. */
export function products(count = PRODUCTS.length) {
    return PRODUCTS.slice(0, count).map(([ProductID, Name, ReorderPoint, ProductNumber, Color, SafetyStockLevel]) => ({
        ProductID, Name, ReorderPoint, ProductNumber, Color, SafetyStockLevel,
    }));
}

/** The six product columns of the old page, without widths. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number' },
        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string' },
        { headerText: 'Color', key: 'Color', dataType: 'string' },
        { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'string' },
    ];
}

/** Two Northwind employees, each speaking two languages (an array of objects), without their photos. */
export function employees() {
    return [
        {
            ID: 1, Name: 'Davolio, Nancy', Title: 'Sales Representative', Phone: '(206) 555-9857',
            PhoneUrl: 'tel:(206) 555-9857', HireDate: '1992-05-01T00:00:00Z',
            Languages: [{ name: 'English' }, { name: 'Russian' }],
        },
        {
            ID: 2, Name: 'Fuller, Andrew', Title: 'Vice President, Sales', Phone: '(206) 555-9482',
            PhoneUrl: 'tel:(206) 555-9482', HireDate: '1992-08-14T00:00:00Z',
            Languages: [{ name: 'English' }, { name: 'German' }],
        },
    ];
}
