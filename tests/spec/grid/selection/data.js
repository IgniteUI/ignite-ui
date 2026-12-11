// Test data of the igGridSelection specs that `rowselectors/data.js` does not have. Every export
// returns fresh objects: the grids write into the data and the columns they get.

const FIRST_NAMES = ['Downs', 'Mckenzie', 'Howell', 'Ramona', 'Lott', 'Hester', 'Gamble', 'Nina'];
const LAST_NAMES = ['Holcomb', 'Calderon', 'Hawkins', 'Wise', 'Pace', 'Mays', 'Barr', 'Curry', 'Dale'];
const COUNTRIES = ['Italy', 'USA', 'Canada', 'Germany', 'Bulgaria'];

/**
 * `count` employees after those of the old page: a string EmployeeID (`E001`, …), names, a register
 * date (a local date), a country, an age and whether they are active.
 */
export function employees(count = 185) {
    return Array.from({ length: count }, (_, i) => ({
        EmployeeID: `E${String(i + 1).padStart(3, '0')}`,
        FirstName: FIRST_NAMES[i % FIRST_NAMES.length],
        LastName: LAST_NAMES[i % LAST_NAMES.length],
        RegistererDate: new Date(2014 + (i % 3), i % 12, 1 + (i % 28)),
        Country: COUNTRIES[i % COUNTRIES.length],
        Age: 20 + (i % 40),
        IsActive: i % 2 === 0,
    }));
}

/** The columns of `employees()`, with the EmployeeID column hidden as on the old page. */
export function employeeColumns() {
    return [
        { headerText: 'Employee ID', key: 'EmployeeID', dataType: 'string', hidden: true },
        { headerText: 'First Name', key: 'FirstName', dataType: 'string' },
        { headerText: 'Last Name', key: 'LastName', dataType: 'string' },
        { headerText: 'Register Date', key: 'RegistererDate', dataType: 'date' },
        { headerText: 'Country', key: 'Country', dataType: 'string' },
        { headerText: 'Age', key: 'Age', dataType: 'number' },
        { headerText: 'Is Active', key: 'IsActive', dataType: 'bool' },
    ];
}
