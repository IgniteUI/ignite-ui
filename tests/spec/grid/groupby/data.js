// Test data for the igGridGroupBy specs. Every export returns fresh objects and arrays: the grid writes
// into the records it is bound to and into its column definitions (`hidden`, `width`), so a shared
// array would let one test see another's changes.
import { createGrid } from '#harness';

/**
 * `count` numbered products, ids 0…count-1, the records the old QUnit pages generated: `UnitsInStock`
 * is `Units In Stock <id>`, `ProductDescription` is `Description <id>` and `UnitPrice` is
 * `100000 + <id>`. No two records share a value, so grouping by any of these columns makes one group
 * per product. `DateAdded` is a fixed date, the same for all.
 */
export function stockProducts(count = 100) {
    return Array.from({ length: count }, (_, id) => ({
        ProductID: id,
        UnitsInStock: `Units In Stock ${id}`,
        ProductDescription: `Description ${id}`,
        UnitPrice: 100000 + id,
        DateAdded: new Date(2017, 5, 1),
        IsEven: id % 2 === 0,
    }));
}

/** The columns of `stockProducts()`. `InStock` has no values. */
export function stockColumns() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'string' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool' },
    ];
}

/** `stockColumns()` with an `IsEven` column, which has values, in place of `InStock`. */
export function evenStockColumns() {
    return stockColumns().map((column) => (column.key === 'InStock' ? { headerText: 'Is Even', key: 'IsEven', dataType: 'bool' } : column));
}

/**
 * An 800 × 600 grid of `stockProducts(count)` with `stockColumns()` and igGridGroupBy, the grid of the
 * old pages' `createGrid`. `options` override the grid options, `features` replaces the feature list.
 */
export function stockGrid({ count = 100, features = [{ name: 'GroupBy' }], ...options } = {}) {
    return createGrid({
        dataSource: stockProducts(count),
        primaryKey: 'ProductID',
        width: '800px',
        height: '600px',
        autoGenerateColumns: false,
        columns: stockColumns(),
        features,
        ...options,
    });
}

// Bike parts from AdventureWorks. By color, ascending: no color × 6, Black × 4, Red × 3, Silver × 2,
// Yellow × 1. The parts without a color have safety stock levels 500 × 1, 800 × 3, 1000 × 2 and cost
// 1,036.98 together.
const PARTS = [
    [1, 'Adjustable Race', 'AR-5381', null, 1000, 1.5],
    [2, 'Bearing Ball', 'BA-8327', null, 1000, 2.25],
    [3, 'BB Ball Bearing', 'BE-2349', null, 800, 3],
    [4, 'Headset Ball Bearings', 'BE-2908', null, 800, 4.75],
    [316, 'Blade', 'BL-2036', null, 800, 1000],
    [317, 'LL Crankarm', 'CA-5965', 'Black', 500, 77.92],
    [318, 'ML Crankarm', 'CA-6738', 'Black', 500, 113.88],
    [319, 'HL Crankarm', 'CA-7457', 'Black', 1000, 185.84],
    [320, 'Chainring Bolts', 'CB-2903', 'Silver', 1000, 0.75],
    [321, 'Chainring Nut', 'CN-6137', 'Silver', 1000, 0.6],
    [322, 'Chainring', 'CR-7833', 'Black', 1000, 20.5],
    [323, 'Crown Race', 'CR-9981', null, 500, 25.48],
    [706, 'HL Road Frame - Red, 58', 'FR-R92R-58', 'Red', 500, 1059.31],
    [707, 'Sport-100 Helmet, Red', 'HL-U509-R', 'Red', 4, 13.09],
    [717, 'HL Road Frame - Red, 62', 'FR-R92R-62', 'Red', 500, 868.63],
    [957, 'Touring-1000 Yellow, 60', 'BK-T79Y-60', 'Yellow', 100, 1481.94],
];

/** The 16 bike parts described above, in `ProductID` order. */
export function parts() {
    return PARTS.map(([ProductID, Name, ProductNumber, Color, SafetyStockLevel, StandardCost]) => ({
        ProductID, Name, ProductNumber, Color, SafetyStockLevel, StandardCost,
    }));
}

