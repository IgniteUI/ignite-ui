// Test data for the igGridRowSelectors specs, after the AdventureWorks products of the old QUnit
// page. Every export returns fresh objects: the grids write into the data and the columns they get.

const COLORS = ['Black', 'Silver', 'Red', null, 'Yellow', 'Blue'];

/** `count` products with ids 1…count, named `Product 1`, `Product 2`, … */
export function products(count = 60) {
    return Array.from({ length: count }, (_, index) => ({
        ProductID: index + 1,
        Name: `Product ${index + 1}`,
        ProductNumber: `PN-${1000 + index}`,
        Color: COLORS[index % COLORS.length],
        ReorderPoint: 100 + (index % 7) * 25,
        SafetyStockLevel: 500 + (index % 4) * 250,
        MakeFlag: index % 3 === 0,
    }));
}

/** The six product columns of the old page. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string' },
        { headerText: 'Reorder Point', key: 'ReorderPoint', dataType: 'number' },
        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string' },
        { headerText: 'Color', key: 'Color', dataType: 'string' },
        { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'number' },
    ];
}

/**
 * `count` products in the shape igHierarchicalGrid binds to (`{ Records: […] }`), each with three
 * inventory records (LocationID 1, 2 and 3) in `ProductInventories`.
 */
export function productInventories(count = 30) {
    return {
        Records: products(count).map(({ ProductID, Name, ProductNumber, Color }) => ({
            ProductID,
            Name,
            ProductNumber,
            Color,
            ProductInventories: {
                Records: [1, 2, 3].map((LocationID) => ({
                    ProductID,
                    LocationID,
                    Shelf: 'ABC'[LocationID - 1],
                    Bin: LocationID + (ProductID % 5),
                    Quantity: 100 * LocationID + ProductID,
                })),
            },
        })),
    };
}

/** The root columns of the hierarchical grids. */
export function inventoryProductColumns() {
    return [
        { key: 'ProductID', headerText: 'Product ID', dataType: 'number', width: '100px' },
        { key: 'Name', headerText: 'Name', dataType: 'string', width: '150px' },
        { key: 'ProductNumber', headerText: 'Product Number', dataType: 'string', width: '150px' },
        { key: 'Color', headerText: 'Color', dataType: 'string', width: '150px' },
    ];
}

/** The ProductInventories layout, with `options` (features, …) added. */
export function inventoriesLayout(options = {}) {
    return {
        key: 'ProductInventories',
        responseDataKey: 'Records',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        generateCompactJSONResponse: false,
        primaryKey: 'LocationID',
        foreignKey: 'ProductID',
        columns: [
            { key: 'ProductID', headerText: 'Product ID', dataType: 'number', width: '100px' },
            { key: 'LocationID', headerText: 'Location ID', dataType: 'number', width: '100px' },
            { key: 'Shelf', headerText: 'Shelf', dataType: 'string', width: '100px' },
            { key: 'Bin', headerText: 'Bin', dataType: 'number' },
            { key: 'Quantity', headerText: 'Quantity', dataType: 'number' },
        ],
        ...options,
    };
}
