// Test data for the igGridCellMerging specs. Every export returns fresh objects.
//
// The values repeat in runs so that merging has something to merge. The unit prices of the 20
// products, in order, are
//
//   $ 1000, $ 10, $ 1000 × 9, $ 10, $ 500, $ 1000 × 7
//
// so with merging on, the column reads: two single cells, a run of nine (rows 3–11), two single
// cells and a run of seven (rows 14–20).

const PRODUCTS = [
    [1, 100, 'Laptop', '$ 1000', 'England', 'BasKeyboard'],
    [2, 15, 'Hamburger', '$ 10', 'USA', 'KurgerBing'],
    [3, 4356, 'Beer', '$ 1000', 'Germany', 'Heineckola'],
    [4, 32, 'mobile phone', '$ 1000', 'Germany', 'Huiwei'],
    [5, 65, 'trainers', '$ 1000', 'England', 'Jordans'],
    [6, 25, 'coffee cup', '$ 1000', 'Poland', 'IKEA'],
    [7, 98, 'BMW 323 CI', '$ 1000', 'Ukraine', 'Bavaria Tech'],
    [8, 998, 'mouse', '$ 1000', 'France', 'Bavaria Tech'],
    [9, 43, 'keyboard', '$ 1000', 'Greece', 'Bavaria Tech'],
    [10, 69, 'fish', '$ 1000', 'Portugal', 'Fishy'],
    [11, 100, 'Laptop', '$ 1000', 'Russia', 'Dumbpad'],
    [12, 15, 'Hamburger', '$ 10', 'Russia', 'KurgerBing'],
    [13, 4356, 'Beer', '$ 500', 'Russia', 'Heineckola'],
    [14, 32, 'mobile phone', '$ 1000', 'Ukraine', 'Huiwei'],
    [15, 65, 'trainers', '$ 1000', 'Poland', 'Jordans'],
    [16, 25, 'coffee cup', '$ 1000', 'Holland', 'IKEA'],
    [17, 98, 'BMW 323 CI', '$ 1000', 'Germany', 'Bavaria Cars'],
    [18, 998, 'BMW 323 CI', '$ 1000', 'Germany', 'Bavaria Cars'],
    [19, 43, 'keyboard', '$ 1000', 'Belgium', 'DasKeyboard'],
    [20, 69, 'fish', '$ 1000', 'Bulgaria', 'Fishy'],
];

/** The 20 products described at the top of the file. */
export function products() {
    return PRODUCTS.map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, Country, Brand]) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, Country, Brand,
    }));
}

/** First and last id of the long run of `$ 1000` in `manyProducts()`. */
export const LONG_RUN = { first: 63, last: 201 };

/**
 * 500 products: the 20 above over and over, with ids 1…500, except that every product from
 * `LONG_RUN.first` to `LONG_RUN.last` costs `$ 1000`. That run of 139 equal prices is longer than the
 * rows a virtual grid renders at a time.
 */
export function manyProducts() {
    const base = products();
    return Array.from({ length: 500 }, (_, index) => {
        const product = { ...base[index % base.length], ProductID: index + 1 };
        if (product.ProductID >= LONG_RUN.first && product.ProductID <= LONG_RUN.last) {
            product.UnitPrice = '$ 1000';
        }
        return product;
    });
}

/** Columns for `products()`; the first four unless `all` is set. */
export function productColumns({ all = false } = {}) {
    const columns = [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '150px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '150px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string', width: '150px' },
    ];
    if (all) {
        columns.push(
            { headerText: 'Country', key: 'Country', dataType: 'string', width: '150px' },
            { headerText: 'Brand', key: 'Brand', dataType: 'string', width: '150px' },
        );
    }
    return columns;
}

/**
 * 120 orders to 30 countries, `Country 01` … `Country 30`, in order. The countries have 2, 3, 4, 5, 6,
 * 2, 3, … orders: country N has `orderCount(N)`.
 */