/** The columns of `parts()` the old pages showed (no product number). */
export function partColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string' },
        { headerText: 'Color', key: 'Color', dataType: 'string' },
        { headerText: 'Safety Level', key: 'SafetyStockLevel', dataType: 'number' },
        { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number' },
    ];
}

/** A 600 × 500 grid of `parts()` with `partColumns()`; `groupBy` are the igGridGroupBy options. */
export function partsGrid({ groupBy = {}, features = [], ...options } = {}) {
    return createGrid({
        dataSource: parts(),
        autoGenerateColumns: false,
        width: '600px',
        height: '500px',
        columns: partColumns(),
        features: [{ name: 'GroupBy', type: 'local', ...groupBy }, ...features],
        ...options,
    });
}

/**
 * Ten products with the time of day they were added. By time: 12:01 × 2, 12:05 × 1, 13:00 × 3,
 * 13:07 × 4, on different days. Within those, by `InStock`: 12:05 is out of stock, 13:07 has one out
 * of stock and three in stock, the rest are in stock.
 */
export function timedProducts() {
    return [
        ['1', '100', 'Laptop', 1000, new Date(2004, 1, 15, 12, 1), true],
        ['2', '15', 'Hamburger', 10, new Date(2005, 2, 15, 12, 1), true],
        ['3', '4356', 'Beer', 1000, new Date(2006, 3, 15, 12, 5), false],
        ['4', '32', 'mobile phone', 100, new Date(2007, 4, 15, 13, 0), true],
        ['5', '65', 'trainers', 10, new Date(2010, 5, 15, 13, 0), true],
        ['6', '25', 'coffee cup', 10, new Date(2008, 6, 15, 13, 0), true],
        ['7', '98', 'BMW 323 CI', 100, new Date(2010, 7, 15, 13, 7), true],
        ['8', '998', 'mouse', 1000, new Date(2010, 1, 15, 13, 7), true],
        ['9', '43', 'keyboard', 1000, new Date(2010, 1, 15, 13, 7), true],
        ['10', '69', 'fish', 1000, new Date(2011, 1, 15, 13, 7), false],
    ].map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, TimeAdded, InStock]) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, TimeAdded, InStock,
    }));
}

/** The columns of `timedProducts()`; `TimeAdded` is a time column. */
export function timedColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
        { headerText: 'Time Added', key: 'TimeAdded', dataType: 'time' },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool' },
    ];
}

/** Eight products in two product groups: 8010 × 4 and 9001 × 4. */
export function groupedProducts() {
    return [
        [1, '9001', 'Adjustable Race', 'AR-5381'],
        [2, '9001', 'Bearing Ball', 'BA-8327'],
        [3, '8010', 'BB Ball Bearing', 'BE-2349'],
        [4, '9001', 'Headset Ball Bearings', 'BE-2908'],
        [316, '8010', 'Blade', 'BL-2036'],
        [318, '8010', 'ML Crankarm', 'CA-6738'],
        [319, '8010', 'HL Crankarm', 'CA-7457'],
        [320, '9001', 'Chainring Bolts', 'CB-2903'],
    ].map(([ProductID, ProductGroup, Name, ProductNumber]) => ({ ProductID, ProductGroup, Name, ProductNumber }));
}

/**
 * Nine products, each with its category as an object: Food × 1, Beverages × 6, Electronics × 2.
 * Grid columns show the category through a mapper (`categoryColumn()`).
 */
