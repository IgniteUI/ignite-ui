// Data for the igGridExcelExporter specs. Every export is a function that returns fresh objects:
// grids write into the arrays and column definitions they are given.

const PRODUCTS = [
    [1, 11, 'Laptop', 1000, 'Hristo', 'Hristo', true],
    [2, 15, 'Hamburger', 10, 'Jose', 'Ivan', false],
    [3, 10, 'Beer', 14, 'John', 'Pencho', true],
    [4, 32, 'mobile phone', 234, 'Denis', 'Dragan', true],
    [5, 65, 'trainers', 105, 'Diana', 'Petkan', false],
    [6, 25, 'coffee cup', 76, 'Peter', 'Marin', true],
    [7, 98, 'BMW 323 CI', 54, 'Michael', 'Denis', true],
    [8, 18, 'mouse', 32, 'Elena', 'Ivaylo', false],
    [9, 43, 'keyboard', 99, 'Ivan', 'Zdravko', false],
    [10, 14, 'fish', 11, 'Christina', 'Petar', true],
];

/**
 * 10 products. DateAdded is a different day of January 2024 for each, with a time of day, and
 * ObjectCol and objectMapper hold objects that columns show through a formatter and a mapper.
 */
export function products() {
    return PRODUCTS.map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, name, prop2, Warranty], i) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice,
        DateAdded: new Date(2024, 0, 10 + i, 9 + i, 30, 15),
        ObjectCol: { id: i, Name: name },
        objectMapper: { prop1: i, prop2 },
        Warranty,
    }));
}

/** Product ID, Units in Stock and Product Description. */
export function productColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', width: '110px', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', width: '90px', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', width: '160px', dataType: 'string' },
    ];
}

/** The ids of the products that `predicate` keeps, in order. */
export function productIds(predicate = () => true) {
    return products().filter(predicate).map((product) => product.ProductID);
}

/**
 * `count` records with 14 columns, for a large export: Key, Name, Number, Color, SafetyStockLevel,
 * ReorderPoint, StandardCost, ListPrice, Size, SizeUnitMeasureCode, WeightUnitMeasureCode, Weight,
 * ProductLine and Class.
 */
export function manyRecords(count = 500) {
    const colors = ['Black', 'Silver', 'Red', 'White', 'Blue'];
    return Array.from({ length: count }, (_, i) => ({
        Key: i + 1,
        Name: `Product ${i + 1}`,
        Number: `PN-${1000 + i}`,
        Color: colors[i % colors.length],
        SafetyStockLevel: 100 + (i % 7) * 100,
        ReorderPoint: 75 + (i % 7) * 75,
        StandardCost: (i % 50) * 3.5,
        ListPrice: (i % 50) * 7.25,
        Size: String(38 + (i % 10)),
        SizeUnitMeasureCode: 'CM',
        WeightUnitMeasureCode: 'LB',
        Weight: 2 + (i % 9) / 4,
        ProductLine: ['R', 'M', 'T', 'S'][i % 4],
        Class: ['L', 'M', 'H'][i % 3],
    }));
}

/** Codes and names for the unbound column of bug 209422. */
export const KUBUN = [{ codeKey: '1', codeName: 'part1' }, { codeKey: '2', codeName: 'part2' }, { codeKey: '3', codeName: 'part3' }];

/** Records whose `kubun` code an unbound column turns into a name. */
export function kubunRecords() {
    return [
        { id: 1, kubun: '1', numberValue: 10001, check: true },
        { id: 2, kubun: '2', numberValue: 10002, check: false },
        { id: 3, kubun: '3', numberValue: 10003, check: false },
    ];
}

/** A server response that holds its records under `Records`, as the MVC wrapper sends it. */
export function recordsResponse() {
    return {
        Records: [
            { ProductID: 1, Name: 'Adjustable Race', ProductNumber: 'AR-5381' },
            { ProductID: 2, Name: 'Bearing Ball', ProductNumber: 'BA-8327' },
        ],
        TotalRecordsCount: 0,
        Metadata: { timezoneOffset: 10800000 },
    };
}

/** Employees with their reports in `PID` (-1 for the top level), for a tree grid on flat data. */
export function employees() {
    return [
        [0, -1, 'Andrew', 'Fuller'], [1, -1, 'Jonathan', 'Smith'], [2, -1, 'Nancy', 'Davolio'], [3, -1, 'Steven', 'Buchanan'],
        [4, 0, 'Janet', 'Leverling'], [5, 0, 'Laura', 'Callahan'], [6, 0, 'Margaret', 'Peacock'], [7, 0, 'Michael', 'Suyama'],
        [8, 4, 'Anne', 'Dodsworth'], [9, 4, 'Danielle', 'Davis'], [10, 4, 'Robert', 'King'],
        [11, 2, 'Peter', 'Lewis'], [12, 2, 'Ryder', 'Zenaida'], [13, 2, 'Wang', 'Mercedes'],
        [14, 3, 'Theodore', 'Zia'], [15, 3, 'Lacota', 'Mufutau'],
        [16, 15, 'Jin', 'Elliott'], [17, 15, 'Armand', 'Ross'], [18, 15, 'Dane', 'Rodriquez'],
        [19, 18, 'Declan', 'Lester'], [20, 18, 'Bernard', 'Jarvis'],
        [21, 20, 'Jeremy', 'Donaldson'],
    ].map(([employeeID, PID, firstName, lastName]) => ({ employeeID, PID, firstName, lastName, reportsTo: PID < 0 ? '-' : String(PID) }));
}

