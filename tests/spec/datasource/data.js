// Test data of the $.ig.DataSource specs, after the data the old QUnit pages of tests/unit/dataSource
// declared again in each page. Every export returns fresh objects: a data source bound to an array
// without a schema sorts that array in place, so a shared array would let one test see another's
// order (the old pages did exactly that).
import { fixture } from '#harness';

const PEOPLE = [
    ['John', 'Resig', 'http://ejohn.org/', ['Boston, MA', 'San Francisco, CA']],
    ['Dave', 'Reed', 'http://dave.org/', ['Seattle, WA', 'Los Angeles, CA', 'New York, NY']],
    ['Boris', 'Moore', 'http://boris.org/', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
    ['Angel', 'Todorov', 'http://www.infragistics.com', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
    ['Murtaza', 'Abdeali', 'http://www.infragistics.com', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
    ['Alex', 'Kartavov', 'http://www.infragistics.com', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
    ['Lubo', 'Toshev', 'http://www.infragistics.com', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
    ['Boris', 'Moore', 'http://boris.org/', ['Redmond, WA', 'Seattle, WA', 'New York, NY']],
];

/** Eight people with `firstName`, `lastName`, `url` and `cities`; Boris Moore is in it twice. */
export function people() {
    return PEOPLE.map(([firstName, lastName, url, cities]) => ({ firstName, lastName, url, cities: [...cities] }));
}

// [ID, Name, Description, ReleaseDate, DiscontinuedDate, Rating, Price, Category ID]
const ODATA_PRODUCTS = [
    [0, 'Bread', 'Whole grain bread', 694224000000, null, 4, '2.5', 0],
    [1, 'Milk', 'Low fat milk', 812505600000, null, 3, '3.5', 1],
    [2, 'Vint Soda', 'Americana Variety - Mix of 6 flavors', 970358400000, null, 3, '20.9', 1],
    [3, 'Havina Cola', 'The Original Key Lime Cola', 1128124800000, 1159660800000, 3, '19.9', 1],
    [4, 'Fruit Punch', 'Mango flavor, 8.3 Ounce Cans (Pack of 24)', 1041724800000, null, 3, '22.99', 1],
    [5, 'Cranberry Juice', '16-Ounce Plastic Bottles (Pack of 12)', 1154649600000, null, 3, '22.8', 1],
    [6, 'Pink Lemonade', '36 Ounce Cans (Pack of 3)', 1162684800000, null, 3, '18.8', 1],
    [7, 'DVD Player', '1080P Upconversion DVD Player', 1163548800000, null, 3, '35.88', 2],
    [8, 'LCD HDTV', '42 inch 1080p LCD with Built-in Blu-ray Disc Player', 1210204800000, null, 3, '1088.8', 2],
];

const CATEGORIES = ['Food', 'Beverages', 'Electronics'];

/** A date the way ASP.NET's JSON serializer writes it, which the old pages' data used: `/Date(ms)/`. */
const msAjaxDate = (time) => (time === null ? null : `/Date(${time})/`);

/**
 * The nine products of the OData demo service (`ODataDemo.Product`), IDs 0 to 8, with `Category` as
 * an object `{ ID, Name }`: Food (Bread), Beverages (Milk … Pink Lemonade), Electronics (DVD Player,
 * LCD HDTV). Dates are `/Date(ms)/` strings, prices strings. The old pages also used them with
 * ISO dates and with a `CategoryID` instead of `Category`; map these for that.
 */
export function odataProducts() {
    return ODATA_PRODUCTS.map(([ID, Name, Description, released, discontinued, Rating, Price, categoryId]) => ({
        ID,
        Name,
        Description,
        ReleaseDate: msAjaxDate(released),
        DiscontinuedDate: msAjaxDate(discontinued),
        Rating,
        Price,
        Category: { ID: categoryId, Name: CATEGORIES[categoryId] },
    }));
}

// [employeeId, supervisorId, firstName, lastName, Category ID]
const EMPLOYEES = [
    [0, -1, 'Andrew', 'Fuller', 0],
    [1, -1, 'Jonathan', 'Smith', 1],
    [2, -1, 'Nancy', 'Davolio', 2],
    [3, -1, 'Steven', 'Buchanan', 0],
    [4, 0, 'Janet', 'Leverling', 1],
    [5, 0, 'Laura', 'Callahan', 1],
    [6, 0, 'Margaret', 'Peacock', 0],
    [7, 0, 'Michael', 'Suyama', 2],
    [8, 4, 'Anne', 'Dodsworth', 2],
    [9, 4, 'Danielle', 'Davis', 2],
    [10, 4, 'Robert', 'King', 1],
    [11, 2, 'Peter', 'Lewis', 1],
    [12, 2, 'Ryder', 'Zenaida', 0],
    [13, 2, 'Wang', 'Mercedes', 1],
    [14, 3, 'Theodore', 'Zia', 2],
    [15, 3, 'Lacota', 'Mufutau', 0],
    [16, 15, 'Jin', 'Elliott', 0],
    [17, 15, 'Armand', 'Ross', 0],
    [18, 15, 'Dane', 'Rodriquez', 1],
    [19, 18, 'Declan', 'Lester', 1],
    [20, 18, 'Bernard', 'Jarvis', 1],
    [21, 20, 'Jeremy', 'Donaldson', 2],
];

/**
 * 22 employees as flat records for $.ig.TreeHierarchicalDataSource: `employeeId`, `supervisorId`
 * (-1 for the four at the root: Andrew Fuller, Jonathan Smith, Nancy Davolio, Steven Buchanan),
 * `firstName`, `lastName` and `Category: { ID, Name }` (ID 0 is "Name", 1 "Name1", 2 "Name2").
 * The hierarchy is up to six levels deep (Steven Buchanan … Jeremy Donaldson).
 */
export function employees() {
    return EMPLOYEES.map(([employeeId, supervisorId, firstName, lastName, categoryId]) => ({
        employeeId,
        supervisorId,
        firstName,
        lastName,
        Category: { ID: categoryId, Name: categoryId ? `Name${categoryId}` : 'Name' },
    }));
}

// The cells of the old pages' HTML table, with their spaces. Laptop is in it twice (first and last).
const TABLE_ROWS = [
    ['1', '100', 'Laptop', '$ 1000 ', ' 7/23/2010 ', '1'],
    ['2', '15', 'Hamburger', '$ 33 ', ' 10/29/2010 ', '0'],
    ['3', '2000', 'mobile phone', '$ 5454 ', ' 10/28/2010 ', '0'],
    ['4', '45', 'Beer', '$ 2323232 ', ' 11/10/2010 ', '0'],
    ['5', '78', 'trainers', '$ 545454 ', ' 7/23/2009 ', '0'],
    ['6', '32', 'coffee cup', '$ 22 ', ' 9/20/2010 ', '1'],
    ['7', '987', 'BMW 323 CI', '$ 1000000 ', ' 7/23/2011 ', '1'],
    ['8', '434343', 'mouse', '$ 545454 ', ' 11/1/2010 ', '0'],
    ['9', '2356', 'keyboard', '$ 34 ', ' 5/20/2010 ', '0'],
    ['10', '33', 'fish', '$ 22 ', ' 8/10/2010 ', '0'],
    ['1', '100', 'Laptop', '$ 1000 ', ' 7/23/2010 ', '0'],
];

/**
 * A `<table>` of eleven products in the fixture, for a data source bound to a table element: no
 * header, one `<tr>` per product with the cells id, units, name ("Laptop", "Hamburger", …), price
 * ("$ 1000 "), date (" 7/23/2010 ") and a 1 or 0 flag. `columns: 4` leaves out the date and the
 * flag, as the old paging and schema pages did. The fixture is emptied after each test.
 */
export function productTable({ columns = 6 } = {}) {
    const table = document.createElement('table');
    const body = table.createTBody();
    for (const cells of TABLE_ROWS) {
        const row = body.insertRow();
        for (const text of cells.slice(0, columns)) {
            row.insertCell().textContent = text;
        }
    }
    fixture().appendChild(table);
    return table;
}

/**
 * Schema fields for the six columns of `productTable()`, `col1` to `col6`: the units a number, the
 * date a date, the flag a boolean, the others untyped. A table's cells map to the fields by
 * position, so a schema names every column up to the last one it needs.
 */
export function productTableFields() {
    return [
        { name: 'col1' },
        { name: 'col2', type: 'number' },
        { name: 'col3' },
        { name: 'col4' },
        { name: 'col5', type: 'date' },
        { name: 'col6', type: 'boolean' },
    ];
}
