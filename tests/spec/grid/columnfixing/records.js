// The records and columns the column fixing specs show (the old pages' `namedData` and
// `gridColumns`). Every export returns fresh objects.

/**
 * `count` records with ProductID 0, 1, 2, … Every second ProductDescription and every third
 * ProductDescription2 holds a line break, so those rows are two lines high: the rows of the fixed
 * part have to follow the height of the unfixed ones (and the other way round).
 */
export function records(count = 20) {
    return Array.from({ length: count }, (_, i) => ({
        ProductID: i,
        UnitsInStock: i,
        ProductDescription: `beer${i}${i % 2 === 0 ? '<br /> a' : ''}`,
        ProductDescription2: `test${i}${i % 3 === 0 ? '<br /> b' : ''}`,
        UnitPrice: `$ ${i}`,
        Seller: `Krisi${i}`,
        Country: `BG${i}`,
        Position: `QE${i}`,
    }));
}

/** Eight columns, 1240px together: wider than the grids, so no column is stretched to fill one. */
export function columns() {
    return [
        { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '120px' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '120px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '150px' },
        { headerText: 'Product Description2', key: 'ProductDescription2', dataType: 'string', width: '150px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string', width: '250px' },
        { headerText: 'Seller', key: 'Seller', dataType: 'string', width: '150px' },
        { headerText: 'Country', key: 'Country', dataType: 'string', width: '150px' },
        { headerText: 'Position', key: 'Position', dataType: 'string', width: '150px' },
    ];
}

/** The columns of `columns()`, with Units in Stock and both descriptions under the multi-column header Root. */
export function rootColumns() {
    const [productId, unitsInStock, description, description2, ...rest] = columns();
    return [productId, { headerText: 'Root', key: 'Root', group: [unitsInStock, description, description2] }, ...rest];
}

/** The keys of `columns()`, in order. */
export function columnKeys() {
    return columns().map(({ key }) => key);
}

/** The keys of `columns()` without `keys`, in order. */
export function columnKeysExcept(...keys) {
    return columnKeys().filter((key) => !keys.includes(key));
}

/** `count` employees (the old page's `northwindEmployees`) with ID 1, 2, 3, … */
export function employees(count) {
    return Array.from({ length: count }, (_, i) => ({
        ID: i + 1,
        Name: 'Davolio, Nancy',
        Title: 'Sales Representative',
        Phone: '(206) 555-9857',
    }));
}