/** A project plan: one task with sub-tasks in `products`, two of which have sub-tasks of their own. */
export function projectPlan() {
    const task = (id, tasks, start, finish, duration, progress, products) => ({
        id, tasks, start, finish, duration, progress, ...(products ? { products } : {}),
    });
    return [
        task(0, 'Project Plan', '6/2/2014', '8/22/2014', '60d', '32%', [
            task(1, 'Planning', '6/2/2014', '6/4/2014', '3d', '100%'),
            task(2, 'Write a specification', '6/5/2014', '6/6/2014', '2d', '100%'),
            task(3, 'Create a demo application', '6/9/2014', '6/11/2014', '3d', '100%'),
            task(4, 'Collect a feedback', '6/12/2014', '6/12/2014', '1d', '100%'),
            task(5, 'Design', '6/13/2014', '6/19/2014', '5d', '60%', [
                task(8, 'Conceptual Design', '6/13/2014', '6/16/2014', '2d', '100%'),
                task(9, 'Preliminary Design', '6/17/2014', '6/18/2014', '2d', '65%'),
                task(10, 'Final Design', '6/19/2014', '6/19/2014', '1d', '15%'),
            ]),
            task(6, 'Development', '6/20/2014', '8/20/2014', '44d', '5%', [
                task(11, 'Implementation', '6/20/2014', '7/17/2014', '20d', '5%'),
                task(12, 'Testing', '7/18/2014', '7/31/2014', '10d', '0%'),
                task(13, 'Bug fixing', '8/1/2014', '8/14/2014', '10d', '0%'),
                task(14, 'Documenting', '8/15/2014', '8/20/2014', '4d', '0%'),
            ]),
            task(7, 'Project Complete', '8/21/2014', '8/22/2014', '2d', '0%'),
        ]),
    ];
}

/** The tasks of `projectPlan()` in the order a tree shows them, with their depth (0 for the top). */
export function projectPlanRows() {
    const rows = [];
    const visit = (tasks, depth) => tasks.forEach((task) => {
        rows.push({ task, depth });
        visit(task.products ?? [], depth + 1);
    });
    visit(projectPlan(), 0);
    return rows;
}

/** Three employees with their orders, OData style: `{ results: [...] }` at both levels. */
export function employeeOrders() {
    const order = (OrderID, CustomerID, ShipName, ShipCountry) => ({ OrderID, CustomerID, ShipName, ShipCountry });
    return {
        results: [
            {
                EmployeeID: 1, LastName: 'Davolio', FirstName: 'Nancy',
                Orders: { results: [
                    order(10258, 'ERNSH', 'Ernst Handel', 'Austria'),
                    order(10270, 'WARTH', 'Wartian Herkku', 'Finland'),
                    order(10275, 'MAGAA', 'Magazzini Alimentari Riuniti', 'Italy'),
                    order(11077, 'RATTC', 'Rattlesnake Canyon Grocery', 'USA'),
                ] },
            },
            {
                EmployeeID: 2, LastName: 'Fuller', FirstName: 'Andrew',
                Orders: { results: [
                    order(10265, 'BLONP', 'Blondel père et fils', 'France'),
                    order(10277, 'MORGK', 'Morgenstern Gesundkost', 'Germany'),
                    order(10280, 'BERGS', 'Berglunds snabbköp', 'Sweden'),
                    order(11073, 'PERIC', 'Pericles Comidas clásicas', 'Mexico'),
                ] },
            },
            {
                EmployeeID: 3, LastName: 'Leverling', FirstName: 'Janet',
                Orders: { results: [
                    order(10251, 'VICTE', 'Victuailles en stock', 'France'),
                    order(11063, 'HUNGO', 'Hungry Owl All-Night Grocers', 'Ireland'),
                ] },
            },
        ],
    };
}

/** Two categories with their products in `Products`. */
export function foodCategories() {
    return [
        { Name: 'Food', Products: [{ Name: 'Bread', Quantity: 3 }, { Name: 'Pizza', Quantity: 4 }] },
        { Name: 'Beverages', Products: [{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }] },
    ];
}

/** The categories of `foodCategories()` with a supplier object each. */
export function suppliedCategories() {
    return [
        { Name: 'Food', Supplier: { Address: 'Frankfurt', Code: 12 }, Products: [{ Name: 'Bread', Quantity: 3 }, { Name: 'Pizza', Quantity: 4 }] },
        { Name: 'Beverages', Supplier: { Address: 'London', Code: 13 }, Products: [{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }] },
    ];
}

/**
 * Six categories, each with two properties under `CategoryProperties.Records`, in the shape the
 * MVC wrapper sends a hierarchical grid's data.
 */
export function categoryRecords() {
    return {
        Records: Array.from({ length: 6 }, (_, id) => ({
            Id: id,
            Name: `Name ${id}`,
            Description: `Description ${id}`,
            ResponsibleGroupId: 100 + id,
            ResponsibleUnitId: 200 + id,
            CreatedDate: `/Date(${1448357320508 + Math.min(id, 1)})/`,
            IsActive: id % 2 === 0,
            CategoryProperties: {
                Records: [
                    { Id: 100, Name: 'Child Name 0', CategoryId: id, TypeId: 0 },
                    { Id: 101, Name: 'Child Name 1', CategoryId: id, TypeId: 1 },
                ],
                TotalRecordsCount: 0,
                Metadata: { timezoneOffset: 7200000 },
            },
        })),
        TotalRecordsCount: 0,
        Metadata: { timezoneOffset: 7200000 },
    };
}
