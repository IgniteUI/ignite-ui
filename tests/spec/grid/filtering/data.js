// The records, columns and grids of the igGridFiltering specs: the data the old QUnit pages used. The
// data functions return fresh objects.
import { createGrid } from '#harness';

const PRODUCTS = [
    ['1', '100', 'Laptop', '$ 1000', true],
    ['2', '15', 'Hamburger', '$ 10', true],
    ['3', '4356', 'Beer', '$ 1000', false],
    ['4', '32', 'mobile phone', '$ 1000', true],
    ['5', '65', 'trainers', '$ 1000', true],
    ['6', '25', 'coffee cup', '$ 1000', true],
    ['7', '98', 'BMW 323 CI', '$ 1000', true],
    ['8', '998', 'mouse', '$ 1000', true],
    ['9', '43', 'keyboard', '$ 1000', true],
    ['10', '69', 'fish', '$ 1000', false],
];

/**
 * Ten products. Ids and units are strings that number columns parse. `DateAdded` is a different
 * date for each: product `n` was added on 5 (n - 1) of year 2011 - n, at 00:0x for products 1-2,
 * 01:05 for 3-5 and 12:07 for 6-10.
 */
export function products() {
    return PRODUCTS.map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, InStock], index) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded: addedOn(index), InStock,
    }));
}

function addedOn(index) {
    if (index < 2) {
        return new Date(2010 - index, index % 12, 5, 0, index, 59 - index, 0);
    }
    if (index < 5) {
        return new Date(2010 - index, index % 12, 5, 1, 5, 59 - index, 0);
    }
    return new Date(2010 - index, index % 12, 5, 12, 7, 59 - index, 0);
}

/** 100 products with numeric ids 1…100, cycling through the ten above; `IsEven` is true for even ids. */
export function manyProducts() {
    const base = products();
    return Array.from({ length: 100 }, (_, index) => ({
        ProductID: index + 1,
        UnitsInStock: base[index % 10].UnitsInStock,
        ProductDescription: base[index % 10].ProductDescription,
        UnitPrice: base[index % 10].UnitPrice,
        DateAdded: base[index % 10].DateAdded,
        IsEven: index % 2 === 1,
    }));
}

/** The product columns: ProductID, UnitsInStock (numbers), ProductDescription, UnitPrice (strings), DateAdded. */
export function productColumns({ dateType = 'date', ...dateColumn } = {}) {
    return [
        { headerText: 'Product ID', key: 'ProductID', width: '100px', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', width: '80px', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', width: '150px', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', width: '100px', dataType: 'string' },
        { headerText: 'Date Added', key: 'DateAdded', width: '100px', dataType: dateType, ...dateColumn },
    ];
}

/** `productColumns` and a bool `IsEven` column, for `manyProducts`. */
export function manyProductColumns() {
    return [...productColumns(), { headerText: 'Is Even', key: 'IsEven', width: '100px', dataType: 'bool' }];
}

/** Six stock items: two available, quantities 17, 3, 0, 9, 10, 24, all expiring now. */
export function stock() {
    const now = new Date();
    return [
        { ID: 1, Name: 'Name 1', Available: false, Quantity: 17, ExpireDate: now },
        { ID: 2, Name: 'Name 2', Available: true, Quantity: 3, ExpireDate: now },
        { ID: 3, Name: 'Name 3', Available: false, Quantity: 0, ExpireDate: now },
        { ID: 4, Name: 'Name 4', Available: false, Quantity: 9, ExpireDate: now },
        { ID: 5, Name: 'Name 5', Available: true, Quantity: 10, ExpireDate: now },
        { ID: 6, Name: 'Name 6', Available: false, Quantity: 24, ExpireDate: now },
    ];
}

export function stockColumns() {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number', width: '50px' },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: '125px' },
        { headerText: 'Available', key: 'Available', dataType: 'bool', width: '75px' },
        { headerText: 'Quantity', key: 'Quantity', dataType: 'number', width: '50px' },
        { headerText: 'Expire Date', key: 'ExpireDate', dataType: 'date', width: '150px' },
    ];
}

/**
 * 100 records whose `Category` holds an id (0, 1, 2 in turn) and an ASP.NET JSON date (1 Oct 2006).
 * The columns of `mappedColumns` read them through mappers.
 */
export function categorized() {
    return Array.from({ length: 100 }, (_, i) => ({
        ID: i, Name: `Bread ${i}`, Description: `Whole grain bread${i}`, Rating: 4, Price: '2.5',
        Category: { ID: i % 3, Name: `Food ${i}`, Date: '/Date(1159660800000)/' },
    }));
}

/** `Description` maps to the category id (a number), `Category` to the category date. Both are "object" columns. */
export function mappedColumns({ withName = true } = {}) {
    return [
        { headerText: '', key: 'ID', dataType: 'number', width: '200px' },
        ...(withName ? [{ headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' }] : []),
        { headerText: 'Description', key: 'Description', dataType: 'object', width: '200px', mapper: (record) => record.Category.ID },
        {
            headerText: 'Category', key: 'Category', dataType: 'object', width: '200px',
            mapper: (record) => new Date(parseInt(record.Category.Date.split('(')[1].split(')')[0], 10)),
        },
    ];
}

/**
 * The five records of the Japanese page: the same texts in `colA`…`colC`; `colD` is false for the
 * first two and true for the rest.
 */
export function japaneseRecords() {
    return [1, 2, 3, 4, 5].map((id) => ({ _rowId: id, colA: 'text1', colB: 'text2', colC: 'text3', colD: id > 2 }));
}

/**
 * The columns of the Japanese page: a hidden primary key, then three string columns, a bool column
 * with the "checkbox" format and a template column without data, with Japanese headers.
 */
export function japaneseColumns() {
    return [
        { key: '_rowId', headerText: 'PK', dataType: 'number', hidden: true },
        { key: 'colA', headerText: '列A', dataType: 'string' },
        { key: 'colB', headerText: '列B', dataType: 'string' },
        { key: 'colC', headerText: '列C', dataType: 'string' },
        { key: 'colD', headerText: '列D', dataType: 'bool', format: 'checkbox' },
        {
            key: 'button', headerText: 'レコード更新', dataType: 'string',
            template: '<input type="button" value="更新" data-rowId="${_rowId}" class="rx-button"></input>',
        },
    ];
}

/**
 * A grid of `products()` (or other `dataSource` and `columns`) with igGridFiltering set up by
 * `filtering`, after any other `features`.
 */
export function filteringGrid({ filtering = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        ...options,
        features: [...features, { name: 'Filtering', ...filtering }],
    });
}
