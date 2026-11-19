// Test data shared by specs. Every export is a function that returns fresh objects: widgets such
// as igGridUpdating change the array they are bound to, and a shared array would let one test see
// another's edits (the old QUnit pages did exactly that).

const PRODUCTS = [
    [1, 'Chai', 1, 1, '10 boxes x 20 bags', 18, 39, 0, 10, 'Exotic Liquids', 'Beverages', 1, false],
    [2, 'Chang', 1, 1, '24 - 12 oz bottles', 19, 17, 40, 25, 'Exotic Liquids', 'Beverages', 3, false],
    [3, 'Aniseed Syrup', 1, 2, '12 - 550 ml bottles', 10, 13, 70, 25, 'Exotic Liquids', 'Condiments', 1, false],
    [4, "Chef Anton's Cajun Seasoning", 2, 2, '48 - 6 oz jars', 22, 53, 0, 0, 'New Orleans Cajun Delights', 'Condiments', 4, false],
    [5, "Chef Anton's Gumbo Mix", 2, 2, '36 boxes', 21.35, 0, 0, 0, 'New Orleans Cajun Delights', 'Condiments', 1, true],
    [6, "Grandma's Boysenberry Spread", 3, 2, '12 - 8 oz jars', 25, 120, 0, 25, "Grandma Kelly's Homestead", 'Condiments', 4, false],
    [7, "Uncle Bob's Organic Dried Pears", 3, 7, '12 - 1 lb pkgs.', 30, 15, 0, 10, "Grandma Kelly's Homestead", 'Produce', 1, false],
    [8, 'Northwoods Cranberry Sauce', 3, 2, '12 - 12 oz jars', 40, 6, 0, 0, "Grandma Kelly's Homestead", 'Condiments', 4, false],
    [9, 'Mishi Kobe Niku', 4, 6, '18 - 500 g pkgs.', 97, 29, 0, 0, 'Tokyo Traders', 'Meat/Poultry', 2, true],
    [10, 'Ikura', 4, 8, '12 - 200 ml jars', 31, 31, 0, 0, 'Tokyo Traders', 'Seafood', 4, false],
    [11, 'Queso Cabrales', 5, 4, '1 kg pkg.', 21, 22, 30, 30, "Cooperativa de Quesos 'Las Cabras'", 'Dairy Products', 2, false],
    [12, 'Queso Manchego La Pastora', 5, 4, '10 - 500 g pkgs.', 38, 86, 0, 0, "Cooperativa de Quesos 'Las Cabras'", 'Dairy Products', 4, false],
    [13, 'Konbu', 6, 8, '2 kg box', 6, 24, 0, 5, "Mayumi's", 'Seafood', 2, false],
    [14, 'Tofu', 6, 7, '40 - 100 g pkgs.', 23.25, 35, 0, 0, "Mayumi's", 'Produce', 0, false],
    [15, 'Genen Shouyu', 6, 2, '24 - 250 ml bottles', 15.5, 39, 0, 5, "Mayumi's", 'Condiments', 2, false],
    [16, 'Pavlova', 7, 3, '32 - 500 g boxes', 17.45, 29, 0, 10, 'Pavlova, Ltd.', 'Confections', 0, false],
    [17, 'Alice Mutton', 7, 6, '20 - 1 kg tins', 39, 0, 0, 0, 'Pavlova, Ltd.', 'Meat/Poultry', 3, true],
    [18, 'Carnarvon Tigers', 7, 8, '16 kg pkg.', 62.5, 42, 0, 0, 'Pavlova, Ltd.', 'Seafood', 0, false],
    [19, 'Teatime Chocolate Biscuits', 8, 3, '10 boxes x 12 pieces', 9.2, 25, 0, 5, 'Specialty Biscuits, Ltd.', 'Confections', 3, false],
    [20, "Sir Rodney's Marmalade", 8, 3, '30 gift boxes', 81, 40, 0, 0, 'Specialty Biscuits, Ltd.', 'Confections', 0, false],
    [21, "Sir Rodney's Scones", 8, 3, '24 pkgs. x 4 pieces', 10, 3, 40, 5, 'Specialty Biscuits, Ltd.', 'Confections', 3, false],
    [22, "Gustaf's Knäckebröd", 9, 5, '24 - 500 g pkgs.', 21, 104, 0, 25, 'PB Knäckebröd AB', 'Grains/Cereals', 1, false],
    [23, 'Tunnbröd', 9, 5, '12 - 250 g pkgs.', 9, 61, 0, 25, 'PB Knäckebröd AB', 'Grains/Cereals', 3, false],
    [24, 'Guaraná Fantástica', 10, 1, '12 - 355 ml cans', 4.5, 20, 0, 0, 'Refrescos Americanas LTDA', 'Beverages', 1, true],
    [25, 'NuNuCa Nuß-Nougat-Creme', 11, 3, '20 - 450 g glasses', 14, 76, 0, 30, 'Heli Süßwaren GmbH & Co. KG', 'Confections', 3, false],
];

/** 25 Northwind products. */
export function products() {
    return PRODUCTS.map(([ID, ProductName, SupplierID, CategoryID, QuantityPerUnit, UnitPrice, UnitsInStock,
        UnitsOnOrder, ReorderLevel, SupplierName, CategoryName, Rating, Discontinued]) => ({
        ID, ProductName, SupplierID, CategoryID, QuantityPerUnit, UnitPrice, UnitsInStock,
        UnitsOnOrder, ReorderLevel, SupplierName, CategoryName, Rating, Discontinued,
    }));
}

/** `count` products with ids 1…count, for sizes the 25 real ones do not cover. */
export function numberedProducts(count) {
    return Array.from({ length: count }, (_, index) => ({
        ID: index + 1,
        ProductName: `Product ${index + 1}`,
        QuantityPerUnit: `${(index % 12) + 1} boxes`,
        UnitPrice: 5 + index,
        Discontinued: index % 7 === 0,
    }));
}

/** The product columns most grid specs show. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ID', width: '100px', dataType: 'number' },
        { headerText: 'Product Name', key: 'ProductName', width: '100px', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', width: '100px', dataType: 'number' },
        { headerText: 'Discontinued', key: 'Discontinued', width: '100px', dataType: 'bool' },
        { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', width: '100px', dataType: 'string' },
    ];
}