export function categorizedProducts() {
    const categories = [{ ID: 0, Name: 'Food' }, { ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }];
    return [
        [0, 'Bread', 'Whole grain bread', 0],
        [1, 'Milk', 'Low fat milk', 1],
        [2, 'Vint Soda', 'Americana Variety - Mix of 6 flavors', 1],
        [3, 'Havina Cola', 'The Original Key Lime Cola', 1],
        [4, 'Fruit Punch', 'Mango flavor, 8.3 Ounce Cans (Pack of 24)', 1],
        [5, 'Cranberry Juice', '16-Ounce Plastic Bottles (Pack of 12)', 1],
        [6, 'Pink Lemonade', '36 Ounce Cans (Pack of 3)', 1],
        [7, 'DVD Player', '1080P Upconversion DVD Player', 2],
        [8, 'LCD HDTV', '42 inch 1080p LCD with Built-in Blu-ray Disc Player', 2],
    ].map(([ID, Name, Description, category]) => ({ ID, Name, Description, Category: { ...categories[category] } }));
}

/** A `Category` column of type object that shows the category's name. */
export function categoryColumn(options = {}) {
    return { headerText: 'Category', key: 'Category', dataType: 'object', mapper: (record) => record.Category.Name, ...options };
}

/**
 * `count` breads in three categories by id: `Food 0` (ids 0, 3, 6, …), `Food 1` and `Food 2`. For 100
 * breads that is 34, 33 and 33.
 */
export function breads(count = 100) {
    return Array.from({ length: count }, (_, id) => ({
        ID: id,
        Name: `Bread ${id}`,
        Category: { ID: id % 3, Name: `Food ${id % 3}` },
    }));
}

/**
 * The nine Northwind employees. Four live in the UK (all in London) and five in the USA (Seattle × 2,
 * Tacoma, Kirkland, Redmond). Birth dates are local dates, so they show the same in every time zone.
 */
export function employees() {
    return [
        [1, 'Nancy', 'Davolio', new Date(1948, 11, 8), 'Seattle', 'USA', '98122'],
        [2, 'Andrew', 'Fuller', new Date(1952, 1, 19), 'Tacoma', 'USA', '98401'],
        [3, 'Janet', 'Leverling', new Date(1963, 7, 30), 'Kirkland', 'USA', '98033'],
        [4, 'Margaret', 'Peacock', new Date(1937, 8, 19), 'Redmond', 'USA', '98052'],
        [5, 'Steven', 'Buchanan', new Date(1955, 2, 4), 'London', 'UK', 'SW1 8JR'],
        [6, 'Michael', 'Suyama', new Date(1963, 6, 2), 'London', 'UK', 'EC2 7JR'],
        [7, 'Robert', 'King', new Date(1960, 4, 29), 'London', 'UK', 'RG1 9SP'],
        [8, 'Laura', 'Callahan', new Date(1958, 0, 9), 'Seattle', 'USA', '98105'],
        [9, 'Anne', 'Dodsworth', new Date(1966, 0, 27), 'London', 'UK', 'WG2 7LT'],
    ].map(([EmployeeID, FirstName, LastName, BirthDate, City, Country, PostalCode]) => ({
        EmployeeID, FirstName, LastName, BirthDate, City, Country, PostalCode,
    }));
}

/** The columns of `employees()`. */
export function employeeColumns() {
    return [
        { headerText: 'Employee ID', key: 'EmployeeID', dataType: 'number', width: '15%' },
        { headerText: 'First Name', key: 'FirstName', dataType: 'string', width: '20%' },
        { headerText: 'Last Name', key: 'LastName', dataType: 'string', width: '20%' },
        { headerText: 'Birth Date', key: 'BirthDate', dataType: 'date', width: '15%' },
        { headerText: 'City', key: 'City', dataType: 'string', width: '15%' },
        { headerText: 'Country', key: 'Country', dataType: 'string', width: '15%' },
        { headerText: 'Postal Code', key: 'PostalCode', dataType: 'string', width: '15%' },
    ];
}