export function orders() {
    const list = [];
    for (let country = 1; country <= 30; country++) {
        for (let order = 0; order < orderCount(country); order++) {
            list.push({
                OrderID: list.length + 1,
                ShipCountry: `Country ${String(country).padStart(2, '0')}`,
                ShipName: `Ship ${order + 1}`,
                UnitPrice: 10 * (order + 1),
            });
        }
    }
    return list;
}

/** The number of orders to country N of `orders()`. */
export function orderCount(country) {
    return 2 + ((country - 1) % 5);
}

// AdventureWorks products with their inventories, for igHierarchicalGrid. Sorted by color
// ascending they read: no color × 7, Black × 4, Silver × 5; descending: Silver 320, 321, 332, 351,
// 352, then Black, then no color. The inventory shelves of product 1 are A, B, A.
const ADVENTURE_WORKS = [
    [1, 'Adjustable Race', 'AR-5381', null, [[1, 'A', 1, 408], [6, 'B', 5, 324], [50, 'A', 5, 353]]],
    [2, 'Bearing Ball', 'BA-8327', null, [[1, 'A', 2, 427], [6, 'B', 1, 318], [50, 'A', 6, 364]]],
    [3, 'BB Ball Bearing', 'BE-2349', null, [[1, 'A', 7, 585], [6, 'B', 9, 443], [50, 'A', 10, 324]]],
    [4, 'Headset Ball Bearings', 'BE-2908', null, [[1, 'A', 6, 512], [6, 'B', 10, 422], [50, 'A', 11, 388]]],
    [316, 'Blade', 'BL-2036', null, [[5, 'A', 11, 532], [10, 'B', 1, 388], [50, 'B', 8, 441]]],
    [317, 'LL Crankarm', 'CA-5965', 'Black', [[1, 'C', 1, 283], [5, 'A', 1, 158], [50, 'A', 21, 152]]],
    [318, 'ML Crankarm', 'CA-6738', 'Black', [[1, 'C', 2, 136], [5, 'A', 2, 171], [50, 'A', 22, 132]]],
    [319, 'HL Crankarm', 'CA-7457', 'Black', [[1, 'C', 3, 308], [5, 'A', 3, 184], [50, 'A', 23, 305]]],
    [320, 'Chainring Bolts', 'CB-2903', 'Silver', [[1, 'C', 4, 481], [5, 'A', 4, 372], [50, 'A', 24, 283]]],
    [321, 'Chainring Nut', 'CN-6137', 'Silver', [[1, 'C', 6, 569], [5, 'A', 6, 540], [50, 'A', 26, 641]]],
    [322, 'Chainring', 'CR-7833', 'Black', [[1, 'C', 7, 622], [5, 'A', 7, 587], [50, 'A', 27, 475]]],
    [323, 'Crown Race', 'CR-9981', null, [[1, 'C', 35, 603], [5, 'A', 12, 568], [50, 'A', 28, 513]]],
    [324, 'Chain Stays', 'CS-2812', null, [[1, 'C', 36, 585], [5, 'A', 13, 568], [50, 'A', 29, 476]]],
    [332, 'Freewheel', 'FH-2981', 'Silver', [[5, 'J', 6, 344], [10, 'C', 7, 233], [50, 'A', 13, 267]]],
    [351, 'Front Derailleur Cage', 'FC-3982', 'Silver', [[5, 'J', 3, 179], [10, 'C', 4, 281], [50, 'A', 3, 145]]],
    [352, 'Front Derailleur Linkage', 'FL-2301', 'Silver', [[5, 'J', 10, 300], [10, 'C', 1, 278], [50, 'A', 20, 195]]],
];

/** The 16 AdventureWorks products above, each with its `ProductInventories`. */
export function adventureWorks() {
    return ADVENTURE_WORKS.map(([ProductID, Name, ProductNumber, Color, inventories]) => ({
        ProductID, Name, ProductNumber, Color,
        ProductInventories: inventories.map(([LocationID, Shelf, Bin, Quantity]) => ({
            ProductID, LocationID, Shelf, Bin, Quantity,
        })),
    }));
}
