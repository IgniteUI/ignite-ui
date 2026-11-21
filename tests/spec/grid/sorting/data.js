// Test data of the igGridSorting specs. Every export returns fresh objects: the grid writes into its
// column definitions, and a shared array would let one test see another's changes. The records are
// in an order that no column sorts them in, so that every sort changes the order of the rows.
import { createGrid } from '#harness';

const PRODUCTS = [
    // ID, ProductName, UnitPrice, Discontinued, QuantityPerUnit
    [4, 'Cajun Seasoning', 22, false, '48 - 6 oz jars'],
    [9, 'Mishi Kobe Niku', 97, true, '18 - 500 g pkgs.'],
    [1, 'Chai', 18, false, '10 boxes x 20 bags'],
    [7, 'Dried Pears', 30, false, '12 - 1 lb pkgs.'],
    [2, 'Chang', 19, false, '24 - 12 oz bottles'],
    [6, 'Boysenberry Spread', 25, false, '12 - 8 oz jars'],
    [3, 'Aniseed Syrup', 10, false, '12 - 550 ml bottles'],
    [8, 'Cranberry Sauce', 40, false, '12 - 12 oz jars'],
    [5, 'Gumbo Mix', 21.35, true, '36 boxes'],
];

/**
 * Nine products, ids 1…9, in the order 4, 9, 1, 7, 2, 6, 3, 8, 5. By name they sort 3, 6, 4, 1, 2,
 * 8, 7, 5, 9; by price 3, 1, 2, 5, 4, 6, 7, 8, 9. Two are discontinued (9 and 5).
 */
export function products() {
    return PRODUCTS.map(([ID, ProductName, UnitPrice, Discontinued, QuantityPerUnit]) => ({
        ID, ProductName, UnitPrice, Discontinued, QuantityPerUnit,
    }));
}

/** The order of the product ids in `products()`. */
export const PRODUCT_ORDER = PRODUCTS.map(([id]) => id);

/** The columns of `products()`, 100px each. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ID', dataType: 'number', width: '100px' },
        { headerText: 'Product Name', key: 'ProductName', dataType: 'string', width: '150px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '100px' },
        { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool', width: '100px' },
        { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', dataType: 'string', width: '150px' },
    ];
}

/**
 * A grid of `products()` with igGridSorting (`sorting` are its options) and the other `features`.
 */
export function productsGrid({ sorting = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        primaryKey: 'ID',
        width: '700px',
        height: '400px',
        features: [{ name: 'Sorting', ...sorting }, ...features],
        ...options,
    });
}

const EMPLOYEES = [
    // EmployeeID, FirstName, LastName, BirthDate, City, Country, PostalCode
    [6, 'Michael', 'Suyama', '1963-07-02T00:00:00Z', 'London', 'UK', 'EC2 7JR'],
    [2, 'Andrew', 'Fuller', '1952-02-19T00:00:00Z', 'Tacoma', 'USA', '98401'],
    [9, 'Anne', 'Dodsworth', '1966-01-27T00:00:00Z', 'London', 'UK', 'WG2 7LT'],
    [4, 'Margaret', 'Peacock', '1937-09-19T00:00:00Z', 'Redmond', 'USA', '98052'],
    [1, 'Nancy', 'Davolio', '1948-12-08T00:00:00Z', 'Seattle', 'USA', '98122'],
    [8, 'Laura', 'Callahan', '1958-01-09T00:00:00Z', 'Seattle', 'USA', '98105'],
    [3, 'Janet', 'Leverling', '1963-08-30T00:00:00Z', 'Kirkland', 'USA', '98033'],
    [7, 'Robert', 'King', '1960-05-29T00:00:00Z', 'London', 'UK', 'RG1 9SP'],
    [5, 'Steven', 'Buchanan', '1955-03-04T00:00:00Z', 'London', 'UK', 'SW1 8JR'],
];

/**
 * The nine Northwind employees, ids 1…9, in the order 6, 2, 9, 4, 1, 8, 3, 7, 5. Four live in the
 * UK (6, 9, 7, 5, all in London), five in the USA.
 */
export function employees() {
    return EMPLOYEES.map(([EmployeeID, FirstName, LastName, BirthDate, City, Country, PostalCode]) => ({
        EmployeeID, FirstName, LastName, BirthDate, City, Country, PostalCode,
    }));
}

/** The order of the employee ids in `employees()`. */
export const EMPLOYEE_ORDER = EMPLOYEES.map(([id]) => id);

/** The columns of `employees()`. */
export function employeeColumns() {
    return [
        { headerText: 'Employee ID', key: 'EmployeeID', dataType: 'number', width: '15%' },
        { headerText: 'First Name', key: 'FirstName', dataType: 'string', width: '15%' },
        { headerText: 'Last Name', key: 'LastName', dataType: 'string', width: '15%' },
        { headerText: 'Birth Date', key: 'BirthDate', dataType: 'date', width: '15%' },
        { headerText: 'City', key: 'City', dataType: 'string', width: '15%' },
        { headerText: 'Country', key: 'Country', dataType: 'string', width: '10%' },
        { headerText: 'Postal Code', key: 'PostalCode', dataType: 'string', width: '15%' },
    ];
}

/**
 * A grid of `employees()`, 1000px wide, with igGridSorting (`sorting` are its options) and the other
 * `features`.
 */
export function employeesGrid({ sorting = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: employeeColumns(),
        dataSource: employees(),
        primaryKey: 'EmployeeID',
        width: '1000px',
        features: [{ name: 'Sorting', ...sorting }, ...features],
        ...options,
    });
}

/** Three parts, ids 2, 3, 1; for grids with auto-generated columns. */
export function parts() {
    return [
        { ProductID: 2, ProductGroup: '9001', Name: 'Bearing Ball', ProductNumber: 'BA-8327' },
        { ProductID: 3, ProductGroup: '8010', Name: 'BB Ball Bearing', ProductNumber: 'BE-2349' },
        { ProductID: 1, ProductGroup: '9001', Name: 'Adjustable Race', ProductNumber: 'AR-5381' },
    ];
}