// Car sales in three states. By state: Alabama × 5, Arizona × 4, Colorado × 3. By existing customer:
// N × 7, Y × 5. Mark Hughes made three sales, Paul Stone one, everybody else two. The figures the
// specs check are worked out in comments next to them.
const SALES = [
    ['Steve Miller', '14-953-5129', 'Alabama', 'Birmingham', 'N', 62095, [2016, 7, 24]],
    ['Lawrence Jordan', '99-998-5798', 'Alabama', 'Tuscaloosa', 'Y', 13802, [2015, 4, 5]],
    ['Anna Bell', '31-224-7812', 'Alabama', 'Birmingham', 'Y', 149669, [2017, 1, 15]],
    ['Mark Hughes', '52-410-3366', 'Alabama', 'Tuscaloosa', 'N', 104550, [2015, 2, 15]],
    ['Lisa Ray', '77-120-9905', 'Alabama', 'Tuscaloosa', 'N', 45000, [2016, 3, 2]],
    ['Steve Miller', '60-301-4471', 'Arizona', 'Phoenix', 'Y', 130286, [2016, 5, 16]],
    ['Paul Stone', '21-876-0032', 'Arizona', 'Phoenix', 'N', 15506, [2015, 7, 31]],
    ['Anna Bell', '45-662-1290', 'Arizona', 'Tucson', 'Y', 99555, [2016, 11, 20]],
    ['Mark Hughes', '88-007-6543', 'Arizona', 'Phoenix', 'N', 120000, [2015, 12, 1]],
    ['Lisa Ray', '13-579-2468', 'Colorado', 'Denver', 'Y', 87650, [2016, 8, 8]],
    ['Mark Hughes', '24-680-1357', 'Colorado', 'Boulder', 'N', 23400, [2017, 1, 22]],
    ['Lawrence Jordan', '36-912-4815', 'Colorado', 'Denver', 'N', 101500, [2015, 1, 24]],
];

/** The 12 car sales described above. `OrderDate` is a local date. */
export function carSales() {
    return SALES.map(([SalesEmployee, InvoiceNumber, State, City, ExisitingCustomer, Price, [year, month, day]]) => ({
        SalesEmployee, InvoiceNumber, State, City, ExisitingCustomer, Price, OrderDate: new Date(year, month - 1, day),
    }));
}

/** The columns of `carSales()`; `options` are added to every column (a width, for example). */
export function carSaleColumns(options = {}) {
    return [
        { headerText: 'Client Name', key: 'SalesEmployee', dataType: 'string', width: '15%' },
        { headerText: 'Invoice Number', key: 'InvoiceNumber', dataType: 'string', width: '15%' },
        { headerText: 'State', key: 'State', dataType: 'string', width: '15%' },
        { headerText: 'City', key: 'City', dataType: 'string', width: '15%' },
        { headerText: 'Existing', key: 'ExisitingCustomer', dataType: 'string', width: '10%' },
        { headerText: 'Price', key: 'Price', dataType: 'number', width: '15%', format: 'currency' },
        { headerText: 'Order Date', key: 'OrderDate', dataType: 'date', width: '20%' },
    ].map((column) => ({ ...column, ...options }));
}

/** A 1200 × 700 grid of `carSales()`; `groupBy` are the igGridGroupBy options. */
export function salesGrid({ groupBy = {}, features = [], ...options } = {}) {
    return createGrid({
        width: '1200px',
        height: '700px',
        primaryKey: 'InvoiceNumber',
        columns: carSaleColumns(),
        autofitLastColumn: false,
        autoGenerateColumns: false,
        dataSource: carSales(),
        autoCommit: true,
        features: [{ name: 'GroupBy', ...groupBy }, ...features],
        ...options,
    });
}

/** Three categories with their products, for igHierarchicalGrid: Food × 1, Beverages × 2, Electronics × 2. */
export function categories() {
    return [
        { ID: 0, Name: 'Food', Products: [{ ID: 0, Name: 'Bread', Price: 2.5 }] },
        { ID: 1, Name: 'Beverages', Products: [{ ID: 1, Name: 'Milk', Price: 3.5 }, { ID: 2, Name: 'Vint soda', Price: 20.9 }] },
        { ID: 2, Name: 'Electronics', Products: [{ ID: 7, Name: 'DVD Player', Price: 35.88 }, { ID: 8, Name: 'LCD HDTV', Price: 1088.8 }] },
    ];
}

// Customers with their addresses, store contacts, contacts' credit cards, and the sales persons of
// their territory, nested the way igHierarchicalGrid reads JSON with `responseDataKey: 'Records'`.
function records(list) {
    return { Records: list };
}

