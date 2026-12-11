// Test data for the igCombo specs. Every export returns fresh objects, so no test sees another's
// changes to a data source (the old QUnit pages shared arrays between tests).
//
// The data sets are those several of the old pages in tests/unit/combo used, under one name each:
//
//   people(count)     John Smith, Mary Johnson, Bob Ferguson, Tom Tomov, Stewerd Matewson,
//                     David Bengalski: { ID, Name, Age }; the first three are the old pages'
//                     most used data source.
//   firstNames()      John, Mary, Bob, Tom, Stewerd, David, Anna, Hana, Betty: { ID, Name }.
//   products()        the first 11 Northwind products: { ID, ProductName, SupplierName }.
//   mixedRecords()    six records whose ModifiedDate is a date string, a Date or an MS AJAX date.
//   codes()           11 records { cd: '001', cdName: '0000001' } … with zero-padded texts.
//   loremItems()      40 records { id, name } with Latin words, duplicates and one Japanese name:
//                     the old sample-data/local-data.js.
//   orders(count)     order lines in the shape of the old sample-data/remote-data.js, generated;
//                     remote.js serves them the way the old pages' fake OData service did.
import { products as northwindProducts } from '../../data/northwind.js';

const PEOPLE = [
    [1, 'John Smith', 45],
    [2, 'Mary Johnson', 32],
    [3, 'Bob Ferguson', 27],
    [4, 'Tom Tomov', 51],
    [5, 'Stewerd Matewson', 38],
    [6, 'David Bengalski', 29],
];

/** The first `count` (3 by default) of six people: `{ ID, Name, Age }`. */
export function people(count = 3) {
    return PEOPLE.slice(0, count).map(([ID, Name, Age]) => ({ ID, Name, Age }));
}

const FIRST_NAMES = ['John', 'Mary', 'Bob', 'Tom', 'Stewerd', 'David', 'Anna', 'Hana', 'Betty'];

/** Nine first names, `{ ID, Name }` with ids 1…9. Two start with "Ma", three contain "a". */
export function firstNames() {
    return FIRST_NAMES.map((Name, index) => ({ ID: index + 1, Name }));
}

/** The first 11 Northwind products (Chai … Queso Cabrales): `{ ID, ProductName, SupplierName }`. */
export function products() {
    return northwindProducts().slice(0, 11).map(({ ID, ProductName, SupplierName }) => ({ ID, ProductName, SupplierName }));
}

/**
 * Six records `{ ID, Name, Age, ModifiedDate }`: ids out of order, a numeric name ("3"), a name with a
 * trailing space ("Bob "), and ModifiedDate as "1/1/2000", a Date, or an MS AJAX "/Date(…)/" string.
 */
export function mixedRecords() {
    return [
        { ID: 0, Name: 'John', Age: 45, ModifiedDate: '1/1/2000' },
        { ID: 1, Name: 'Chai', Age: 32, ModifiedDate: new Date(1309467600000) },
        { ID: 2, Name: 'Chang', Age: 32, ModifiedDate: '/Date(1078992096827)/' },
        { ID: 5, Name: '3', Age: 32, ModifiedDate: '/Date(1078992096827)/' },
        { ID: 4, Name: 'test dsf', Age: 32, ModifiedDate: '/Date(1078992096827)/' },
        { ID: 3, Name: 'Bob ', Age: 27, ModifiedDate: '/Date(1078992096827)/' },
    ];
}

/** 11 records `{ cd: '001', cdName: '0000001' }` … `{ cd: '011', cdName: '00000011' }`. */
export function codes() {
    return Array.from({ length: 11 }, (_, index) => {
        const number = index + 1;
        return { cd: String(number).padStart(3, '0'), cdName: `000000${number}` };
    });
}

const LOREM = [
    'magna', 'アイテム', 'non', 'occaecat', 'quis', 'anim', 'anim', 'do', 'do', 'occaecat',
    'deserunt', 'commodo', 'qui', 'fugiat', 'fugiat', 'ut', 'ipsum', 'sint', 'dolor', 'eu',
    'in', 'laborum', 'pariatur', 'laboris', 'dolor', 'ad', 'laborum', 'magna', 'pariatur', 'ad',
    'nostrud', 'duis', 'anim', 'voluptate', 'consectetur', 'ipsum', 'ex', 'excepteur', 'nisi', 'exercitation',
];

/**
 * 40 records `{ id, name }`: ids 0, 0.5, 1, 2 … 38 and Latin words, several of them twice ("magna",
 * "dolor"), with one Japanese name at id 0.5. More than the 15 items a drop-down shows by default.
 */
export function loremItems() {
    return LOREM.map((name, index) => ({ id: index === 0 ? 0 : index === 1 ? 0.5 : index - 1, name }));
}

const SALESPEOPLE = [
    'Steven Buchanan', 'Michael Suyama', 'Margaret Peacock', 'Janet Leverling', 'Laura Callahan',
    'Nancy Davolio', 'Robert King', 'Andrew Fuller', 'Anne Dodsworth',
];

const CUSTOMERS = ['VINET', 'TOMSP', 'HANAR', 'VICTE', 'SUPRD', 'CHOPS', 'RICSU', 'WELLI', 'HILAA', 'ERNSH', 'CENTC'];

/**
 * `count` (2155 by default, as many as the old remote data had) order lines, three to an order:
 * `{ OrderID, CustomerID, Salesperson, ProductID, ProductName, QuantityPerUnit, UnitPrice, Quantity }`.
 * The products cycle through the 25 of tests/data/northwind.js starting with Queso Cabrales, so every
 * product name occurs about count / 25 times ("Pavlova" 86 times in the default 2155); count the
 * expected matches from the data rather than writing them down.
 */
export function orders(count = 2155) {
    const catalog = northwindProducts();
    return Array.from({ length: count }, (_, index) => {
        const order = Math.floor(index / 3);
        const product = catalog[(10 + index * 7) % catalog.length];
        return {
            OrderID: 10248 + order,
            CustomerID: CUSTOMERS[order % CUSTOMERS.length],
            Salesperson: SALESPEOPLE[order % SALESPEOPLE.length],
            ProductID: product.ID,
            ProductName: product.ProductName,
            QuantityPerUnit: product.QuantityPerUnit,
            UnitPrice: product.UnitPrice,
            Quantity: 1 + ((index * 13) % 50),
        };
    });
}