/**
 * Two customers, `CustomerID` 1 and 2, with one child record on every layout of `customerLayouts()`:
 * customer `n` has the address `830 + n` (`AddressID`), the store contact `320 + n` (`ContactID`)
 * with the credit card `1000 + n`, and the sales person `270 + n`.
 */
export function customers() {
    return [1, 2].map((id) => ({
        CustomerID: id,
        TerritoryID: id,
        AccountNumber: `AW0000000${id}`,
        ModifiedDate: new Date(2004, 9, 12 + id),
        GeneratedSales: 7000 + id * 100.5,
        CustomerAddresses: records([{
            CustomerID: id,
            AddressID: 830 + id,
            AddressTypeID: 3,
            ModifiedDate: new Date(2001, 7, id),
            StoreContacts: records([{
                CustomerID: id,
                ContactID: 320 + id,
                ContactTypeID: 11,
                rowguid: `e0d2c5df-64f7-4f74-be90-68069e9863b${id}`,
                ModifiedDate: new Date(2001, 7, id),
                ContactCreditCards: records([{ ContactID: 320 + id, CreditCardID: 1000 + id, ModifiedDate: new Date(2004, 1, id) }]),
            }]),
        }]),
        SalesPersons: records([{
            SalesPersonID: 270 + id,
            TerritoryID: id,
            SalesQuota: 300000,
            Bonus: 4100,
            CommissionPct: 0.012,
            SalesYTD: 3763178.18 + id,
            SalesLastYear: 3298694.49 + id,
            rowguid: `25f6838d-9db4-4833-9ddc-7a24283af1b${id}`,
            ModifiedDate: new Date(2001, 1, id),
            SalesPersonQuotaHistories: records([{
                SalesPersonID2: 270 + id,
                QuotaDate: new Date(2001, 6, id),
                SalesQuota: 28000 + id,
                rowguid: `99109bbf-8693-4587-bc23-6036ec89e1b${id}`,
                ModifiedDate: new Date(2001, 5, id),
            }]),
        }]),
    }));
}

function columns(...definitions) {
    return definitions.map(([key, dataType]) => ({ key, headerText: key, width: null, dataType }));
}

/** The root columns of `customers()`. */
export function customerColumns() {
    return columns(['CustomerID', 'number'], ['TerritoryID', 'number'], ['AccountNumber', 'string'],
        ['ModifiedDate', 'date'], ['GeneratedSales', 'number']);
}

function layout(key, primaryKey, foreignKey, layoutColumns, childLayouts) {
    return {
        key,
        primaryKey,
        foreignKey,
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        responseDataKey: 'Records',
        generateCompactJSONResponse: false,
        localSchemaTransform: true,
        columns: layoutColumns,
        ...(childLayouts ? { columnLayouts: childLayouts } : {}),
    };
}

/**
 * The child layouts of `customers()`: `CustomerAddresses` (path 0/0) with `StoreContacts` and their
 * `ContactCreditCards` under it, and `SalesPersons` (0/1) with `SalesPersonQuotaHistories`.
 */
export function customerLayouts() {
    return [
        layout('CustomerAddresses', 'AddressID', 'CustomerID',
            columns(['CustomerID', 'number'], ['AddressID', 'number'], ['AddressTypeID', 'number'], ['ModifiedDate', 'date']), [
                layout('StoreContacts', 'ContactID', 'CustomerID',
                    columns(['CustomerID', 'number'], ['ContactID', 'number'], ['ContactTypeID', 'number'], ['rowguid', 'string'],
                        ['ModifiedDate', 'date']), [
                        layout('ContactCreditCards', 'CreditCardID', 'ContactID',
                            columns(['ContactID', 'number'], ['CreditCardID', 'number'], ['ModifiedDate', 'date'])),
                    ]),
            ]),
        layout('SalesPersons', 'SalesPersonID', 'TerritoryID',
            columns(['SalesPersonID', 'number'], ['TerritoryID', 'number'], ['SalesQuota', 'number'], ['Bonus', 'number'],
                ['CommissionPct', 'number'], ['SalesYTD', 'number'], ['SalesLastYear', 'number'], ['rowguid', 'string'],
                ['ModifiedDate', 'date']), [
                layout('SalesPersonQuotaHistories', 'QuotaDate', 'SalesPersonID2',
                    columns(['SalesPersonID2', 'number'], ['QuotaDate', 'date'], ['SalesQuota', 'number'], ['rowguid', 'string'],
                        ['ModifiedDate', 'date'])),
            ]),
    ];
}

/** Three people: John Smith and Mary Johnson are active, Bob Ferguson is not. */
export function people() {
    return [
        { ID: 1, Name: 'John Smith', Age: 45, active: true },
        { ID: 2, Name: 'Mary Johnson', Age: 32, active: true },
        { ID: 3, Name: 'Bob Ferguson', Age: 27, active: false },
    ];
}

/** The columns of `people()`. */
export function peopleColumns() {
    return [
        { headerText: 'ID', key: 'ID', width: '150px', dataType: 'number' },
        { headerText: 'Name', key: 'Name', dataType: 'string' },
        { headerText: 'Age', key: 'Age', dataType: 'number' },
        { headerText: 'active', key: 'active', dataType: 'bool' },
    ];
}

/** An 800 × 300 grid of `people()` with igGridGroupBy; `options` override the grid options. */
export function peopleGrid(options = {}) {
    return createGrid({
        primaryKey: 'ID',
        autoGenerateColumns: false,
        width: '800px',
        height: '300px',
        dataSource: people(),
        columns: peopleColumns(),
        features: [{ name: 'GroupBy' }],
        ...options,
    });
}

const PRODUCT_NAMES = ['Chai', 'Chang', 'Aniseed Syrup', 'Konbu', 'Tofu', 'Ikura', 'Pavlova', 'Geitost', 'Maxilaku', 'Spegesild'];

/**
 * `count` invoice lines in the shape of the Northwind invoices, ids 0…count-1 (`OrderID` 10000 + id).
 * Line `id` ships to `Ship A`, `Ship B`, … `Ship T` in turn (`id % 20`), so 80 lines make 20 ships of
 * four lines, and sells product `id % 10` of ten. `ExtendedPrice` is 30 × (id + 1), 30 … 2400 for 80
 * lines. `OrderDate` is a local date.
 */
export function invoices(count = 80) {
    return Array.from({ length: count }, (_, id) => {
        const ship = id % 20;
        return {
            OrderID: 10000 + id,
            ProductName: PRODUCT_NAMES[id % 10],
            ShipName: `Ship ${String.fromCharCode(65 + ship)}`,
            OrderDate: new Date(2017, 0, 1 + id),
            ExtendedPrice: 30 * (id + 1),
            ShipAddress: `${ship + 1} Harbour Street`,
            ShipCity: `City ${ship % 5}`,
            ShipCountry: `Country ${ship % 3}`,
            ShipPostalCode: String(10000 + ship),
        };
    });
}

/** The eight columns of `invoices()` the old page showed, with their widths in %. */
export function invoiceColumns() {
    return [
        { headerText: 'ProductName', key: 'ProductName', dataType: 'string', width: '15%' },
        { headerText: 'ShipName', key: 'ShipName', dataType: 'string', width: '20%' },
        { headerText: 'OrderDate', key: 'OrderDate', dataType: 'date', width: '10%' },
        { headerText: 'ExtendedPrice', key: 'ExtendedPrice', dataType: 'number', format: 'currency', width: '10%' },
        { headerText: 'ShipAddress', key: 'ShipAddress', dataType: 'string', width: '15%' },
        { headerText: 'ShipCity', key: 'ShipCity', dataType: 'string', width: '10%' },
        { headerText: 'ShipCountry', key: 'ShipCountry', dataType: 'string', width: '10%' },
        { headerText: 'ShipPostalCode', key: 'ShipPostalCode', dataType: 'string', width: '10%' },
    ];
}
